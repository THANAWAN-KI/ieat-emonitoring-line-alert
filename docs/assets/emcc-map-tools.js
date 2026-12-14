(()=>{'use strict';
const paths={...{plus:'M12 5v14M5 12h14',minus:'M5 12h14',home:'M3 10l9-7 9 7M5 9v12h5v-7h4v7h5V9',measure:'M3 8h18v8H3zM7 8v4m5-4v3m5-3v4',basemap:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15',layers:'M12 3 3 8l9 5 9-5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5',compass:'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M16 8l-2 6-6 2 2-6z',full:'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6',exit:'M3 9h6V3m12 6h-6V3M9 21v-6H3m12 6v-6h6',close:'M6 6l12 12M18 6 6 18'},search:'M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',locate:'M12 2v4m0 12v4M2 12h4m12 0h4M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0',info:'M12 11v6m0-10h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',motion:'M2 12h4l3-7 5 14 3-7h5',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',legend:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',spatial:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 3v9l6 6'};
const ns='http://www.w3.org/2000/svg';
function icon(key){const svg=document.createElementNS(ns,'svg');for(const [k,v] of Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true','data-emcc-glyph':''}))svg.setAttribute(k,v);const p=document.createElementNS(ns,'path');p.setAttribute('d',paths[key]);svg.append(p);return svg;}
function decorate(el,key){if(!el||!paths[key])return;const existing=el.querySelector(':scope > svg[data-emcc-glyph]');if(existing&&el.dataset.emccTool===key)return;el.dataset.emccTool=key;el.classList.add('emcc-map-control');for(const child of [...el.childNodes]){if(child.nodeType===3||child.nodeType===1&&child.matches('svg,span,i'))child.remove();}el.prepend(icon(key));}
const rules={'[data-map-action="zoom-in"]':'plus','[data-map-action="zoom-out"]':'minus','[data-map-action="north"]':'compass','[data-map-action="locate"]':'locate','[data-panel="search-panel"]':'search','[data-panel="basemap-panel"]':'basemap','[data-panel="measure-panel"]':'measure','[data-panel="layers-panel"]':'layers','[data-panel="info-panel"]':'info','#mapHome':'home','#mapLocate':'locate','#mapMotion':'motion','#mapLayerMenu > summary':'layers','#emonMapHome':'home','#emonMapExport':'download','#emonLayerMenu > summary':'layers','#gisFilterMenu > summary':'search','#emonSpatialTool':'spatial','#emonLegendToggle':'legend','#mapLegendToggle':'legend','.leaflet-control-layers-toggle':'layers'};
function apply(){for(const [selector,key] of Object.entries(rules))document.querySelectorAll(selector).forEach(el=>decorate(el,key));document.querySelectorAll('.leaflet-control-zoom-in,.leaflet-control-zoom-out').forEach(el=>decorate(el,el.classList.contains('leaflet-control-zoom-in')?'plus':'minus'));document.querySelectorAll('#fullscreen,#mapFull,#emonMapFull').forEach(el=>{if(el.id==='mapFull'&&!document.querySelector('.map-overlay'))return;decorate(el,document.fullscreenElement||el.getAttribute('aria-pressed')==='true'?'exit':'full');});}
let queued=false;function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;apply();});}document.addEventListener('fullscreenchange',schedule);new MutationObserver(records=>{if(records.some(r=>r.type==='childList'&&[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches?.('.leaflet-control-zoom-in,.leaflet-control-zoom-out,.leaflet-control-layers-toggle')||n.querySelector?.('.leaflet-control-zoom-in,.leaflet-control-zoom-out,.leaflet-control-layers-toggle')))))schedule();}).observe(document.body,{childList:true,subtree:true});apply();
})();

