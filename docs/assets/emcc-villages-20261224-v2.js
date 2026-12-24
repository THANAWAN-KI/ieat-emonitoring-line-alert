/* GeoNames populated-place layer imported from user-supplied thailand_villages.csv.
 * CC BY 4.0: https://www.geonames.org/ / https://creativecommons.org/licenses/by/4.0/
 * Coordinates screened against the existing approximate Thailand boundary, not an official village register.
 * Only map-visible geographic tiles are loaded; counts are separate from IEAT's community register.
 */
(function(global){
 'use strict';
 const TITLE='หมู่บ้าน / ชุมชน (GeoNames)',MIN_ZOOM=12,COLOR='#315D79';
 const DATA='./data/villages-20261224/',ATTR='หมู่บ้าน/ชุมชน: <a href="https://www.geonames.org/">GeoNames</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>)';
 const LABELS={PPL:'พื้นที่ชุมชน / หมู่บ้าน',PPLA:'ศูนย์กลางการปกครอง',PPLA2:'ศูนย์กลางการปกครองระดับ 2',PPLA3:'ศูนย์กลางการปกครองระดับ 3',PPLC:'เมืองหลวง',PPLX:'ส่วนหนึ่งของพื้นที่ชุมชน',PPLL:'ชุมชนขนาดเล็ก',PPLR:'ชุมชนศาสนา',PPLS:'กลุ่มพื้นที่ชุมชน'};
 const textNode=(tag,txt)=>{const n=document.createElement(tag);n.textContent=txt;return n;};
 const name=r=>r[3]||r[4];
 function intersect(a,b){return a.w<=b.e&&a.e>=b.w&&a.s<=b.n&&a.n>=b.s;}
 function box(b){return {w:b.getWest(),s:b.getSouth(),e:b.getEast(),n:b.getNorth()};}
 function contains(b,r){return r[1]>=b.s&&r[1]<=b.n&&r[2]>=b.w&&r[2]<=b.e;}
 function tileKeys(manifest,bounds){return Object.keys(manifest.tiles).filter(key=>{const [y,x]=key.split('_').map(Number);return intersect(bounds,{w:x*2,e:x*2+2,s:y*2,n:y*2+2});});}
 async function fetchFile(url,compressed=false){
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),15000);
  try{
   const res=await fetch(url,{cache:'force-cache',signal:ctrl.signal});if(!res.ok)throw Error('HTTP '+res.status);
   if(!compressed)return await res.json();
   const bytes=new Uint8Array(await res.arrayBuffer());
   if(bytes[0]===31&&bytes[1]===139){
    if(typeof DecompressionStream!=='function')throw Error('เบราว์เซอร์ไม่รองรับข้อมูลบีบอัด');
    const s=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return await new Response(s).json();
   }
   return JSON.parse(new TextDecoder('utf-8').decode(bytes));
  }finally{clearTimeout(timer);}
 }
 function create(map,options={}){
  const group=L.layerGroup(),pane=map.getPane('emccVillagePoints')||map.createPane('emccVillagePoints');pane.style.zIndex='474';
  const renderer=L.canvas({pane:'emccVillagePoints',tolerance:4});
  const cache=new Map();
  let manifestPromise=null,serial=0,timer=0,attributed=false,status='zoom',pointCount=0,displayCount=0,scopeCount=null,lastError='';
  let pending=null,pendingKey='';
  function statusChanged(){options.onStatus?.();}
  function attribution(on){if(on===attributed)return;attributed=on;if(!map.attributionControl)return;on?map.attributionControl.addAttribution(ATTR):map.attributionControl.removeAttribution(ATTR);}
  function clear(next){group.clearLayers();status=next;pointCount=displayCount=0;scopeCount=null;attribution(false);statusChanged();}
  async function manifest(){
   if(!manifestPromise)manifestPromise=fetchFile(DATA+'manifest.json').then(d=>{if(d.version!=='20261224'||!d.tiles||d.grid_degrees!==2)throw Error('ข้อมูลโครงสร้างหมู่บ้านไม่ตรงกัน');return d;}).catch(e=>{manifestPromise=null;throw e;});
   return manifestPromise;
  }
  function tile(key,d){
   if(cache.has(key)){const v=cache.get(key);cache.delete(key);cache.set(key,v);return v;}
   const spec=d.tiles[key];if(!spec||!/^tile-\d+_\d+\.json\.gz$/.test(spec.file))return Promise.reject(Error('ไฟล์ข้อมูลไม่ถูกต้อง'));
   const request=fetchFile(DATA+spec.file,true).then(rows=>{
    if(!Array.isArray(rows)||rows.length!==spec.count||rows.some(r=>!Array.isArray(r)||r.length!==7||!Number.isInteger(r[0])||!Number.isFinite(r[1])||!Number.isFinite(r[2])||Math.floor(r[1]/2)+'_'+Math.floor(r[2]/2)!==key||!name(r)))throw Error('ชุดพิกัดหมู่บ้านไม่สมบูรณ์');
    return rows;
   }).catch(e=>{cache.delete(key);throw e;});
   cache.set(key,request);while(cache.size>12)cache.delete(cache.keys().next().value);return request;
  }
  function popupPoint(row,scope){
   const d=document.createElement('div');d.className='risk-watch-popup';
   d.append(textNode('strong',name(row)));
   if(row[3]&&row[4]&&row[3]!==row[4])d.append(textNode('p',row[4]));
   d.append(textNode('p','จังหวัด : '+(row[5]?(options.province?.(row[5])||row[5]):'ไม่ระบุในไฟล์')));
   d.append(textNode('p','ประเภท : '+(LABELS[row[6]]||'พื้นที่ชุมชน')+' ('+row[6]+')'));
   d.append(textNode('p','พิกัด : '+row[1].toFixed(5)+', '+row[2].toFixed(5)));
   if(scope)d.append(textNode('p','ระยะห่างจากจุดวิเคราะห์ : '+(map.distance(scope.origin,[row[1],row[2]])/1000).toFixed(2)+' กม.'));
   d.append(textNode('small','พิกัดอ้างอิงจากไฟล์ GeoNames ไม่ใช่ทะเบียนหมู่บ้านทางราชการหรือขอบเขตชุมชน'));
   const a=textNode('a','ดูแหล่งอ้างอิง GeoNames');a.href='https://www.geonames.org/'+row[0]+'/';a.target='_blank';a.rel='noopener noreferrer';d.append(a);
   return d;
  }
  function popupGroup(bucket,row){
   const d=document.createElement('div');d.className='risk-watch-popup';d.append(textNode('strong',bucket.length.toLocaleString('th-TH')+' จุดในบริเวณนี้'));
   for(const r of bucket.slice(0,10))d.append(textNode('p',name(r)));
   if(bucket.length>10)d.append(textNode('small','และอีก '+(bucket.length-10)+' จุด'));
   const zoom=textNode('button','ซูมเข้าเพื่อแยกตำแหน่ง');zoom.type='button';zoom.onclick=()=>{map.closePopup();map.setView([row[1],row[2]],Math.min(map.getMaxZoom(),map.getZoom()+2));};d.append(zoom);
   return d;
  }
  function paint(rows,scope,v){
   group.clearLayers();const z=map.getZoom(),cell=z<13?34:z<15?24:z<17?15:10,buckets=new Map();
   for(const row of rows){const p=map.latLngToContainerPoint([row[1],row[2]]),key=Math.floor(p.x/cell)+':'+Math.floor(p.y/cell);let all=buckets.get(key);if(!all)buckets.set(key,all=[]);all.push(row);}
   for(const bucket of buckets.values()){
    // The representative coordinate belongs to a real source record, never a fabricated centroid.
    const row=bucket[0],multi=bucket.length>1;
    const marker=L.circleMarker([row[1],row[2]],{pane:'emccVillagePoints',renderer,radius:multi?Math.min(7,4.1+Math.log2(bucket.length)*.55):z>=15?4.3:3.5,color:'#FFFFFF',weight:1.2,fillColor:COLOR,fillOpacity:.89,interactive:true,bubblingMouseEvents:false});
    marker.bindPopup(multi?()=>popupGroup(bucket,row):()=>popupPoint(row,scope),{maxWidth:310});
    if(!multi)marker.bindTooltip(name(row),{sticky:true,direction:'top',opacity:.95});
    group.addLayer(marker);
   }
   pointCount=rows.length;displayCount=buckets.size;status='ready';attribution(rows.length>0);statusChanged();
  }
  function state(){
   const scope=options.scope?.()||null,view=map.getBounds().pad(.04);
   return {scope,view,bounds:scope?.bounds||view,key:map.getZoom()+'|'+view.toBBoxString()+'|'+(scope?scope.origin.join(',')+'|'+scope.km:'')+'|'+map.hasLayer(group)};
  }
  function refreshNow(){
   clearTimeout(timer);
   if(!map.hasLayer(group)){serial++;clear('off');return Promise.resolve();}
   if(map.getZoom()<MIN_ZOOM){serial++;clear('zoom');return Promise.resolve();}
   const s=state();if(pending&&pendingKey===s.key)return pending;
   pendingKey=s.key;const token=++serial;status='loading';group.clearLayers();pointCount=displayCount=0;scopeCount=null;attribution(false);statusChanged();
   const work=(async()=>{
    try{
     const d=await manifest(),keys=tileKeys(d,box(s.bounds)),all=(await Promise.all(keys.map(k=>tile(k,d)))).flat();
     if(token!==serial||!map.hasLayer(group))return;
     const subset=s.scope?all.filter(r=>map.distance(s.scope.origin,[r[1],r[2]])<=s.scope.km*1000):all;
     scopeCount=s.scope?subset.length:null;
     paint(subset.filter(r=>contains(box(s.view),r)),s.scope,s.view);
    }catch(e){if(token===serial){lastError=e?.message||String(e);clear('error');console.warn('Village layer:',lastError);}}
   })();
   pending=work;work.finally(()=>{if(pending===work){pending=null;pendingKey='';}});return work;
  }
  function schedule(){clearTimeout(timer);timer=setTimeout(refreshNow,120);}
  function hint(){
   if(!map.hasLayer(group))return 'ปิดเลเยอร์';
   if(status==='zoom')return 'ซูมเข้า (12+)';
   if(status==='loading')return 'กำลังโหลดหมู่บ้าน…';
   if(status==='error')return 'โหลดไม่สำเร็จ · ลองปิด–เปิดเลเยอร์';
   if(status==='ready')return (scopeCount===null?pointCount:scopeCount).toLocaleString('th-TH')+' จุด'+(scopeCount===null?'ในมุมมอง':'ในรัศมี');
   return 'ซูมเข้า (12+)';
  }
  function legend(){return map.hasLayer(group)&&status==='ready'&&displayCount>0?[{label:'หมู่บ้าน / ชุมชน GeoNames',type:'village',color:COLOR,threshold:MIN_ZOOM}]:[];}
  function appendLegend(panel){
   if(!map.hasLayer(group))return;
   const row=document.createElement('div');row.className='risk-tool-legend-row';
   const dot=document.createElement('span');dot.style.cssText='width:10px;height:10px;border-radius:50%;background:'+COLOR+';border:1px solid white;box-shadow:0 0 0 1px '+COLOR+';display:inline-block;flex:none;margin:4px;';
   row.append(dot,textNode('span',TITLE+' · '+hint()));panel.append(row);
   if(status==='ready')panel.append(textNode('small','ข้อมูลพิกัดอ้างอิงจาก GeoNames แยกจากทะเบียนชุมชน กนอ.'));
  }

  // Data panel deliberately independent of map zoom and layer visibility.
  function mountDataPanel(host){
   if(!host||host.querySelector('#emccVillageData'))return;
   const panel=textNode('section','');panel.id='emccVillageData';panel.setAttribute('aria-label',TITLE);
   const header=textNode('div','');header.className='evd-head';
   const label=textNode('div','');label.className='evd-title';
   const dot=textNode('span','');dot.className='evd-dot';dot.setAttribute('aria-hidden','true');
   const title=textNode('strong','หมู่บ้าน / ชุมชน');const source=textNode('small','GeoNames · ข้อมูลพิกัดอ้างอิง');label.append(title,source);
   const metric=textNode('div','');metric.className='evd-metric';const total=textNode('strong','—'),unit=textNode('small','จุดข้อมูล');metric.append(total,unit);
   header.append(dot,label,metric);
   const range=textNode('p','กำลังตรวจสอบข้อมูล…');range.className='evd-range';range.setAttribute('role','status');
   const toggle=textNode('button','ดูรายชื่อหมู่บ้าน');toggle.type='button';toggle.className='evd-toggle';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','emccVillageList');
   const details=textNode('div','');details.id='emccVillageList';details.hidden=true;
   const search=document.createElement('input');search.type='search';search.placeholder='ค้นหาชื่อหมู่บ้าน / จังหวัด';search.setAttribute('aria-label','ค้นหาชื่อหมู่บ้านหรือจังหวัด');
   const result=textNode('p','');result.className='evd-result';result.setAttribute('role','status');
   const rows=textNode('div','');rows.className='evd-rows';rows.setAttribute('role','region');rows.setAttribute('aria-label','รายชื่อหมู่บ้าน เลื่อนดูรายการเพิ่มเติม');rows.tabIndex=0;
   const paging=textNode('div','');paging.className='evd-paging';const prev=textNode('button','ก่อนหน้า'),next=textNode('button','ถัดไป'),pageLabel=textNode('span','');prev.type=next.type='button';paging.append(prev,pageLabel,next);
   details.append(search,result,rows,paging);
   const note=textNode('small','แยกจากทะเบียนชุมชน กนอ. ไม่ใช่ทะเบียนหมู่บ้านทางราชการ');note.className='evd-note';
   panel.append(header,range,toggle,details,note);host.append(panel);
   let revision=0,scopeKey='',scope=null,records=null,filtered=[],page=0,loading=false,failed=false,nationalPromise=null,nationalRows=null,focused=null,scopeTimer=0,searchTimer=0;
   const fmt=n=>n.toLocaleString('th-TH');
   const province=row=>row[5]?(options.province?.(row[5])||row[5]):'ไม่ระบุจังหวัด';
   const currentScope=()=>options.scope?.()||null;
   function key(s){return s?s.origin.join(',')+'|'+s.km:'national';}
   function open(on){details.hidden=!on;toggle.setAttribute('aria-expanded',String(on));toggle.textContent=on?'ซ่อนรายชื่อหมู่บ้าน':'ดูรายชื่อหมู่บ้าน';}
   function clearFocus(){if(focused){map.removeLayer(focused);focused=null;}}
   function focus(row){
    clearFocus();if(!map.hasLayer(group))group.addTo(map);map.stop();map.invalidateSize({pan:false,animate:false});
    map.setView([row[1],row[2]],Math.max(15,map.getZoom()),{animate:false});
    focused=L.circleMarker([row[1],row[2]],{radius:8,weight:2,color:'#fff',fillColor:COLOR,fillOpacity:1,pane:'emccVillagePoints',renderer}).addTo(map);
    const marker=focused;marker.bindPopup(()=>popupPoint(row,scope),{maxWidth:310}).openPopup();marker.once('popupclose',()=>{if(map.hasLayer(marker))map.removeLayer(marker);if(focused===marker)focused=null;});
    if(global.matchMedia?.('(max-width:900px)').matches)document.getElementById('coverageMap')?.scrollIntoView({block:'start',behavior:'smooth'});
   }
   function draw(){
    rows.replaceChildren();paging.hidden=true;search.disabled=loading||failed||records===null;
    if(loading){result.textContent='กำลังโหลดรายชื่อ…';return;}
    if(failed){result.textContent='โหลดข้อมูลไม่สำเร็จ';const retry=textNode('button','ลองใหม่');retry.type='button';retry.onclick=()=>refresh(true);rows.append(retry);return;}
    if(records===null){result.textContent='เปิดรายชื่อเพื่อโหลดข้อมูล';return;}
    const pages=Math.max(1,Math.ceil(filtered.length/20));page=Math.min(page,pages-1);
    result.textContent=filtered.length?'พบ '+fmt(filtered.length)+' จุด'+(scope?' · เรียงจากใกล้ที่สุด':''):'ไม่พบข้อมูลที่ตรงเงื่อนไข';
    for(const item of filtered.slice(page*20,page*20+20)){
     const row=item.row,button=textNode('button','');button.type='button';button.className='evd-row';
     const content=textNode('span','');content.append(textNode('strong',name(row)),textNode('small',province(row)+(scope?' · '+(item.distance/1000).toFixed(2)+' กม.':'')));
     const pin=textNode('span','ดูแผนที่ ↗');pin.className='evd-map-link';
     button.append(content,pin);button.title=name(row)+' · '+row[1].toFixed(5)+', '+row[2].toFixed(5);button.onclick=()=>focus(row);rows.append(button);
    }
    paging.hidden=pages<=1;pageLabel.textContent=fmt(page+1)+' / '+fmt(pages);prev.disabled=page<=0;next.disabled=page>=pages-1;
   }
   function applyFilter(){
    const q=search.value.trim().toLocaleLowerCase();filtered=records?(q?records.filter(x=>[x.row[3],x.row[4],province(x.row),String(x.row[0])].some(v=>String(v||'').toLocaleLowerCase().includes(q))):records):[];page=0;draw();
   }
   async function nationwide(d){
    if(nationalRows)return nationalRows;
    if(!nationalPromise)nationalPromise=(async()=>{
     const keys=Object.keys(d.tiles),all=[];
     for(let i=0;i<keys.length;i+=4)all.push(...(await Promise.all(keys.slice(i,i+4).map(k=>tile(k,d)))).flat());
     if(all.length!==d.included)throw Error('จำนวนข้อมูลหมู่บ้านไม่ตรงกัน');
     nationalRows=all.map(row=>({row,distance:null})).sort((a,b)=>name(a.row).localeCompare(name(b.row),'th')||a.row[0]-b.row[0]);
     return nationalRows;
    })().catch(e=>{nationalPromise=null;throw e;});
    return nationalPromise;
   }
   async function refresh(force=false){
    const s=currentScope(),k=key(s),changed=k!==scopeKey;
    if(!changed&&!force)return;
    const token=++revision;scopeKey=k;scope=s;records=null;filtered=[];page=0;failed=false;loading=true;
    if(changed){search.value='';clearFocus();if(s)open(true);else if(k==='national')open(false);}
    total.textContent='—';range.textContent=s?'กำลังค้นหาจุดในรัศมี '+s.km+' กม. …':'กำลังตรวจสอบจำนวนทั่วประเทศ…';draw();
    try{
     const d=await manifest();if(token!==revision)return;
     if(!Number.isInteger(d.included)||d.included!==Object.values(d.tiles).reduce((sum,t)=>sum+t.count,0))throw Error('จำนวนข้อมูลหมู่บ้านไม่ตรงกัน');
     if(s){
      const radius=s.km*1000,bounds=s.bounds||L.circle(s.origin,{radius}).getBounds();
      const keys=tileKeys(d,box(bounds)),all=(await Promise.all(keys.map(k=>tile(k,d)))).flat();
      if(token!==revision||key(currentScope())!==k)return;
      records=all.map(row=>({row,distance:map.distance(s.origin,[row[1],row[2]])})).filter(x=>x.distance<=radius).sort((a,b)=>a.distance-b.distance||a.row[0]-b.row[0]);
      total.textContent=fmt(records.length);range.textContent='ในรัศมี '+s.km+' กม. · จำนวนตำแหน่งที่พบ';
     }else{
      total.textContent=fmt(d.included);range.textContent='ทั่วประเทศ · จำนวนตำแหน่งในชุดข้อมูล';
      if(!details.hidden){const all=await nationwide(d);if(token!==revision||currentScope())return;records=all;}
     }
     loading=false;applyFilter();
    }catch(e){if(token===revision){loading=false;failed=true;if(s)total.textContent='—';range.textContent='ข้อมูลโหลดไม่สำเร็จ · กรุณาลองใหม่';open(true);draw();console.warn('Village data:',e);}}
   }
   toggle.onclick=()=>{const wasHidden=details.hidden;open(wasHidden);if(wasHidden&&records===null)refresh(true);};
   prev.onclick=()=>{if(page>0){page--;draw();rows.scrollTop=0;}};next.onclick=()=>{if((page+1)*20<filtered.length){page++;draw();rows.scrollTop=0;}};
   search.oninput=()=>{clearTimeout(searchTimer);searchTimer=setTimeout(applyFilter,120);};
   global.addEventListener('risk-radius-scope',()=>{clearTimeout(scopeTimer);scopeTimer=setTimeout(()=>refresh(),0);});
   // The buffer sets its geometry immediately after dispatching its loading event.
   refresh();
  }

  group.on('add',schedule);group.on('remove',()=>{serial++;clearTimeout(timer);clear('off');});map.on('moveend zoomend resize',schedule);
  global.addEventListener('risk-radius-scope',schedule);
  return {title:TITLE,layer:group,refreshNow,hint,legend,appendLegend,mountDataPanel};
 }
 global.EMCCVillages={create,title:TITLE};
})(window);
