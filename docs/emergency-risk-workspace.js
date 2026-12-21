(() => {
  'use strict';
  if (!document.documentElement.classList.contains('emcc-emergency-risk-workspace')) return;
  const get=id=>document.getElementById(id);
  const host=get('riskWorkspaceSidebar'), main=get('riskWorkspace'), api=window.emccEmergencyRisk;
  if(!host||!main||!api)return;
  const section=(id,title)=>{const node=document.createElement('section');node.className='rws-section';node.id=id;const h=document.createElement('h2');h.className='rws-section-heading';h.textContent=title;const content=document.createElement('div');content.className='rws-content';node.append(h,content);return {node,h,content};};
  const search=get('rwsSearch'), nativeResults=get('rwsResults'), support=get('rwsSupport'), contacts=get('rwsContacts'), factories=get('rwsRadiusFactories');
  const nearby=section('eaRiskNearby','ข้อมูลรอบจุดเกิดเหตุ'), report=section('riskmapReportPanel','รายงานเหตุไฟไหม้'), line=section('eaRiskLine','ข้อความสำหรับส่งทาง LINE');
  const tabs=document.createElement('nav');tabs.className='ea-risk-tabs';tabs.setAttribute('aria-label','งานวิเคราะห์เหตุ');
  const tabsData=[['analysis','วิเคราะห์'],['nearby','ข้อมูลรอบจุดเกิดเหตุ'],['report','รายงาน'],['line','ข้อความ LINE']];
  const controls=new Map(tabsData.map(([key,label])=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',()=>show(key));tabs.append(b);return [key,b];}));
  get('riskWorkspaceBar').after(tabs);
  host.append(nearby.node,report.node,line.node);
  for(const el of [support,contacts,factories,nativeResults])if(el)nearby.content.append(el);
  const hidden=['rwsHeadline','rwsOverview','rwsResources','rwsCharts'].map(get).filter(Boolean);
  for(const el of hidden)el.classList.add('ea-risk-unused');
  document.querySelector('header.top h1').textContent='Emergency Analysis';
  document.title='Emergency Analysis | EMCC Industry GeoHub';
  document.querySelector('.rws-title').textContent='วิเคราะห์เหตุไฟไหม้';
  search.querySelector('h2').textContent='วิเคราะห์พื้นที่รอบจุดเกิดเหตุ';
  const searchContent=search.querySelector('.rws-content'), instructions=document.createElement('div');
  instructions.innerHTML='<p class="ea-risk-preview">โหมดทดสอบสำหรับตรวจสอบระบบ · ไม่ใช้แทนคำสั่งปฏิบัติการ</p><ol class="ea-risk-steps"><li>เลือกประเภทเหตุ: <strong>ไฟไหม้</strong></li><li>ค้นหาโรงงาน สถานที่ หรือปักหมุดบนแผนที่</li><li>กำหนดรัศมีค้นหา</li><li>กดวิเคราะห์ แล้วตรวจผลก่อนจัดทำรายงาน</li></ol>';
  searchContent.prepend(instructions);
  const guide=document.createElement('p');guide.className='ea-risk-mini-status';guide.setAttribute('role','status');searchContent.append(guide);
  const radius=get('riskSearchRadius')||document.querySelector('#riskSearchToolbar input[type=number]');
  const radiusPresets=document.createElement('div');radiusPresets.className='ea-risk-presets';
  if(radius){
    radius.value='1';radius.dispatchEvent(new Event('input'));
    for(const km of [1,3,5,10]){const b=document.createElement('button');b.type='button';b.textContent=km+' กม.';b.addEventListener('click',()=>{radius.value=String(km);radius.dispatchEvent(new Event('input',{bubbles:true}));});radiusPresets.append(b);}
    radius.closest('.risk-radius-field')?.after(radiusPresets);
  }
  const secondary=document.createElement('button');secondary.type='button';secondary.textContent='ดูข้อมูลรอบจุดเกิดเหตุ';secondary.onclick=()=>show('nearby');searchContent.append(secondary);
  const controlsWrap=document.createElement('div');controlsWrap.className='ea-risk-filters';
  controlsWrap.innerHTML='<label>ค้นหาสถานที่<input type="search" placeholder="ชื่อหรือประเภทข้อมูล"></label><label>ประเภทข้อมูล<select><option value="">ทุกประเภท</option></select></label><label>ระยะสูงสุด (กม.)<input type="number" min="0" step="0.1" placeholder="ทั้งรัศมี"></label>';
  const [filter,category,limit]=controlsWrap.querySelectorAll('input,select');
  const listing=document.createElement('div');listing.className='ea-risk-list';listing.setAttribute('aria-live','polite');
  nearby.content.prepend(controlsWrap,listing);
  const reportHeading=document.createElement('p');reportHeading.setAttribute('role','status');report.content.append(reportHeading);
  const reportButton=document.createElement('button');reportButton.type='button';reportButton.textContent='จัดทำรายงานจากผลวิเคราะห์';reportButton.disabled=true;report.content.append(reportButton);
  const frame=document.createElement('iframe');frame.id='emergencyReportFrame';frame.title='จัดทำรายงานเหตุไฟไหม้';frame.className='ea-risk-report-frame';frame.hidden=true;
  report.content.append(frame);
  line.content.innerHTML='<section id="riskMapLinePanel"><h3 id="riskMapLineTitle">เตรียมข้อความแจ้งเหตุสำหรับส่งทาง LINE</h3><label for="riskMapCase">กรณีจัดทำรายงาน</label><select id="riskMapCase"><option value="drill" selected>ซ้อมแผนฉุกเฉิน</option></select><label for="riskMapLineText">ข้อความแจ้ง Risk Map (ฉบับทดสอบ)</label><textarea id="riskMapLineText" rows="9" readonly></textarea><button id="riskMapLineCopy" type="button" disabled>คัดลอกข้อความสำหรับ LINE</button><p id="riskMapLineStatus" role="status">จัดทำรายงานก่อนเตรียมข้อความ</p></section>';
  // Report and LINE testing are deliberately drill-only until operational comparison is signed off.
  main.dataset.eaRisk='fire';
  const make=(tag,value)=>{const n=document.createElement(tag);n.textContent=value;return n;};
  let current=null, pending=false, generation=0, contextSeq=0, reportPromise=null, frameLoading=false;
  function show(key){
    search.hidden=key!=='analysis';nearby.node.hidden=key!=='nearby';report.node.hidden=key!=='report';line.node.hidden=key!=='line';
    for(const [name,b] of controls)b.setAttribute('aria-current',name===key?'page':'false');
    host.scrollTop=0;
    if(key==='report'||key==='line')autoReport();
  }
  function drawList(){
    listing.replaceChildren();
    if(!current){listing.append(make('p',pending?'กำลังค้นหาข้อมูลรอบจุดเกิดเหตุ…':'ยังไม่มีผลวิเคราะห์ กรุณาเลือกจุดและกดวิเคราะห์'));return;}
    const word=filter.value.trim().toLocaleLowerCase('th'),type=category.value,m=limit.value===''?Infinity:Number(limit.value)*1000;
    const visible=current.support.filter(row=>(!type||row.key===type)&&row.distance<=m&&(!word||(row.name+' '+row.kind).toLocaleLowerCase('th').includes(word)));
    const fail=current.groups.filter(row=>row[1]===null).map(row=>row[0]);
    listing.append(make('p',current.label+' · รัศมี '+current.km+' กม. · '+visible.length.toLocaleString('th-TH')+' รายการ'));
    if(fail.length)listing.append(make('p','โหลดไม่สำเร็จ: '+fail.join(' · ')+' (ไม่ใช่ผลว่าไม่พบข้อมูล)'));
    if(!visible.length)listing.append(make('p','ไม่พบรายการที่ตรงกับตัวกรอง'));
    for(const row of visible.slice(0,200)){
      const b=make('button',row.name+' · '+row.kind+' · '+(row.distance/1000).toFixed(2)+' กม.');b.type='button';b.onclick=()=>api.focus(row.p);listing.append(b);
    }
    if(visible.length>200)listing.append(make('p','แสดง 200 รายการแรก เรียงตามระยะทาง ปรับตัวกรองเพื่อดูรายการอื่น'));
  }
  for(const el of [filter,category,limit])el.addEventListener('input',drawList);
  category.addEventListener('change',()=>api.filter(category.value,category.selectedOptions[0]?.text));
  const update=()=>window.dispatchEvent(new Event('ieat-coverage-context-updated'));
  function invalidate(){
    generation++;reportPromise=null;frame.hidden=true;current=null;pending=false;
    if(window.ieatCoverageReport)window.ieatCoverageReport.status='changed';
    reportButton.disabled=true;reportHeading.textContent='กรุณาวิเคราะห์พื้นที่ก่อนจัดทำรายงาน';
    update();drawList();
  }
  window.addEventListener('emcc-emergency-risk-selection',e=>{
    invalidate();
    guide.textContent=e.detail?.label?'เลือกแล้ว: '+e.detail.label+' · กำหนดรัศมีแล้วกดวิเคราะห์':'ค้นหาหรือปักหมุดจุดเกิดเหตุ';
  });
  if(radius)radius.addEventListener('input',()=>{invalidate();api.clearAnalysis();guide.textContent='เปลี่ยนรัศมีแล้ว กรุณากดวิเคราะห์อีกครั้ง';});
  window.addEventListener('emcc-emergency-risk-state',e=>{
    const state=e.detail;
    if(!state||state.status!=='ready'){
      invalidate();pending=state?.status==='loading';drawList();
      if(state?.status==='error')guide.textContent='วิเคราะห์ไม่สำเร็จ กรุณาลองใหม่';
      return;
    }
    current=state;pending=false;guide.textContent='วิเคราะห์แล้ว: '+state.label+' · รัศมี '+state.km+' กม.';
    const stages=state.groups.filter(row=>row[1]===null);
    category.replaceChildren(new Option('ทุกประเภท',''),...state.groups.map(([label,count,,key])=>new Option(label,key)));
    reportButton.disabled=false;reportHeading.textContent=stages.length||state.factories===null?'ข้อมูลบางชั้นโหลดไม่สำเร็จ รายงานจะแยกข้อมูลที่ขาดจากผลไม่พบข้อมูล':'ผลวิเคราะห์พร้อมจัดทำรายงาน';
    drawList();
  });
  function waitFrame(stamp){
    if(!frameLoading){
      frameLoading=true;
      frame.src='./dss-report.html?embedded=dashboard&view=data&hazard=fire&incidentType=fire';
    }
    frame.hidden=false;
    return new Promise((resolve,reject)=>{
      let count=0;
      const check=()=>{
        if(stamp!==generation)return reject(Error('scope changed'));
        if(typeof frame.contentWindow?.dssApplyIncidentContext==='function'&&typeof frame.contentWindow?.dssSetCoverageMapImage==='function')return resolve(frame.contentWindow);
        if(++count>140){frameLoading=false;return reject(Error('report did not load'));}
        setTimeout(check,150);
      };check();
    });
  }
  function autoReport(){if(current&&window.ieatCoverageReport?.status!=='ready')reportButton.click();}
  function groupRows(data){
    return data.groups.map(([title,count,items,key])=>({title,truncated:false,failed:count===null,items:items.map(row=>({name:row.name,distance:row.distance/1000,lat:row.p[0],lng:row.p[1],type:key}))}));
  }
  function attr(a,keys){return keys.map(k=>a?.[k]).find(v=>typeof v==='string'&&v.trim())||'';}
  function contextFor(data){
    const [lat,lng]=data.origin, prefix='[ทดสอบ] ';
    const supportLocations=data.support.map(row=>({type:row.key,name:row.name,lat:row.p[0],lng:row.p[1],
      distance:row.distance/1000,phone:attr(row.attributes,['Phone','PHONE','TEL','Tel','โทรศัพท์','เบอร์โทร']),
      address:attr(row.attributes,['Address','ADDRESS','ที่อยู่'])}));
    const analysisPlaces=data.support.map(row=>({category:row.kind,name:row.name,distance:row.distance/1000,intersection:'อยู่ในรัศมี',source:'ชั้นข้อมูล Risk Map',lat:row.p[0],lng:row.p[1]}));
    const factoryReport={company:prefix+data.label,km:data.km,failed:data.factories===null,rows:(data.factories||[]).filter(row=>row.name!=='ไม่ระบุชื่อโรงงาน').map(row=>({name:row.name,estate:row.estate,registration:row.registration,distance:row.distance/1000,lat:row.point?.[0],lng:row.point?.[1]}))};
    return {id:'ea-risk-'+Date.now()+'-'+(++contextSeq),company:prefix+data.label,point:{lat,lng},km:data.km,incidentType:'เหตุไฟไหม้',test:true,rows:groupRows(data),analysisPlaces,factoryReport,supportLocations,supportFailures:data.groups.filter(row=>row[1]===null).map(row=>row[3]),independentLocation:!data.attributes,attributes:data.attributes||{},windReading:api.wind(),status:'loading'};
  }
  window.ieatCaptureCoverageMap=()=>api.capture();
  reportButton.onclick=()=>{
    if(!current||reportPromise)return;
    const stamp=generation, data=current;
    const context=contextFor(data);window.ieatCoverageReport=context;update();
    reportButton.disabled=true;reportHeading.textContent='กำลังจัดทำรายงานจากผลวิเคราะห์และแผนที่ Risk Map…';
    const still=()=>stamp===generation&&context===window.ieatCoverageReport;
    reportPromise=(async()=>{
      try{
        const [reportWindow,image]=await Promise.all([waitFrame(stamp),api.capture()]);
        if(!still())return;
        context.mapImage=image;context.windReading=api.wind();
        const summary=await reportWindow.dssApplyIncidentContext(context);
        if(!still())return;
        if(summary?.id!==context.id||!await reportWindow.dssSetCoverageMapImage(image,context.id))throw Error('report map did not render');
        if(!still())return;
        context.summary=summary;
        await window.ieatMonitoringReport?.update(context);
        if(!still())return;
        context.status='ready';reportHeading.textContent='รายงานฉบับทดสอบพร้อมตรวจสอบ';update();
      }catch(error){
        if(still()){
          context.status='failed';context.mapImage=null;frame.hidden=true;
          reportHeading.textContent='จัดทำรายงานไม่สำเร็จ กรุณารอให้แผนที่โหลดครบ แล้วลองใหม่';update();console.warn('Emergency Risk Map report',error);
        }
      }finally{
        if(stamp===generation){reportPromise=null;reportButton.disabled=!current;}
      }
    })();
  };
  const reportShortcut=get('riskOverviewPng');
  reportShortcut.textContent='รายงาน';reportShortcut.title='เปิดรายงานเหตุไฟไหม้';reportShortcut.onclick=null;
  reportShortcut.addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault();show('report');},true);
  invalidate();show('analysis');
// Reuse the existing Emergency Analysis LINE formatter and clipboard workflow.

(() => {
  const get=id=>document.getElementById(id),frame=get('emergencyReportFrame'),mode=get('riskMapCase');
  const output=get('riskMapLineText'),copy=get('riskMapLineCopy'),status=get('riskMapLineStatus');
  const missing=value=>value===null||value===undefined||value===''||value==='—'?'ไม่พบข้อมูล':String(value);
  const distance=value=>Number(value)<1?Math.round(Number(value)*1000)+' เมตร':Number(value).toFixed(2)+' กม.';
  window.ieatBuildRiskMapMessage=(context,kind)=>{
    if(!context?.summary||!['drill','actual'].includes(kind))return '';
    const s=context.summary,w=s.weather||{},km=Number(s.km);
    const points=(s.support||[]).filter(p=>Number.isFinite(Number(p.distance))&&Number(p.distance)<=km);
    const failed=type=>/โหลดข้อมูลไม่สำเร็จ|กำลังค้นหา/.test(String(s.supportStatus?.[type]||''));
    const within=type=>points.filter(p=>p.type===type).sort((a,b)=>Number(a.distance)-Number(b.distance));
    const intro=kind==='drill'?'(ซ้อมแผน สน.)':'แจ้ง Risk map';
    const lines=[
      '[ฉบับทดสอบ ไม่ใช่ข่าวแจ้งเหตุ]',intro,
      'ศสป.กนอ. ขอส่งสรุปข้อมูลแผนที่ความเสี่ยงของ '+missing(s.company),
      'นิคมฯ / ท่าเรือ: '+missing(s.estate),
      'ประเภทเหตุ: '+missing(s.incidentType)+' · รัศมีค้นหา '+km+' กิโลเมตร',
      ''
    ];
    if(w.time){
      lines.push('สภาพอากาศ: '+missing(w.description),
        'อุณหภูมิ '+missing(w.temperature)+' °C · ความชื้น '+missing(w.humidity)+' %',
        'ลมพัดจาก '+missing(w.windDirection)+' · ความเร็ว '+missing(w.windSpeed)+' กม./ชม.',
        w.time);
    }else lines.push('อากาศ: ยังไม่มีข้อมูลล่าสุด');
    lines.push('', 'จุดสนับสนุนใกล้ที่สุดในรัศมี');
    for(const [type,label] of [['fire','ดับเพลิง'],['hospital','โรงพยาบาล'],['police','ตำรวจ']]){
      const point=within(type)[0];
      const phone=point?.phone&&!/ไม่มีข้อมูล|ไม่พบข้อมูล|^[-—]$/.test(String(point.phone))?' · โทร. '+point.phone:'';
      lines.push('- '+label+': '+(failed(type)?'โหลดข้อมูลไม่ได้':point?missing(point.name)+' · '+distance(point.distance)+phone:'ไม่พบข้อมูลในรัศมี'));
    }
    const count=(type,label,unit)=>label+': '+(failed(type)?'โหลดข้อมูลไม่ได้':within(type).length+' '+unit);
    lines.push(count('hydrant','หัวจ่ายน้ำ','จุด')+' · '+count('community','ชุมชน','แห่ง')+' · '+count('cctv','CCTV','จุด'));
    const gaps=[];
    if(!w.time)gaps.push('สภาพอากาศ');
    for(const [type,label] of [['fire','ดับเพลิง'],['hospital','โรงพยาบาล'],['police','ตำรวจ'],['hydrant','หัวจ่ายน้ำ'],['community','ชุมชน'],['cctv','CCTV']])if(failed(type))gaps.push(label);
    if(gaps.length)lines.push('ข้อมูลที่ยังขาด: '+gaps.join(', '));
    if(/สารเคมี/.test(s.incidentType)&&(!s.chemical||s.chemical==='ยังไม่ทราบชนิดสาร'))lines.push('ข้อมูลที่ยังไม่ยืนยัน: ชนิดสารเคมีที่เกี่ยวข้องกับเหตุ');
    else if(/สารเคมี/.test(s.incidentType))lines.push('สารที่ได้รับแจ้ง: '+s.chemical+(s.chemicalCAS?' · CAS '+s.chemicalCAS:''));
    return lines.join('\n');
  };
  function update(){
    const context=window.ieatCoverageReport;
    if(context?.status==='ready'){
      const fresh=frame.contentWindow?.dssGetIncidentSummary?.();
      if(fresh?.id===context.id)context.summary={...fresh,monitoring:context.summary?.monitoring};
    }
    const ready=context?.status==='ready'&&context.summary&&context.summary.id===context.id;
    output.value=ready?window.ieatBuildRiskMapMessage(context,mode.value):'';
    copy.disabled=!ready||!mode.value;
    status.textContent=!mode.value?'เลือกซ้อมแผนฉุกเฉินหรือเหตุฉุกเฉิน':
      !ready?'กดค้นหาและรอข้อมูลรายงานอัปเดตครบก่อนคัดลอก':'ข้อความสรุปจากจุดเกิดเหตุ ประเภทเหตุ และรัศมีที่ค้นหา พร้อมคัดลอก';
  }
  window.addEventListener('ieat-coverage-context-updated',update);
  window.addEventListener('message',event=>{
    if(event.origin!==location.origin||event.source!==frame.contentWindow)return;
    if(event.data?.type==='dss:context-applied'){
      const context=window.ieatCoverageReport;
      if(context?.id===event.data.summary?.id){context.summary={...event.data.summary,monitoring:context.summary?.monitoring};update();}
    }
  });
  mode.addEventListener('change',update);
  frame.addEventListener('load',update);
  copy.onclick=async()=>{update();if(copy.disabled)return;try{await navigator.clipboard.writeText(output.value);status.textContent='คัดลอกข้อความแล้ว พร้อมวางใน LINE และแนบภาพรายงาน';}catch{output.focus();output.select();status.textContent='เลือกข้อความแล้ว กด Ctrl+C เพื่อคัดลอก';}};
  window.ieatUpdateRiskMapCase=update;update();
})();

})();