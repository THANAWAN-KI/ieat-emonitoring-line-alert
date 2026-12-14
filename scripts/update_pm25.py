"""Publish Air4Thai PM2.5 and retain actual station observations for 30 days."""
import json, ssl, math, time
import certifi
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import URLError
SOURCE='https://air4thai.pcd.go.th/services/getNewAQI_JSON.php'
# Keep TLS hostname and certificate verification enabled; extend system trust with current public roots.
TLS=ssl.create_default_context()
TLS.load_verify_locations(cafile=certifi.where())
DEST=Path('docs/pm25-data.json')
def update(data, previous, now):
    if not isinstance(data.get('stations'),list) or not data['stations']:
        raise ValueError('Empty station feed; preserve last successful data')
    old={s['id']:s for s in previous.get('stations',[])}
    rows=[]; cutoff=now-timedelta(days=30)
    for station in data['stations']:
        ident=str(station['stationID']); values=station.get('AQILast') or station.get('LastUpdate') or {}
        raw=values.get('PM25',{}).get('value')
        try:
            pm=float(raw)
            if not math.isfinite(pm) or pm<0 or pm>=9999: pm=None
        except (TypeError,ValueError): pm=None
        stamp=None
        try:
            stamp=datetime.fromisoformat(values['date']+'T'+values['time']).replace(tzinfo=timezone(timedelta(hours=7)))
        except (KeyError,ValueError,TypeError): pass
        history={p['time']:p for p in old.get(ident,{}).get('history',[]) if datetime.fromisoformat(p['time'])>=cutoff}
        if pm is not None and stamp is not None and cutoff<=stamp<=now+timedelta(minutes=10):
            history[stamp.isoformat()]={'time':stamp.isoformat(),'value':pm}
        rows.append({'id':ident,'name':station.get('nameTH',''),'area':station.get('areaTH',''),'lat':station.get('lat'),'lon':station.get('long'), 'value':pm,'time':stamp.isoformat() if stamp else None,'history':sorted(history.values(),key=lambda p:p['time'])})
    return {'source':SOURCE,'fetched_at':now.isoformat(),'stations':rows,'history_started_at':previous.get('history_started_at') or now.isoformat()}
def fetch_json(url):
    for attempt in range(3):
        try:
            with urlopen(Request(url,headers={'User-Agent':'IEAT-PM25-Dashboard/1.0','Accept':'application/json'}),timeout=25,context=TLS) as response:
                return json.load(response)
        except (OSError,ValueError,TypeError) as error:
            print(f'{url}: attempt {attempt+1}: {error}',flush=True)
            if attempt==2: raise
            time.sleep(3*(attempt+1))

def publish(path,data):
    temp=path.with_suffix('.tmp')
    temp.write_text(json.dumps(data,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
    temp.replace(path)

def air4thai():
    previous=json.loads(DEST.read_text()) if DEST.exists() else {}
    result=update(fetch_json(SOURCE),previous,datetime.now(timezone.utc))
    if not any(s['value'] is not None and s['time'] for s in result['stations']):
        raise ValueError('No valid observations')
    now=datetime.now(timezone.utc)
    if not any(s['value'] is not None and s['time'] and timedelta(0)<=now-datetime.fromisoformat(s['time'])<=timedelta(hours=3) for s in result['stations']):
        raise ValueError('Air4Thai has no observations within 3 hours; retain last snapshot')
    # Preserve stations omitted by a partial response, without changing their observation time.
    seen={s['id'] for s in result['stations']}
    result['stations'].extend(s for s in previous.get('stations',[]) if s['id'] not in seen)
    publish(DEST,result)

def gistda():
    data=fetch_json('https://pm25.gistda.or.th/rest/getPm25byProvince')
    rows=data if isinstance(data,list) else data.get('data',[])
    if not isinstance(rows,list) or not any(isinstance(x,dict) and x.get('pv_tn') and x.get('dt') and x.get('pm25Avg24hr') is not None for x in rows):
        raise ValueError('Invalid provincial response')
    def valid(row):
        try:
            return bool(row.get('pv_tn')) and math.isfinite(float(row['pm25Avg24hr'])) and 0<=float(row['pm25Avg24hr'])<9999 and datetime.fromisoformat(row['dt'].replace('Z','+00:00')).tzinfo is not None
        except (AttributeError,KeyError,TypeError,ValueError): return False
    rows=[row for row in rows if valid(row)]
    if len({row['pv_tn'] for row in rows})<70: raise ValueError('Incomplete GISTDA snapshot; retain previous data')
    dest=Path('docs/pm25-provinces.json')
    previous=json.loads(dest.read_text()) if dest.exists() else {}
    merged={row['pv_tn']:row for row in previous.get('data',[]) if valid(row)}
    now=datetime.now(timezone.utc)
    for row in rows:
        old=merged.get(row['pv_tn'])
        t=datetime.fromisoformat(row['dt'].replace('Z','+00:00'))
        ot=datetime.fromisoformat(old['dt'].replace('Z','+00:00')) if old else None
        if not old or (t<=now and (ot>now or t>=ot)) or (t>now and ot>now and t<ot):
            merged[row['pv_tn']]=row
    publish(dest,{'data':list(merged.values()),'fetched_at':now.isoformat()})
    if not any(timedelta(0)<=now-datetime.fromisoformat(row['dt'].replace('Z','+00:00'))<=timedelta(hours=3) for row in merged.values()):
        raise ValueError('GISTDA observation time outside freshness window; snapshot retained for display only')

def ieat():
    data=fetch_json('https://emonitor.ieat.go.th/call_feed/geog/GeoData/station_all.json')
    fields={'Code','Type','StationTH','StationShort','StationEN','IndustryZone','Zone','PM25_txt','LastUpdate','Status','PM10_txt','SO2_txt','NO2_txt','O3_txt','CO_txt','TEMP_txt','RH_txt','WS_txt','WD_txt'}
    rows=[]
    for f in data.get('features',[]):
        p=f.get('properties') or {}
        if str(p.get('Type','')).strip().upper() not in ('AIR QUALITY','AQMS') or str(p.get('Code','')).strip() in ('','0','None'): continue
        rows.append({'type':'Feature','geometry':f.get('geometry'),'properties':{k:v for k,v in p.items() if k in fields}})
    if not rows or not any(f['properties'].get('LastUpdate') for f in rows): raise ValueError('Invalid AQMs response')
    publish(Path('docs/pm25-ieat.json'),{'type':'FeatureCollection','features':rows,'fetched_at':datetime.now(timezone.utc).isoformat()})

if __name__=='__main__':
    from concurrent.futures import ThreadPoolExecutor
    failures=[]
    with ThreadPoolExecutor(max_workers=3) as pool:
        jobs={pool.submit(fn):fn.__name__ for fn in (air4thai,gistda,ieat)}
        for future,name in jobs.items():
            try:
                future.result()
                print(f'{name}: published',flush=True)
            except Exception as error:
                failures.append(name)
                print(f'::warning::{name}: {error}; retain previous snapshot',flush=True)
    if failures: raise SystemExit('PM2.5 source failures: '+', '.join(failures))
