(()=>{
'use strict';
const $=id=>document.getElementById(id),panel=$('riskmapReportPanel');
if(!panel||$('briefPack'))return;
const host=document.createElement('section');host.id='briefPack';
const anchor=panel.querySelector(':scope > #fireReportStatus,:scope > .eaSectionHead');if(anchor)anchor.after(host);else panel.prepend(host);
const ui=host.attachShadow({mode:'open'}),find=id=>ui.getElementById(id);
const titles=['สรุปสถานการณ์','เจ้าหน้าที่ภาคสนาม','ประชาชนและสถานประกอบการ'];
ui.innerHTML=`<style>
:host{display:block;grid-column:1/-1;min-width:0;color:#20394e;font:400 14px/1.6 "Noto Sans Thai Looped",Sarabun,sans-serif;margin:12px 0}
*{box-sizing:border-box}nav,.tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}
button,textarea,input,select{font:inherit;color:inherit;border:1px solid #a8becd;background:white;border-radius:5px;padding:8px 12px}
button,summary{cursor:pointer}button:hover,summary:hover{background:#dfedf5}button[aria-pressed=true],.primary{background:#193e5b;color:white;border-color:#193e5b}button:disabled{opacity:.55;cursor:default}
details{background:#f5f8fa;border:1px solid #cbd9e3;margin:6px 0;border-radius:6px}summary{padding:10px;font-weight:500}
.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:10px;padding:10px}
textarea,input:not([type=checkbox]),select{display:block;width:100%;min-width:0;padding:7px}textarea{resize:vertical}
#pages{display:flex;align-items:flex-start;justify-content:center;gap:12px;background:#e7eef3;padding:12px;flex-wrap:wrap}
canvas{width:min(100%,820px);height:auto;box-shadow:0 2px 8px #17374e20}
@media(min-width:1000px){#pages.pair canvas{width:min(48%,790px)}}
#msg{color:#87371e}#history{white-space:pre-wrap;max-height:180px;overflow:auto;padding:10px}
#publicGate{display:block;padding:10px;background:#fff4dc} [hidden]{display:none!important}
</style>
<nav>${[...titles,'รายงานฉบับเต็มและภาคผนวก'].map((t,i)=>'<button data-tab="'+i+'">'+t+'</button>').join('')}</nav>
<div id="short"><div id="groups"></div>
<div class="tools"><button id="refresh">อัปเดตลม</button><button id="save">บันทึกฉบับตรวจทาน</button><button id="copy">คัดลอกสรุป LINE</button><span id="files"></span></div>
<label id="publicGate" hidden><input type="checkbox" id="approved"> ตรวจสอบข้อมูลสาธารณะและได้รับอนุมัติจากผู้มีอำนาจสำหรับฉบับนี้แล้ว</label>
<div role="status" id="msg"></div><div id="pages"></div>
<details id="reference" hidden><summary>ภาพแผนที่ GIS จากการวิเคราะห์และรายชื่อจุดตามแนวลม</summary><img id="original" alt="แผนที่ ณ เวลาวิเคราะห์" style="width:100%;max-height:640px;object-fit:contain"><div id="sites" style="max-height:320px;overflow:auto;padding:12px;white-space:pre-wrap"></div></details><details><summary>ประวัติฉบับตรวจทานในหน้านี้ · ล้างเมื่อปิดหรือโหลดหน้าใหม่</summary><div id="history"></div></details>
</div>`;
const groups=[
['01    สถานการณ์เหตุการณ์',{time:'วันเวลาเกิดเหตุ',state:'สถานะเพลิง การควบคุม และการรั่วไหล',updated:'เวลารายงานล่าสุด (ไทย)',fuel:'เชื้อเพลิง / ชื่อการค้า / ส่วนผสม',cas:'CAS / UN / เอกสาร SDS',site:'ตำแหน่งภายในโรงงานและการยืนยันพิกัด'}],
['02    แผนที่ ลม และกลุ่มควัน',{smoke:'ควันที่สังเกตพบ · เวลาและผู้สังเกต',trend:'แนวโน้มควันและความไม่แน่นอน',watch:'พื้นที่เฝ้าระวังจากการประเมิน',zones:'ผู้กำหนดเขตปฏิบัติการและเวลา',geo:'แหล่งข้อมูลพื้นที่และเวลาสำรวจ'}],
['03    การประเมินอันตราย',{heat:'เปลวไฟ / รังสีความร้อน / ไอไวไฟ',model:'ผล ALOHA · สาร เกณฑ์ ระยะ เวลา แหล่งที่มา',f30:'คาดการณ์ 30 นาที',f60:'คาดการณ์ 60 นาที',f120:'คาดการณ์ 120 นาที',basis:'ฐานเวลา สมมติฐานและผู้ประเมิน'}],
['04    ข้อมูลสนับสนุนและพื้นที่โดยรอบ',{route:'ทางเข้า ทางหลีกเลี่ยง และจุดรวมพล',resources:'รถพยาบาล แหล่งน้ำ และช่องทางประสานงาน',measure:'ผลตรวจจริง · สถานี ค่า หน่วย เวลา',safety:'เขตควบคุม PPE การปนเปื้อนและปฐมพยาบาลตาม SDS',action:'ข้อประสานงาน / ข้อสั่งการผู้บัญชาการ'}],
['05    ข้อมูลที่อนุญาตให้เผยแพร่ต่อประชาชน',{publicSite:'สถานที่และประเภทเหตุสำหรับเผยแพร่',publicState:'สถานการณ์ที่ยืนยันและเวลาอัปเดต',publicSmoke:'ควันและความไม่แน่นอนที่อนุญาตให้เผยแพร่',publicArea:'ชุมชน โรงเรียน โรงพยาบาล และพื้นที่ที่ควรติดตาม',notice:'คำแนะนำที่อนุมัติให้เผยแพร่',contact:'หน่วยงานและเบอร์ขอความช่วยเหลือ',link:'ลิงก์ติดตามสถานการณ์',authority:'ผู้อนุมัติ / หน่วยงานและเวลาประกาศ'}],
['06    รายงานและการประสานงาน',{origin:'แหล่งข้อมูลและเวลายืนยัน',confidence:'ระดับความเชื่อมั่น / ข้อมูลรอยืนยัน',reviewer:'ผู้ตรวจสอบและเวลา'}]];
const fields={},history=[];
for(const [index,[name,items]] of groups.entries()){
 const section=document.createElement('details');section.innerHTML='<summary>'+name+'</summary><div class="fields"></div>';
 for(const [key,label] of Object.entries(items)){
  const wrap=document.createElement('label'),input=document.createElement('textarea');input.rows=2;input.placeholder='รอยืนยัน';wrap.append(label,input);fields[key]=input;section.lastChild.append(wrap);
 }
 if(index===1)section.lastChild.insertAdjacentHTML('beforeend','<label>นำเข้า GeoJSON WGS84 จากผู้รับผิดชอบ · Polygon หรือ MultiPolygon ใช้ properties.kind เป็น site, smoke, forecast, watch, hot, warm หรือ cold · ระบุ public=true เฉพาะพื้นที่ควันและเฝ้าระวังที่อนุญาตให้เผยแพร่<input type="file" id="geoFile" accept=".geojson,.json"><span id="geoInfo"></span></label><button id="clearGeo">ล้างชั้นข้อมูลนำเข้า</button>');
 find('groups').append(section);
}
let role=0,incident='',wind=null,shapes=[],revision=0,changed=false,timer,lastKey='',busy=false;
const read=()=>Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v.value.trim()]));
const current=()=>{const c=window.ieatCoverageReport;return c?.status==='ready'&&c.id&&c.summary?.id===c.id?c:null};
const drill=()=>$('riskMapCase')?.value==='drill';
const fmt=n=>Number(n).toFixed(2)+' กม.';
const now=()=>new Date().toLocaleString('th-TH',{timeZone:'Asia/Bangkok'});
function getWind(w){
 const time=w?.time||'',stamp=Date.parse(time.replace(' ','T')+(/Z|[+-]\d\d:\d\d$/.test(time)?'':'+07:00'));
 const age=(Date.now()-stamp)/60000,ok=age>=-1&&age<=30&&Number.isFinite(w?.windSpeed)&&w.windSpeed>=0;
 const to=ok&&w.windSpeed>0&&Number.isFinite(w.windDegrees)?(w.windDegrees+180)%360:null;
 const text=!ok?'ไม่มีลมที่ยืนยันเวลาได้ภายใน 30 นาที':(to===null?'ลมสงบหรือไม่ทราบทิศ':'จาก '+w.windDegrees+'° ไป '+to+'°')+' · '+w.windSpeed+' กม./ชม.'+(Number.isFinite(w.gust)?' · กระโชก '+w.gust+' กม./ชม.':' · ไม่มีค่าลมกระโชก');
 return {to,text,meta:[w?.source||'ไม่ระบุแหล่งลม',time].filter(Boolean).join(' · ')};
}
function points(c,to){
 const p=c.point,cos=Math.cos(p.lat*Math.PI/180);
 return (c.analysisPlaces||[]).filter(a=>Number.isFinite(a.distance)&&a.distance>=0&&a.distance<=c.km&&Number.isFinite(a.lat)&&Number.isFinite(a.lng)).map(a=>{
 const x=(a.lng-p.lng)*cos*111.32,y=(a.lat-p.lat)*111.32;
 return {...a,x,y,near:to!==null&&!a.intersection&&a.distance>0&&Math.abs((Math.atan2(x,y)*180/Math.PI-to+540)%360-180)<=30};
 }).sort((a,b)=>a.distance-b.distance);
}
const colors={site:'#26394b',smoke:'#595f68',forecast:'#936a3b',watch:'#d69c19',hot:'#c6243e',warm:'#df7224',cold:'#2475ad'};
function parseZones(data,c){
 if(data.type!=='FeatureCollection'||!Array.isArray(data.features)||!data.features.length)throw Error('ต้องใช้ FeatureCollection ที่มีข้อมูล');
 return data.features.flatMap(f=>{
 const kind=String(f.properties?.kind||'').toLowerCase(),g=f.geometry;
 if(!Object.hasOwn(colors,kind)||!['Polygon','MultiPolygon'].includes(g?.type))throw Error('ตรวจชนิดพื้นที่และ properties.kind');
 return (g.type==='Polygon'?[g.coordinates]:g.coordinates).map(rings=>{
 if(!rings.length||rings.some(r=>r.length<4||r[0][0]!==r.at(-1)[0]||r[0][1]!==r.at(-1)[1]||r.some(([lon,lat])=>!Number.isFinite(lon)||!Number.isFinite(lat)||Math.abs(lon-c.point.lng)>2||Math.abs(lat-c.point.lat)>2)))throw Error('ตรวจพิกัด WGS84 และปิดวงรูปพื้นที่ให้ครบ');
 return {kind,rings,publish:f.properties.public===true};
 });
 });
}

