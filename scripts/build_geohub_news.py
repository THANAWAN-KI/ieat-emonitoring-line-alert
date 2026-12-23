"""Public news discovery only. Media reports are NOT verified incidents."""
import datetime as dt, email.utils, hashlib, json, re, concurrent.futures
from pathlib import Path
from urllib.parse import urlencode, urlparse
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET
now=dt.datetime.now(dt.timezone.utc)
def iso(t): return t.astimezone(dt.timezone.utc).isoformat()
queries={
 'industrial':'("โรงงาน" OR "นิคมอุตสาหกรรม" OR "คลังน้ำมัน" OR "โรงกลั่น") (ไฟไหม้ OR ระเบิด OR สารเคมีรั่ว OR อุบัติเหตุ) when:3d',
 'environment':'("นิคมอุตสาหกรรม" OR "โรงงาน" OR "กนอ.") (มลพิษ OR น้ำเสีย OR ฝุ่น OR สิ่งแวดล้อม) when:3d',
 'disaster':'("น้ำท่วม" OR "แผ่นดินไหว" OR "ภัยแล้ง" OR "PM2.5") ("ปภ." OR "นิคมอุตสาหกรรม" OR "เตือนภัย") when:3d'}
def fetch(entry):
 category,q=entry
 endpoint='https://news.google.com/rss/search?'+urlencode({'q':q,'hl':'th','gl':'TH','ceid':'TH:th'})
 try:
  with urlopen(Request(endpoint,headers={'User-Agent':'EMCC-GeoHub-News/1.0'}),timeout=20) as r: root=ET.fromstring(r.read(4000000))
  rows=[]
  for x in root.findall('./channel/item')[:60]:
   title=(x.findtext('title') or '').strip()
   link=(x.findtext('link') or '').strip()
   source=(x.findtext('source') or 'สื่อข่าว').strip()
   try: published=email.utils.parsedate_to_datetime(x.findtext('pubDate') or '')
   except (ValueError,TypeError): continue
   if not published.tzinfo: continue
   if not title or urlparse(link).scheme!='https' or published>now+dt.timedelta(minutes=5) or now-published>dt.timedelta(days=3): continue
   rows.append({'id':hashlib.sha256(link.encode()).hexdigest()[:24],'title':title[:350],'url':link,'publisher':source[:150],'publishedAt':iso(published),'category':category,'verification':'media-unverified'})
  return rows,{'category':category,'status':'ready','count':len(rows)}
 except Exception as e: return [],{'category':category,'status':'error','error':type(e).__name__}

def fetch_ddpm():
 # Official public DDPM notice list. The endpoint has no cross-origin header,
 # so publish only a minimal same-origin headline snapshot; never infer coordinates or active warning status.
 endpoint='https://dpmreporter.disaster.go.th/portal/services/notification/get_disaster_alerts_list.php?'+urlencode({'category_id':1,'page_size':10,'page_number':1})
 source='https://dpmreporter.disaster.go.th/portal/notification/disaster-alerts'
 try:
  with urlopen(Request(endpoint,headers={'User-Agent':'EMCC-GeoHub-News/1.0','Accept':'application/json'}),timeout=25) as r: data=json.loads(r.read(3000000))
  raw=data.get('data',{}).get('data',{}).get('data')
  if data.get('status')!='success' or not isinstance(raw,list): raise ValueError('invalid DDPM response')
  items=[];seen=set()
  for x in raw:
   if str(x.get('is_publish'))!='1' or str(x.get('is_deleted'))!='0': continue
   ident=str(x.get('id',''));title=str(x.get('alert_title') or '').strip()
   if not ident.isdigit() or not title or ident in seen: continue
   try:
    published=dt.datetime.fromisoformat(str(x.get('created_date') or '').replace(' ','T')).replace(tzinfo=dt.timezone(dt.timedelta(hours=7)))
   except (ValueError,TypeError): continue
   if published>now+dt.timedelta(minutes=5) or now-published>dt.timedelta(days=7): continue
   seen.add(ident)
   items.append({'id':ident,'title':title[:350],'url':source+'/'+ident,'publishedAt':iso(published),'publisher':'กรมป้องกันและบรรเทาสาธารณภัย','category':', '.join(str(t.get('news_type_name','')).strip() for t in x.get('alert_type',[]) if t.get('news_type_name'))[:120]})
  return {'status':'ready','checkedAt':iso(now),'source':source,'items':sorted(items,key=lambda x:x['publishedAt'],reverse=True)[:10],'coverage':'Recent official published notices; coordinates/validity not supplied; not a list of currently active incidents.'}
 except Exception as e:
  return {'status':'error','checkedAt':iso(now),'source':source,'items':[],'error':type(e).__name__}


