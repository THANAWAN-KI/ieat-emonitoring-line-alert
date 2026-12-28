/* Village/community coordinates from user-supplied thailand_villages_77_provinces.csv.
 * File source labels: DOPA; GeoNames (Bangkok), with CC BY 4.0 for GeoNames.
 * Administrative and coordinate screening is approximate; no coordinate reconstruction.
 * Published fields are location, administrative identifiers and source, not population or households.
 */
(function(global){
 'use strict';
 const referencePins=/\/(?:dss-riskmap|emergency-analysis-v2)\.html$/i.test(location.pathname)&&new URLSearchParams(location.search).get('maponly')!=='contour';
 const TITLE='หมู่บ้าน / ชุมชน (77 จังหวัด)',MIN_ZOOM=12,COLOR=referencePins?'#ECCC68':'#FCF7DE',EDGE=referencePins?'#D1A507':'#AC8C24';
 const DATA='./data/villages-20261224-77/',ATTR='หมู่บ้าน/ชุมชน: DOPA ตามไฟล์ / <a href="https://www.geonames.org/">GeoNames (กทม.)</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>)';
 const textNode=(tag,txt)=>{const n=document.createElement(tag);n.textContent=txt;return n;};
 const name=r=>r[3];
 const sourceLabel=r=>r[8]==='GeoNames (Bangkok)'?'GeoNames (กทม.)':'DOPA (ตามไฟล์)';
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
  const labelPane=map.getPane('emccVillageNames')||map.createPane('emccVillageNames');labelPane.style.zIndex='679';labelPane.style.pointerEvents='none';
  const cache=new Map();
  let manifestPromise=null,serial=0,timer=0,attributed=false,status='zoom',pointCount=0,displayCount=0,scopeCount=null,lastError='';
  let pending=null,pendingKey='',badge=null;
  function statusChanged(){options.onStatus?.();updateBadge();}
  function attribution(on){if(on===attributed)return;attributed=on;if(!map.attributionControl)return;on?map.attributionControl.addAttribution(ATTR):map.attributionControl.removeAttribution(ATTR);}
  function clear(next){group.clearLayers();status=next;pointCount=displayCount=0;scopeCount=null;attribution(false);statusChanged();}
  async function manifest(){
   if(!manifestPromise)manifestPromise=fetchFile(DATA+'manifest.json').then(d=>{if(d.version!=='20261224-77'||!d.tiles||d.grid_degrees!==2)throw Error('ข้อมูลโครงสร้างหมู่บ้านไม่ตรงกัน');return d;}).catch(e=>{manifestPromise=null;throw e;});
   return manifestPromise;
  }
  function tile(key,d){
   if(cache.has(key)){const v=cache.get(key);cache.delete(key);cache.set(key,v);return v;}
   const spec=d.tiles[key];if(!spec||!/^tile-\d+_\d+\.json\.gz$/.test(spec.file))return Promise.reject(Error('ไฟล์ข้อมูลไม่ถูกต้อง'));
   const request=fetchFile(DATA+spec.file,true).then(rows=>{
    if(!Array.isArray(rows)||rows.length!==spec.count||rows.some(r=>!Array.isArray(r)||r.length!==9||typeof r[0]!=='string'||!/^[0-9]+$/.test(r[0])||!['DOPA','GeoNames (Bangkok)'].includes(r[8])||!r[4]||!Number.isFinite(r[1])||!Number.isFinite(r[2])||Math.floor(r[1]/2)+'_'+Math.floor(r[2]/2)!==key||!name(r)))throw Error('ชุดพิกัดหมู่บ้านไม่สมบูรณ์');
    return rows;
   }).catch(e=>{cache.delete(key);throw e;});
   cache.set(key,request);while(cache.size>12)cache.delete(cache.keys().next().value);return request;
  }
  function popupPoint(row,scope){
   const d=document.createElement('div');d.className='risk-watch-popup';
   d.append(textNode('strong',name(row)));
   d.append(textNode('p','จังหวัด : '+row[4]));
   if(row[5])d.append(textNode('p','อำเภอ / เขต : '+row[5]));
   if(row[6])d.append(textNode('p','ตำบล / แขวง : '+row[6]));
   if(row[7])d.append(textNode('p','หมู่ที่ : '+row[7]));
   if(row[8]==='DOPA')d.append(textNode('p','รหัสหมู่บ้าน / ชุมชน : '+row[0]));
   d.append(textNode('p','พิกัด : '+row[1].toFixed(5)+', '+row[2].toFixed(5)));
   if(scope)d.append(textNode('p','ระยะห่างจากจุดวิเคราะห์ : '+(map.distance(scope.origin,[row[1],row[2]])/1000).toFixed(2)+' กม.'));
   d.append(textNode('p','ที่มา : '+sourceLabel(row)));
   d.append(textNode('small','พิกัดอ้างอิงจากไฟล์ 77 จังหวัดที่ได้รับ ไม่ใช่ขอบเขตชุมชนและยังต้องตรวจสอบกับพื้นที่จริง'));
   if(row[8]==='GeoNames (Bangkok)'){const a=textNode('a','GeoNames · CC BY 4.0');a.href='https://www.geonames.org/';a.target='_blank';a.rel='noopener noreferrer';d.append(a);}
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
   group.clearLayers();const z=map.getZoom(),size=map.getSize(),cell=z<12?52:z<14?45:36,buckets=new Map(),markers=[];
   for(const row of rows){const p=map.latLngToContainerPoint([row[1],row[2]]);if(p.x<0||p.y<0||p.x>size.x||p.y>size.y)continue;const key=Math.floor(p.x/cell)+':'+Math.floor(p.y/cell);let all=buckets.get(key);if(!all)buckets.set(key,all=[]);all.push(row);}
   for(const bucket of buckets.values()){
    // Representative position always comes from the actual source record.
    const row=bucket[0],multi=bucket.length>1,p=map.latLngToContainerPoint([row[1],row[2]]);
    const icon=options.icon?.(bucket.length)||L.divIcon({className:'emcc-village-fallback',html:'<span style="display:grid;place-items:center;width:26px;height:26px;border:1.5px solid '+EDGE+';background:'+COLOR+';border-radius:8px;color:#796018;font:700 12px Sarabun,sans-serif">'+(multi?bucket.length:'♧')+'</span>',iconSize:[26,26],iconAnchor:[13,26]});
    const marker=L.marker([row[1],row[2]],{pane:'emccVillagePoints',icon,title:multi?bucket.length+' หมู่บ้าน / ชุมชน (77 จังหวัด)':name(row),keyboard:true,bubblingMouseEvents:false});
    marker.bindPopup(multi?()=>popupGroup(bucket,row):()=>popupPoint(row,scope),{maxWidth:310});
    if(!multi)marker.bindTooltip(name(row),{direction:'top',opacity:.95});
    group.addLayer(marker);markers.push({row,p,multi});
   }
   // Permanent labels are placed only where they fit, including the other map symbols.
   if(scope||z>=15){
    const root=map.getContainer().getBoundingClientRect(),occupied=markers.map(({p})=>({l:p.x-18,r:p.x+18,t:p.y-35,b:p.y+5}));
    for(const el of Array.from(map.getContainer().querySelectorAll('.leaflet-marker-icon,.leaflet-tooltip,.leaflet-control,.rm-radius-label')).slice(0,350)){
     const b=el.getBoundingClientRect();if(b.width&&b.height&&b.right>root.left&&b.left<root.right&&b.bottom>root.top&&b.top<root.bottom)occupied.push({l:b.left-root.left-2,r:b.right-root.left+2,t:b.top-root.top-2,b:b.bottom-root.top+2});
    }
    const ctx=document.createElement('canvas').getContext('2d');if(ctx){ctx.font='600 11.5px Sarabun,system-ui,sans-serif';
     const hits=(a,b)=>a.l<b.r&&a.r>b.l&&a.t<b.b&&a.b>b.t;
     let candidates=markers.filter(m=>!m.multi);
     if(scope)candidates.sort((a,b)=>map.distance(scope.origin,[a.row[1],a.row[2]])-map.distance(scope.origin,[b.row[1],b.row[2]]));
     const limit=size.x<650?7:14;let count=0;
     for(const m of candidates){if(count>=limit)break;
      const full=name(m.row),chars=Array.from(full);let shown=full,max=size.x<650?120:175;
      while(chars.length>1&&ctx.measureText(shown).width>max){chars.pop();shown=chars.join('')+'…'}
      const w=Math.ceil(ctx.measureText(shown).width)+10,h=20,p=m.p;
      const choices=[{l:p.x+19,t:p.y-23},{l:p.x-w-19,t:p.y-23},{l:p.x-w/2,t:p.y+8},{l:p.x-w/2,t:p.y-57}];
      const chosen=choices.map(b=>({...b,r:b.l+w,b:b.t+h})).find(b=>b.l>=4&&b.r<=size.x-4&&b.t>=4&&b.b<=size.y-4&&!occupied.some(o=>hits(b,o)));
      if(!chosen)continue;occupied.push(chosen);count++;
      const el=textNode('span',shown);el.title=full;el.className='emcc-village-name-text';el.style.cssText='display:block;white-space:nowrap;font:600 11.5px/20px Sarabun,system-ui,sans-serif;color:#3C3010;background:rgba(255,255,255,.9);padding:0 4px;border:1px solid #E6DCB5;border-radius:5px;text-align:center;pointer-events:none;';
      const label=L.marker([m.row[1],m.row[2]],{pane:'emccVillageNames',interactive:false,keyboard:false,icon:L.divIcon({className:'emcc-village-name',html:el,iconSize:[w,h],iconAnchor:[p.x-chosen.l,p.y-chosen.t]})});group.addLayer(label);
     }
    }
   }
   pointCount=[...buckets.values()].reduce((n,a)=>n+a.length,0);displayCount=buckets.size;status='ready';attribution(rows.length>0);statusChanged();
  }
  function state(){
   const scope=options.scope?.()||null,view=map.getBounds().pad(.04);
   return {scope,view,bounds:scope?.bounds||view,key:map.getZoom()+'|'+view.toBBoxString()+'|'+(scope?scope.origin.join(',')+'|'+scope.km:'')+'|'+map.hasLayer(group)};
  }
  function refreshNow(){
   clearTimeout(timer);
   if(!map.hasLayer(group)){serial++;clear('off');return Promise.resolve();}
   if(map.getZoom()<MIN_ZOOM&&!options.scope?.()){serial++;clear('zoom');return Promise.resolve();}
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
   if(status==='zoom')return (Number.isInteger(directoryCount)?directoryCount.toLocaleString('th-TH')+' จุดทั่วประเทศ · ':'')+'ซูมเข้า (12+)';
   if(status==='loading')return 'กำลังโหลดหมู่บ้าน…';
   if(status==='error')return 'โหลดไม่สำเร็จ · ลองปิด–เปิดเลเยอร์';
   if(status==='ready')return (scopeCount===null?pointCount:scopeCount).toLocaleString('th-TH')+' จุด'+(scopeCount===null?'ในมุมมอง':'ในรัศมี');
   return 'ซูมเข้า (12+)';
  }
  function legend(){return map.hasLayer(group)&&status==='ready'&&displayCount>0?[{label:'หมู่บ้าน / ชุมชน'+(scopeCount!==null?' · '+scopeCount.toLocaleString('th-TH')+' จุด':''),key:'community',type:'point',color:COLOR,threshold:0}]:[];}
  function appendLegend(panel){
   if(!map.hasLayer(group))return;
   const row=document.createElement('div');row.className='risk-tool-legend-row';
   const dot=document.createElement('span');dot.style.cssText='display:inline-block;width:25px;height:29px;flex:none;';const glyph=options.icon?.(1)?.options?.html;if(glyph)dot.innerHTML=glyph;else dot.style.background=COLOR;
   row.append(dot,textNode('span',TITLE+' · '+hint()));panel.append(row);
   if(status==='ready')panel.append(textNode('small','พิกัดจากไฟล์ 77 จังหวัด · DOPA / GeoNames (กทม.) · แยกจากชุมชน กนอ.'));
  }


  // Independent directory data: counts are valid even with the map layer hidden or zoomed out.
  let directoryCount=null,directoryRows=[],directoryStatus='loading',directoryKey='',directoryToken=0,directoryTimer=0,nationalRows=null,nationalPromise=null;
  const scopeId=s=>s?s.origin.join(',')+'|'+s.km:'national';
  function entry(row,distance){
   return {key:'village',label:'หมู่บ้าน (77 จังหวัด)',def:null,name:name(row),point:[row[1],row[2]],distance,estate:'',attrs:{Province:row[4],District:row[5],Tambon:row[6],Moo:row[7],VillageCode:row[0]},info:{phones:[]},source:sourceLabel(row)};
  }
  function directoryChanged(){options.onDirectory?.();updateBadge();}
  function updateBadge(){
   if(!badge)return;
   if(!map.hasLayer(group)){badge.style.display='none';return;}
   badge.style.display='';
   const s=options.scope?.(),value=directoryCount;
   badge.textContent='หมู่บ้าน / ชุมชน · '+(value===null?(directoryStatus==='unavailable'?'โหลดไม่ได้':'กำลังโหลด'):value.toLocaleString('th-TH')+' จุด')+(s?' ในรัศมี '+s.km+' กม.':' ทั่วประเทศ')+(!s&&map.getZoom()<MIN_ZOOM?' · ซูมเข้า':'');
  }
  async function loadNationwide(d){
   if(nationalRows)return nationalRows;
   if(!nationalPromise)nationalPromise=(async()=>{
    const keys=Object.keys(d.tiles),all=[];
    for(let i=0;i<keys.length;i+=4)all.push(...(await Promise.all(keys.slice(i,i+4).map(k=>tile(k,d)))).flat());
    if(all.length!==d.included)throw Error('จำนวนข้อมูลหมู่บ้านไม่ตรงกัน');
    nationalRows=all.map(r=>entry(r,null)).sort((a,b)=>a.name.localeCompare(b.name,'th')||a.attrs.VillageCode.localeCompare(b.attrs.VillageCode));return nationalRows;
   })().catch(e=>{nationalPromise=null;throw e;});
   return nationalPromise;
  }
  async function refreshDirectory(wantRows=false,force=false){
   const scope=options.scope?.()||null,k=scopeId(scope),changed=k!==directoryKey;
   if(!changed&&!force&&(!wantRows||directoryRows.length||directoryStatus==='loading'||directoryCount===0))return;
   const token=++directoryToken;directoryKey=k;directoryRows=[];directoryStatus='loading';if(changed)directoryCount=null;directoryChanged();
   try{
    const d=await manifest();if(token!==directoryToken)return;
    if(!Number.isInteger(d.included)||d.included!==Object.values(d.tiles).reduce((sum,t)=>sum+t.count,0))throw Error('จำนวนข้อมูลหมู่บ้านไม่ตรงกัน');
    if(scope){
     const radius=scope.km*1000,bounds=scope.bounds||L.circle(scope.origin,{radius}).getBounds(),keys=tileKeys(d,box(bounds)),all=(await Promise.all(keys.map(key=>tile(key,d)))).flat();
     if(token!==directoryToken||scopeId(options.scope?.())!==k)return;
     directoryRows=all.map(r=>({r,d:map.distance(scope.origin,[r[1],r[2]])})).filter(x=>x.d<=radius).sort((a,b)=>a.d-b.d||a.r[0].localeCompare(b.r[0])).map(x=>entry(x.r,x.d));
     directoryCount=directoryRows.length;
    }else{
     directoryCount=d.included;
     if(wantRows){directoryChanged();const all=await loadNationwide(d);if(token!==directoryToken||options.scope?.())return;directoryRows=all;}
    }
    directoryStatus=directoryCount===0?'empty':'ready';directoryChanged();
   }catch(e){if(token===directoryToken){directoryStatus='unavailable';if(scope)directoryCount=null;directoryChanged();console.warn('Village directory:',e);}}
  }
  function directoryGroup(wantRows=false){
   const scope=options.scope?.()||null,k=scopeId(scope);
   if(k!==directoryKey)return {key:'village',label:'หมู่บ้าน (77 จังหวัด)',count:null,state:'loading',rows:[]};
   const shouldLoad=wantRows&&!scope&&directoryCount>0&&!directoryRows.length&&directoryStatus==='ready';
   if(shouldLoad){clearTimeout(directoryTimer);directoryTimer=setTimeout(()=>refreshDirectory(true),0);}
   return {key:'village',label:'หมู่บ้าน (77 จังหวัด)',count:directoryCount,state:shouldLoad?'loading':directoryStatus,rows:directoryRows};
  }
  // The report waits for the exact current radius, independent of map visibility.
  async function reportGroup(){
   const scope=options.scope?.()||null,k=scopeId(scope),label='หมู่บ้าน (77 จังหวัด)';
   const unavailable=()=>({key:'village',label,count:null,state:'unavailable',rows:[]});
   if(!scope)return unavailable();
   if(k===directoryKey&&(directoryStatus==='ready'||directoryStatus==='empty')&&Number.isInteger(directoryCount))return {key:'village',label,count:directoryCount,state:directoryStatus,rows:directoryRows.slice()};
   try{
    const d=await manifest(),radius=scope.km*1000,bounds=scope.bounds||L.circle(scope.origin,{radius}).getBounds(),keys=tileKeys(d,box(bounds));
    const all=(await Promise.all(keys.map(id=>tile(id,d)))).flat();
    if(scopeId(options.scope?.())!==k)throw Error('พื้นที่วิเคราะห์เปลี่ยนระหว่างโหลดหมู่บ้าน');
    const rows=all.map(r=>({r,d:map.distance(scope.origin,[r[1],r[2]])})).filter(x=>x.d<=radius).sort((a,b)=>a.d-b.d||a.r[0].localeCompare(b.r[0])).map(x=>entry(x.r,x.d));
    return {key:'village',label,count:rows.length,state:rows.length?'ready':'empty',rows};
   }catch(e){console.warn('Village report:',e);return unavailable();}
  }
  function startDirectory(){
   if(!badge){const b=L.control({position:'bottomleft'});b.onAdd=()=>{badge=textNode('div','หมู่บ้าน / ชุมชน · กำลังโหลด');badge.className='emcc-village-count';badge.style.cssText='background:rgba(255,255,255,.94);color:#59400B;border:1px solid #DCCB90;border-radius:8px;padding:4px 8px;font:600 11px/1.4 Sarabun,system-ui,sans-serif;box-shadow:0 1px 4px #0002;max-width:calc(100vw - 80px);pointer-events:none;';return badge;};b.addTo(map);}
   global.addEventListener('risk-radius-scope',()=>{clearTimeout(directoryTimer);directoryTimer=setTimeout(()=>refreshDirectory(),0);});
   refreshDirectory();
  }
  group.on('add',schedule);group.on('remove',()=>{serial++;clearTimeout(timer);clear('off');});map.on('moveend zoomend resize',schedule);
  global.addEventListener('risk-radius-scope',schedule);
  return {title:TITLE,layer:group,refreshNow,hint,legend,appendLegend,startDirectory,directoryGroup,reportGroup,retryDirectory:()=>refreshDirectory(true,true)};
 }
 global.EMCCVillages={create,title:TITLE};
})(window);