function drawMap(g,c,w,pts,v,y,h,field,pub){
 const p=c.point,x=44,width=1032,cy=y+h/2,cx=455;
 const allowed=shapes.filter(a=>(!pub||(a.publish&&['watch','smoke','forecast'].includes(a.kind)))&&v.geo&&(!['hot','warm','cold'].includes(a.kind)||v.zones)&&(!changed||a.kind==='site'));
 const project=([lon,lat])=>[(lon-p.lng)*111.32*Math.cos(p.lat*Math.PI/180),(lat-p.lat)*111.32];
 let radius=Number(c.km);
 for(const z of allowed)for(const ring of z.rings)for(const coord of ring)radius=Math.max(radius,Math.hypot(...project(coord)));
 const scale=(h/2-35)/Math.max(radius,.01);
 const pos=([a,b])=>[cx+a*scale,cy-b*scale];
 const label=(t,a,b,col='#214763',size=20)=>{g.font='500 '+size+'px "Noto Sans Thai Looped",sans-serif';g.fillStyle=col;g.fillText(t,a,b)};
 g.save();g.fillStyle='#eff5f8';g.fillRect(x,y,width,h);
 g.strokeStyle='#d6e3ec';g.lineWidth=1;
 for(let i=-10;i<=10;i++){g.beginPath();g.moveTo(cx+i*40,y);g.lineTo(cx+i*40,y+h);g.stroke()}
 for(let i=-Math.floor(h/80);i<=Math.floor(h/80);i++){g.beginPath();g.moveTo(x,cy+i*40);g.lineTo(843,cy+i*40);g.stroke()}
 g.strokeStyle='#46677e';g.lineWidth=2;g.setLineDash([9,6]);g.beginPath();g.arc(cx,cy,c.km*scale,0,2*Math.PI);g.stroke();g.setLineDash([]);
 for(const z of allowed){
  g.beginPath();for(const ring of z.rings){ring.forEach((coord,i)=>g[i?'lineTo':'moveTo'](...pos(project(coord))));g.closePath()}
  g.fillStyle=colors[z.kind]+'36';g.fill('evenodd');g.strokeStyle=colors[z.kind];g.lineWidth=3;g.setLineDash(z.kind==='forecast'?[7,6]:[]);g.stroke();g.setLineDash([]);
 }
 const legend=new Map([['#b52036','จุดอ้างอิง']]);
 const types={site:'สถานที่',smoke:'ควันที่สังเกต',forecast:'ควันคาดการณ์',watch:'เฝ้าระวัง',hot:'Hot Zone',warm:'Warm Zone',cold:'Cold Zone'};
 for(const z of allowed)legend.set(colors[z.kind],types[z.kind]);
 const labels=[];
 for(const a of pts){
  const kind=/โรงงาน|ผู้ประกอบ/.test(a.category)?'โรงงาน':/ชุมชน/.test(a.category)?'ชุมชน':/โรงเรียน|ศึกษา/.test(a.category)?'โรงเรียน':/โรงพยาบาล|คลินิก/.test(a.category)?'โรงพยาบาล':field&&/ดับเพลิง|หัวจ่าย|น้ำ|พยาบาล/.test(a.category)?'หน่วยสนับสนุน':'';
  if(!kind||pub||Math.hypot(a.x,a.y)>radius*1.02)continue;
  const col={'โรงงาน':'#486480','ชุมชน':'#177a68','โรงเรียน':'#735697','โรงพยาบาล':'#1478b0','หน่วยสนับสนุน':'#a45822'}[kind];
  const [aX,aY]=pos([a.x,a.y]);legend.set(col,kind);g.fillStyle=col;g.beginPath();g.arc(aX,aY,5,0,7);g.fill();
  if(a.near&&a.name&&labels.length<5&&Math.abs(aY-cy)>20&&!labels.some(t=>Math.abs(t-aY)<26)){
   const name=Array.from(a.name).slice(0,23).join('')+(Array.from(a.name).length>23?'…':'');
   const lx=aX>510?aX-245:aX+10;g.fillStyle='#ffffffed';g.fillRect(lx-3,aY-19,235,25);label(name,lx,aY,col,17);labels.push(aY)
  }
 }
 if(w.to!==null){
 const rad=w.to*Math.PI/180;g.save();g.translate(cx,cy);g.rotate(rad);g.fillStyle='#1264ae';g.beginPath();g.moveTo(-5,0);g.lineTo(-5,-91);g.lineTo(-16,-91);g.lineTo(0,-121);g.lineTo(16,-91);g.lineTo(5,-91);g.lineTo(5,0);g.fill();g.restore();legend.set('#1264ae','ลมพัดไป')
 }
 g.fillStyle='#b52036';g.beginPath();g.arc(cx,cy,12,0,7);g.fill();g.strokeStyle='white';g.stroke();
 label('↑ เหนือ',64,y+34);if(pub)label('จุดอ้างอิง',cx+18,cy+26,'#8d2634');label('รัศมีคัดกรอง '+c.km+' กม.',64,y+h-16);
 g.fillStyle='#e0ebf2';g.fillRect(843,y,233,h);let row=y+29;
 for(const [col,name] of legend){g.fillStyle=col;g.fillRect(861,row-15,14,14);label(name,886,row,'#163a56',17);row+=Math.min(29,(h-28)/legend.size)}
 g.restore();
}
function build(c,v){
 const w=getWind(wind),pts=points(c,w.to),pub=role===2,field=role===1;
 const approved=pub&&find('approved').checked&&['publicSite','publicState','publicArea','notice','contact','authority'].every(k=>v[k])&&!changed;
 const tag=(drill()?'[ฝึกซ้อม] ':'')+(pub&&!approved?'ร่าง · ห้ามเผยแพร่':pub?'ข้อมูลสำหรับประชาชน':'ใช้ภายใน EMCC');
 const loc=pub?v.publicSite:[c.incidentType,c.company,c.summary.estate].filter(Boolean).join(' · ');
 const state=pub?v.publicState:[v.state||'สถานะรอยืนยัน',v.updated&&'อัปเดต '+v.updated].filter(Boolean).join(' · ');
 const area=changed?'ลมเปลี่ยนหรือข้อมูลหมดอายุ · รอประเมินพื้นที่ใหม่':pub?v.publicArea:v.watch;
 const smoke=changed?'ต้องตรวจสอบแนวควันใหม่':pub?v.publicSmoke:[v.smoke,v.trend].filter(Boolean).join(' · ');
 const action=pub?v.notice:v.action,unknown='รอยืนยันข้อมูล';
 const near=pts.filter(a=>a.near&&/โรงงาน|ผู้ประกอบ|ชุมชน|โรงเรียน|สถานศึกษา|โรงพยาบาล/.test(a.category));
 const nearby=near.slice(0,6).map(a=>a.name+' ('+fmt(a.distance)+')').join(' • ');
 const names={fire:'ดับเพลิง',hospital:'โรงพยาบาล',hydrant:'หัวจ่ายน้ำ',police:'ตำรวจ',ambulance:'รถพยาบาล',water:'แหล่งน้ำ'};
 const units=Object.entries(names).map(([key,title])=>{
 const a=(c.summary.support||[]).filter(a=>a.type===key&&Number.isFinite(a.distance)&&a.distance>=0&&a.distance<=c.km).sort((a,b)=>a.distance-b.distance)[0];
 return a?title+' · '+a.name+' · '+fmt(a.distance)+' · '+(a.phone||'รอเบอร์ติดต่อ'):'';
 }).filter(Boolean);
 const health='อาการที่อาจพบ เช่น ระคายเคืองตาหรือผิวหนัง ไอ แสบจมูก เจ็บคอ เวียนศีรษะ คลื่นไส้ หรือหายใจลำบาก';
 const advice='หลีกเลี่ยงจุดเกิดเหตุและแนวควัน ติดตามประกาศเจ้าหน้าที่ หากได้รับคำแนะนำให้หลบในอาคาร ให้ปิดประตู หน้าต่าง และระบบรับอากาศภายนอก อพยพตามคำสั่งเจ้าหน้าที่หรือเมื่ออยู่ในอันตรายโดยตรง';
 const warning='แผนผังตามพิกัด GIS · จุดอ้างอิงระดับพื้นที่ · ลูกศรแสดงลมเท่านั้น วงคัดกรองไม่ได้รับรองความปลอดภัยนอกวง';
 const page1=[
 ['สถานการณ์',state],['ลมและเวลาข้อมูล',w.text+' · '+w.meta],['map'],['ควันและความไม่แน่นอน',smoke],['พื้นที่ควรติดตาม',area],
 ...(pub?[['อาการที่ควรสังเกต',health],['การปฏิบัติตัว',advice],['ประกาศจากเจ้าหน้าที่',action],['ขอความช่วยเหลือและติดตาม',[v.contact,v.link,v.authority].filter(Boolean).join(' · ')]]:
 [['จุดตามแนวลม ±30° · คัดกรองเชิงมุม เรียงใกล้ไปไกล',nearby||'ไม่มีรายการที่คัดกรองได้จากข้อมูลที่มี'],['ประสานงาน',action],['แหล่งข้อมูลและความเชื่อมั่น',[v.origin,v.confidence,v.reviewer].filter(Boolean).join(' · ')]] )];
 if(!pub)page1.splice(1,0,['จุดอ้างอิงและเวลาเกิดเหตุ',[c.point.lat.toFixed(6)+', '+c.point.lng.toFixed(6),v.site,v.time||'เวลาเกิดเหตุรอยืนยัน'].filter(Boolean).join(' · ')]);
 if(!pub)page1.splice(4,0,['ที่มาของพื้นที่บนแผนผัง',[v.geo,v.zones&&'เขตควบคุมโดย '+v.zones].filter(Boolean).join(' · ')||'ยังไม่มีชั้นข้อมูลควันหรือเขตที่ผู้บัญชาการกำหนด']);
 const page2=[['เชื้อเพลิง / CAS / UN / SDS',[v.fuel,v.cas].filter(Boolean).join(' · ')||'รอข้อมูลผลิตภัณฑ์และ SDS จากโรงงาน'],['อันตรายที่รายงาน',v.heat],['ผล ALOHA แยกจากควันไฟ',v.model],['หน่วยใกล้ที่สุดรายประเภท · ระยะเส้นตรง',units.join('\n')],['ทรัพยากรและจุดประสานงาน',v.resources],['ทางเข้า ทางหลีกเลี่ยง จุดรวมพล',v.route],['สถานีและผลตรวจคุณภาพอากาศ',v.measure],['ข้อควรระวังตามคำสั่งและ SDS',v.safety],['คาดการณ์โดยผู้ประเมิน · ยังไม่ยืนยัน',[v.basis||'รอฐานเวลาและสมมติฐาน',...[30,60,120].map(t=>t+' นาที · '+(v.basis&&v['f'+t]&&!changed?v['f'+t]:'ยังไม่มีผลประเมิน'))].join('\n')]];
 const line=[tag,loc||unknown,state||unknown,w.text,w.meta,'ควัน · '+(smoke||unknown),'พื้นที่ · '+(area||unknown),...(pub?[health,advice]:field?[...units,v.safety]:[]),action||unknown,...(pub?[v.contact,v.link,v.authority]:[v.origin,v.reviewer])].filter(Boolean).join('\n');
 return {tag,loc:loc||unknown,pages:field?[page1,page2]:[page1],line,approved,w,pts,warning};
}