def fetch_radar():
 """Observed TMD RADARGIS dBZ only, with source bounds preserved and no forecast products."""
 from base64 import b64encode
 from urllib.parse import urljoin
 import math
 source='https://radargis.tmd.go.th/'
 endpoint=source+'api/overlays'
 headers={'User-Agent':'EMCC-GeoHub-Radar/1.0','Accept':'application/json'}
 checked=iso(dt.datetime.now(dt.timezone.utc))
 try:
  with urlopen(Request(endpoint,headers=headers),timeout=25) as r:
   catalog=json.loads(r.read(2000000))
  raw=catalog.get('overlays')
  if not isinstance(raw,list): raise ValueError('invalid radar catalog')
  items=[]
  for x in raw:
   # Some forecast products also use product_kind=dbz; group and path must be the observed product.
   if x.get('group')!='01 dBZ Overlay' or x.get('product_kind')!='dbz' or x.get('unit')!='dBZ': continue
   src=urljoin(source,str(x.get('url','')))
   parsed=urlparse(src)
   if parsed.scheme!='https' or parsed.netloc!='radargis.tmd.go.th' or not parsed.path.startswith('/products/leaflet_overlay_dbz/') or not parsed.path.endswith('.png'): continue
   try:
    t=dt.datetime.strptime(x['valid_time'],'%Y-%m-%d %H:%M UTC').replace(tzinfo=dt.timezone.utc)
    bounds=x['bounds'];(south,west),(north,east)=bounds
    if not all(isinstance(v,(float,int)) and math.isfinite(v) for v in [south,west,north,east]) or not (-90<south<north<90 and -180<west<east<180): continue
   except (ValueError,TypeError,KeyError,OverflowError): continue
   if t>now+dt.timedelta(minutes=5) or now-t>dt.timedelta(hours=3): continue
   items.append((t,src,bounds))
  items=sorted({x[0]:x for x in items}.values(),key=lambda x:x[0])[-6:]
  if not items or now-items[-1][0]>dt.timedelta(minutes=60): raise ValueError('No fresh observed radar')
  def image(item):
   t,url,bounds=item
   try:
    with urlopen(Request(url,headers={'User-Agent':'EMCC-GeoHub-Radar/1.0','Accept':'image/png'}),timeout=20) as r: data=r.read(600001)
    if len(data)>600000 or not data.startswith(b'\x89PNG\r\n\x1a\n'): return None
    return {'observedAt':iso(t),'bounds':bounds,'sourceUrl':url,'image':'data:image/png;base64,'+b64encode(data).decode('ascii')}
   except Exception: return None
  with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool: frames=[x for x in pool.map(image,items) if x]
  if not frames or now-dt.datetime.fromisoformat(frames[-1]['observedAt'])>dt.timedelta(minutes=60): raise ValueError('Latest radar image unavailable')
  return {'status':'ready','checkedAt':checked,'source':source,'unit':'dBZ','frames':frames,'expectedFrames':len(items),'coverage':'Observed radar reflectivity, use source-provided Web Mercator overlay bounds; not a forecast or measured rainfall rate.'}
 except Exception as e:
  return {'status':'error','checkedAt':checked,'source':source,'unit':'dBZ','frames':[],'error':type(e).__name__}

def main():
 path=Path('docs/data/geohub-news.json')
 try: previous=json.loads(path.read_text())
 except (OSError,ValueError): previous={}
 with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
  ddpm_future=pool.submit(fetch_ddpm)
  radar_future=pool.submit(fetch_radar)
  results=list(pool.map(fetch,queries.items()))
  ddpm=ddpm_future.result()
  radar=radar_future.result()
 rows=[];sources=[]
 for items,health in results:
  sources.append(health); rows.extend(items)
  if health['status']!='ready':
   for item in previous.get('items',[]):
    try:
     if item['category']==health['category'] and now-dt.datetime.fromisoformat(item['publishedAt'])<=dt.timedelta(days=3): rows.append(item)
    except (ValueError,KeyError,TypeError): pass
 seen=set();clean=[]
 for item in sorted(rows,key=lambda x:x['publishedAt'],reverse=True):
  key=re.sub(r'\\s+','',item['title'].casefold())
  if item['id'] in seen or key in seen:continue
  seen.update([item['id'],key]);clean.append(item)
 path.parent.mkdir(parents=True,exist_ok=True)
 path.write_text(json.dumps({'updatedAt':iso(now),'items':clean[:120],'sources':sources,'coverage':'Google News RSS search; headlines only; media reports require verification; publication time is not incident time','ddpm':ddpm},ensure_ascii=False)+'\n')
 radar_path=Path('docs/data/tmd-radar.json')
 if radar['status']!='ready':
  try:
   previous_radar=json.loads(radar_path.read_text())
   if previous_radar.get('status')=='ready' and previous_radar.get('frames'):
    # Keep the verified image timestamps; the UI refuses old frames.
    radar=previous_radar
  except (OSError,ValueError,KeyError,TypeError): pass
 radar_path.write_text(json.dumps(radar,ensure_ascii=False,separators=(',',':'))+'\n')
if __name__=='__main__':main()
