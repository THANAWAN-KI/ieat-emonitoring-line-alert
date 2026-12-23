/* Risk Map 3D presentation mode. Lazy-loaded, read-only snapshot of the existing Leaflet map. */
(()=>{
'use strict';
if(new URLSearchParams(location.search).get('maponly')==='contour')return;
const LIB='https://cdn.jsdelivr.net/npm/maplibre-gl@5.6.0/dist/';
const IMAGERY='https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
const DEM='https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png';
const EMPTY=()=>({type:'FeatureCollection',features:[]});
const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!=null)x.textContent=text;return x;};
const css=el('style');css.id='riskTerrain3DStyles';css.textContent=[
'#map .risk-terrain-launch{font:800 13px/1 Sarabun,system-ui,sans-serif!important;letter-spacing:-.5px!important;color:#1D1918!important}',
'#riskTerrain3D[hidden]{display:none!important}',
'#riskTerrain3D{position:fixed;isolation:isolate;z-index:30020;overflow:hidden;background:#152a3b;color:#fff;box-sizing:border-box;font:400 13px/1.4 Sarabun,system-ui,sans-serif;--terrain-panel:rgba(15,32,49,.85)}',
'#riskTerrain3D *{box-sizing:border-box}#riskTerrain3DMap{position:absolute;inset:0;z-index:0;background:#152a3b}',
'#riskTerrain3D .terrain-top{position:absolute;z-index:3;inset:11px 12px auto;display:flex;justify-content:space-between;gap:8px;align-items:flex-start;pointer-events:none}',
'#riskTerrain3D .terrain-title,#riskTerrain3D .terrain-actions,#riskTerrain3D .terrain-status,#riskTerrain3D .terrain-help{pointer-events:auto;background:var(--terrain-panel);border:1px solid #ffffff45;backdrop-filter:blur(9px);box-shadow:0 3px 16px #0003;border-radius:12px}',
'#riskTerrain3D .terrain-title{padding:9px 12px;max-width:70%;min-width:0}#riskTerrain3D .terrain-title strong{display:block;font-size:15px;font-weight:700;line-height:1.3;color:#fff}#riskTerrain3D .terrain-title small{display:block;color:#E0EDF1;font-size:11px;margin-top:2px}',
'#riskTerrain3D .terrain-actions{display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end;padding:4px;max-width:100%}',
'#riskTerrain3D .terrain-actions button,#riskTerrain3D .terrain-help button{display:inline-flex!important;justify-content:center;align-items:center;min-height:34px;padding:6px 11px!important;border-radius:8px!important;border:1px solid #FFFFFF30!important;background:#FFFFFF14!important;color:#fff!important;font:600 12px/1.2 Sarabun,system-ui,sans-serif!important;box-shadow:none!important;white-space:nowrap}',
'#riskTerrain3D .terrain-actions button:hover:not(:disabled),#riskTerrain3D .terrain-help button:hover:not(:disabled){background:#FFFFFF30!important}#riskTerrain3D .terrain-actions #riskTerrainClose{background:#E4DCF4!important;color:#1D1918!important;border-color:#CFC8E2!important}#riskTerrain3D button:focus-visible{outline:2px solid #8DD5D8!important;outline-offset:2px!important}',
'#riskTerrain3D .terrain-actions button:disabled{opacity:.45;cursor:not-allowed}',
'#riskTerrain3D .terrain-status{position:absolute;left:12px;right:12px;top:78px;z-index:4;padding:9px 12px;color:#fff;display:flex;align-items:center;gap:8px;width:max-content;max-width:calc(100% - 24px);font-size:12px}#riskTerrain3D .terrain-status[hidden]{display:none!important}',
'#riskTerrain3D .terrain-help{position:absolute;z-index:2;bottom:36px;left:12px;max-width:calc(100% - 24px);padding:7px 10px;font-size:11px;color:#EAF5F8;line-height:1.35}#riskTerrain3D .terrain-help .terrain-count{color:#fff;font-weight:600}#riskTerrain3D .terrain-help a{color:#D4E9EE;text-decoration:underline}',
'#riskTerrain3D .terrain-marker{position:absolute;pointer-events:auto;cursor:help}#riskTerrain3D .terrain-marker svg{width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 1px 1.5px #17242F70)}#riskTerrain3D .terrain-marker .rm-radius-count{position:absolute;right:-7px;top:-6px;background:#fff;color:#263326;border:1px solid #3c453b;border-radius:9px;padding:0 4px;font:700 10px/15px Sarabun,sans-serif;min-width:16px;text-align:center}',
'#riskTerrain3D .terrain-incident{background:#C50909;border:2px solid #fff;border-radius:50%;width:20px;height:20px;box-shadow:0 1px 5px #0008;display:grid;place-items:center}#riskTerrain3D .terrain-incident::before{content:"";width:6px;height:6px;background:#fff;border-radius:50%}',
'#riskTerrain3D .maplibregl-ctrl-top-right{top:82px;right:6px}#riskTerrain3D .maplibregl-ctrl-attrib{font-size:10px!important}#riskTerrain3D .maplibregl-popup-content{color:#1D1918;font-family:Sarabun,system-ui,sans-serif}',
'@media(max-width:760px){#riskTerrain3D .terrain-top{inset:7px 7px auto;gap:4px;flex-direction:column}#riskTerrain3D .terrain-title{padding:6px 9px;max-width:100%}#riskTerrain3D .terrain-actions{max-width:100%;justify-content:flex-start}#riskTerrain3D .terrain-actions button{min-height:31px;padding:5px 8px!important;font-size:11px!important}#riskTerrain3D .terrain-status{top:112px;left:7px;right:7px}#riskTerrain3D .maplibregl-ctrl-top-right{top:104px}#riskTerrain3D .terrain-help{left:7px;bottom:31px;max-width:calc(100% - 14px)}}'
].join('\n');document.head.append(css);
let panel=null,scene=null,launcher=null,sourceMap=null,observer=null,loading=null,ready=false,session=0,cloneSerial=0,markers=[],timeout=null,frame=0,underlyingView=null;
function library(){if(window.maplibregl?.Map)return Promise.resolve(window.maplibregl);if(loading)return loading;loading=new Promise((resolve,reject)=>{
 const link=el('link');link.rel='stylesheet';link.href=LIB+'maplibre-gl.css';document.head.append(link);
 const script=el('script');script.src=LIB+'maplibre-gl.js';script.async=true;let finished=false;
 const done=error=>{if(finished)return;finished=true;clearTimeout(timer);if(error){script.remove();link.remove();reject(error);}else if(window.maplibregl?.Map)resolve(window.maplibregl);else reject(new Error('MapLibre unavailable'));};
 const timer=setTimeout(()=>done(new Error('โหลดเครื่องมือ 3D เกินเวลา')),17000);
 script.onload=()=>done();script.onerror=()=>done(new Error('โหลดเครื่องมือ 3D ไม่สำเร็จ'));document.head.append(script);
 }).catch(err=>{loading=null;throw err;});return loading;}
