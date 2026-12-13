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
 const factoryTitle='รายชื่อโรงงานในรัศมีจุดเกิดเหตุ';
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

 function dataTable(headers,className){
  const t=node('table',undefined,'support-complete-table '+className),head=node('thead'),tr=node('tr'),body=node('tbody');
  headers.forEach(label=>tr.append(node('th',label)));
  head.append(tr);t.append(head,body);return t;
 }
 function analysisDistance(value){
  const n=Number(value);
  return Number.isFinite(n)?n.toFixed(2)+' กม.':'—';
 }
 function normalizeAnalysisRows(summary){
  return Array.isArray(summary?.analysisPlaces)?summary.analysisPlaces:[];
 }
 function normalizeSearchRows(summary){
  const groups=Array.isArray(summary?.analysisSearchRows)?summary.analysisSearchRows:[];
  return groups.flatMap(group=>{
   const title=String(group?.title||'ชั้นข้อมูลไม่ระบุ');
   if(group?.failed)return [{title,item:'ไม่สามารถเชื่อมต่อแหล่งข้อมูลได้',status:'โหลดไม่สำเร็จ'}];
   const items=Array.isArray(group?.items)?group.items:[];
   if(!items.length)return [{title,item:'ไม่พบรายการในรัศมีที่ค้นหา',status:'ไม่พบข้อมูล'}];
   return items.map(item=>({
    title,
    item:typeof item==='string'?item:String(item?.name||item?.title||'รายการข้อมูล'),
    status:group?.truncated?'ผลลัพธ์อาจถูกจำกัดตามจำนวนที่แหล่งข้อมูลส่งกลับ':'พบข้อมูล'
   }));
  });
 }
 function previewTable(headers,rows,empty){
  const t=dataTable(headers,'analysis-preview-table'),body=t.querySelector('tbody');
  if(rows.length)rows.forEach(values=>{
   const tr=node('tr');values.forEach(value=>tr.append(node('td',value)));body.append(tr);
  });
  else{
   const tr=node('tr'),td=node('td',empty);td.colSpan=headers.length;tr.append(td);body.append(tr);
  }
  return t;
 }
 window.dssRenderAnalysisPreview=summary=>{
  const wrap=document.querySelector('.report-wrap');if(!wrap)return;
  let host=document.getElementById('dssAnalysisAppendixPreview');
  if(!host){host=node('section');host.id='dssAnalysisAppendixPreview';host.className='dss-analysis-preview';}
  host.replaceChildren();
  const title=node('h1','ผลการวิเคราะห์พื้นที่และข้อมูลสนับสนุนจาก GIS');
  const meta=node('p',(summary?.company||'ไม่ระบุสถานประกอบการ')+' · รัศมี '+Number(summary?.km||0)+' กม. · จัดทำ '+(summary?.generatedAt||'ไม่ระบุเวลา'),'dss-analysis-preview-meta');
  const layerRows=normalizeAnalysisRows(summary);
  const searchRows=normalizeSearchRows(summary);
  const layerSection=node('section',undefined,'dss-analysis-preview-section');
  layerSection.append(node('h2','1. รายการจากชั้นข้อมูล GIS ในพื้นที่วิเคราะห์'));
  layerSection.append(node('p','แสดงรายการที่ตรวจพบจากชั้นข้อมูลซึ่งนำมาวิเคราะห์รอบจุดเกิดเหตุ โดยแยกประเภท แหล่งข้อมูล และความสัมพันธ์กับรัศมีค้นหา','dss-analysis-preview-note'));
  layerSection.append(previewTable(['ลำดับ','ประเภทข้อมูล','ชื่อสถานที่ / รายการ','ระยะทาง','ความสัมพันธ์กับรัศมี','แหล่งข้อมูล'],
   layerRows.map((row,index)=>[
    index+1,row.category||'ไม่ระบุประเภท',row.name||'ไม่ระบุชื่อ',analysisDistance(row.distance),
    row.intersection?'ขอบเขตตัดกับรัศมีค้นหา':'ตำแหน่งอยู่ภายในรัศมีค้นหา',
    row.source||'ไม่ระบุแหล่งข้อมูล'
   ]),'ไม่พบรายการจากชั้นข้อมูล GIS ในรัศมีที่กำหนด'));
  const searchSection=node('section',undefined,'dss-analysis-preview-section');
  searchSection.append(node('h2','2. ผลการค้นหาข้อมูลสนับสนุนจากแหล่งข้อมูล'));
  searchSection.append(node('p','ผลการค้นหาจากแหล่งข้อมูลที่เชื่อมต่อกับหน้า Fire Analysis พร้อมสถานะการโหลดข้อมูล','dss-analysis-preview-note'));
  searchSection.append(previewTable(['ลำดับ','ชั้นข้อมูล / แหล่งข้อมูล','รายการที่พบ','สถานะ'],
   searchRows.map((row,index)=>[index+1,row.title,row.item,row.status]),
   'ไม่มีผลการค้นหาจากแหล่งข้อมูลสนับสนุน'));
  host.append(title,meta,layerSection,searchSection);
  const pageThree=document.getElementById('dssPageThree');
  if(pageThree?.parentElement===wrap)pageThree.after(host);
  else wrap.append(host);
 };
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
  preview.setAttribute('aria-label','สถานี e-Monitoring และรายชื่อโรงงานในรัศมีจุดเกิดเหตุ');
  paginateFactoryReport(data).forEach((page,index)=>{
   page.classList.remove('dss-support-appendix');
   page.querySelector('.dss-page-footer').textContent='แหล่งข้อมูล: กนอ. · ระยะทางเส้นตรง | หน้า '+(index+4);
   preview.append(page);
  });
  if(previous)previous.replaceWith(preview);
  else pageThree.before(preview);
  preview.prepend(pageThree);
 };
 window.dssBuildSupportAppendix=factoryData=>{
  const data=window.dssSupportReportData;
  const summary=window.dssGetIncidentSummary?.()||{};
  const analysisPlaces=normalizeAnalysisRows(summary);
  const analysisSearchRows=normalizeSearchRows(summary);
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
   if(summary.id&&Array.isArray(summary.analysisPlaces)){
    addPages('analysis','รายการจากชั้นข้อมูล GIS ในพื้นที่วิเคราะห์',analysisPlaces,
     ()=>dataTable(['ลำดับ','ประเภทข้อมูล','ชื่อสถานที่ / รายการ','ระยะทาง','ความสัมพันธ์กับรัศมี','แหล่งข้อมูล'],'analysis-layer-table'),
     (row,index)=>{
      const tr=node('tr');
      [index+1,row.category||'ไม่ระบุประเภท',row.name||'ไม่ระบุชื่อ',analysisDistance(row.distance),
       row.intersection?'ขอบเขตตัดกับรัศมีค้นหา':'ตำแหน่งอยู่ภายในรัศมีค้นหา',row.source||'ไม่ระบุแหล่งข้อมูล']
       .forEach(value=>tr.append(node('td',value)));
      return tr;
     },
     ()=>node('p',(summary.company||'')+' · รัศมี '+Number(summary.km||0)+' กม. · '+analysisPlaces.length+' รายการ','support-appendix-meta'),
     'ไม่พบรายการจากชั้นข้อมูล GIS ในรัศมีที่กำหนด',6);
   }
   if(summary.id&&Array.isArray(summary.analysisSearchRows)){
    addPages('analysis-search','ผลการค้นหาข้อมูลสนับสนุนจากหน้า Fire Analysis',analysisSearchRows,
     ()=>dataTable(['ลำดับ','ชั้นข้อมูล / แหล่งข้อมูล','รายการที่พบ','สถานะ'],'analysis-search-table'),
     (row,index)=>{
      const tr=node('tr');
      [index+1,row.title,row.item,row.status].forEach(value=>tr.append(node('td',value)));
      return tr;
     },
     ()=>node('p',(summary.company||'')+' · รัศมี '+Number(summary.km||0)+' กม. · '+analysisSearchRows.length+' รายการ','support-appendix-meta'),
     'ไม่มีผลการค้นหาจากแหล่งข้อมูลสนับสนุน',4);
   }
   addPages('support','ภาคผนวกข้อมูลสนับสนุนทั้งหมด',rows,table,rowOf,()=>{
    const notes=data.failures?.length?' · บางแหล่งข้อมูลเชื่อมต่อไม่สำเร็จ':'';
    return node('p',(data.company||'')+' · รัศมี '+data.radius+' กม. · '+rows.length+' รายการ'+notes,'support-appendix-meta');
   },emptyText(data),5);
   const total=3+pages.length;
   const sourceLabels={factories:'กนอ. · ทะเบียนโรงงาน',analysis:'ArcGIS · ชั้นข้อมูล GIS', 'analysis-search':'DSS · แหล่งข้อมูลสนับสนุน',support:'DSS · หน่วยงานสนับสนุน'};
   pages.forEach((page,index)=>{
    const sourceLabel=sourceLabels[page.dataset.reportKind]||'DSS · GIS';
    page.querySelector('.dss-page-footer').textContent='แหล่งข้อมูล: '+sourceLabel+' | '+(summary.generatedAt||'')+' | หน้า '+(index+4)+' / '+total;
   });
   return pages;
  }finally{stage.remove();}
 };
})();
