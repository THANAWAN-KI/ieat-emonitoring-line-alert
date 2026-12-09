/* Complete support records for interactive review and paginated A4 appendix exports. */
(() => {
 'use strict';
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
 const factoryTitles=['ลำดับ','โรงงาน / ผู้ประกอบการ','เลขทะเบียนใหม่','เลขทะเบียนเดิม','นิคมอุตสาหกรรม','ระยะห่าง'];
 const factoryDistance=new Intl.NumberFormat('th-TH',{minimumFractionDigits:2,maximumFractionDigits:2});
 function factoryTable(){
  const t=node('table',undefined,'support-complete-table dss-factory-table'),head=node('thead'),tr=node('tr');
  factoryTitles.forEach(title=>{const th=node('th',title);th.scope='col';tr.append(th);});
  head.append(tr);t.append(head,node('tbody'));return t;
 }
 function factoryRow(row,index){
  const tr=node('tr');
  [index+1,row.name,row.registration||'—',row.previousRegistration||'—',row.estate||'—',factoryDistance.format(row.distance)+' กม.']
    .forEach(value=>tr.append(node('td',value)));
  return tr;
 }
 function factoryMeta(data){
  const count=data.failed?'โหลดทะเบียนโรงงานไม่สำเร็จ':data.rows.length+' รายการ';
  return node('p',data.company+' · รัศมี '+data.km+' กม. · '+count,'support-appendix-meta');
 }
 function factoryMethod(){
  return node('p','เรียงจากใกล้ที่สุด · ระยะเส้นตรงถึงขอบแปลงที่ใกล้ที่สุด (0.00 กม. เมื่อจุดเกิดเหตุอยู่ในแปลง) · — หมายถึงไม่มีข้อมูลในทะเบียน');
 }
 function appendEmpty(body,text,columns){
  const tr=node('tr'),td=node('td',text);td.colSpan=columns;tr.append(td);body.append(tr);
 }
 window.dssRenderFactoryReport=data=>{
  document.getElementById('dssFactoryReportPreview')?.remove();
  if(!data)return;
  const page=node('section');page.id='dssFactoryReportPreview';
  const title=node('h2','รายชื่อโรงงานในรัศมีจุดเกิดเหตุ');
  const wrap=node('div',undefined,'dss-factory-preview-scroll');
  wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label',title.textContent);
  const t=factoryTable(),body=t.querySelector('tbody');
  data.rows.forEach((row,i)=>body.append(factoryRow(row,i)));
  if(!data.rows.length)appendEmpty(body,data.failed?'โหลดทะเบียนโรงงานไม่สำเร็จ':'ไม่พบโรงงานในรัศมีที่เลือก',factoryTitles.length);
  wrap.append(t);
  page.append(title,factoryMeta(data),factoryMethod(),wrap);
  document.getElementById('dssPageThree')?.after(page);
 };
 window.dssBuildSupportAppendix=factoryData=>{
  const data=window.dssSupportReportData;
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
    if(kind==='factories')page.append(factoryMethod());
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
   if(factoryData)addPages('factories','รายชื่อโรงงานในรัศมีจุดเกิดเหตุ',factoryData.rows,factoryTable,factoryRow,
    ()=>factoryMeta(factoryData),factoryData.failed?'โหลดทะเบียนโรงงานไม่สำเร็จ':'ไม่พบโรงงานในรัศมีที่เลือก',factoryTitles.length);
   addPages('support','ภาคผนวกข้อมูลสนับสนุนทั้งหมด',rows,table,rowOf,()=>{
    const notes=data.failures?.length?' · บางแหล่งข้อมูลเชื่อมต่อไม่สำเร็จ':'';
    return node('p',(data.company||'')+' · รัศมี '+data.radius+' กม. · '+rows.length+' รายการ'+notes,'support-appendix-meta');
   },emptyText(data),5);
   const total=3+pages.length;
   pages.forEach((page,index)=>{
    page.querySelector('.dss-page-footer').textContent='แหล่งข้อมูล: กนอ. · ระยะทางเส้นตรง | หน้า '+(index+4)+' / '+total;
   });
   return pages;
  }finally{stage.remove();}
 };
})();
