(()=>{
function init(){
 const $=id=>document.getElementById(id), chem=!!$('chemicalGeoHubHeader');
 const home=$('riskmapOverviewPanel'),report=$('riskmapReportPanel'),mode=$('riskMapCase');
 if(document.documentElement.classList.contains('fire-document-page')||!home||!report||!mode||$('emccReview'))return;
 const style=document.createElement('style');
 style.textContent=`
 .emccBrief{grid-column:1/-1;box-sizing:border-box;width:100%;min-width:0;background:white;color:#20272e;border:1px solid #64717b;border-radius:12px;margin:8px 0;padding:14px;font-size:14px;font-weight:300;line-height:1.65}
 .emccBrief summary,.emccBrief header{cursor:pointer;font-size:16px;font-weight:300}
 .emccBrief .fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:10px;margin:12px 0}
 .emccBrief :is(input,select,textarea,button),#emccRecipient{box-sizing:border-box;width:100%;font:inherit;font-size:14px;color:#222;background:white;border:1px solid #88959e;border-radius:7px;padding:7px}
 .emccBrief button{width:auto;cursor:pointer;background:#0085ad;color:white}
 .emccBrief article{white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;font-weight:300;line-height:1.65;margin:10px 0}
 #emccReview summary{border-left:4px solid ${chem?'#537b35':'#e4002b'};padding-left:10px}
 #emccRecipient{grid-column:1/-1}
 `;document.head.append(style);
 const review=document.createElement('details'),card=document.createElement('div');
 review.id='emccReview';card.id='emccReport';review.className=card.className='emccBrief';
 const options='<option value="field">เจ้าหน้าที่หน้างาน</option><option value="management">ผู้บริหาร</option><option value="public">ประชาชน</option>';
 review.innerHTML='<summary>ประเมินผลกระทบและเหตุร่วม · <span></span></summary><div class="fields"><label>ประเภทเหตุสำหรับสรุป<select id="emccType"><option>'+ (chem?'สารเคมีรั่วไหล':'เพลิงไหม้')+'</option><option>เพลิงไหม้ร่วมกับสารเคมีรั่วไหล</option></select></label></div><article></article>';
 const fields={time:'วันและเวลาเกิดเหตุ',state:'สถานการณ์ล่าสุดและเวลารายงาน',...(chem?{}:{substance:'สารที่เกี่ยวข้อง · CAS / UN / ปริมาณ / สถานะยืนยัน',sds:'เอกสาร SDS / แหล่งอ้างอิง'}),smoke:'กลุ่มควันและทิศทางที่สังเกต',toxic:'การกระจายของสารพิษ',heat:'รังสีความร้อน',blast:'ความเสี่ยงการระเบิด',model:'ผล ALOHA เพิ่มเติม · เกณฑ์ / ระยะ / เวลา / ที่มา',measure:'ผลตรวจจริง · สถานี / ค่า / หน่วย / เวลา',people:'ชุมชน โรงเรียน และกลุ่มเปราะบางที่ตรวจสอบแล้ว',action:'ข้อแนะนำจากผู้บัญชาการเหตุการณ์',notice:'ข้อความและพื้นที่ที่อนุมัติให้แจ้งประชาชน',source:'หน่วยงานผู้ออกประกาศและเวลา'};
 const inputs={};
 for(const [key,title] of Object.entries(fields)){
  const label=document.createElement('label'),el=document.createElement('textarea');
  el.rows=2;el.maxLength=500;el.placeholder='รอยืนยัน';label.append(title,el);review.querySelector('.fields').append(label);inputs[key]=el;
 }
 card.innerHTML='<header>รายงานสรุปตามผู้รับ</header><div class="fields"><label>ผู้รับรายงาน<select>'+options+'</select></label><label>กรณีรายงาน<select>'+mode.innerHTML+'</select></label></div><article></article><button type="button">พิมพ์ / บันทึก PDF เฉพาะฉบับนี้</button>';
 const recipient=document.createElement('select');recipient.id='emccRecipient';recipient.setAttribute('aria-label','ผู้รับข้อความ LINE');recipient.innerHTML=options;
 const modes=$('emergencyModes');if(modes){($('coverageIncidentStatus')||modes).after(review);review.querySelector('label').remove()}else home.prepend(review);report.prepend(card);mode.before(recipient);
 const [audience,kind]=card.querySelectorAll('select'),type=modes?$('coverageIncidentType'):$('emccType');
 const showField=key=>!modes||!(document.documentElement.dataset.emergency==='fire'&&key==='toxic'||document.documentElement.dataset.emergency==='chemical'&&['smoke','heat'].includes(key));
 const base=window.ieatBuildRiskMapMessage;
 let last='';
 function ready(c){return (!modes||c?.incidentType===type.value)&&c?.status==='ready'&&c.id&&c.summary?.id===c.id}
 function gis(c){
  const s=c.summary,w=s.weather||{},p=c.point||s.point,km=Number(c.km??s.km);
  const places=[...(c.analysisPlaces||[]),...(s.support||[])].filter(a=>a.intersection||(a.distance!=null&&Number(a.distance)<=km));
  const lines=['รัศมีค้นหา '+km+' กม. เป็นขอบเขตคัดกรอง ไม่ใช่เขตอันตรายหรือเขตปลอดภัย'];
  for(const [label,re] of [['โรงงาน',/โรงงาน|กิจการ|business|factory/i],['ชุมชน',/ชุมชน|community/i],['สถานศึกษา',/สถานศึกษา|โรงเรียน|school/i],['โรงพยาบาล',/โรงพยาบาล|hospital/i],['e-Monitoring',/aqm|wqm|cem|wtms|monitoring|ตรวจวัด/i]]){
   const names=[...new Set(places.filter(a=>re.test(a.category||a.type)).sort((a,b)=>a.distance-b.distance).map(a=>a.name).filter(Boolean))];
   lines.push(label+' · '+(names.length?names.length+' ชื่อในข้อมูลแผนที่ เช่น '+names.slice(0,3).join(', '):'ยังไม่มีรายการในชุดสรุป'));
  }
  if(w.time)lines.push([w.description,w.temperature!=null?w.temperature+' °C':'',w.humidity!=null?'ความชื้น '+w.humidity+'%':'',w.time].filter(Boolean).join(' · '));
  const wind=w.windDegrees!=null?w:c.windReading;
  if(!wind?.time||!Number.isFinite(wind.windDegrees)||!(wind.windSpeed>0)||!Number.isFinite(p?.lat)||!Number.isFinite(p.lng))return lines.concat('ข้อมูลลมหรือพิกัดไม่ครบ หรือลมสงบ จึงงดคัดกรองแนวลม');
  const to=(wind.windDegrees+180)%360;
  lines.push('ลมจาก '+wind.windDegrees+'° ไปทาง '+to+'° · '+wind.windSpeed+' กม./ชม. · '+wind.time);
  const near=places.filter(a=>{
   if(![a.lat,a.lng].every(Number.isFinite)||a.intersection||!(a.distance>0))return false;
   const b=Math.atan2((a.lng-p.lng)*Math.cos(p.lat*Math.PI/180),a.lat-p.lat)*180/Math.PI;
   return Math.abs((b-to+540)%360-180)<=30;
  }).sort((a,b)=>a.distance-b.distance);
  lines.push('จุดตามแนวลม ±30° (คัดกรองเชิงมุมเท่านั้น ไม่ใช่แบบจำลองควันหรือสารพิษ)\n'+(near.slice(0,10).map(a=>'• '+a.name+' · '+Number(a.distance).toFixed(2)+' กม.').join('\n')||'ไม่มีจุดที่คัดได้จากพิกัดที่มี'));
  return lines;
 }
 function build(c,k,role){
  if(!ready(c)||!['actual','drill'].includes(k))return '';
  const v=Object.fromEntries(Object.entries(inputs).map(([key,i])=>[key,i.value.trim()]));
  const drill=k==='drill'?'[ซ้อมแผนเท่านั้น] ':'';
  if(role==='public')return v.notice&&v.source?[drill+'ประกาศ'+type.value,v.notice,'ที่มา '+v.source,'โปรดติดตามประกาศและปฏิบัติตามคำแนะนำของเจ้าหน้าที่ในพื้นที่',drill].filter(Boolean).join('\n'):'';
  const s=c.summary,info=c.chemicalInitial||{},lines=[drill+type.value+' · '+(role==='field'?'เจ้าหน้าที่หน้างาน':'ผู้บริหาร'),[c.company||s.company,s.estate].filter(Boolean).join(' · ')];
  for(const key of ['time','state','substance','sds','smoke','toxic','heat','blast','people','measure','model','action'])if(inputs[key]&&showField(key))lines.push(fields[key]+' · '+(v[key]||'รอยืนยัน'));
  if(chem&&document.documentElement.dataset.emergency!=='fire')lines.push('สารที่แจ้ง · '+(info.name||'รอยืนยัน')+' · '+(info.confidence||'ไม่ระบุสถานะ'));
  lines.push(...gis(c));
  if(chem&&document.documentElement.dataset.emergency!=='fire')lines.push(...(window.ieatChemicalAloha?.getReportLines?.()||['ยังไม่มีผล ALOHA']));
  if(role==='field')lines.push('ตรวจสอบข้อมูลลม ผลตรวจภาคสนาม และ SDS กับผู้บัญชาการเหตุการณ์ก่อนใช้ข้อมูล',(base?.(c,k)||'').split('ข้อมูลสารที่ได้รับแจ้ง:')[0]);
  return lines.join('\n');
 }
 window.ieatBuildRiskMapMessage=(c,k)=>build(c,k,recipient.value);
 function draw(){
  const c=window.ieatCoverageReport;
  const position=c?.point||c?.summary?.point;
  const key=c?.id&&position&&JSON.stringify([position.lat,position.lng,c.company]);
  if(key&&last&&last!==key){Object.values(inputs).forEach(i=>i.value='');if(!modes)type.selectedIndex=0}
  if(key)last=key;
  if(modes)for(const [k,i] of Object.entries(inputs))i.parentElement.hidden=!showField(k);
  review.querySelector('span').textContent=type.value;
  const wait='โปรดวิเคราะห์พื้นที่และรอข้อมูลพร้อมก่อนจัดทำรายงาน';
  review.querySelector('article').textContent=ready(c)?gis(c).join('\n'):wait;
  audience.value=recipient.value;kind.value=mode.value;
  const msg=build(c,mode.value,recipient.value);
  const reason=ready(c)?'กรอกข้อความที่อนุมัติและหน่วยงานพร้อมเวลาในหน้าวิเคราะห์ก่อน':' '+wait;
  card.querySelector('article').textContent=msg||reason;
  card.querySelector('button').disabled=!msg;
  $('riskMapLineText').value=msg;$('riskMapLineCopy').disabled=!msg;
  $('riskMapLineStatus').textContent=msg?'ตรวจสอบข้อมูลและผู้รับก่อนคัดลอก':reason;
 }
 const reset=document.createElement('button');reset.type='button';reset.textContent='ล้างข้อมูลที่กรอกเพิ่มเติม';
 reset.onclick=()=>{if(confirm('ล้างข้อมูลเพิ่มเติมทั้งหมดในส่วนนี้หรือไม่')){Object.values(inputs).forEach(i=>i.value='');if(!modes)type.selectedIndex=0;draw()}};
 review.append(reset);
 window.addEventListener('emcc-mode-changed',()=>{for(const key of ['notice','source','model','action'])inputs[key].value='';draw()});
 review.oninput=recipient.onchange=draw;
 audience.onchange=()=>{recipient.value=audience.value;draw()};
 kind.onchange=()=>{mode.value=kind.value;mode.dispatchEvent(new Event('change'))};
 mode.addEventListener('change',draw);
 window.ieatUpdateRiskMapCase=draw;
 window.addEventListener('ieat-coverage-context-updated',draw);
 new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-fire-workspace-tab','data-chemical-workspace-tab']});
 $('riskMapLineCopy').onclick=async()=>{
  draw();const out=$('riskMapLineText');if(!out.value)return;
  try{await navigator.clipboard.writeText(out.value);$('riskMapLineStatus').textContent='คัดลอกแล้ว'}catch{out.focus();out.select();$('riskMapLineStatus').textContent='กด Ctrl+C เพื่อคัดลอก'}
 };
 card.querySelector('button').onclick=()=>{
  draw();if(!ready(window.ieatCoverageReport)||card.querySelector('button').disabled)return;
  const win=window.open('','_blank');if(!win)return;
  win.opener=null;win.document.title='EMCC · '+audience.selectedOptions[0].text;
  const fonts=document.querySelector('link[href*="Noto+Sans+Thai+Looped"]');
  if(fonts)win.document.head.append(fonts.cloneNode(true));
  win.document.body.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;font:400 13px/1.35 "Noto Sans Thai Looped","Nunito Sans",Sarabun,sans-serif;color:#333;margin:24px';
  win.document.body.textContent=card.querySelector('article').textContent;win.document.fonts.ready.then(()=>win.print());
 };
 draw();
}
if(document.readyState==='complete')init();else window.addEventListener('load',init,{once:true});
})();