function validColor(x,fallback){return typeof x==='string'&&/^#[0-9a-f]{3,8}$/i.test(x)?x:fallback;}
function alpha(x,fallback){return Number.isFinite(x)?Math.max(0,Math.min(1,x)):fallback;}
function ringAt(lat,lng,meters){const a=lat*Math.PI/180,b=lng*Math.PI/180,d=meters/6371008.8,pts=[];for(let i=0;i<=96;i++){const z=i/96*2*Math.PI,c=Math.asin(Math.sin(a)*Math.cos(d)+Math.cos(a)*Math.sin(d)*Math.cos(z)),e=b+Math.atan2(Math.sin(z)*Math.sin(d)*Math.cos(a),Math.cos(d)-Math.sin(a)*Math.sin(c));pts.push([e*180/Math.PI,c*180/Math.PI]);}return pts;}
function collect(m){
 const data=EMPTY(),pins=[],seen=new Set(),view=m.getBounds();let incident=null;
 m.eachLayer(layer=>{
  const o=layer.options||{},f=layer.feature,geom=f?.geometry;
  if(geom&&['Polygon','MultiPolygon','LineString','MultiLineString'].includes(geom.type)){
   if(layer.getBounds&&!layer.getBounds().intersects(view))return;
   if(seen.has(layer))return;seen.add(layer);
   data.features.push({type:'Feature',geometry:geom,properties:{kind:'area',fill:validColor(o.fillColor,'#8564BA'),line:validColor(o.color,'#6F6294'),fo:alpha(o.fillOpacity,.12),lo:alpha(o.opacity,.7),weight:Math.min(4,Math.max(.5,Number(o.weight)||1))}});
   return;
  }
  if(String(o.className||'').includes('risk-analysis-ring')&&layer.getRadius&&layer.getLatLng){
   const c=layer.getLatLng();incident=[c.lng,c.lat];data.features.push({type:'Feature',geometry:{type:'Polygon',coordinates:[ringAt(c.lat,c.lng,layer.getRadius())]},properties:{kind:'radius',fill:'#FFFFFF',line:'#F2C230',fo:.025,lo:1,weight:2}});return;
  }
  if(!layer.getLatLng||!layer.getElement)return;
  const icon=layer.getElement();if(!icon||!icon.classList.contains('emcc-circle-marker')||!icon.querySelector('svg'))return;
  const xy=layer.getLatLng();if(!view.contains(xy))return;
  const svg=icon.querySelector('svg').cloneNode(true),renamed=new Map();
  for(const node of svg.querySelectorAll('[id]')){const before=node.id,after='r3d-'+(++cloneSerial);renamed.set(before,after);node.id=after;}
  for(const node of [svg,...svg.querySelectorAll('*')])for(const at of [...node.attributes]){
   let val=at.value;for(const [a,b] of renamed){val=val.replaceAll('url(#'+a+')','url(#'+b+')');if(val==='#'+a)val='#'+b;}if(val!==at.value)node.setAttribute(at.name,val);
  }
  const size=o.icon?.options?.iconSize||[30,30],w=Number(size.x??size[0])||30,h=Number(size.y??size[1])||30;
  const marker=el('div','terrain-marker');marker.style.width=w+'px';marker.style.height=h+'px';marker.setAttribute('aria-label',o.title||'ตำแหน่งข้อมูลจากแผนที่ 2 มิติ');marker.title=o.title||'ตำแหน่งข้อมูลจากแผนที่ 2 มิติ';marker.append(svg);
  const badge=icon.querySelector('.rm-radius-count');if(badge)marker.append(badge.cloneNode(true));
  pins.push({lngLat:[xy.lng,xy.lat],element:marker,anchor:icon.classList.contains('rm-risk-cluster')?'center':'bottom'});
 });
 if(!incident){const scope=window.emccRiskPlacesScope?.();if(scope){incident=[scope.center.lng,scope.center.lat];}}
 if(incident){const marker=el('div','terrain-incident');marker.title='จุดที่เลือกจากแผนที่ 2 มิติ';marker.setAttribute('aria-label',marker.title);pins.push({lngLat:incident,element:marker,anchor:'center'});}
 return {data,pins};
}
function refreshSnapshot(){
 if(!scene||!ready||!sourceMap)return;
 const snapshot=collect(sourceMap);scene.getSource('active-data')?.setData(snapshot.data);
 for(const marker of markers)marker.remove();markers=[];
 for(const p of snapshot.pins)markers.push(new window.maplibregl.Marker({element:p.element,anchor:p.anchor,occludedOpacity:.35}).setLngLat(p.lngLat).addTo(scene));
 panel.querySelector('.terrain-count').textContent='ข้อมูล 2 มิติที่โหลดแล้ว: '+snapshot.data.features.length.toLocaleString('th-TH')+' ขอบเขต / เส้น · '+snapshot.pins.length.toLocaleString('th-TH')+' หมุด / กลุ่ม';
}
function placePanel(){
 if(!panel||panel.hidden||!sourceMap)return;const r=sourceMap.getContainer().getBoundingClientRect();
 const left=Math.max(0,r.left),top=Math.max(0,r.top),right=Math.min(window.innerWidth,r.right),bottom=Math.min(window.innerHeight,r.bottom);
 if(right-left<80||bottom-top<80){panel.style.visibility='hidden';return;}
 panel.style.visibility='visible';Object.assign(panel.style,{left:left+'px',top:top+'px',width:(right-left)+'px',height:(bottom-top)+'px'});scene?.resize();
}
function schedulePanel(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;placePanel();});}
function close(){++session;clearTimeout(timeout);ready=false;observer?.disconnect();observer=null;window.removeEventListener('resize',schedulePanel);window.removeEventListener('scroll',schedulePanel,true);sourceMap?.off('moveend',onMapMove);for(const m of markers)m.remove();markers=[];if(scene){scene.remove();scene=null;}if(panel){panel.remove();panel=null;}sourceMap=null;underlyingView=null;launcher?.setAttribute('aria-expanded','false');launcher?.focus({preventScroll:true});}
function onMapMove(){
 if(!panel||!sourceMap||!underlyingView)return;
 const c=sourceMap.getCenter(),z=sourceMap.getZoom();
 if(Math.abs(c.lat-underlyingView.lat)>0.001||Math.abs(c.lng-underlyingView.lng)>0.001||Math.abs(z-underlyingView.zoom)>.25)close();
}
function makePanel(){
 panel=el('section');panel.id='riskTerrain3D';panel.setAttribute('aria-label','ภูมิประเทศ 3 มิติ');panel.setAttribute('data-html2canvas-ignore','true');
 panel.innerHTML='<div id="riskTerrain3DMap"></div><div class="terrain-top"><div class="terrain-title"><strong>ภูมิประเทศ 3 มิติ</strong><small>มุมมองนำเสนอ · ภาพถ่ายดาวเทียมและระดับความสูงจริง</small></div><div class="terrain-actions"><button id="riskTerrainHome" type="button" disabled>ทั่วประเทศ</button><button id="riskTerrainPitch" type="button" disabled>มุมมองตรง</button><button id="riskTerrainRefresh" type="button" disabled>อัปเดตหมุด</button><button id="riskTerrainClose" type="button">กลับ 2D</button></div></div><div class="terrain-status" role="status" aria-live="polite">กำลังโหลดภูมิประเทศ 3 มิติ…</div><div class="terrain-help"><div class="terrain-count">กำลังโหลดข้อมูลจากแผนที่ 2 มิติ</div><div>หมุน/ซูมเพื่อดูภูมิประเทศ · ความสูงขยาย 1.35 เท่า · ใช้ 2D สำหรับวิเคราะห์ลม ระยะ และ PNG</div><div>ภาพ © Esri · DEM <a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener">Mapzen / AWS Terrain Tiles</a> · SRTM/GMTED © USGS · ETOPO1 NOAA</div></div>';
 document.body.append(panel);panel.querySelector('#riskTerrainClose').onclick=close;
 panel.querySelector('#riskTerrainHome').onclick=()=>{if(scene&&ready)scene.fitBounds([[97.3,5.6],[105.7,20.5]],{padding:45,pitch:30,bearing:0,duration:600});};
 panel.querySelector('#riskTerrainPitch').onclick=()=>{if(!scene||!ready)return;const flat=scene.getPitch()>5;scene.easeTo({pitch:flat?0:55,bearing:0,duration:500});panel.querySelector('#riskTerrainPitch').textContent=flat?'เอียง 3D':'มุมมองตรง';};
 panel.querySelector('#riskTerrainRefresh').onclick=refreshSnapshot;
}
async function open(){
 if(panel){close();return;}
 const m=window.emccRiskPlacesMap?.();if(!m){return;}
 sourceMap=m;const center=m.getCenter(),z=m.getZoom();underlyingView={lat:center.lat,lng:center.lng,zoom:z};
 document.querySelector('#emccPlacesClose')?.click(); // close separate place search before presentation.
 makePanel();launcher.setAttribute('aria-expanded','true');
 if(window.matchMedia('(max-width:760px)').matches)m.getContainer().scrollIntoView({block:'start',behavior:'instant'});
 placePanel();observer=new ResizeObserver(schedulePanel);observer.observe(m.getContainer());window.addEventListener('resize',schedulePanel);window.addEventListener('scroll',schedulePanel,true);m.on('moveend',onMapMove);
 const token=++session,status=panel.querySelector('.terrain-status');
 try{
  const lib=await library();if(token!==session||!panel)return;
  if(typeof lib.supported==='function'&&!lib.supported())throw Error('เครื่องนี้ไม่รองรับ WebGL');
  const style={version:8,sources:{
   imagery:{type:'raster',tiles:[IMAGERY],tileSize:256,maxzoom:19,attribution:'Tiles © Esri, Maxar, Earthstar Geographics, GIS User Community'},
   terrain:{type:'raster-dem',tiles:[DEM],tileSize:256,maxzoom:15,encoding:'terrarium',attribution:'Mapzen Terrain Tiles · USGS SRTM/GMTED2010 · NOAA ETOPO1'},
   'active-data':{type:'geojson',data:EMPTY()}
  },layers:[
   {id:'imagery',type:'raster',source:'imagery',paint:{'raster-saturation':.08}},
   {id:'risk-fill',type:'fill',source:'active-data',filter:['==',['geometry-type'],'Polygon'],paint:{'fill-color':['get','fill'],'fill-opacity':['get','fo']}},
   {id:'risk-line',type:'line',source:'active-data',paint:{'line-color':['get','line'],'line-opacity':['get','lo'],'line-width':['get','weight']}}
  ],terrain:{source:'terrain',exaggeration:1.35}};
  scene=new lib.Map({container:panel.querySelector('#riskTerrain3DMap'),style,center:[center.lng,center.lat],zoom:Math.max(2,Math.min(17,z-1)),pitch:z<8?32:55,bearing:0,maxPitch:70,maxZoom:18,minZoom:2,attributionControl:{compact:true},renderWorldCopies:false,fadeDuration:150,antialias:true,maxBounds:[[88,-5],[115,32]]});
  scene.addControl(new lib.NavigationControl({visualizePitch:true}),'top-right');
  scene.addControl(new lib.ScaleControl({unit:'metric'}),'bottom-right');
  let failures=0,loaded=false;
  scene.on('error',()=>{if(token!==session||!panel)return;if(++failures>=3&&!loaded){status.hidden=false;status.textContent='บางส่วนของภาพถ่ายหรือระดับความสูงโหลดไม่ได้ ลองกลับเป็น 2D แล้วเปิดใหม่';}});
  scene.on('load',()=>{if(token!==session||!scene||!panel)return;ready=true;refreshSnapshot();for(const button of panel.querySelectorAll('.terrain-actions button'))button.disabled=false;});
  scene.on('idle',()=>{if(token!==session||!scene||!panel)return;if(scene.isSourceLoaded('imagery')&&scene.isSourceLoaded('terrain')&&scene.getTerrain()){loaded=true;clearTimeout(timeout);status.hidden=true;}});
  timeout=setTimeout(()=>{if(token===session&&!loaded&&panel){status.hidden=false;status.textContent='ยังโหลดภาพถ่ายหรือ DEM ไม่ครบ · กลับ 2D เพื่อใช้งานตามปกติ';}},35000);
 }catch(e){if(token!==session||!panel)return;status.hidden=false;status.textContent='เปิด 3 มิติไม่สำเร็จ · '+(e?.message||'ตรวจสอบการเชื่อมต่อ')+' · กดกลับ 2D';}
}
function install(){const stack=document.querySelector('#map .risk-map-tool-stack');if(!stack)return false;if(document.getElementById('riskTerrainLaunch'))return true;launcher=el('button','emcc-map-control risk-map-quick-btn risk-terrain-launch','3D');launcher.id='riskTerrainLaunch';launcher.type='button';launcher.title='แผนที่ภูมิประเทศ 3 มิติ (โหมดนำเสนอ)';launcher.setAttribute('aria-label',launcher.title);launcher.setAttribute('aria-expanded','false');launcher.onclick=open;stack.append(launcher);return true;}
if(!install()){const watch=new MutationObserver(()=>{if(install())watch.disconnect();});watch.observe(document.documentElement,{childList:true,subtree:true});}
window.addEventListener('risk-radius-scope',()=>{if(panel)close();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel){e.stopPropagation();close();}},true);
})();