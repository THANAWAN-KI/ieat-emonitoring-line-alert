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
def main():
 path=Path('docs/data/geohub-news.json')
 try: previous=json.loads(path.read_text())
 except (OSError,ValueError): previous={}
 with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool: results=list(pool.map(fetch,queries.items()))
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
 path.write_text(json.dumps({'updatedAt':iso(now),'items':clean[:120],'sources':sources,'coverage':'Google News RSS search; headlines only; media reports require verification; publication time is not incident time'},ensure_ascii=False)+'\n')
if __name__=='__main__':main()
