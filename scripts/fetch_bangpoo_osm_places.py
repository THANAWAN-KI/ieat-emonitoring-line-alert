"""Refresh the Bangpoo OSM pilot. No Google content; preserve last valid snapshot."""
import datetime as dt
import json
import math
import os
import re
import time
import unicodedata
from collections import Counter
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from shapely.geometry import shape, Point, mapping
from shapely.ops import transform, unary_union
from pyproj import Transformer

ROOT = "https://services5.arcgis.com/XbJa06Lil6auloCa/arcgis/rest/services/"
BOUNDARY = ROOT + "Map/FeatureServer/10"
OUT = Path("docs/data/bangpoo-osm-places.geojson")
CENTER = (100.667450, 13.551293)
RADIUS = 5000
TO_UTM = Transformer.from_crs(4326, 32647, always_xy=True).transform
TO_WGS = Transformer.from_crs(32647, 4326, always_xy=True).transform
HEADERS = {"User-Agent": "IEAT-EMCC-GIS-Bangpoo-OSM-pilot/1.0 (+https://github.com/thanawan-ki/ieat-emonitoring-line-alert)", "Accept": "application/json"}
GOV = {
    "hospital": ("Hospital_Locations/FeatureServer/0", ["โรงพยาบาล","Name"]),
    "school": ("Risk_Map_WFL1/FeatureServer/1", ["Name"]),
    "fire": ("Risk_Map_WFL1/FeatureServer/3", ["Name"]),
    "police": ("Risk_Map_WFL1/FeatureServer/5", ["Name"]),
    "community": ("Map/FeatureServer/1", ["Name"]),
}
def fetch(url, params, timeout=65, post=False):
    data=urlencode(params).encode()
    req=Request(url if post else url+"?"+data.decode(), data=data if post else None, headers=HEADERS)
    with urlopen(req, timeout=timeout) as response:
        raw=response.read()
        try: result=json.loads(raw)
        except ValueError as exc: raise ValueError(f'Non-JSON response {response.status}: {raw[:250]!r}') from exc
    if result.get("error") or result.get("remark"):
        raise ValueError(str(result.get("error") or result["remark"])[:350])
    return result

def arcgis(url, bounds):
    xmin,ymin,xmax,ymax=bounds
    params=dict(f="geojson",where="1=1",outFields="*",returnGeometry="true",outSR="4326",
                geometryType="esriGeometryEnvelope",geometry=json.dumps(dict(xmin=xmin,ymin=ymin,xmax=xmax,ymax=ymax,spatialReference=dict(wkid=4326))),
                inSR=4326,spatialRel="esriSpatialRelIntersects",resultRecordCount=1000)
    result=fetch(url+"/query",params)
    features=result.get("features")
    if not isinstance(features,list) or result.get("exceededTransferLimit") or len(features)>=1000:
        raise ValueError("ArcGIS partial or invalid result; refuse incomplete source")
    return features

def norm(v):
    return "".join(c for c in unicodedata.normalize("NFC",str(v or "")).lower() if unicodedata.category(c)[0] in "LMN")

def boundary():
    fs=arcgis(BOUNDARY,(100.57,13.46,100.77,13.65))
    polys=[]
    for f in fs:
        p=f.get("properties") or {}
        labels=[str(p.get(k) or "") for k in ("นิค","ชื_1","เขต","ชื่อ","นิคมอุตสาหกรรม","Name","สำนักงานนิคมฯ")]
        if not any(norm("บางปู") in norm(x) or "bangpoo" in norm(x) or "bangpu" in norm(x) for x in labels):
            continue
        if any(norm("บางปูเหนือ") in norm(x) or norm("บางปูใหม่เหนือ") in norm(x) or "bangpoonorth" in norm(x) or "bangpunorth" in norm(x) for x in labels):
            continue
        g=shape(f["geometry"])
        if g.geom_type in ("Polygon","MultiPolygon"):
            polys.append(transform(TO_UTM,g.buffer(0)))
    if not polys:
        print("Boundary candidates:",[(f.get("properties") or {}).get("นิค") for f in fs][:40])
        raise ValueError("No confirmed Bangpoo polygons in IEAT boundary layer")
    area=unary_union(polys)
    print("Bangpoo boundary polygons",len(polys),"area km2",round(area.area/1e6,3))
    if not 0.5e6 < area.area < 35e6 or area.distance(transform(TO_UTM,Point(CENTER)))>4000:
        raise ValueError("Unexpected boundary geometry; refusing misleading radius")
    return area

def query_osm(bounds):
    w,s,e,n=bounds
    bbox=f"{s:.7f},{w:.7f},{n:.7f},{e:.7f}"
    query=f"""[out:json][timeout:60];(
      nwr["amenity"~"^(hospital|clinic|doctors|school|kindergarten|college|university|place_of_worship|police|fire_station|marketplace)$"]({bbox});
      nwr["healthcare"~"^(hospital|clinic|doctor)$"]({bbox});
      nwr["place"~"^(village|hamlet|suburb|neighbourhood|quarter)$"]["name"]({bbox});
      nwr["shop"~"^(supermarket|convenience|mall|department_store)$"]["name"]({bbox});
      nwr["tourism"~"^(attraction|museum|theme_park|zoo)$"]["name"]({bbox});
    );out meta center;"""
    errors=[]
    for url in ("https://overpass-api.de/api/interpreter","https://overpass.kumi.systems/api/interpreter","https://overpass.private.coffee/api/interpreter","https://overpass.openstreetmap.ru/api/interpreter"):
        try:
            d=fetch(url,{"data":query},timeout=90,post=False)
            if not isinstance(d.get("elements"),list) or not d["elements"] or not d.get("osm3s",{}).get("timestamp_osm_base"):
                raise ValueError("Empty or invalid OSM response")
            return d,url
        except Exception as exc:
            errors.append(str(exc));print("Overpass failed",url,type(exc).__name__,str(exc)[:200]);time.sleep(4)
    raise RuntimeError("No complete Overpass response: "+"; ".join(errors))

