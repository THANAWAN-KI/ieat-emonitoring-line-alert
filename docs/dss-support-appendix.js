/* Complete support records for interactive review and paginated A4 appendix exports. */
(() => {
 'use strict';
 // Fire report already carries incident details on the main page; do not duplicate them in an appendix.
 const omitIncidentPage=()=>{const p=new URLSearchParams(location.search);return (p.get('incidentType')||p.get('hazard'))==='fire';};
 const labels={fire:'ดับเพลิง',hospital:'โรงพยาบาล',hydrant:'หัวจ่ายน้ำ',police:'ตำรวจ',community:'ชุมชน',cctv:'CCTV'};
 const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=String(text);if(cls)n.className=cls;return n;};
 const phone=value=>{const text=String(value||'').trim();return !text||/^[-—]|ไม่มีข้อมูล|ไม่พบข้อมูล|^null$|^undefined$/i.test(text)?'ไม่พบข้อมูล':text;};
 const distance=value=>Number(value)<1000?Math.round(Number(value))+' เมตร':(Number(value)/1000).toFixed(2)+' กม.';
 function rowsOf(data){return (data?.rows||[]).filter(row=>labels[row.sourceId]&&Number.isFinite(Number(row.distance))&&Number(row.distance)<=Number(data.radius)*1000).sort((a,b)=>Number(a.distance)-Number(b.distance));}
 function rowOf(row,index){const tr=node('tr');[index+1,labels[row.sourceId],row.name||'ไม่ระบุชื่อ',distance(row.distance),phone(row.phone)].forEach(value=>tr.append(node('td',value)));return tr;}
 function table(){const t=node('table',undefined,'support-complete-table'),head=node('thead'),r=node('tr');['ลำดับ','ประเภท','ชื่อสถานที่','ระยะทางเส้นตรง','เบอร์ติดต่อ'].forEach(title=>{const th=node('th',title);th.scope='col';r.append(th)});head.append(r);t.append(head,node('tbody'));return t;}
 const emptyText=data=>data?.unselected?'ค้นหาโรงงานเพื่อดูข้อมูลสนับสนุน':data?.loading?'กำลังค้นหาข้อมูลสนับสนุน…':data?.failures?.length?'บางแหล่งข้อมูลเชื่อมต่อไม่สำเร็จ จึงยังยืนยันรายการทั้งหมดไม่ได้':'ไม่พบจุดสนับสนุนในรัศมีที่เลือกจากข้อมูลที่โหลดสำเร็จ';
 let dialog;
 function ensureDialog(){
  if(dialog)return dialog;
  dialog=node('dialog');dialog.id='supportAllDialog';dialog.setAttribute('aria-labelledby','supportAllDialogTitle');dialog.setAttribute('data-export-exclude','');
  const bar=node('div',undefined,'support-dialog-bar'),title=node('h2','ข้อมูลสนับสนุนทั้งหมด');title.id='supportAllDialogTitle';
  const close=node('button','ปิด');close.type='button';close.onclick=()=>dialog.close();bar.append(title,close);
  const summary=node('p');summary.id='supportAllDialogSummary';const scroll=node('div',undefined,'support-dialog-scroll');scroll.id='supportAllDialogContent';
  dialog.append(bar,summary,scroll);document.body.append(dialog);return dialog;
 }
 window.dssUpdateSupportDialog=data=>{
  if(!dialog)return;
  const rows=rowsOf(data),t=table(),body=t.querySelector('tbody');rows.forEach((row,i)=>body.append(rowOf(row,i)));
  if(!rows.length){const tr=node('tr'),td=node('td',emptyText(data));td.colSpan=5;tr.append(td);body.append(tr);}
  dialog.querySelector('#supportAllDialogSummary').textContent=(data?.company||'')+' · รัศมี '+Number(data?.radius||0)+' กม. · '+rows.length+' รายการ';
  dialog.querySelector('#supportAllDialogContent').replaceChildren(t);
  if(data?.failures?.length)dialog.querySelector('#supportAllDialogContent').append(node('p','บางแหล่งข้อมูลเชื่อมต่อไม่สำเร็จ','support-source-note'));
 };
 window.dssOpenAllSupport=()=>{const d=ensureDialog();window.dssUpdateSupportDialog(window.dssSupportReportData);if(!d.open)d.showModal();};
 const factoryTitle='รายละเอียดรายชื่อโรงงานในรัศมีจุดเกิดเหตุ';
 const factoryDistance=new Intl.NumberFormat('th-TH',{minimumFractionDigits:2,maximumFractionDigits:2});
 function factoryTable(){
  const t=node('table',undefined,'support-complete-table dss-factory-table'),head=node('thead'),tr=node('tr');
  t.setAttribute('aria-label',factoryTitle);
  ['ลำดับ','โรงงาน / ผู้ประกอบการ','เลขทะเบียน','ระยะห่าง'].forEach(title=>{
   const th=node('th',title);th.scope='col';tr.append(th);
  });
  head.append(tr);t.append(head,node('tbody'));return t;
 }
 function factoryRow(row,index){
  const tr=node('tr'),company=node('td'),registry=node('td');
  company.append(node('strong',row.name));
  registry.append(node('div','ใหม่ '+(row.registration||'—')),node('div','เดิม '+(row.previousRegistration||'—')));
  tr.append(node('td',index+1),company,registry,node('td',factoryDistance.format(row.distance)+' กม.'));
  return tr;
 }
 function appendEmpty(body,text,columns){
  const tr=node('tr'),td=node('td',text);td.colSpan=columns;tr.append(td);body.append(tr);
 }

 function factoryPage(data){
  const page=node('section',undefined,'dss-factory-page dss-support-appendix');
  const header=document.querySelector('#dssPageTwo .p2-header')?.cloneNode(true)||node('header');
  header.className='support-appendix-header';
  header.querySelectorAll('[id]').forEach(item=>item.removeAttribute('id'));
  const title=header.querySelector('h1');
  if(title)title.textContent=factoryTitle;
  else header.append(node('h1',factoryTitle));
  const facts=node('div',undefined,'dss-factory-facts');
  for(const [label,value] of [['รัศมีค้นหา',data.km+' กม.'],['ผลค้นหา',data.failed?'โหลดทะเบียนโรงงานไม่สำเร็จ':data.rows.length+' รายการ']]){
   const fact=node('div');fact.append(node('div',label),node('strong',value));facts.append(fact);
  }
  const list=node('div',undefined,'dss-factory-list'), table=factoryTable();
  list.append(table);
  const footer=node('div',undefined,'dss-page-footer');
  page.append(header,node('div',data.company,'dss-factory-incident'),facts,
   node('h2','รายชื่อผู้ประกอบการและเลขทะเบียน'),
   node('p','เรียงจากใกล้สุด · ระยะเส้นตรงถึงขอบแปลง (0.00 กม. เมื่ออยู่ในแปลง) · — คือไม่มีข้อมูล','dss-factory-note'),
   list,footer);
  const body=table.querySelector('tbody');
  if(!data.rows.length)appendEmpty(body,data.failed?'โหลดทะเบียนโรงงานไม่สำเร็จ':'ไม่พบโรงงานในรัศมีที่เลือก',4);
  return {page,body,footer};
 }
 function paginateFactoryReport(data){
  const stage=node('div'),pages=[];
  stage.style.cssText='position:absolute;left:-100000px;top:0;width:1050px;pointer-events:none';
  document.body.append(stage);
  function addPage(){
   const layout=factoryPage(data);
   layout.page.dataset.reportKind='factories';
   layout.footer.textContent='แหล่งข้อมูล: กนอ. · ระยะทางเส้นตรง | หน้า 999 / 999';
   stage.append(layout.page);pages.push(layout.page);
   return layout;
  }
  try{
   let layout=addPage();
   data.rows.forEach((row,index)=>{
    const record=factoryRow(row,index);
    layout.body.append(record);
    if(layout.page.scrollHeight<=1485)return;
    record.remove();
    if(!layout.body.children.length)throw Error('รายการโรงงานยาวเกินหน้า A4');
    layout=addPage();layout.body.append(record);
    if(layout.page.scrollHeight>1485)throw Error('รายการโรงงานยาวเกินหน้า A4');
   });
   return pages;
  }finally{stage.remove();}
 }
 window.dssRenderFactoryReport=data=>{
  const previous=document.getElementById('dssFactoryReportPreview');
  const pageThree=document.getElementById('dssPageThree');
  if(!pageThree)return;
  if(!data){
   if(previous)previous.replaceWith(pageThree);
   return;
  }
  const preview=node('section');
  preview.id='dssFactoryReportPreview';
  preview.setAttribute('aria-label','รายละเอียดรายชื่อโรงงานในรัศมีจุดเกิดเหตุ');
  paginateFactoryReport(data).forEach((page,index)=>{
   page.classList.remove('dss-support-appendix');
   page.querySelector('.dss-page-footer').textContent='แหล่งข้อมูล: กนอ. · ระยะทางเส้นตรง | หน้า '+(index+4);
   preview.append(page);
  });
  if(previous)previous.replaceWith(preview);
  else pageThree.before(preview);
  preview.prepend(pageThree);
 };
 function incidentRows(summary){
  if(parent===window||!document.documentElement.classList.contains('dss-embedded-report'))return [];
  const c=parent.ieatCoverageReport;
  if(!c?.id||c.id!==summary.id||c.status!=='ready')return [];
  const p=summary.point,w=summary.weather||{};
  const rows=[['สถานประกอบการ',summary.company],['เลขทะเบียนโรงงาน',summary.registration],['นิคมฯ / ที่อยู่',[summary.estate,summary.address].filter(Boolean).join(' · ')],['ประเภทเหตุ',summary.incidentType],['พิกัด (ละติจูด, ลองจิจูด)',p&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)?p.lat.toFixed(6)+', '+p.lng.toFixed(6):''],['รัศมีคัดกรอง',summary.km+' กม. · ใช้ค้นหาข้อมูลรอบจุดเกิดเหตุ ไม่ใช่ขอบเขตความปลอดภัย']];
  if(/สารเคมี/.test(summary.incidentType))rows.push(['สารที่ได้รับแจ้ง',[summary.chemical,summary.chemicalCAS&&'CAS '+summary.chemicalCAS,summary.chemicalUN&&'UN '+summary.chemicalUN].filter(Boolean).join(' · ')]);
  const has=v=>v!=null&&String(v).trim()!=='';
  rows.push(['สภาพอากาศ',[w.description,has(w.temperature)&&w.temperature+' °C',has(w.humidity)&&'ความชื้น '+w.humidity+'%',w.time].filter(Boolean).join(' · ')],
   ['ลม',[has(w.windDegrees)&&'จาก '+w.windDegrees+'°',has(w.windSpeed)&&w.windSpeed+' กม./ชม.',w.time].filter(Boolean).join(' · ')]);
  const review=parent.document.getElementById('emccReview');
  for(const input of review?.querySelectorAll('label:not([hidden]) textarea')||[]){
   const name=input.closest('label').firstChild.textContent.trim(),value=input.value.trim();
   if(value||/เวลาเกิดเหตุ|สถานการณ์ล่าสุด|ผลตรวจจริง|ผู้บัญชาการ/.test(name))rows.push([name,value]);
  }
  for(const line of (review?.querySelector('article')?.textContent||'').split('\n')){
   if(/^(โรงงาน|ชุมชน|สถานศึกษา|โรงพยาบาล|e-Monitoring) · /.test(line)){
    const [name,...parts]=line.split(' · ');rows.push([name,parts.join(' · ')]);
   }
  }
  return rows.map(([name,value])=>[name,has(value)?String(value):'รอยืนยันข้อมูล']);
 }
 function incidentTable(){
  const t=node('table',undefined,'incident-detail-table');
  const tr=t.createTHead().insertRow();
  tr.append(node('th','รายการ'),node('th','ข้อมูลประกอบการรายงาน'));t.createTBody();return t;
 }
 function incidentRow([name,value]){
  const tr=node('tr');tr.append(node('td',name),node('td',value));return tr;
 }
 window.dssReviewIncident=function(){
  document.getElementById('incidentDetailPreview')?.remove();
  if(omitIncidentPage())return;
  const summary=window.dssGetIncidentSummary?.()||{},rows=incidentRows(summary);
  const wrap=document.querySelector('.report-wrap');
  if(!wrap||!rows.length)return;
  const page=node('section');page.id='incidentDetailPreview';
  const t=incidentTable();rows.forEach(r=>t.tBodies[0].append(incidentRow(r)));
  page.append(node('h2','สรุปเหตุการณ์และข้อมูลจากพื้นที่'),t);wrap.append(page);
 };
 window.dssBuildSupportAppendix=factoryData=>{
  const data=window.dssSupportReportData;
  const summary=window.dssGetIncidentSummary?.()||{};
  if(!data||data.unselected||data.loading)throw Error('ข้อมูลสนับสนุนยังไม่พร้อมสำหรับภาคผนวก');
  const rows=rowsOf(data),stage=node('div');
  stage.style.cssText='position:absolute;left:-100000px;top:0;width:1050px;pointer-events:none';
  document.body.append(stage);
  const pages=[];
  const source=document.querySelector('#dssPageThree .p2-header')||document.querySelector('#dssPageTwo .p2-header');
  function addPages(kind,title,records,buildTable,buildRow,buildMeta,empty,columns){
   function addPage(){
    const page=node('section',undefined,'dss-support-appendix');
    page.dataset.reportKind=kind;
    const header=source?.cloneNode(true)||node('header');header.className='support-appendix-header';
    header.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
    let heading=header.querySelector('h1');
    if(!heading){heading=node('h1');header.append(heading);}
    heading.textContent=title;
    const t=buildTable(),footer=node('div',undefined,'dss-page-footer');
    page.append(header,buildMeta());
    page.append(t,footer);
    stage.append(page);pages.push(page);return page;
   }
   let page=addPage(),body=page.querySelector('tbody');
   if(!records.length)appendEmpty(body,empty,columns);
   records.forEach((row,index)=>{
    const tr=buildRow(row,index);body.append(tr);
    if(page.scrollHeight>1485){
     tr.remove();
     if(!body.children.length)throw Error('รายการหนึ่งยาวเกินหน้า A4');
     page=addPage();body=page.querySelector('tbody');body.append(tr);
     if(page.scrollHeight>1485)throw Error('รายการหนึ่งยาวเกินหน้า A4');
    }
   });
  }
  try{
   if(factoryData)pages.push(...paginateFactoryReport(factoryData));
   addPages('support','ภาคผนวกข้อมูลสนับสนุนทั้งหมด',rows,table,rowOf,()=>{
    const notes=data.failures?.length?' · บางแหล่งข้อมูลเชื่อมต่อไม่สำเร็จ':'';
    return node('p',(data.company||'')+' · รัศมี '+data.radius+' กม. · '+rows.length+' รายการ'+notes,'support-appendix-meta');
   },emptyText(data),5);
   const details=omitIncidentPage()?[]:incidentRows(summary);
   if(details.length)addPages('incident','สรุปเหตุการณ์และข้อมูลจากพื้นที่',details,incidentTable,incidentRow,()=>node('p',[summary.company,summary.generatedAt].filter(Boolean).join(' · '),'support-appendix-meta'),'',2);
   const total=3+pages.length;
   const sourceLabels={incident:'EMCC · ข้อมูลรับแจ้งและ GIS',factories:'กนอ. · ทะเบียนโรงงาน',support:'DSS · หน่วยงานสนับสนุน'};
   pages.forEach((page,index)=>{
    const sourceLabel=sourceLabels[page.dataset.reportKind]||'DSS · GIS';
    page.querySelector('.dss-page-footer').textContent='แหล่งข้อมูล: '+sourceLabel+' | '+(summary.generatedAt||'')+' | หน้า '+(index+4)+' / '+total;
   });
   return pages;
  }finally{stage.remove();}
 };
})();