function paint(c,v,data,rows,index){
 const canvas=document.createElement('canvas');canvas.width=1120;canvas.height=1584;
 const g=canvas.getContext('2d'),navy='#193e5b';
 const font=(n,b=400)=>g.font=b+' '+n+'px "Noto Sans Thai Looped",Sarabun,sans-serif';
 function wrap(text,width){
  const lines=[];
  for(const raw of text.split('\n')){
   let l='';
   for(const {segment} of new Intl.Segmenter('th',{granularity:'word'}).segment(raw)){
    if(l&&g.measureText(l+segment).width>width){lines.push(l);l=''}
    if(g.measureText(segment).width>width){for(const ch of segment){if(g.measureText(l+ch).width>width){lines.push(l);l=''}l+=ch}}
    else l+=segment;
   }
   lines.push(l);
  }return lines;
 }
 for(let size=26;size>=18;size--){
  g.fillStyle='#fff';g.fillRect(0,0,1120,1584);g.fillStyle=navy;g.fillRect(0,0,1120,112);
  g.fillStyle='white';font(19,500);g.fillText('กนอ.    /    EMCC     •     '+data.tag,44,36);font(34,600);g.fillText(index?'ข้อมูลสนับสนุนและความปลอดภัย':titles[role],44,86);
  font(20);g.fillText((index+1)+' / '+data.pages.length,1012,82);
  let y=128;const step=Math.ceil(size*1.47);
  font(size+2,600);g.fillStyle=navy;
  for(const l of wrap(data.loc,1020)){y+=step;g.fillText(l,44,y)}y+=12;
  for(const [k,t] of rows){
   if(k==='map'){
    const height=Math.max(365,460-(26-size)*12);
    drawMap(g,c,data.w,data.pts,v,y,height,role===1,role===2);y+=height+23;
    font(17);g.fillStyle='#43576b';for(const line of wrap(data.warning,1030)){g.fillText(line,44,y);y+=24}continue;
   }
   font(size,500);const keys=wrap(k,276);font(size);const values=wrap(t||'รอยืนยันข้อมูล',700);
   const height=Math.max(keys.length,values.length)*step+16;
   g.fillStyle='#e8f0f6';g.fillRect(44,y,302,height-2);g.fillStyle='#f7fafc';g.fillRect(346,y,730,height-2);
   g.fillStyle=navy;font(size,500);keys.forEach((l,i)=>g.fillText(l,55,y+size+6+i*step));
   font(size);g.fillStyle='#182e40';values.forEach((l,i)=>g.fillText(l,360,y+size+6+i*step));y+=height;
  }
  if(y<=1515){
   g.fillStyle=navy;g.fillRect(44,1529,1032,2);font(18);g.fillText('EMCC   •   จัดทำ '+now()+' น. (ไทย)   •   '+(role===2?'ตรวจสอบกับหน่วยงานผู้ออกประกาศ':'GIS / DSS   •   '+c.id),44,1563);
   canvas.setAttribute('aria-label',titles[role]+' หน้า '+(index+1));return canvas;
  }
 }
 throw Error('ข้อความหน้า '+(index+1)+' ยาวเกินหน้า กรุณาย่อข้อมูลหรือใช้รายงานฉบับเต็ม');
}
function invalidate(){find('approved').checked=false;find('pages').replaceChildren();revision++;clearTimeout(timer);find('files').replaceChildren();find('copy').disabled=true;timer=setTimeout(render,180)}
function sync(){
 const c=current();
 if(c&&c.id!==incident){
 incident=c.id;wind=c.windReading||c.summary.weather;history.length=0;find('history').textContent='';changed=false;shapes=[];find('geoFile').value='';find('geoInfo').textContent='';
 Object.values(fields).forEach(f=>f.value='');
 const reviews=$('emccReview')?.querySelectorAll('label:not([hidden]) textarea')||[];
 for(const t of reviews){
 const key=Object.entries({time:'วันและเวลา',state:'สถานการณ์',smoke:'กลุ่มควัน',heat:'รังสี',measure:'ผลตรวจ',model:'ผล ALOHA',action:'ข้อแนะนำ',notice:'ข้อความและพื้นที่'}).find(([,s])=>t.closest('label').textContent.startsWith(s))?.[0];
 if(key)fields[key].value=t.value;
 }
 const initial=c.chemicalInitial;
 if(initial?.name)fields.fuel.value=initial.name;
 lastKey=getWind(wind).to;
 }
 invalidate();
}
function render(){
 const c=current(),v=read(),files=find('files'),pages=find('pages'),msg=find('msg');
 files.replaceChildren();pages.replaceChildren();find('reference').hidden=true;find('original').removeAttribute('src');find('sites').textContent='';find('copy').disabled=true;find('publicGate').hidden=role!==2;
 find('groups').hidden=!c;find('refresh').disabled=!c;find('save').disabled=!c;
 if(!c||c.id!==incident){msg.textContent='เลือกจุดเกิดเหตุและวิเคราะห์พื้นที่ก่อนจัดทำรายงาน';return}
 if(role===3)return;
 try{
 if(lastKey!==getWind(wind).to){changed=true;lastKey=getWind(wind).to;find('approved').checked=false}
 const data=build(c,v),token=++revision,blocked=role===2&&!data.approved;
 msg.textContent=[changed?'ข้อมูลลมเปลี่ยนหรือหมดอายุ โปรดทบทวนพื้นที่และผลคาดการณ์ก่อนบันทึกฉบับใหม่':'',blocked?'ฉบับร่าง · กรอกสถานที่ สถานการณ์ พื้นที่ คำแนะนำ ช่องทางติดต่อ และผู้อนุมัติในข้อ 05 แล้วยืนยันการอนุมัติ':'',shapes.length&&(!v.geo||(!v.zones&&shapes.some(s=>['hot','warm','cold'].includes(s.kind))))?'ชั้นข้อมูลที่ขาดแหล่งที่มาหรือผู้กำหนดเขตจะไม่แสดง':''].filter(Boolean).join(' • ');
 if(role!==2){
 find('reference').hidden=false;
 if(c.mapImage)find('original').src=c.mapImage;
 find('sites').textContent='รายชื่อจุดคัดกรองตามแนวลม ±30° · ระยะเส้นตรงจากจุดอ้างอิง\n'+(data.pts.filter(p=>p.near&&/โรงงาน|ผู้ประกอบ|ชุมชน|โรงพยาบาล|ศึกษา|โรงเรียน/.test(p.category)).map(p=>p.category+' · '+p.name+' · '+fmt(p.distance)).join('\n')||'ยังไม่มีรายการที่คัดได้');
 }
 pages.className=role===1?'pair':'';
 const capturedDrill=drill();const valid=()=>drill()===capturedDrill&&current()===c&&token===revision&&getWind(wind).text===data.w.text&&(!blocked)&&(role!==2||find('approved').checked);
 data.pages.forEach((rows,i)=>{
  const canvas=paint(c,v,data,rows,i);pages.append(canvas);
  const btn=document.createElement('button');btn.className='primary';btn.textContent='PNG หน้า '+(i+1);btn.disabled=blocked;
  btn.onclick=()=>{if(!valid())return sync();const a=document.createElement('a');a.download='EMCC-'+['brief','field','public'][role]+'-'+c.id+'-'+(i+1)+'.png';a.href=canvas.toDataURL('image/png');a.click()};
  files.append(btn);
 });
 find('copy').disabled=blocked;find('copy').onclick=async()=>{if(!valid())return sync();try{await navigator.clipboard.writeText(data.line);msg.textContent='คัดลอกแล้ว'}catch{msg.textContent=data.line}};
 }catch(e){msg.textContent=e.message;files.replaceChildren()}
}
function tab(n){
 role=n;Array.from(find('groups').children).forEach((el,i)=>{el.hidden=n===2&&i!==4&&i!==5;if(n===2&&i===4)el.open=true});find('short').hidden=n===3;
 host.parentNode.classList.toggle('briefCompact',n!==3);
 ui.querySelectorAll('[data-tab]').forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
 invalidate();if(n===3)window.dispatchEvent(new Event('resize'));
}
const style=document.createElement('style');style.textContent='@layer monitorDetail {#riskmapReportPanel.briefCompact .report-workspace-bottom,#riskmapReportPanel.briefCompact .report-download-toolbar{display:none!important}}';document.head.append(style);
ui.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>tab(+b.dataset.tab));
$('emccReview')?.addEventListener('input',e=>{
 const t=e.target;if(t.tagName!=='TEXTAREA'||!current())return;
 const key=Object.entries({time:'วันและเวลา',state:'สถานการณ์',smoke:'กลุ่มควัน',heat:'รังสี',measure:'ผลตรวจ',model:'ผล ALOHA',action:'ข้อแนะนำ',notice:'ข้อความและพื้นที่'}).find(([,s])=>t.closest('label')?.textContent.startsWith(s))?.[0];
 if(key){fields[key].value=t.value;invalidate()}
});
find('groups').oninput=invalidate;find('approved').onchange=render;
find('clearGeo').onclick=()=>{shapes=[];find('geoFile').value='';find('geoInfo').textContent='';invalidate()};
find('geoFile').onchange=async e=>{
 const file=e.target.files[0],c=current();shapes=[];invalidate();
 try{if(!c||!file||file.size>2000000)throw Error('เลือกเหตุการณ์ก่อนนำเข้าไฟล์ขนาดไม่เกิน 2 MB');
 const zones=parseZones(JSON.parse(await file.text()),c);if(current()!==c||file!==e.target.files[0])return;
 shapes=zones;find('geoInfo').textContent=zones.length+' พื้นที่ · ตรวจแหล่งข้อมูลและผู้กำหนดเขตก่อนใช้งาน';
 }catch(err){find('geoInfo').textContent=err.message}invalidate();
};
find('save').onclick=()=>{
 if(!current()||!fields.reviewer.value.trim()){find('msg').textContent='กรุณาวิเคราะห์เหตุและระบุผู้ตรวจสอบในข้อ 06';return}
 if(changed){if(!confirm('ยืนยันว่าตรวจทานแนวควัน พื้นที่ และผลคาดการณ์กับข้อมูลลมรอบใหม่แล้วหรือไม่'))return;changed=false}
 const v=read();history.unshift(now()+' · '+v.reviewer+' · '+(v.state||'รอยืนยัน')+' · '+getWind(wind).text+' · '+(v.watch||'ยังไม่ระบุพื้นที่'));find('history').textContent=history.join('\n');invalidate()
};
async function refresh(){
 const c=current();if(!c||busy)return;busy=true;find('refresh').disabled=true;
 try{const next=await window.ieatFireAnalysisSources.wind(c.point.lat,c.point.lng,AbortSignal.timeout(12000));
 if(current()!==c)return;
 if(next.time!==wind?.time||next.windDegrees!==wind?.windDegrees||next.windSpeed!==wind?.windSpeed){
 if(next.windDegrees!==wind?.windDegrees||next.windSpeed!==wind?.windSpeed||lastKey!==getWind(next).to)changed=true;
 wind=next;lastKey=getWind(wind).to;invalidate()
 }else find('msg').textContent='ข้อมูลลมรอบเดิม · '+next.time;
 }catch{find('msg').textContent='อัปเดตลมไม่ได้ โปรดตรวจเวลาและแหล่งข้อมูล'}finally{busy=false;find('refresh').disabled=false}
}
find('refresh').onclick=refresh;
setInterval(()=>{if(current()&&lastKey!==getWind(wind).to){lastKey=getWind(wind).to;changed=true;invalidate()}},15000);
setInterval(()=>{if(!panel.hidden&&!document.hidden&&role!==3)refresh()},300000);
window.addEventListener('ieat-coverage-context-updated',sync);
$('riskMapCase')?.addEventListener('change',invalidate);
new MutationObserver(()=>{if(!panel.hidden)sync()}).observe(panel,{attributes:true,attributeFilter:['hidden']});
document.fonts.ready.then(sync);tab(0);sync();
})();