def category(t):
    a,h,p,shop,tourism=(t.get(k) for k in ("amenity","healthcare","place","shop","tourism"))
    if a in ("hospital","clinic","doctors") or h in ("hospital","clinic","doctor"): return "hospital"
    if a in ("school","kindergarten","college","university"): return "school"
    if a=="police": return "police"
    if a=="fire_station": return "fire"
    if a=="place_of_worship": return "worship"
    if p in ("village","hamlet","suburb","neighbourhood","quarter"): return "community"
    if a=="marketplace" or shop in ("supermarket","convenience","mall","department_store"): return "retail"
    if tourism in ("attraction","museum","theme_park","zoo"): return "landmark"

def reference_data(buffer, bounds):
    sources={}
    for category,(path,names) in GOV.items():
        try:
            rows=[]
            for feature in arcgis(ROOT+path,bounds):
                p=feature.get("properties") or {}
                if not feature.get("geometry"):continue
                geom=transform(TO_UTM,shape(feature["geometry"]))
                if not geom.intersects(buffer):continue
                name=next((str(p[k]) for k in names if p.get(k)), "")
                if name:rows.append((norm(name),geom.representative_point()))
            sources[category]={"rows":rows,"status":"available","url":ROOT+path,"count":len(rows)}
        except Exception as exc:
            print("IEAT reference unavailable",category,str(exc)[:180])
            sources[category]={"rows":[],"status":"unavailable","url":ROOT+path,"count":None}
    return sources

def main():
    b=boundary();buf=b.buffer(RADIUS)
    bounds=transform(TO_WGS,buf).bounds
    data,endpoint=query_osm(bounds)
    gov=reference_data(buf,bounds)
    now=dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")
    features=[];seen={}
    for e in data["elements"]:
        t=e.get("tags") or {};k=category(t)
        if not k:continue
        pos=e if e.get("type")=="node" else e.get("center",{})
        lat,lon=pos.get("lat"),pos.get("lon")
        if not isinstance(lat,(int,float)) or not isinstance(lon,(int,float)):continue
        point=transform(TO_UTM,Point(lon,lat))
        distance=b.distance(point)
        if distance>RADIUS:continue
        name=t.get("name:th") or t.get("name") or t.get("name:en") or ""
        # Collapse likely node/area duplicates only when same normalized name and within 40 m.
        key=(k,norm(name))
        if name and any(point.distance(other)<40 for other in seen.get(key,[])):continue
        if name:seen.setdefault(key,[]).append(point)
        address=" ".join(str(t[x]) for x in ("addr:housenumber","addr:street","addr:subdistrict","addr:district","addr:province","addr:postcode") if t.get(x)) or t.get("addr:full","")
        source=gov.get(k)
        matched=bool(source and name and any(norm(name)==n and point.distance(p)<=200 for n,p in source["rows"]))
        match="name_and_location_match" if matched else "no_exact_match" if source and source["status"]=="available" else "not_checked"
        ident=f'{e["type"]}/{e["id"]}'
        props=dict(osm_id=ident,category=k,name=name or "ไม่ระบุชื่อใน OSM",address=address,
                   phone=t.get("contact:phone") or t.get("phone") or "",
                   distance_km=round(distance/1000,3),source="OpenStreetMap",source_url="https://www.openstreetmap.org/"+ident,
                   osm_edited_at=e.get("timestamp"),retrieved_at=now,verification_status="unverified",
                   ieat_reference_match=match,ieat_reference_url=source["url"] if source else None,
                   coordinate_method="node" if e.get("type")=="node" else "bbox_center")
        features.append(dict(type="Feature",id=ident,geometry=dict(type="Point",coordinates=[lon,lat]),properties=props))
    if not features:raise ValueError("No OSM features in buffer; preserving old snapshot")
    features.sort(key=lambda f:(f["properties"]["category"],f["properties"]["distance_km"],f["id"]))
    counts=Counter(f["properties"]["category"] for f in features)
    if OUT.exists():
        old=json.loads(OUT.read_text())
        if len(old.get("features",[]))>30 and len(features)<len(old["features"])*.6:
            raise ValueError("Suspicious large record drop; preserving old snapshot")
    output=dict(type="FeatureCollection",features=features,metadata=dict(
        estate="นิคมอุตสาหกรรมบางปู",radius_m=RADIUS,distance_method="distance to IEAT zone polygon; representative points; UTM 47N",
        boundary_source=BOUNDARY,buffer_geometry=mapping(transform(TO_WGS,buf)),generated_at=now,
        osm_base=data["osm3s"]["timestamp_osm_base"],endpoint=endpoint,license="ODbL 1.0",
        attribution="© OpenStreetMap contributors",counts=dict(counts),
        reference_sources={k:{kk:vv for kk,vv in v.items() if kk!="rows"} for k,v in gov.items()},
        caveat="Unverified; OSM matching to existing IEAT layers is not official confirmation. Retail limited to markets, convenience stores, supermarkets and malls."))
    OUT.parent.mkdir(parents=True,exist_ok=True)
    temp=OUT.with_suffix(".tmp")
    temp.write_text(json.dumps(output,ensure_ascii=False,separators=(",",":")),encoding="utf-8")
    os.replace(temp,OUT)
    print("Saved",len(features),"places",dict(counts), "OSM timestamp",output["metadata"]["osm_base"])
if __name__=="__main__": main()
