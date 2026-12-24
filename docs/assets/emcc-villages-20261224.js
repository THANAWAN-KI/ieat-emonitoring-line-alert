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
  group.on('add',schedule);group.on('remove',()=>{serial++;clearTimeout(timer);clear('off');});map.on('moveend zoomend resize',schedule);
  global.addEventListener('risk-radius-scope',schedule);
  return {title:TITLE,layer:group,refreshNow,hint,legend,appendLegend};
 }
 global.EMCCVillages={create,title:TITLE};
})(window);
