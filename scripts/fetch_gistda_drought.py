"""Fetch official GISTDA weekly WMS imagery using a server-side API key.

Imagery is visual context, not an industrial estate zonal statistic.
Never publish the key, request URL, or raw capabilities.
"""
import datetime as dt
import hashlib
import json
import math
import os
from pathlib import Path
import struct
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

OUT = Path("docs/data")
MANIFEST = OUT / "drought-gistda.json"
BASE = "https://api-gateway.gistda.or.th/api/2.0/resources/maps"
KINDS = ("dri", "smap", "ndwi")
BOUNDS = [[5.5, 97.2], [21.0, 106.0]]
WIDTH, HEIGHT = 900, 1630

def mercator(lat, lon):
    return (6378137 * math.radians(lon),
            6378137 * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2)))

def local(tag):
    return tag.rsplit("}", 1)[-1]

def children(node, tag):
    return [x for x in node if local(x.tag) == tag]

def value(node, tag):
    return next((x.text.strip() for x in children(node, tag) if x.text and x.text.strip()), "")

def request(kind, key, params):
    query = urllib.parse.urlencode({"api_key": key, **params})
    url = f"{BASE}/{kind}/7days/wms?{query}"
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "IEAT-EMCC-WMS/1.0"}), timeout=60) as response:
        return response.read(15_000_001)

def select_layer(root, kind):
    capability = next((n for n in root.iter() if local(n.tag) == "Capability"), None)
    if capability is None:
        raise ValueError("missing capabilities")
    candidates = []
    def visit(node, inherited):
        crs = set(inherited)
        for n in children(node, "SRS") + children(node, "CRS"):
            crs.update((n.text or "").split())
        name = value(node, "Name")
        sub = children(node, "Layer")
        if name and not sub and "EPSG:3857" in crs:
            candidates.append((name, node))
        for x in sub:
            visit(x, crs)
    for node in children(capability, "Layer"):
        visit(node, set())
    matching = [(name, node) for name, node in candidates if kind in (name+" "+value(node,"Title")).lower()]
    chosen = matching if len(matching)==1 else candidates
    if len(chosen)!=1:
        raise ValueError("layer selection requires review")
    return chosen[0]

def run():
    OUT.mkdir(parents=True, exist_ok=True)
    try:
        manifest=json.loads(MANIFEST.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        manifest={"layers":{}}
    manifest["source"]="GISTDA Disaster Platform"
    manifest["source_url"]="https://opendata.gistda.or.th/dataset/disaster-platform-drought"
    manifest["checked_at"]=dt.datetime.now(dt.timezone.utc).isoformat()
    key=os.environ.get("GISTDA_API_KEY","").strip()
    manifest["status"]={}
    for kind in KINDS:
        try:
            if not key:
                raise ValueError("no configured credential")
            raw=request(kind,key,{"SERVICE":"WMS","REQUEST":"GetCapabilities","VERSION":"1.1.1"})
            root=ET.fromstring(raw)
            name,node=select_layer(root,kind)
            version=root.attrib.get("version","1.1.1")
            coords=(*mercator(*BOUNDS[0]), *mercator(*BOUNDS[1]))
            params={"SERVICE":"WMS","REQUEST":"GetMap","VERSION":version,"LAYERS":name,"STYLES":"","FORMAT":"image/png","TRANSPARENT":"TRUE","WIDTH":WIDTH,"HEIGHT":HEIGHT,"BBOX":",".join(map(str,coords))}
            params["CRS" if version.startswith("1.3") else "SRS"]="EPSG:3857"
            raw=request(kind,key,params)
            if len(raw)>15_000_000 or len(raw)<33 or raw[:8]!=b"\x89PNG\r\n\x1a\n" or struct.unpack(">II",raw[16:24])!=(WIDTH,HEIGHT):
                raise ValueError("unexpected map image")
            from PIL import Image
            import io
            image=Image.open(io.BytesIO(raw)).convert("RGBA")
            if not image.getchannel("A").getbbox():
                raise ValueError("empty transparent response")
            stamp=dt.datetime.now(dt.timezone.utc).isoformat()
            filename=f"drought-gistda-{kind}.png"
            (OUT/filename).write_bytes(raw)
            # Latest weekly service may not expose the actual observation date.
            manifest["layers"][kind]={"file":filename,"bounds":BOUNDS,"observed":"7 วันล่าสุดตามบริการ (ไม่ระบุวันตรวจวัด)","fetched_at":stamp,"sha256":hashlib.sha256(raw).hexdigest()}
            manifest["status"][kind]="ok"
        except Exception:
            # Retain previous snapshot with its original timestamp; never publish credentials.
            manifest["status"][kind]="unavailable" if key else "credential_required"
    MANIFEST.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")

if __name__=="__main__":
    run()