(()=>{
 const host=document.getElementById('coverageMapView');if(!host)return;
 const ns='http://www.w3.org/2000/svg',paths={plus:'M12 5v14M5 12h14',minus:'M5 12h14',home:'M3 10l9-7 9 7M5 9v12h5v-7h4v7h5V9',measure:'M3 8h18v8H3zM7 8v4m5-4v3m5-3v4',basemap:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15',layers:'M12 3 3 8l9 5 9-5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5',compass:'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M16 8l-2 6-6 2 2-6z',full:'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6',exit:'M3 9h6V3m12 6h-6V3M9 21v-6H3m12 6v-6h6',close:'M6 6l12 12M18 6 6 18'},labels={plus:'ซูมเข้า',minus:'ซูมออก',home:'กลับสู่มุมมองเริ่มต้น',measure:'วัดระยะทาง',basemap:'แผนที่พื้นฐาน',layers:'ชั้นข้อมูลแผนที่',compass:'เข็มทิศ',full:'เปิดแผนที่เต็มจอ',exit:'ออกจากแผนที่เต็มจอ'};
 const controls=new Map();let angle=0,rotationHandle,pending=false;
 function attach(native,key){
  if(!native||native.classList.contains('chemical-map-proxy'))return;
  let entry=controls.get(key);
  if(entry?.native!==native){
   if(entry){entry.row.remove();entry.native.classList.remove('chemical-native-control');}
   const proxy=document.createElement('button');proxy.type='button';proxy.className='chemical-map-proxy';proxy.dataset.tool=key;
   const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.8');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');const path=document.createElementNS(ns,'path');svg.append(path);proxy.append(svg);
   const row=document.createElement('div');row.className='chemical-map-proxy-row';
   native.before(row);row.append(proxy);
   native.classList.add('chemical-native-control');native.style.setProperty('visibility','hidden','important');native.style.setProperty('opacity','0','important');native.setAttribute('tabindex','-1');
   proxy.addEventListener('click',event=>{event.stopPropagation();native.click();});
   entry={native,proxy,path,svg,row};controls.set(key,entry);
  }
  const {proxy,path,svg}=entry;const active=native.getAttribute('aria-pressed')==='true'||native.getAttribute('aria-expanded')==='true';
  const icon=key==='full'&&active?'exit':active&&['measure','basemap','layers'].includes(key)?'close':key;
  if(path.getAttribute('d')!==paths[icon])path.setAttribute('d',paths[icon]);
  const label=labels[icon]||labels[key];if(proxy.title!==label){proxy.title=label;proxy.setAttribute('aria-label',label);}
  const disabled=native.disabled===true||native.getAttribute('aria-disabled')==='true';if(proxy.disabled!==disabled)proxy.disabled=disabled;
  if(['full','measure','basemap','layers'].includes(key)){if(proxy.getAttribute('aria-pressed')!==String(active))proxy.setAttribute('aria-pressed',String(active));}
  svg.style.transform=key==='compass'?'rotate('+angle+'deg)':'none';
 }
 const selector='.esri-widget--button:not(.chemical-map-proxy),calcite-action';
 const control=node=>node?.matches(selector)?node:node?.querySelector(selector);
 function apply(){
  const left=host.querySelector('.esri-ui-top-left'),right=host.querySelector('.esri-ui-top-right');
  const zoom=left?.querySelector('.esri-zoom');const z=zoom?.querySelectorAll(selector);
  if(z?.length>=2){attach(z[0],'plus');attach(z[1],'minus');}
  attach(control(left?.querySelector('.esri-home')),'home');
  if(right){const expands=[...right.querySelectorAll('.esri-expand')].filter(n=>!n.parentElement?.closest('.esri-expand'));['measure','basemap','layers'].forEach((key,i)=>attach(control(expands[i]),key));attach(control(right.querySelector('.esri-compass')),'compass');attach(right.querySelector('.fire-map-fullscreen-button'),'full');}
  for(const [key,e] of controls){if(!e.native.isConnected){e.row.remove();controls.delete(key);}}
  const view=window.ieatChemicalMap?.view||window.ieatCoverageOverviewMap?.view;if(view&&!rotationHandle){angle=Number(view.rotation)||0;rotationHandle=view.watch('rotation',r=>{angle=Number(r)||0;schedule();});}
 }
 function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;apply();});}
 const observer=new MutationObserver(schedule);observer.observe(host,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed','aria-expanded','aria-disabled','disabled']});window.addEventListener('ieat-chemical-map-ready',schedule);schedule();
})();
