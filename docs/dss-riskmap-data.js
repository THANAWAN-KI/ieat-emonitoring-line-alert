(() => {
 'use strict';
 const firePointScales={estate:600000,hospital:180000,fire:180000,police:100000,community:65000,school:65000,business:6500,aqm:14000,wqm:14000,cem:8500,environment:35000,waterWatch:35000,wastewater:35000,airWatch:35000,waste:35000,hydrant:8500,cctv:7500};
 const firePointScale=id=>firePointScales[id]??35000;
 const persistentEmergencyKinds=new Set(['hospital','fire','police','community','communityRisk','school','hydrant','cctv','waterWatch','estate','aqm','wqm','cem','environment','airWatch']);
 const persistentEmergencyMap=()=>document.documentElement.hasAttribute('data-emergency');
 const fireLabelScales={estate:90000,hospital:38000,fire:38000,police:28000,community:15000,school:15000,
   business:3200,hydrant:4200,cctv:4000};
 const fireLabelScale=id=>fireLabelScales[id]??9500;
 const fireLabel=(color,size=10)=>({type:'text',color,haloColor:'#fff',haloSize:2,font:{family:'Sarabun',size,weight:'bold'}});
 const officialEmergencyIcons=(()=>{
  if(!document.documentElement.hasAttribute('data-emergency'))return null;
  // One icon source for ArcGIS renderers, analysis-result markers and map summary chips.
  const defs={
   business:['#004B8D','M6 23V12l7 4v-5l7 4V6h6v17H6Zm4-3h2m5 0h2m4 0h1'],
   community:['#199051','M4 15 10 9l6 6m-10-2v11h9v-9m1-2 6-6 6 6m-10-2v13h8V11m-16 13v-5h2m10 5v-6h2'],
   hospital:['#0082CA','M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6Z'],
   fire:['#CE1141','M16 27c-6 0-10-4-10-9 0-4 2-7 5-9 0 4 2 4 3 4 3-4 4-7 4-10 5 4 8 9 8 15 0 5-4 9-10 9Zm0-1c-3 0-4-2-4-4s2-4 4-6c2 2 4 4 4 6s-1 4-4 4Z'],
   hydrant:['#B55318','M11 26V12h10v14M7 26h18M10 12h12M13 12V9a3 3 0 0 1 6 0v3M11 16H7v6h4m10-6h4v6h-4'],
   cctv:['#384C68','M6 8h16v10H6zM22 11l5-3v10l-5-3M14 18v6h8'],
   police:['#264B72','M16 27c-7-3-10-7-10-13V7l10-3 10 3v7c0 6-3 10-10 13Zm-5-12 3 3 7-7'],
   school:['#936710','M4 12l12-6 12 6-12 6-12-6Zm5 3v7c4 4 10 4 14 0v-7m5-3v8'],
   estate:['#006B79','M6 26h20M7 26V8h10v18m0-12h8v12M10 12h4m-4 5h4m-4 5h4m6-3h2m-2 4h2'],
   aqm:['#426477','M5 11h15a3 3 0 1 0-3-3M5 16h20a3 3 0 1 1-3 3M8 22h8'],
   wqm:['#00788B','M16 5S8 15 8 20a8 8 0 0 0 16 0c0-5-8-15-8-15Zm-4 15c2-2 6 2 8 0'],
   cem:['#526576','M5 26h22M8 26V15l8 4v-6h5V6h5v20m-8-4h3m-10 0h2M23 3h3'],
   environment:['#467256','M8 25c7-9 16-13 18-20-13 0-20 6-20 13 0 5 4 6 7 6m-5 1 10-10'],
   waterWatch:['#00788B','M16 5S8 15 8 20a8 8 0 0 0 16 0c0-5-8-15-8-15Zm-4 15c2-2 6 2 8 0'],
   wastewater:['#376C83','M5 13h22v12H5zM10 13V7h12v6M8 19c3-3 5 3 8 0s5 3 8 0'],
   airWatch:['#426477','M5 11h15a3 3 0 1 0-3-3M5 16h20a3 3 0 1 1-3 3M8 22h8'],
   waste:['#59616A','M6 9h20M10 9l1 17h10l1-17M13 9V5h6v4m-6 5v8m6-8v8'],
   psm:['#AD7110','M16 5 28 26H4L16 5Zm0 8v6m0 3v1'],
   twelve:['#AD7110','M16 5 28 26H4L16 5Zm0 8v6m0 3v1'],
   office:['#526576','M7 27V5h18v22M12 10h2m4 0h2m-8 5h2m4 0h2m-6 12v-6h4v6'],
   parcel:['#566B75','M5 8l7-4 8 4 7-4v21l-7 4-8-4-7 4V8Zm7-4v21m8-17v21']
  };
  const pale=color=>'#'+color.slice(1).match(/../g).map(hex=>Math.round(parseInt(hex,16)*.14+255*.86).toString(16).padStart(2,'0')).join('');
  const svg=id=>{
   // Fire incident is a solid red location pin, distinct from the light-centred fire station symbol.
   if(id==='incident'&&document.documentElement.dataset.emergency==='fire'){
    return '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="56" viewBox="0 0 48 56"><path d="M24 2C11.6 2 2 11.5 2 24c0 12.5 10.7 21.5 22 30 11.3-8.5 22-17.5 22-30C46 11.5 36.4 2 24 2Z" fill="#CE1141" stroke="#fff" stroke-width="2.1" stroke-linejoin="round"/><circle cx="24" cy="22.5" r="16.3" fill="none" stroke="#fff" stroke-width="1.5"/><path fill="#fff" fill-rule="evenodd" d="M24 8c1 6-3 9 1 13 1.5-2 3.5-4.2 3.8-7.6 4.5 4.8 7 9.7 6.1 14.6-1 5.4-5.8 9.1-11.1 9.1-6.4 0-11.3-4.8-11.3-11.2 0-5.1 3.2-9.6 6.8-12.4-.8 4.4.5 6.8 2.4 8.3C19.7 16.3 23.2 12.8 24 8Zm-.1 15.8c-.7 3-4.2 4.8-4.2 8.1a4.4 4.4 0 0 0 8.8 0c0-2.9-2.6-5.6-4.6-8.1Z"/></svg>';
   }
   const [color,glyph]=id==='incident'?['#CE1141','M16 8v12m0 5v.3']:(defs[id==='communityRisk'?'community':id]||defs.environment);
   const weight=id==='incident'?3.2:2.1;
   return '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="56" viewBox="0 0 48 56"><path d="M24 2C11.6 2 2 11.5 2 24c0 12.5 10.7 21.5 22 30 11.3-8.5 22-17.5 22-30C46 11.5 36.4 2 24 2Z" fill="'+color+'" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><circle cx="24" cy="22.5" r="16.3" fill="'+pale(color)+'" stroke="#fff" stroke-width=".8"/><g transform="translate(10.4 8.9) scale(.85)" fill="none" stroke="'+color+'" stroke-width="'+weight+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyph+'"/></g></svg>';
  };
  const url=id=>'data:image/svg+xml,'+encodeURIComponent(svg(id));
  // ArcGIS picture markers are centered unless yoffset is set. The pin tip is (24,54).
  const marker=(id,height=32)=>({type:'picture-marker',url:url(id),width:height*48/56,height,yoffset:height*(54-28)/56});
  return Object.freeze({svg,url,marker});
 })();
 if(officialEmergencyIcons)window.ieatEmergencyMapIcons=officialEmergencyIcons;
 const fireIncidentPinUrl=officialEmergencyIcons?officialEmergencyIcons.url('incident'):'data:image/svg+xml;charset=utf-8,'+encodeURIComponent("<svg version=\"1.0\" id=\"Layer_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" viewBox=\"0 0 64 64\" enable-background=\"new 0 0 64 64\" xml:space=\"preserve\"><g><g><path fill=\"#394240\" d=\"M32 0C18.745 0 8 10.745 8 24c0 5.678 2.502 10.671 5.271 15l17.097 24.156C30.743 63.686 31.352 64 32 64s1.257-.314 1.632-.844L50.729 39C53.375 35.438 56 29.678 56 24 56 10.745 45.255 0 32 0ZM48.087 39h-.01L32 61 15.923 39h-.01C13.469 35.469 10 29.799 10 24 10 11.85 19.85 2 32 2s22 9.85 22 22c0 5.799-3.719 11.781-5.913 15Z\"/><path fill=\"#394240\" d=\"M32 14c-5.523 0-10 4.478-10 10s4.477 10 10 10 10-4.478 10-10-4.477-10-10-10Zm0 18c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8Z\"/><path fill=\"#394240\" d=\"M32 10c-7.732 0-14 6.268-14 14s6.268 14 14 14 14-6.268 14-14-6.268-14-14-14Zm0 26c-6.627 0-12-5.373-12-12s5.373-12 12-12 12 5.373 12 12-5.373 12-12 12Z\"/></g><g><path fill=\"#FE5000\" d=\"M32 12c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12Zm0 22c-5.522 0-10-4.477-10-10s4.478-10 10-10 10 4.477 10 10-4.478 10-10 10Z\"/><path fill=\"#FE5000\" d=\"M32 2C19.85 2 10 11.85 10 24c0 5.799 3.469 11.469 5.913 15h.01L32 61l16.077-22h.01C50.281 35.781 54 29.799 54 24 54 11.85 44.15 2 32 2Zm0 36c-7.732 0-14-6.268-14-14s6.268-14 14-14 14 6.268 14 14-6.268 14-14 14Z\"/></g><path opacity=\".2\" fill=\"#231F20\" d=\"M32 12c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12Zm0 22c-5.522 0-10-4.477-10-10s4.478-10 10-10 10 4.477 10 10-4.478 10-10 10Z\"/></g></svg>");
 function positionFireIncidentLabel(label,point,width,height,markerHeight){
   label.hidden=!point||point.x<0||point.x>width||point.y<0||point.y>height;
   if(label.hidden)return;
   label.style.maxWidth=Math.min(270,Math.max(50,(width-30)/2))+'px';
   const gap=markerHeight*.46+5;
   const right=point.x+gap+label.offsetWidth<=width-5||point.x<width/2;
   label.dataset.side=right?'right':'left';
   const x=right?point.x+gap:point.x-gap-label.offsetWidth;
   label.style.left=Math.max(5,Math.min(width-label.offsetWidth-5,x))+'px';
   label.style.top=Math.max(5,Math.min(height-label.offsetHeight-5,point.y-markerHeight*.58-label.offsetHeight/2))+'px';
 }
 const fireMapTransferKey='ieat-fire-analysis-map-v1';
 function transferredFireMap(context){
   try{
     const saved=JSON.parse(sessionStorage.getItem(fireMapTransferKey)||'null');
     if(saved&&saved.lat===context?.point?.lat&&saved.lng===context.point.lng&&
       saved.km===context.km&&saved.incidentType===context.incidentType&&saved.company===context.company&&
       typeof saved.image==='string'&&saved.image.startsWith('data:image/jpeg;'))return saved.image;
   }catch{}
   return null;
 }
 const webmapId='9c25f3f77ba5481cb481b402177884c2',portalUrl='https://ieat.maps.arcgis.com';
 const base='https://services5.arcgis.com/XbJa06Lil6auloCa/arcgis/rest/services/';
 const riskMapLayers=new Map();
 function syncRiskCards(){
   document.querySelectorAll('#coverageRisk [data-risk-field]').forEach(card=>{
     const layer=riskMapLayers.get(card.dataset.riskField);
     card.disabled=!layer;
     if(layer)card.setAttribute('aria-pressed',String(layer.visible));
     card.querySelector('.risk-layer-state').textContent=layer?(layer.visible?'เปิดบนแผนที่':'ปิดบนแผนที่'):'แผนที่ยังไม่พร้อม';
   });
 }
 const datasets=[
 {id:'estate',label:'นิคมอุตสาหกรรม / ท่าเรือฯ',path:'e_PP_2025/FeatureServer/1',names:['สำนักงานนิคมฯ'],estates:['สำนักงานนิคมฯ'],color:'#00b1c1'},
 {id:'hospital',label:'โรงพยาบาล',path:'Hospital_Locations/FeatureServer/0',names:['โรงพยาบาล'],estates:['นิคมอุตสาหกรรม'],color:'#d6083b'},
 {id:'fire',label:'สถานีดับเพลิง',path:'Risk_Map_WFL1/FeatureServer/3',names:['Name'],estates:['IEAT'],color:'#ea7125'},
 {id:'police',label:'สถานีตำรวจ',path:'Risk_Map_WFL1/FeatureServer/5',names:['Name'],estates:['IEAT'],color:'#0072cf'},
 {id:'community',label:'ชุมชน',path:'Map/FeatureServer/1',names:['Name'],estates:['IEAT'],color:'#55a51c'},
 {id:'hydrant',label:'หัวจ่ายน้ำ',path:'Risk_Map_WFL1/FeatureServer/4',names:['Name'],estates:['IEAT'],color:'#00b1c1'},
 {id:'cctv',label:'CCTV',path:'ตำแหน่งกล้องCCTV/FeatureServer/7',names:['Name'],estates:['IEAT'],color:'#8f2bbc'},
 {id:'business',label:'ผู้ประกอบการ',where:'ชื่อบริษัทภาษาไทย IS NOT NULL',path:'ข้อมูลผู้ประกอบการ_e_PP/FeatureServer/0',names:['ชื่อบริษัทภาษาไทย','ชื่อบริษัทภาษาไทย_สั้','ชื่อบริษัทภาษาอังกฤษ','Name_Parcel_1'],estates:['นิคมอุตสาหกรรม'],color:'#0072cf'}
 ].map(d=>({...d,rows:[],status:'loading',total:null}));
 const cardIcons={"estate":"<svg viewBox=\"0 0 508 508\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#BC3F2C\" d=\"M253.6,161.2c42.8,0,77.6-34.8,77.6-77.6c0-42.8-34.8-77.6-77.6-77.6S176,40.8,176,83.6C176,126.4,210.8,161.2,253.6,161.2z\"/><path d=\"M253.6,167.2c-46,0-83.6-37.6-83.6-83.6S207.6,0,253.6,0s83.6,37.6,83.6,83.6S299.6,167.2,253.6,167.2z M253.6,8C212,8,178,42,178,83.6s34,75.6,75.6,75.6s75.6-34,75.6-75.6S295.2,8,253.6,8z\"/><path d=\"M253.6,438c-2.4,0-4-1.6-4-4V166c0-2.4,1.6-4,4-4s4,1.6,4,4v268C257.6,436.4,256,438,253.6,438z M305.6,88.4c-2.4,0-4-1.6-4-4c0-26.4-21.6-48-48-48c-2.4,0-4-1.6-4-4s1.6-4,4-4c30.8,0,56,25.2,56,56C309.6,86.8,308,88.4,305.6,88.4z\"/><path d=\"M253.6,508C144,508,58.4,475.6,58.4,434c0-36.4,65.2-66.4,158.8-72.8c2,0,4,1.6,4.4,3.6c0,2.4-1.6,4-3.6,4.4c-86.4,6-151.2,34-151.2,64.8c0,36,85.6,66,187.2,66s187.2-30.4,187.2-66c0-30.8-65.2-58.8-151.2-64.8c-2.4,0-4-2-3.6-4.4c0-2.4,2-4,4.4-3.6c93.6,6.4,158.8,36.4,158.8,72.8C448.8,475.2,363.2,508,253.6,508z M253.6,461.6c-33.2,0-68-9.6-68-27.6c0-13.2,20.4-23.6,51.6-26.8c2-0.4,4,1.6,4.4,3.6s-1.6,4-3.6,4.4c-27.6,2.8-44.4,11.6-44.4,18.8c0,9.2,25.6,19.6,60,19.6s60-10.4,60-19.6c0-7.2-16.8-16-44.4-18.8c-2-0.4-4-2-3.6-4.4c0.4-2,2-4,4.4-3.6c31.2,2.8,51.6,13.6,51.6,26.8C321.6,452,286.8,461.6,253.6,461.6z\"/></svg>","hospital":"<svg viewBox=\"0 0 507.114 507.114\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#61C2AB\" stroke=\"#000\" stroke-width=\"8\" stroke-linejoin=\"round\" d=\"M500.157,473.557l-66-308h-48.4c-5.6,128-129.2,203.6-130.4,204.4c-0.4,0-0.8,0.8-1.2,0.8s-0.8-1.2-1.2-1.2c-1.2-0.8-124.8-76-130.4-204h-50.4l-66,308H500.157z\"/><path fill=\"#DF5C4E\" stroke=\"#000\" stroke-width=\"8\" d=\"M254.157,31.557c-70.4,0-128,57.2-128,128c0,2.8,0,6,0.4,8.8c5.2,118.8,115.6,191.6,127.6,199.2c12-7.6,122.4-80.4,127.6-199.2c0-2.8,0.4-6,0.4-8.8C382.157,89.157,324.557,31.557,254.157,31.557z\"/><circle cx=\"254.157\" cy=\"159.557\" r=\"98\" fill=\"#BC3F2C\" stroke=\"#000\" stroke-width=\"8\"/><circle cx=\"254.157\" cy=\"159.557\" r=\"62.8\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"8\"/></svg>","fire":"<svg viewBox=\"0 0 504 504\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#000\" stroke-width=\"8\" stroke-linejoin=\"round\"><path fill=\"#F4EFEF\" d=\"M8,87.838L170.8,49.438 333.2,126.238 496,87.838V415.838L333.2,454.238 170.8,377.438 8,415.838Z\"/><path fill=\"#E8E3E3\" d=\"M170.8,49.438L333.2,126.238V454.238L170.8,377.438Z\"/><path fill=\"#FFC52F\" d=\"M375.6,209.038c-1.6-5.2-8-9.2-17.2-10.4l-23.6-3.2l-35.6-5.2c-0.8,0-1.2-0.4-1.6-1.2l-26.8-53.6c-4-8.4-9.6-13.2-15.2-13.2c-5.6,0-11.2,4.8-15.2,13.2l-26.4,53.6c-0.4,0.4-0.8,0.8-1.6,1.2l-43.2,6.4l-16,2.4c-9.2,1.2-15.6,5.2-17.2,10.4c-1.6,5.2,0.8,11.6,7.6,18.4c0.4,0,0.4,0.4,0.8,0.8l25.2,24.4l17.6,17.2c0.4,0.4,0.8,1.2,0.4,1.6l-10,59.2c-1.2,8-0.4,14,2.8,18c4.4,5.2,12.4,5.2,22,0l52.8-28c0.4-0.4,1.2-0.4,2,0l53.2,27.6c9.6,4.8,16.8,4.8,21.2,0c1.2-1.6,2-3.6,2-6v-12.4l-9.6-58.8c0-0.8-0.4-1.2,0.4-1.6l9.2-9.6v-0.4c0-1.2,1.6-2,2.8-2h0.4l31.2-30.4C374.4,221.038,377.2,214.238,375.6,209.038z\"/></g></svg>","police":"<svg viewBox=\"0 0 504.4 504.4\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#E36D60\" stroke=\"#000\" stroke-width=\"8\" d=\"M64.6,193.2c0,183.6,172.8,295.6,187.6,304.8c14.8-9.2,187.6-121.2,187.6-304.8c0-103.6-84.4-187.6-187.6-187.6S64.6,89.6,64.6,193.2z\"/><path fill=\"#BC3F2C\" stroke=\"#000\" stroke-width=\"8\" d=\"M250.6,147.2c-12.4-20.8-34.4-33.6-58.8-33.6c-38,0-68.8,30.8-68.8,68.8C123,264,241,326,252.2,331.6c11.2-5.6,129.2-67.6,129.2-149.2c0-38-30.8-68.8-68.8-68.8c-24.4,0-46.4,12.4-58.8,33.6C253,148.4,251.4,148.4,250.6,147.2z\"/><path fill=\"#fff\" stroke=\"#000\" stroke-width=\"8\" d=\"M275,160c8-13.6,22-21.6,37.6-21.6c11.6,0,22.4,4.4,30.8,12.4l.4,.8l12.8,30v.8c0,58.8-86.4,110.8-103.6,120.8l-.8,.4l-.8-.4c-17.2-10-103.6-62-103.6-120.8c0-24.4,19.6-44,44-44c15.6,0,29.6,8,37.6,21.6c4.8,8,13.6,12.8,22.8,12.8C261.4,172.8,270.2,168,275,160z\"/></svg>","community":"<svg viewBox=\"0 0 504.4 504.4\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#EDC654\" stroke=\"#000\" stroke-width=\"8\" d=\"M252.2,5.6C148.6,5.6,64.6,90,64.6,193.2c0,183.6,172.8,295.6,187.6,304.8c14.8-9.2,187.6-121.2,187.6-304.8C439.8,89.6,355.8,5.6,252.2,5.6z\"/><path fill=\"#FFC52F\" stroke=\"#000\" stroke-width=\"8\" d=\"M381.8,161.6c-2-6-8.8-10-18.8-11.6l-64.8-9.2c-.8,0-1.2-.4-1.6-1.2l-29.2-58.4c-4.8-9.2-10.4-14.4-16.8-14.4c-6.4,0-12.4,5.2-16.8,14.4L205,140c-.4,.4-.8,.8-1.6,1.2l-64.4,9.6c-10.4,1.6-16.8,5.6-18.8,11.6s1.2,13.2,8.4,20l.8,.8l46.4,45.2c.4,.4,.8,1.2,.4,1.6l-10.8,64.4c-1.6,8.4-.4,15.6,3.2,19.6c4.8,5.6,13.6,5.6,24,0l57.6-30.4c.4-.4,1.2-.4,2,0l58,30.4c10.4,5.6,19.6,5.6,24,0c3.6-4,4.4-11.2,3.2-19.6L326.2,230c0-.8,0-1.2,.4-1.6l46.8-45.6C381,174.8,383.8,167.6,381.8,161.6z\"/><path fill=\"#EDC654\" stroke=\"#000\" stroke-width=\"8\" d=\"M341,178.4L313,206c-9.2,8.8-13.2,21.6-11.2,34.4l6.8,38.8c0,.8,0,1.6-.8,2c-.4,.4-1.6,.4-2,0L271,262.8c-11.2-5.6-25.2-5.6-36,0l-34.8,18.4l-.8,.4l-1.2-.4c-.8-.4-.8-1.2-.8-2l6.4-38.8c2-12.4-2-25.2-11.2-34.4l-28.4-27.6c-.4-.4-.8-1.2-.4-2s.8-1.2,1.6-1.2l38.8-5.6c12.8-2,23.6-10,29.2-21.2l17.2-35.6c.4-.8,1.2-1.2,1.6-1.2c.8,0,1.6,.4,1.6,1.2l17.6,35.2c0,.4,8.8,23.2,28.8,21.2h.4l39.2,5.6c.8,0,1.2,.8,1.6,1.2C341.4,177.2,341.4,178,341,178.4z\"/></svg>","hydrant":"<svg viewBox=\"0 0 503.6 503.6\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#000\" stroke-width=\"8\" stroke-linejoin=\"round\"><path fill=\"#F4EFEF\" d=\"M8,87.638L170.8,49.238 333.2,126.038 495.6,87.638V415.638L333.2,454.038 170.8,377.238 8,415.638Z\"/><path fill=\"#E8E3E3\" d=\"M170.8,49.238L333.2,126.038V454.038L170.8,377.238Z\"/><circle fill=\"#33A5D2\" cx=\"256.8\" cy=\"247.238\" r=\"110\"/><path fill=\"none\" stroke-linecap=\"round\" d=\"M256.8,194.838v111.2M201.6,247.238h111.2\"/></g></svg>","cctv":"<svg viewBox=\"0 0 508 508\" xmlns=\"http://www.w3.org/2000/svg\"><circle fill=\"#4BB19B\" stroke=\"#000\" stroke-width=\"8\" cx=\"254\" cy=\"254\" r=\"250\"/><circle fill=\"#61C2AB\" stroke=\"#000\" stroke-width=\"8\" cx=\"254\" cy=\"254\" r=\"218.4\"/><path fill=\"#FFC52F\" stroke=\"#000\" stroke-width=\"8\" d=\"M367.2,353.2L260.8,132.8c-3.2-6.4-6.4-9.6-10-9.6c-2.4,0-6.4,1.6-8,12l-16,91.2l-94.4,18.8c-9.2,1.6-11.6,5.2-12,7.6s1.2,6.4,9.6,10.4l223.2,104c3.6,1.6,6.4,2.4,9.2,2.4c2,0,3.2-.4,4.4-1.2c-.4,0,1.2-.8,2-2C370.8,364,370.4,359.2,367.2,353.2z\"/><path fill=\"#E9B526\" d=\"M226.8,226.8l-94.4,18.8c-9.2,1.6-11.6,5.2-12,7.6s1.2,6.4,9.6,10.4l223.2,104c3.6,1.6,6.4,2.4,9.2,2.4c2,0,3.2-.4,4.4-1.2L226.8,226.8Z\"/><path d=\"M366,371.2c-1.2,0-2-.4-2.8-1.2L261.6,267.2c-1.6-1.6-1.6-4,0-5.6s4-1.6,5.6,0l101.6,102.8c1.6,1.6,1.6,4,0,5.6C368,370.8,367.2,371.2,366,371.2z M238.4,242c-1.2,0-2-.4-2.8-1.2l-10-10c-1.6-1.6-1.6-4,0-5.6s4-1.6,5.6,0l10,10c1.6,1.6,1.6,4,0,5.6C240.4,241.6,239.6,242,238.4,242z\"/></svg>","business":"<svg viewBox=\"0 0 504.8 504.8\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#000\" stroke-width=\"8\" stroke-linejoin=\"round\"><path fill=\"#E9B526\" d=\"M217.2,251.8l-3.6,3.6c-8.8,8.8-8.8,23.6,0,32.4l3.2,3.2c8.8,8.8,23.6,8.8,32.4,0l3.6-3.6c-6.8-4.8-13.2-10.4-19.2-16.4C227.6,265,222,258.6,217.2,251.8z\"/><path fill=\"#E8E3E3\" d=\"M214,293.8l-3.2-3.2c-1.6-1.6-2.8-2.8-3.6-4.4L176,317.4l11.2,11.2l31.2-31.2C216.8,296.2,215.2,295,214,293.8z\"/><path fill=\"#EF934A\" d=\"M12.8,459c-9.2,9.2-9.2,23.6,0,32.8c4.4,4.4,10.4,6.8,16.4,6.8c6.4,0,12-2.4,16.4-6.8l144.8-154l-4.8-4.8l-14-14l-4.8-4.8L12.8,459z\"/><circle fill=\"#FFC52F\" cx=\"345.2\" cy=\"159.8\" r=\"155.6\"/><circle fill=\"#CDEEF9\" cx=\"345.2\" cy=\"159.8\" r=\"124\"/><path fill=\"#54B265\" d=\"M380.8,179.4l12.4,12.4l-16-10.8l-43.6-43.6L306,165l12.8,12.8l-30.8-25.2L233.2,207c6,14.4,14.8,27.6,26.4,39.2c23.2,23.2,53.6,35.6,86.4,35.6s63.2-12.8,86.4-35.6c12.8-12.8,22-27.6,28-43.6l-50.8-50.8L380.8,179.4z\"/><circle fill=\"#E07D46\" cx=\"379.6\" cy=\"118.6\" r=\"16\"/><path fill=\"none\" stroke-linecap=\"round\" d=\"M431.2,110.6c-17.6-30.8-50.8-49.2-86.4-48M32,477.4l-18.8-18.8\"/></g></svg>"};

 const verifiedContacts=[
  {kind:'fire',names:['สถานีดับเพลิงและกู้ภัยบางชัน','สถานีดับเพลิงบางชัน'],phones:[['สำนักงาน','02-517-2919'],['สำนักงาน','02-517-2920']],source:'https://webportal.bangkok.go.th/minburi/page/sub/3072/สถานีดับเพลิงในพื้นที่เขตมีนบุรี'},
  {kind:'police',names:['สถานีตำรวจนครบาลบางชัน'],phones:[['สถานีตำรวจ','02-517-1717']],source:'https://bangchan.metro.police.go.th/home/ita-standards/ita-2025/informations/informations931/informations-2/contact/'},
  {kind:'hospital',names:['โรงพยาบาลวิภาราม แหลมฉบัง','โรงพยาบาลวิภารามแหลมฉบัง'],phones:[['สำนักงาน','033-009-800'],['ฉุกเฉิน','033-009-888']],source:'https://vibharamlcb.com/contact.php'},
  {kind:'hospital',names:['โรงพยาบาลพญาไท ศรีราชา','โรงพยาบาลพญาไทศรีราชา'],phones:[['สำนักงาน','038-317-333']],source:'https://www.phyathai.com/th/pyts'}
 ];
 const contactKey=value=>String(value||'').normalize('NFKC').replace(/\s+/g,'');
 function contactDetails(name,kind,attrs={}){
  const official=verifiedContacts.find(item=>item.kind===kind&&item.names.some(label=>contactKey(label)===contactKey(name)));
  if(official)return {...official,verified:true,checked:'11 พฤศจิกายน 2569'};
  const values=Object.entries(attrs).filter(([key,value])=>value&&/โทร|phone|telephone|(^|_)tel($|_)/i.test(key)&&!/fax|แฟกซ์/i.test(key));
  const phones=values.flatMap(([label,value])=>{
    const matches=String(value).match(/(?:\+66|0)[\d ()-]{7,20}\d/g)||[];
    return matches.filter(phone=>{const digits=phone.replace(/\D/g,'');return digits.length>=9&&digits.length<=11;}).map(phone=>[label,phone]);
  });
  return {phones,verified:false,source:attrs['แหล่งอ้างอิง']||'',note:attrs['สถานะตรวจสอบ']||'เบอร์จากทะเบียน ยังไม่ได้ตรวจยืนยันกับเว็บไซต์หน่วยงาน'};
 }
 function appendContact(host,info){
  if(!info.phones.length){host.append(el('span','ยังไม่มีเบอร์ติดต่อที่ยืนยันได้'));return;}
  info.phones.forEach(([label,phone])=>{
    const line=el('div'),link=el('a',label+' '+phone);link.href='tel:'+phone.replace(/[^+\d]/g,'');line.append(link);host.append(line);
  });
  host.append(el('small',info.verified?'ตรวจจากเว็บไซต์ทางการ · '+info.checked:info.note));
 }
 const cardUnits={estate:'แห่ง',hospital:'แห่ง',fire:'แห่ง',police:'แห่ง',community:'แห่ง',hydrant:'จุด',cctv:'จุด',business:'รายการ'};
 const riskFields=[{field:'ความเสี่ยง_12_ประเภท',label:'ความเสี่ยงสูง 12 ประเภท',short:'12 ประเภท',color:'#01b287'},{field:'อัคคีภัยสูง',label:'ความเสี่ยงอัคคีภัยสูง',short:'อัคคีภัยสูง',color:'#e5505a'},{field:'PSM',label:'โรงงาน PSM',short:'PSM',color:'#ff9f1c'}];
 const $=id=>document.getElementById(id),number=n=>Number(n).toLocaleString('th-TH'),normalize=s=>String(s||'').toLowerCase().replace(/นิคมอุตสาหกรรม|นิคมฯ|สำนักงานนิคมฯ|\s+/g,'').trim();
 const pick=(a,fields)=>fields.map(f=>a[f]).find(v=>v!=null&&String(v).trim())||'—';
 const flagged=v=>String(v||'').trim()==='เข้าข่าย';
 let operatingZoneRows=null,operatingZoneError='';
 let pendingCardZoom=null,cardZoomRequest=0;
 let lastMapFilterKey='';
 const selected={estate:'',type:'',risk:'',query:''};let view,map,layerViews={},renderTimer,active=null,selectedItem=null,fallbackView=null,fallbackHighlight=null,initialViewpoint=null,fallbackInitialBounds=null,pendingZoom=null,mapReady=false;
 function el(tag,text,cls){const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;}
 function filterRow(r,d,includeType=true){return (!selected.estate||normalize(r.estate)===selected.estate)&&(!includeType||!selected.type||d.id===selected.type)&&(!selected.risk||(d.id==='business'&&flagged(r.attrs[selected.risk])))&&(!selected.query||normalize(r.name+' '+r.estate+' '+r.registration).includes(selected.query));}
 function visibleRows(d,includeType=true){return d.rows.filter(r=>filterRow(r,d,includeType));}
 function updateOptions(){const names=new Map();datasets.forEach(d=>d.rows.forEach(r=>{if(r.estate!=='—')names.set(normalize(r.estate),r.estate)}));const old=$('estate').value;$('estate').replaceChildren(new Option('ทุกนิคมอุตสาหกรรม',''));[...names].sort((a,b)=>a[1].localeCompare(b[1],'th')).forEach(([key,label])=>$('estate').add(new Option(label,key)));$('estate').value=old;}
 function donut(hostId,entries,centerLabel){const host=$(hostId);host.replaceChildren();const total=entries.reduce((s,e)=>s+e.count,0),wrap=el('div',null,'donut-layout'),ring=el('div',null,'donut'),inside=el('div',null,'donut-inner');inside.append(el('strong',number(total)),el('span',centerLabel));ring.append(inside);let angle=0;const stops=entries.filter(e=>e.count).map(e=>{const start=angle;angle+=e.count/Math.max(total,1)*360;return e.color+' '+start+'deg '+angle+'deg'});ring.style.background=stops.length?'conic-gradient('+stops.join(',')+')':'#edf1f5';const legend=el('div',null,'chart-legend');entries.forEach(e=>{const line=el('div',null,'legend-row'),dot=el('i');dot.style.background=e.color;line.append(dot,el('span',e.label),el('b',number(e.count)));legend.append(line)});wrap.append(ring,legend);host.append(wrap);}
 const riskRegister={...datasets.find(d=>d.id==='business'),rows:[],path:'e_PP/FeatureServer/0'};
 const extraSupport=[
  {id:'waterWatch',label:'จุดเฝ้าระวังระดับน้ำ',path:'Risk_Map_WFL1/FeatureServer/0'},
  {id:'school',label:'โรงเรียน',path:'Risk_Map_WFL1/FeatureServer/1'},
  {id:'communityRisk',label:'พื้นที่ชุมชน (ชุด Risk Map)',path:'Risk_Map_WFL1/FeatureServer/2'}
 ].map(d=>({...d,names:['Name'],estates:['IEAT'],rows:[],status:'loading'}));
 const mapIconRing=color=>'<circle cx="12" cy="12" r="11.5" fill="#000" fill-opacity=".18"/><circle cx="12" cy="12" r="9.7" fill="'+color+'" stroke="#fff" stroke-width="2.5"/>';
 const fireIncidentIcon='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">'+mapIconRing('#b4232d')+'<path d="M12 6.3v6.5m0 3.4v.6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>');

 function fireDssBadge(category){
  if(officialEmergencyIcons)return officialEmergencyIcons.svg(category?.id);
  const id=category?.id==='communityRisk'?'community':category?.id||'environment';
  const icons={
   community:"<svg version=\"1.0\" id=\"Layer_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" viewBox=\"0 0 64 64\" enable-background=\"new 0 0 64 64\" xml:space=\"preserve\" fill=\"#000000\"><g id=\"SVGRepo_bgCarrier\" stroke-width=\"0\"></g><g id=\"SVGRepo_tracerCarrier\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></g><g id=\"SVGRepo_iconCarrier\"><g><path fill=\"#F9EBB2\" d=\"M56,60c0,1.104-0.896,2-2,2H38V47c0-0.553-0.447-1-1-1H27c-0.553,0-1,0.447-1,1v15H10c-1.104,0-2-0.896-2-2V31.411L32.009,7.403L56,31.394V60z\"/><polygon fill=\"#F76D57\" points=\"14,6 18,6 18,12.601 14,16.593\"/><rect x=\"28\" y=\"48\" fill=\"#F9EBB2\" width=\"8\" height=\"14\"/><path fill=\"#F76D57\" d=\"M61,33c-0.276,0-0.602-0.036-0.782-0.217L32.716,5.281c-0.195-0.195-0.451-0.293-0.707-0.293s-0.512,0.098-0.707,0.293L3.791,32.793C3.61,32.974,3.276,33,3,33c-0.553,0-1-0.447-1-1c0-0.276,0.016-0.622,0.197-0.803L31.035,2.41c0,0,0.373-0.41,0.974-0.41s0.982,0.398,0.982,0.398l28.806,28.805C61.978,31.384,62,31.724,62,32C62,32.552,61.553,33,61,33z\"/><g><path fill=\"#394240\" d=\"M63.211,29.789L34.438,1.015c0,0-0.937-1.015-2.43-1.015s-2.376,0.991-2.376,0.991L20,10.604V5c0-0.553-0.447-1-1-1h-6c-0.553,0-1,0.447-1,1v13.589L0.783,29.783C0.24,30.326,0,31.172,0,32c0,1.656,1.343,3,3,3c0.828,0,1.662-0.251,2.205-0.794L6,33.411V60c0,2.211,1.789,4,4,4h44c2.211,0,4-1.789,4-4V33.394l0.804,0.804C59.347,34.739,60.172,35,61,35c1.657,0,3-1.343,3-3C64,31.171,63.754,30.332,63.211,29.789z M14,6h4v6.601l-4,3.992V6z M36,62h-8V48h8V62z M56,60c0,1.104-0.896,2-2,2H38V47c0-0.553-0.447-1-1-1H27c-0.553,0-1,0.447-1,1v15H10c-1.104,0-2-0.896-2-2V31.411L32.009,7.403L56,31.394V60z M61,33c-0.276,0-0.602-0.036-0.782-0.217L32.716,5.281c-0.195-0.195-0.451-0.293-0.707-0.293s-0.512,0.098-0.707,0.293L3.791,32.793C3.61,32.974,3.276,33,3,33c-0.553,0-1-0.447-1-1c0-0.276,0.016-0.622,0.197-0.803L31.035,2.41c0,0,0.373-0.41,0.974-0.41s0.982,0.398,0.982,0.398l28.806,28.805C61.978,31.384,62,31.724,62,32C62,32.552,61.553,33,61,33z\"/><path fill=\"#394240\" d=\"M23,32h-8c-0.553,0-1,0.447-1,1v8c0,0.553,0.447,1,1,1h8c0.553,0,1-0.447,1-1v-8C24,32.447,23.553,32,23,32z M22,40h-6v-6h6V40z\"/><path fill=\"#394240\" d=\"M41,42h8c0.553,0,1-0.447,1-1v-8c0-0.553-0.447-1-1-1h-8c-0.553,0-1,0.447-1,1v8C40,41.553,40.447,42,41,42z M42,34h6v6h-6V34z\"/></g><rect x=\"28\" y=\"48\" fill=\"#506C7F\" width=\"8\" height=\"14\"/><g><rect x=\"16\" y=\"34\" fill=\"#45AAB8\" width=\"6\" height=\"6\"/><rect x=\"42\" y=\"34\" fill=\"#45AAB8\" width=\"6\" height=\"6\"/></g></g></g></svg>",
   estate:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M5 57V28l15-9v38Z" fill="#F9EBB2" stroke="#394240" stroke-width="2.8" stroke-linejoin="round"/><path d="M20 57V10h23v47Z" fill="#45AAB8" stroke="#394240" stroke-width="2.8" stroke-linejoin="round"/><path d="M43 57V27l16-9v39Z" fill="#F9EBB2" stroke="#394240" stroke-width="2.8" stroke-linejoin="round"/><g fill="#F76D57" stroke="#394240" stroke-width="1.5"><rect x="10" y="34" width="5" height="6"/><rect x="10" y="45" width="5" height="6"/><rect x="26" y="17" width="6" height="7"/><rect x="34" y="17" width="6" height="7"/><rect x="26" y="29" width="6" height="7"/><rect x="34" y="29" width="6" height="7"/><rect x="26" y="42" width="6" height="7"/><rect x="34" y="42" width="6" height="7"/><rect x="48" y="34" width="6" height="7"/><rect x="48" y="46" width="6" height="6"/></g></svg>',
   business:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M5 57V31l15 8V28l15 9V22h23v35Z" fill="#F9EBB2" stroke="#394240" stroke-width="2.8" stroke-linejoin="round"/><path d="M35 22V8h8v14" fill="#F76D57" stroke="#394240" stroke-width="2.8" stroke-linejoin="round"/><path d="M39 8V4h9v4" fill="none" stroke="#394240" stroke-width="2.8" stroke-linecap="round"/><g fill="#45AAB8" stroke="#394240" stroke-width="1.7"><rect x="11" y="44" width="6" height="7"/><rect x="25" y="44" width="6" height="7"/><rect x="40" y="31" width="6" height="7"/><rect x="50" y="31" width="6" height="7"/></g><path d="M4 57h57" stroke="#394240" stroke-width="3" stroke-linecap="round"/></svg>',
   hospital:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M10 57V14h44v43Z" fill="#F9EBB2" stroke="#394240" stroke-width="2.8" stroke-linejoin="round"/><path d="M25 14V6h14v8" fill="#45AAB8" stroke="#394240" stroke-width="2.8" stroke-linejoin="round"/><path d="M28 20h8v8h8v8h-8v8h-8v-8h-8v-8h8Z" fill="#F76D57" stroke="#394240" stroke-width="2.2" stroke-linejoin="round"/><path d="M15 49h7v8h-7Zm27 0h7v8h-7Z" fill="#45AAB8" stroke="#394240" stroke-width="1.8"/></svg>',
   fire:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M8 34h48v19H8Z" fill="#F76D57" stroke="#394240" stroke-width="2.8" stroke-linejoin="round"/><path d="M8 34 18 21h25l13 13Z" fill="#F9EBB2" stroke="#394240" stroke-width="2.8" stroke-linejoin="round"/><path d="M24 21c-2-6 4-8 3-15 8 6 9 12 5 17 6-2 8-6 8-9 8 8 6 20-3 22-10 3-18-4-13-15Z" fill="#F76D57" stroke="#394240" stroke-width="2.4" stroke-linejoin="round"/><circle cx="19" cy="54" r="6" fill="#506C7F" stroke="#394240" stroke-width="2.5"/><circle cx="47" cy="54" r="6" fill="#506C7F" stroke="#394240" stroke-width="2.5"/><path d="M12 40h10m-10 6h10" stroke="#F9EBB2" stroke-width="2.5" stroke-linecap="round"/></svg>',
   police:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="m32 5 23 9v16c0 14-10 23-23 29C19 53 9 44 9 30V14Z" fill="#45AAB8" stroke="#394240" stroke-width="3" stroke-linejoin="round"/><path d="m32 14 15 6v10c0 9-6 15-15 20-9-5-15-11-15-20V20Z" fill="#F9EBB2" stroke="#394240" stroke-width="2"/><path d="m23 31 6 6 13-14" fill="none" stroke="#F76D57" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
   hydrant:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M21 55V25a11 11 0 0 1 22 0v30Z" fill="#F76D57" stroke="#394240" stroke-width="2.8"/><path d="M17 29h30v9H17Zm6-17h18v8H23Z" fill="#F9EBB2" stroke="#394240" stroke-width="2.8" stroke-linejoin="round"/><path d="M32 5v7M17 34H8v12h13m26-12h9v12H43" fill="none" stroke="#394240" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M25 55h14" stroke="#394240" stroke-width="3" stroke-linecap="round"/></svg>',
   cctv:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="m9 19 36 8-5 18-36-9Z" fill="#45AAB8" stroke="#394240" stroke-width="2.8" stroke-linejoin="round"/><path d="m43 26 14-7v29l-14-8Z" fill="#F76D57" stroke="#394240" stroke-width="2.8" stroke-linejoin="round"/><circle cx="17" cy="29" r="4" fill="#F9EBB2" stroke="#394240" stroke-width="2"/><path d="M27 44v8h18" fill="none" stroke="#394240" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 53h25" stroke="#394240" stroke-width="3" stroke-linecap="round"/></svg>',
   school:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="m5 25 27-16 27 16Z" fill="#F76D57" stroke="#394240" stroke-width="2.8" stroke-linejoin="round"/><path d="M11 26h42v30H11Z" fill="#F9EBB2" stroke="#394240" stroke-width="2.8"/><path d="M26 39h12v17H26Z" fill="#506C7F" stroke="#394240" stroke-width="2.2"/><g fill="#45AAB8" stroke="#394240" stroke-width="1.7"><rect x="15" y="32" width="7" height="7"/><rect x="42" y="32" width="7" height="7"/></g><path d="M32 9V3m-4 5h8" stroke="#394240" stroke-width="2.5" stroke-linecap="round"/></svg>',
   waterWatch:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32 5S13 27 13 40a19 19 0 0 0 38 0C51 27 32 5 32 5Z" fill="#45AAB8" stroke="#394240" stroke-width="3" stroke-linejoin="round"/><path d="M20 41c4-5 8-5 12 0s8 5 12 0" fill="none" stroke="#F9EBB2" stroke-width="3.5" stroke-linecap="round"/><path d="M25 49c4-3 10-3 14 0" fill="none" stroke="#F76D57" stroke-width="2.5" stroke-linecap="round"/></svg>',
   wastewater:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M7 25h50v29H7Z" fill="#F9EBB2" stroke="#394240" stroke-width="2.8"/><path d="M7 34h50" stroke="#394240" stroke-width="2.5"/><path d="M13 41c5-5 10-5 15 0s10 5 15 0 8-4 12 0" fill="none" stroke="#45AAB8" stroke-width="4" stroke-linecap="round"/><path d="M19 25V12h26v13" fill="#F76D57" stroke="#394240" stroke-width="2.8"/><path d="M25 12V6h14v6" fill="none" stroke="#394240" stroke-width="2.8"/><path d="M16 54v5m32-5v5" stroke="#394240" stroke-width="3" stroke-linecap="round"/></svg>',
   airWatch:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M8 23h28c9 0 9-13 0-13-4 0-6 2-7 5M5 34h43c9 0 9 13 0 13-4 0-6-2-7-5M13 45h12" fill="none" stroke="#45AAB8" stroke-width="4" stroke-linecap="round"/><path d="M30 27h19v29H30Z" fill="#F9EBB2" stroke="#394240" stroke-width="2.8"/><circle cx="39.5" cy="38" r="5" fill="#F76D57" stroke="#394240" stroke-width="2"/><path d="M36 50h7" stroke="#394240" stroke-width="2.5" stroke-linecap="round"/></svg>',
   aqm:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M8 20h24c8 0 8-11 0-11-3 0-5 2-6 4M5 30h40c8 0 8 11 0 11-3 0-5-2-6-4" fill="none" stroke="#45AAB8" stroke-width="4" stroke-linecap="round"/><path d="M25 29h27v28H25Z" fill="#F9EBB2" stroke="#394240" stroke-width="2.8"/><path d="M32 36h13m-13 6h13" stroke="#F76D57" stroke-width="3" stroke-linecap="round"/><circle cx="38.5" cy="50" r="3" fill="#45AAB8" stroke="#394240" stroke-width="1.5"/></svg>',
   wqm:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32 5S14 27 14 40a18 18 0 0 0 36 0C50 27 32 5 32 5Z" fill="#45AAB8" stroke="#394240" stroke-width="3"/><path d="M22 40c4-4 7-4 10 0s7 4 10 0" fill="none" stroke="#F9EBB2" stroke-width="3.5" stroke-linecap="round"/><circle cx="32" cy="49" r="3" fill="#F76D57"/></svg>',
   cem:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M7 56V31l15 8V29l14 9V22h21v34Z" fill="#F9EBB2" stroke="#394240" stroke-width="2.8" stroke-linejoin="round"/><path d="M38 22V7h9v15" fill="#F76D57" stroke="#394240" stroke-width="2.8"/><path d="M49 9c5-2 5-6 1-7m-1 13c7-1 9-5 6-9" fill="none" stroke="#45AAB8" stroke-width="3" stroke-linecap="round"/><g fill="#45AAB8" stroke="#394240" stroke-width="1.5"><rect x="12" y="45" width="6" height="6"/><rect x="25" y="45" width="6" height="6"/><rect x="43" y="31" width="6" height="6"/></g></svg>',
   waste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M16 19h32l-3 38H19Z" fill="#F9EBB2" stroke="#394240" stroke-width="2.8" stroke-linejoin="round"/><path d="M12 13h40v6H12Zm12-7h16v7H24Z" fill="#45AAB8" stroke="#394240" stroke-width="2.8"/><path d="M26 27v21m12-21v21" stroke="#F76D57" stroke-width="3.5" stroke-linecap="round"/><path d="m22 34 5-5 5 5m-5-5v11" fill="none" stroke="#394240" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
   environment:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M53 9C30 8 13 16 11 34c-1 11 7 19 18 18C47 50 55 31 53 9Z" fill="#45AAB8" stroke="#394240" stroke-width="2.8"/><path d="M12 55c9-14 19-23 34-34" fill="none" stroke="#F9EBB2" stroke-width="3.5" stroke-linecap="round"/><path d="M27 39c-1-7-5-10-11-12m19 1c1-6 5-9 11-11" fill="none" stroke="#F76D57" stroke-width="2.8" stroke-linecap="round"/></svg>',
   psm:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="m32 5 26 48H6Z" fill="#F9EBB2" stroke="#394240" stroke-width="3" stroke-linejoin="round"/><path d="M32 21v15m0 8v1" stroke="#F76D57" stroke-width="5" stroke-linecap="round"/></svg>',
   twelve:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="m32 5 26 48H6Z" fill="#45AAB8" stroke="#394240" stroke-width="3" stroke-linejoin="round"/><path d="M32 21v15m0 8v1" stroke="#F9EBB2" stroke-width="5" stroke-linecap="round"/></svg>',
   office:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M12 57V7h40v50Z" fill="#F9EBB2" stroke="#394240" stroke-width="2.8"/><path d="M21 17h7v7h-7m15-7h7v7h-7M21 31h7v7h-7m15-7h7v7h-7" fill="#45AAB8" stroke="#394240" stroke-width="1.8"/><path d="M27 57V45h10v12" fill="#F76D57" stroke="#394240" stroke-width="2"/></svg>',
   parcel:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="m7 17 17-9 16 8 17-8v39l-17 9-16-8-17 8Z" fill="#F9EBB2" stroke="#394240" stroke-width="2.8" stroke-linejoin="round"/><path d="m24 8 0 40m16-32v40M7 17l17 8 16-9 17-8" fill="none" stroke="#45AAB8" stroke-width="3" stroke-linejoin="round"/><path d="m29 31 5-5 5 5" fill="none" stroke="#F76D57" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  return icons[id]||icons.environment;
 }
 // Use a non-WebGL visual map on touch/mobile screens while the ArcGIS engine continues to query and analyze.
 function createEmergencyMobileDisplay(view,arcMap,sources){
   if(!window.L||!persistentEmergencyMap()||!matchMedia('(max-width: 999px), (pointer: coarse)').matches)return null;
   const host=$('coverageMapView');if(!host)return null;
   const surface=el('div');surface.className='emcc-mobile-raster';
   surface.style.cssText='position:absolute;inset:0;z-index:4;background:#e8eef3;isolation:isolate;border-radius:inherit;overflow:hidden';
   host.style.position='relative';host.append(surface);
   try{
     const raster=L.map(surface,{zoomControl:true,scrollWheelZoom:false,preferCanvas:false,attributionControl:true}).setView([14,101],6);
     const root='https://server.arcgisonline.com/ArcGIS/rest/services/';
     const rasterLayer=path=>L.tileLayer(root+path+'/MapServer/tile/{z}/{y}/{x}',{crossOrigin:'anonymous',attribution:'Tiles © Esri',maxZoom:20,maxNativeZoom:19,updateWhenIdle:true,keepBuffer:2});
     const streets=rasterLayer('World_Street_Map'),satellite=rasterLayer('World_Imagery'),topo=rasterLayer('World_Topo_Map');
     streets.addTo(raster);const layerControl=L.control.layers({'แผนที่ถนน':streets,'ดาวเทียม':satellite,'ภูมิประเทศ':topo},{},{position:'topright'}).addTo(raster);
     L.control.scale({position:'bottomleft',imperial:false}).addTo(raster);
     const resources=L.layerGroup().addTo(raster),incident=L.layerGroup().addTo(raster);
     let site=null,records=[],lastKey='',currentCircle=null,selectedMarker=null,wind=null;
     const safe=(label)=>el('span',String(label||''));
     const layerEntries=new Map(),mobileFeatureObjects=new Map();
     let layerGeneration=0,layerTimer=null;
     const layerStatus=el('div');layerStatus.setAttribute('role','status');
     layerStatus.style.cssText='position:absolute;top:8px;left:56px;right:58px;z-index:800;padding:5px 8px;border-radius:8px;background:#fffffff0;color:#2e4859;font-size:12px;pointer-events:none;box-shadow:0 1px 6px #143b5926';
     layerStatus.textContent='กำลังเชื่อมต่อชั้นข้อมูล กนอ. …';surface.append(layerStatus);
     const colorMap={business:'#004B8D',estate:'#006B79',hospital:'#0082CA',fire:'#CE1141',police:'#264B72',community:'#199051',hydrant:'#B55318',cctv:'#384C68',waterWatch:'#00788B',school:'#936710',aqm:'#426477',wqm:'#00788B',cem:'#526576',environment:'#467256',parcel:'#566B75',psm:'#E3B32C',twelve:'#2878B9'};
     const knownFields=['ชื่อบริษัทภาษาไทย','สำนักงานนิคมฯ','นิคมอุตสาหกรรม','โรงพยาบาล','Name','name','StationTH','Type','ชื่อ','ชื่อสถานี','IEAT'];
     const kindOf=(layer,attrs={})=>{
       const source=sources.find(s=>s.layer===layer);
       if(source)return source.kind==='communityRisk'?'community':source.kind;
       const title=String(layer.title||'');
       if(/e-monitoring/i.test(title)){let t=String(attrs.Type||'').toLowerCase();return /air|aqm/.test(t)?'aqm':/wqm/.test(t)?'wqm':/cem/.test(t)?'cem':'environment';}
       if(/PSM/i.test(title))return 'psm';
       if(/12 ประเภท/.test(title))return 'twelve';
       if(/อัคคีภัยสูง/.test(title))return 'fire';
       if(/แปลง|เขตประกอบการ/.test(title))return 'parcel';
       if(/นิคมอุตสาหกรรม|ท่าเรือ/.test(title))return 'estate';
       return 'environment';
     };
     const visibleLayer=layer=>layer.visible!==false&&(!layer.parent||layer.parent.visible!==false);
     const layerColor=(layer,kind)=>{
       let color=layer.renderer?.symbol?.outline?.color||layer.renderer?.symbol?.color;
       if(layer.geometryType==='polygon'&&color?.toCss){try{return color.toCss(false);}catch{}}
       return colorMap[kind]||'#526b75';
     };
     const iconFor=kind=>{
       if(!officialEmergencyIcons)return null;
       const height=['hydrant','cctv'].includes(kind)?23:31;
       return L.icon({iconUrl:officialEmergencyIcons.url(kind),iconSize:[height*48/56,height],iconAnchor:[height*24/56,height*54/56],popupAnchor:[0,-height+3]});
     };
     function vectorFor(feature,layer,state){
       const g=feature.geometry,a=feature.attributes||{},kind=kindOf(layer,a),color=layerColor(layer,kind);
       if(!g)return;
       const label=[...(state.fields||[]),layer.displayField,...knownFields].map(k=>a[k]).find(v=>typeof v==='string'&&v.trim())||layer.title||'ข้อมูล กนอ.';
       let shape,coordinates;
       if(g.type==='point'){
         const lat=Number(g.latitude??g.y),lng=Number(g.longitude??g.x);if(!Number.isFinite(lat)||!Number.isFinite(lng)||Math.abs(lat)>90||Math.abs(lng)>180)return;
         coordinates=[lat,lng];const icon=iconFor(kind);
         shape=icon?L.marker(coordinates,{icon}):L.circleMarker(coordinates,{radius:6,color:'#fff',fillColor:color,weight:1,fillOpacity:1});
       }else if(g.type==='polygon'){
         coordinates=(g.rings||[]).map(r=>r.filter(p=>Number.isFinite(p[0])&&Number.isFinite(p[1])).map(([x,y])=>[y,x])).filter(r=>r.length>=3);
         if(!coordinates.length)return;
         shape=L.polygon(coordinates,{color,weight:1.5,fillColor:color,fillOpacity:kind==='parcel'?.08:.13});
       }else if(g.type==='polyline'){
         coordinates=(g.paths||[]).map(r=>r.map(([x,y])=>[y,x]));if(!coordinates.length)return;
         shape=L.polyline(coordinates,{color,weight:1.5});
       }else return;
       const info=el('div');info.append(el('strong',label),el('div',layer.title||'ข้อมูล กนอ.'));
       shape.bindPopup(info);
       if(g.type==='point'&&raster.getZoom()>=17&& !['hydrant','cctv','business'].includes(kind))shape.bindTooltip(safe(label),{direction:'top',offset:[0,-24]});
       shape.addTo(state.group);
       return {type:g.type,coordinates,kind,color,label};
     }
     function discoverLayers(){
       for(const layer of arcMap.allLayers.toArray()){
         if(!['feature','geojson'].includes(layer.type)||!layer.title||layer.listMode==='hide'||layerEntries.has(layer.id))continue;
         const source=sources.find(s=>s.layer===layer);
         const state={layer,group:L.layerGroup(),fields:source?.fields||[],handle:null};
         layerEntries.set(layer.id,state);layerControl.addOverlay(state.group,layer.title);
         if(visibleLayer(layer))state.group.addTo(raster);
         state.handle=layer.watch?.('visible',on=>{
           if(on&&visibleLayer(layer)&&!raster.hasLayer(state.group))state.group.addTo(raster);
           else if(!on&&raster.hasLayer(state.group))raster.removeLayer(state.group);
           queueLayers();
         });
       }
     }
     function queueLayers(){clearTimeout(layerTimer);layerTimer=setTimeout(loadMapFeatures,230);}
     async function loadMapFeatures(){
       discoverLayers();
       const revision=++layerGeneration,zoom=raster.getZoom(),bounds=raster.getBounds();
       if(!bounds?.isValid())return;
       const geom={type:'extent',xmin:bounds.getWest(),ymin:bounds.getSouth(),xmax:bounds.getEast(),ymax:bounds.getNorth(),spatialReference:{wkid:4326}};
       const scale=591657527.59/Math.pow(2,zoom);
       const active=[...layerEntries.values()].filter(state=>raster.hasLayer(state.group));
       let loaded=0,errors=0,limited=0;
       layerStatus.textContent='กำลังโหลดชั้นข้อมูล GIS …';
       await Promise.allSettled(active.map(async state=>{
         const {layer}=state;
         const kind=kindOf(layer);
         if((zoom<10&&kind!=='estate')||(layer.minScale&&scale>layer.minScale*1.35&&!(kind==='parcel'&&zoom>=14))||(layer.maxScale&&scale<layer.maxScale)){
           if(revision===layerGeneration){state.group.clearLayers();mobileFeatureObjects.delete(layer.id);}return;
         }
         try{
           await layer.load();
           if(revision!==layerGeneration)return;
           const fields=new Set((layer.fields||[]).map(f=>f.name));
           const available=[...new Set([layer.objectIdField,layer.displayField,...state.fields,...knownFields])].filter(f=>f&&fields.has(f));
           const query=layer.createQuery();
           query.geometry=geom;query.spatialRelationship='intersects';query.returnGeometry=true;
           query.outSpatialReference={wkid:4326};query.outFields=available.length?available:['*'];query.num=350;
           if(zoom<13)query.maxAllowableOffset=.00008;
           const result=await layer.queryFeatures(query);
           if(revision!==layerGeneration||!raster.hasLayer(state.group))return;
           state.group.clearLayers();
           const features=[];
           for(const item of result.features||[]){const feature=vectorFor(item,layer,state);if(feature)features.push(feature);}
           mobileFeatureObjects.set(layer.id,features);loaded++;
           if(result.exceededTransferLimit||features.length>=350)limited++;
         }catch(error){if(revision===layerGeneration){errors++;state.group.clearLayers();mobileFeatureObjects.delete(layer.id);console.warn('Mobile layer:',layer.title,error);}}
       }));
       if(revision!==layerGeneration)return;
       layerStatus.textContent='ชั้นข้อมูล GIS '+loaded+' ชั้น'+(errors?' · โหลดไม่ได้ '+errors+' ชั้น':'')+(limited?' · ซูมเข้าเพื่อดูข้อมูลเพิ่มเติม':'');
       if(!loaded&&!errors)layerStatus.textContent='ซูมเข้าเพื่อดูตำแหน่งและชั้นข้อมูลเพิ่มเติม';
       if(records.length)showResources(records);
       selectedMarker?.bringToFront();
     }
     raster.on('overlayadd',event=>{const state=[...layerEntries.values()].find(s=>s.group===event.layer);if(state&&state.layer.visible===false)state.layer.visible=true;queueLayers();});
     raster.on('overlayremove',event=>{const state=[...layerEntries.values()].find(s=>s.group===event.layer);if(state){state.group.clearLayers();mobileFeatureObjects.delete(state.layer.id);if(state.layer.visible!==false)state.layer.visible=false;}queueLayers();});
     arcMap.allLayers.on('change',()=>{discoverLayers();queueLayers();});
     raster.on('moveend zoomend',queueLayers);
     discoverLayers();queueLayers();
     
     const refreshSize=()=>{raster.invalidateSize({pan:false});queueLayers();};
     if(window.ResizeObserver)new ResizeObserver(refreshSize).observe(host);
     requestAnimationFrame(refreshSize);
     const renderIncident=(point,label,km)=>{
       if(!Number.isFinite(point?.latitude)||!Number.isFinite(point?.longitude)||!(km>0))return;
       const next={lat:point.latitude,lng:point.longitude,label:label||'จุดเกิดเหตุ',km};
       const key=next.lat+','+next.lng+','+next.km;
       if(key===lastKey)return;
       lastKey=key;site=next;records=[];resources.clearLayers();incident.clearLayers();
       currentCircle=L.circle([site.lat,site.lng],{radius:km*1000,color:'#CE1141',fillColor:'#CE1141',fillOpacity:.055,weight:2}).addTo(incident);
       currentCircle.bindTooltip('รัศมีค้นหา '+km+' กม.');
       selectedMarker=L.circleMarker([site.lat,site.lng],{radius:8,color:'#fff',weight:2.5,fillColor:'#CE1141',fillOpacity:1}).addTo(incident);
       selectedMarker.bindTooltip(safe(site.label),{permanent:true,direction:'top',offset:[0,-10]});
       raster.invalidateSize({pan:false});raster.fitBounds(currentCircle.getBounds(),{padding:[28,35],maxZoom:17,animate:false});queueLayers();
     };
     const showResources=rows=>{
       records=rows.filter(r=>Number.isFinite(r.lat)&&Number.isFinite(r.lng));resources.clearLayers();
       const pointKeys=new Set();for(const [id,list] of mobileFeatureObjects){if(!raster.hasLayer(layerEntries.get(id)?.group))continue;for(const item of list){if(item.type==='point')pointKeys.add(item.kind+'|'+item.coordinates.map(c=>c.toFixed(5)).join(','));}}
       for(const row of records){
         const kind=row.category?.id==='communityRisk'?'community':row.category?.id;if(pointKeys.has(kind+'|'+[row.lat,row.lng].map(c=>c.toFixed(5)).join(',')))continue;
         const color=row.category?.color||'#24748a';
         const point=L.circleMarker([row.lat,row.lng],{radius:row.category?.id==='business'?4:6,fillColor:color,color:'#fff',weight:1.5,fillOpacity:.92});
         const info=el('div');info.append(el('strong',row.name),el('div',(row.category?.label||'ข้อมูลสนับสนุน')+' · '+(row.source||'ไม่ระบุแหล่งข้อมูล')));
         point.bindPopup(info);point.addTo(resources);
       }
       selectedMarker?.bringToFront();
     };
     const showWind=weather=>{wind=weather||null;};
     const focus=row=>{raster.setView([row.lat,row.lng],Math.max(raster.getZoom(),16),{animate:false});};
     const capture=async transfer=>{
       if(!site)return null;
       const mapRect=surface.getBoundingClientRect();if(!mapRect.width||!mapRect.height)return null;
       // Wait for real map tiles, never export a blank placeholder.
       const limit=Date.now()+7000;
       let images=[];
       do{
         images=[...surface.querySelectorAll('img.leaflet-tile')].filter(img=>img.complete&&img.naturalWidth&&img.classList.contains('leaflet-tile-loaded'));
         const covers=images.reduce((sum,img)=>{const r=img.getBoundingClientRect();return sum+Math.max(0,Math.min(r.right,mapRect.right)-Math.max(r.left,mapRect.left))*Math.max(0,Math.min(r.bottom,mapRect.bottom)-Math.max(r.top,mapRect.top));},0);
         if(covers>=mapRect.width*mapRect.height*.94)break;
         await new Promise(resolve=>setTimeout(resolve,220));
       }while(Date.now()<limit);
       if(!images.length)throw Error('แผนที่ภาพยังโหลดไม่สำเร็จ');
       const width=1600,height=Math.max(480,Math.round(width*mapRect.height/mapRect.width)),canvas=document.createElement('canvas');
       canvas.width=width;canvas.height=height;const ctx=canvas.getContext('2d');const sx=width/mapRect.width,sy=height/mapRect.height;
       ctx.fillStyle='#e8eef3';ctx.fillRect(0,0,width,height);ctx.save();ctx.scale(sx,sy);
       let covered=0;
       for(const img of images){const r=img.getBoundingClientRect();if(r.right<mapRect.left||r.left>mapRect.right||r.bottom<mapRect.top||r.top>mapRect.bottom)continue;
         ctx.drawImage(img,r.left-mapRect.left,r.top-mapRect.top,r.width,r.height);
         covered+=Math.max(0,Math.min(r.right,mapRect.right)-Math.max(r.left,mapRect.left))*Math.max(0,Math.min(r.bottom,mapRect.bottom)-Math.max(r.top,mapRect.top));
       }
       if(covered<mapRect.width*mapRect.height*.88)throw Error('แผนที่ภาพยังโหลดไม่ครบ กรุณารอสักครู่');
       // Include the GIS feature layers that are actually visible in the mobile map.
       for(const [id,features] of mobileFeatureObjects){
         const state=layerEntries.get(id);if(!state||!raster.hasLayer(state.group))continue;
         for(const feature of features){
           const {type,coordinates,color,kind}=feature;
           if(type==='point'){
             const q=raster.latLngToContainerPoint(coordinates);if(q.x<0||q.y<0||q.x>mapRect.width||q.y>mapRect.height)continue;
             ctx.beginPath();ctx.arc(q.x,q.y,['hydrant','cctv'].includes(kind)?4:6,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();
           }else{
             ctx.beginPath();for(const ring of coordinates){ring.forEach((coord,i)=>{const q=raster.latLngToContainerPoint(coord);if(i===0)ctx.moveTo(q.x,q.y);else ctx.lineTo(q.x,q.y);});if(type==='polygon')ctx.closePath();}
             if(type==='polygon'){ctx.save();ctx.globalAlpha=.11;ctx.fillStyle=color;ctx.fill('evenodd');ctx.restore();}
             ctx.strokeStyle=color;ctx.lineWidth=1;ctx.stroke();
           }
         }
       }
       const p=raster.latLngToContainerPoint([site.lat,site.lng]),bounds=currentCircle.getBounds();
       const edge=raster.latLngToContainerPoint([site.lat,bounds.getEast()]),rad=Math.abs(edge.x-p.x);
       ctx.beginPath();ctx.arc(p.x,p.y,rad,0,Math.PI*2);ctx.fillStyle='rgba(206,17,65,.055)';ctx.fill();ctx.strokeStyle='#CE1141';ctx.lineWidth=2;ctx.stroke();
       for(const row of records){const q=raster.latLngToContainerPoint([row.lat,row.lng]);if(q.x<0||q.y<0||q.x>mapRect.width||q.y>mapRect.height)continue;
         ctx.beginPath();ctx.arc(q.x,q.y,row.category?.id==='business'?4:6,0,Math.PI*2);ctx.fillStyle=row.category?.color||'#24748a';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();}
       ctx.beginPath();ctx.arc(p.x,p.y,8,0,Math.PI*2);ctx.fillStyle='#CE1141';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();
       ctx.font='bold 12px Sarabun,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
       const label=site.label,tw=Math.min(mapRect.width-16,ctx.measureText(label).width+18),lx=Math.max(tw/2+4,Math.min(mapRect.width-tw/2-4,p.x)),ly=Math.max(16,p.y-22);
       ctx.fillStyle='#fff';ctx.fillRect(lx-tw/2,ly-10,tw,20);ctx.fillStyle='#24374e';ctx.fillText(label,lx,ly,tw-8);
       ctx.textAlign='left';ctx.font='11px Sarabun,sans-serif';ctx.fillStyle='#fff';ctx.fillRect(5,mapRect.height-38,mapRect.width-10,33);ctx.fillStyle='#24374e';
       ctx.fillText('รัศมีค้นหา '+site.km+' กม. · ไม่ใช่ขอบเขตผลกระทบ',10,mapRect.height-27);
       const deg=Number(wind?.windDegrees),speed=Number(wind?.windSpeed);
       const windText=wind?.windSpeed!=null&&Number.isFinite(speed)&&Number.isFinite(deg)?'ลม '+speed+' กม./ชม. · จาก '+Math.round(deg)+'°':'';
       ctx.fillText((windText?windText+' · ':'')+'แผนที่พื้นฐาน © Esri',10,mapRect.height-12);ctx.restore();
       return canvas.toDataURL(transfer?'image/jpeg':'image/png',.92);
     };
     return {renderIncident,showResources,showWind,focus,capture,onClick:fn=>raster.on('click',e=>fn(e.latlng))};
   }catch(error){surface.remove();console.warn('Mobile raster setup',error);return null;}
 }
 function bindIncidentSearch(view,map,factory,sources,GraphicsLayer,Graphic,Circle,SketchViewModel,Point,updateDetailMap){
  // Reuse the fire report's map presentation and layers without changing the incident type.
  const fireView=new URLSearchParams(location.search).get('hazard')==='fire'||document.documentElement.classList.contains('chemical-report-view');
    const dedicatedFireAnalysis=document.documentElement.matches('.fire-analysis-page,.chemical-report-view');
  const form=$('coverageIncidentForm'), matches=$('coverageFactoryMatches'), results=$('coverageNearbyResults');
  if(!form)return;
  const message=$('coverageIncidentStatus'), radius=$('coverageIncidentRadius'), type=$('coverageIncidentType'), keyword=$('coverageSupportQuery');
  const graphics=new GraphicsLayer({title:'จุดเกิดเหตุและรัศมีค้นหา',listMode:'hide'});
  let radiusLabelEntries=[];
  const pinLayer=new GraphicsLayer({title:'หมุดจุดเกิดเหตุ',listMode:'hide'});
  map.addMany([graphics,pinLayer]);
  const sketch=new SketchViewModel({view,layer:pinLayer,updateOnGraphicClick:!fireView,defaultUpdateOptions:{tool:'move',enableRotation:false,enableScaling:false}});
  const factoryName='ชื่อบริษัทภาษาไทย', oldReg='เลขทะเบียนเดิม', newReg='เลขทะเบียนใหม่';
  const fields=[factoryName,'ชื่อบริษัทภาษาอังกฤษ',oldReg,newReg,'นิคมอุตสาหกรรม'];
  let origin=null,pin=null,name='',picking=false,searchId=0,nearbyId=0,auxiliaryId=0,selectedFactory=null;
   const mobileRaster=createEmergencyMobileDisplay(view,map,sources);
   if(mobileRaster){window.ieatCaptureMobileRaster=mobileRaster.capture;mobileRaster.onClick(p=>{if(picking)selectPlace(new Point({latitude:p.lat,longitude:p.lng}),'จุดเกิดเหตุที่ระบุบนแผนที่');});}
  async function loadFactoryReport(point,km){
    const report={rows:[],failed:false,company:name,km};
    try{
      await factory.load();
      const available=new Set((factory.fields||[]).map(field=>field.name));
      const outFields=[factoryName,'ชื่อบริษัทภาษาอังกฤษ',newReg,oldReg,'นิคมอุตสาหกรรม'].filter(field=>available.has(field));
      if(!outFields.some(field=>field===factoryName||field==='ชื่อบริษัทภาษาอังกฤษ'))throw Error('ไม่พบฟิลด์ชื่อโรงงานในทะเบียน');
      const query=factory.createQuery();
      query.where='1=1';
      query.geometry=new Circle({center:point,radius:km,radiusUnit:'kilometers',geodesic:true});
      query.spatialRelationship='intersects';
      query.returnGeometry=false;
      const ids=await factory.queryObjectIds(query)||[];
      if(!Array.isArray(ids))throw Error('ทะเบียนโรงงานส่งรายการรหัสไม่ถูกต้อง');
      const unique=new Map();
      const distanceKm=(geometry)=>{
        const lat=Number(point.latitude),lng=Number(point.longitude);
        if(!Number.isFinite(lat)||!Number.isFinite(lng)||!geometry)return Infinity;
        const haversine=(y,x)=>{
          const rad=Math.PI/180,dLat=(y-lat)*rad,dLng=(x-lng)*rad;
          const a=Math.sin(dLat/2)**2+Math.cos(lat*rad)*Math.cos(y*rad)*Math.sin(dLng/2)**2;
          return 6371*2*Math.asin(Math.sqrt(Math.min(1,a)));
        };
        if(Number.isFinite(geometry.x)&&Number.isFinite(geometry.y))return haversine(geometry.y,geometry.x);
        const rings=geometry.rings;
        if(!Array.isArray(rings)||!rings.length)return Infinity;
        const sx=111.32*Math.cos(lat*Math.PI/180),sy=110.574;
        const local=([x,y])=>[(Number(x)-lng)*sx,(Number(y)-lat)*sy];
        const area=ring=>ring.reduce((sum,p,i)=>{
          const next=ring[(i+1)%ring.length];return sum+Number(p[0])*Number(next[1])-Number(next[0])*Number(p[1]);
        },0)/2;
        const inside=ring=>{
          let hit=false;
          for(let i=0,j=ring.length-1;i<ring.length;j=i++){
            const [ax,ay]=local(ring[i]),[bx,by]=local(ring[j]);
            if((ay>0)!==(by>0)&&0<ax+(bx-ax)*(-ay)/(by-ay))hit=!hit;
          }
          return hit;
        };
        const exterior=rings.filter(ring=>area(ring)<0);
        const holes=exterior.length?rings.filter(ring=>area(ring)>0):[];
        const shells=exterior.length?exterior:rings;
        if(shells.some(inside)&&!holes.some(inside))return 0;
        let nearest=Infinity;
        for(const ring of rings){
          for(let i=0;i<ring.length;i++){
            const [ax,ay]=local(ring[i]),[bx,by]=local(ring[(i+1)%ring.length]);
            const dx=bx-ax,dy=by-ay,den=dx*dx+dy*dy;
            const t=den?Math.max(0,Math.min(1,-(ax*dx+ay*dy)/den)):0;
            nearest=Math.min(nearest,Math.hypot(ax+t*dx,ay+t*dy));
          }
        }
        return nearest;
      };
      for(let offset=0;offset<ids.length;offset+=200){
        const batch=ids.slice(offset,offset+200);
        const page=await factory.queryFeatures({
          objectIds:batch,outFields,returnGeometry:true,outSpatialReference:{wkid:4326}
        });
        if(page.exceededTransferLimit||!Array.isArray(page.features)||page.features.length!==batch.length)
          throw Error('ทะเบียนโรงงานส่งข้อมูลมาไม่ครบ');
        for(const feature of page.features){
          const attrs=feature.attributes||{};
          const factoryNameValue=String(attrs[factoryName]||attrs['ชื่อบริษัทภาษาอังกฤษ']||'').trim();
          if(!factoryNameValue)continue;
          const distance=distanceKm(feature.geometry);
          if(!Number.isFinite(distance)||distance>km)continue;
          const registration=String(attrs[newReg]||'').trim()||'—';
          const previousRegistration=String(attrs[oldReg]||'').trim()||'—';
          const estate=String(attrs['นิคมอุตสาหกรรม']||'').trim()||'—';
          const key=[estate,registration!=='—'?registration:previousRegistration!=='—'?previousRegistration:factoryNameValue].join('|');
          const row={name:factoryNameValue,estate,registration,previousRegistration,distance};
          const previous=unique.get(key);
          if(!previous||distance<previous.distance)unique.set(key,row);
        }
      }
      report.rows=[...unique.values()].sort((a,b)=>a.distance-b.distance||a.name.localeCompare(b.name,'th'));
    }catch(error){
      console.warn('Fire report factory-radius query',error);
      report.failed=true;
      report.rows=[];
    }
    return report;
  }
  const placeInput=$('coveragePlaceQuery'), windBox=$('coverageWind');
  let independent=false;
  const fireSources=window.ieatFireAnalysisSources;
  const fireReportPage=document.documentElement.classList.contains('fire-document-page');
  const fireAnalysis=fireSources&&!fireReportPage;
  const chemicalWorkspace=document.documentElement.classList.contains('chemical-report-view');
  if(fireAnalysis&&!type.value)type.value=chemicalWorkspace?'สารเคมีรั่วไหล':'เหตุไฟไหม้';
  const incidentMarkerSize=officialEmergencyIcons?40:fireAnalysis?44:40;
  if(officialEmergencyIcons)window.addEventListener('emcc-mode-changed',()=>{
    if(pin)pin.symbol=officialEmergencyIcons.marker('incident',incidentMarkerSize);
    document.querySelectorAll('#coverageMap img.fire-key-incident-icon').forEach(img=>{img.src=officialEmergencyIcons.url('incident');});
  });
  const externalLayer=fireSources&&new GraphicsLayer({title:'จุดข้อมูลในรัศมี',visible:!fireAnalysis});
  const windLayer=fireSources&&new GraphicsLayer({title:'ลูกศรทิศทางลม',listMode:'hide'});
  if(fireSources){map.add(externalLayer);map.add(windLayer);map.reorder(pinLayer,map.layers.length-1);}
  let externalRequest, windRequest, windKey, windWeather;
  function refreshFireWind() {
    const latitude=origin.latitude,longitude=origin.longitude;
    const key=latitude.toFixed(5)+','+longitude.toFixed(5);
    if(key===windKey&&windRequest)return windRequest.pending;
    windKey=key;
    windRequest?.abort();
    const request=new AbortController();
    windRequest=request;
    windWeather=null;
    showWind();
    request.pending=fireSources.wind(latitude,longitude,AbortSignal.any([request.signal,AbortSignal.timeout(12000)]))
      .then(weather=>{if(windRequest===request){windWeather=weather;showWind(weather);}})
      .catch(()=>{if(windRequest===request){windRequest=null;windWeather=null;showWind({});}});
    return request.pending;
  }
  const categoryById=id=>fireSources.categories.find(category=>category.id===id);
  const fireDssStyle=document.documentElement.matches('.fire-analysis-page,.chemical-report-view');
  const iconUrl=category=>officialEmergencyIcons?officialEmergencyIcons.url(category.id):'data:image/svg+xml,'+encodeURIComponent(fireDssStyle&&category.id!=='incident'?fireDssBadge(category):fireSources.badge(category));
  const markerSymbol=(category,size=29)=>officialEmergencyIcons?officialEmergencyIcons.marker(category.id,category.id==='incident'?40:32):({type:'picture-marker',url:iconUrl(category),width:fireDssStyle?34:size,height:fireDssStyle?34:size,yoffset:category.id==='incident'?size*4/9:fireDssStyle?0:category.id==='business'?size*.42:size/9});
  let bufferRecords=[], activeCategory='';
  const bufferLabels=fireAnalysis&&new GraphicsLayer({title:'ชื่อจุดข้อมูลในรัศมี',listMode:'hide'});
  if(bufferLabels)map.add(bufferLabels,map.layers.indexOf(windLayer));
  function updateBufferVisibility(){
    if(!bufferLabels)return;
    bufferLabels.removeAll();
    if(!externalLayer.visible)return;
    const scale=view.scale;
    const incidentScreen=origin&&view.toScreen(origin);
    const density=scale>100000?{gap:62,total:8,perKind:1}:
      scale>24000?{gap:52,total:14,perKind:2}:
      scale>7500?{gap:44,total:24,perKind:4}:{gap:38,total:40,perKind:9};
    const priority=['hospital','fire','police','estate','community','school','hydrant','cctv','business'];
    const rank=row=>row===selectedBufferRow?-1:(priority.indexOf(row.category.id)+1||priority.length+1);
    const rows=[...recordByGraphic].sort(([,left],[,right])=>rank(left)-rank(right)||left.distance-right.distance);
    const markers=[],categoryCounts=new Map();
    const estateLayer=sources.find(({kind})=>kind==='estate')?.layer;
    const estateDisplayed=estateLayer?.loaded&&estateLayer.visible&&estateLayer.parent?.visible&&
      (!estateLayer.minScale||scale<=estateLayer.minScale);
    const showOverview=!activeCategory&&!$('fireBufferFilter').value.trim();
    const overviewMaxScale={estate:600000,hospital:240000,fire:240000,police:180000,community:85000,school:45000,hydrant:24000,cctv:24000,business:7500};
    const host=$('coverageMapView').getBoundingClientRect();
    const blocked=[];
    for(const element of [$('coverageMapView').querySelector('.fire-incident-name'),$('coverageWind')]){
      if(!element||element.closest('[hidden]'))continue;
      const box=element.getBoundingClientRect();
      if(box.width&&box.height)blocked.push({left:box.left-host.left-5,right:box.right-host.left+5,top:box.top-host.top-5,bottom:box.bottom-host.top+5});
    }
    const overlaps=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
    const markerBounds=screen=>officialEmergencyIcons?{left:screen.x-21,right:screen.x+21,top:screen.y-45,bottom:screen.y+4}:{left:screen.x-17,right:screen.x+17,top:screen.y-22,bottom:screen.y+14};
    for(const [graphic,row] of rows){
      const selected=row===selectedBufferRow;
      graphic.visible=selected;
      const kind=row.category.id;
      const count=categoryCounts.get(kind)||0;
      const persistent=persistentEmergencyMap()&&persistentEmergencyKinds.has(kind);
      const originalLayer=persistent&&row.sourceLayerId&&sources.find(({layer})=>layer.id===row.sourceLayerId)?.layer;
      const originalRendered=originalLayer?.loaded&&originalLayer.geometryType==='point'&&originalLayer.visible&&originalLayer.parent?.visible!==false&&(!originalLayer.minScale||scale<=originalLayer.minScale);
      if(!selected&&originalRendered)continue;
      if(!selected&&!persistent){
        if(kind==='estate'&&estateDisplayed&&row.source==='กนอ.')continue;
        if(showOverview&&kind==='hydrant'&&sources.some(({kind,layer})=>kind==='hydrant'&&layer.loaded&&layer.visible&&layer.parent?.visible&&scale<=layer.minScale))continue;
        if(markers.length>=density.total||(showOverview&&count>=density.perKind))continue;
        const maxScale=showOverview?(overviewMaxScale[kind]??firePointScale(kind)):Math.max(firePointScale(kind),100000);
        if(scale>maxScale)continue;
      }
      const screen=view.toScreen(graphic.geometry);
      if(!screen||screen.x<0||screen.y<0||screen.x>view.width||screen.y>view.height)continue;
      if(!selected&&!persistent&&((incidentScreen&&Math.abs(screen.x-incidentScreen.x)<88&&Math.abs(screen.y-incidentScreen.y)<64)||
        markers.some(({screen:point})=>Math.abs(point.x-screen.x)<density.gap&&Math.abs(point.y-screen.y)<density.gap)||
        blocked.some(box=>overlaps(box,markerBounds(screen)))))continue;
      graphic.visible=true;
      markers.push({screen,graphic,row});
      categoryCounts.set(kind,count+1);
    }
    for(const {screen} of markers)blocked.push(markerBounds(screen));
    if(incidentScreen)blocked.push({left:incidentScreen.x-33,right:incidentScreen.x+33,top:incidentScreen.y-65,bottom:incidentScreen.y+8});
    const measure=document.createElement('canvas').getContext('2d');
    if(!measure)return;
    measure.font='700 12px Sarabun, sans-serif';
    for(const {screen,graphic,row} of markers){
      if(persistentEmergencyMap()&&['hydrant','cctv'].includes(row.category.id)&&row!==selectedBufferRow&&scale>4500)continue;
      if(row.category.id==='estate'&&estateDisplayed&&row.source==='กนอ.'&&estateLayer.labelsVisible&&scale<=fireLabelScale('estate'))continue;
      const text=row.name.length>26?row.name.slice(0,25)+'…':row.name;
      const width=Math.ceil(measure.measureText(text).width)+12;
      const above=officialEmergencyIcons?-57:-35;
      const offsets=[[0,27],[0,above],[25+width/2,0],[-25-width/2,0],[22,28],[-22,28],[22,above],[-22,above]];
      for(const [dx,dy] of offsets){
        const x=screen.x+dx,y=screen.y+dy;
        const box={left:x-width/2,right:x+width/2,top:y-10,bottom:y+10};
        if(box.left<4||box.right>view.width-4||box.top<4||box.bottom>view.height-4||
          blocked.some(other=>overlaps(box,other)))continue;
        blocked.push(box);
        bufferLabels.add(new Graphic({geometry:graphic.geometry,symbol:{...fireLabel('#000',9),
          text,horizontalAlignment:'center',verticalAlignment:'middle',xoffset:dx*.75,yoffset:-dy*.75}}));
        break;
      }
    }
  }
  if(bufferLabels){
    view.watch('stationary',stationary=>{if(stationary){updateBufferVisibility();positionRadiusLabels();}});
    externalLayer.watch('visible',updateBufferVisibility);
    const estateLayer=sources.find(({kind})=>kind==='estate')?.layer;
    estateLayer?.watch('visible',updateBufferVisibility);
    estateLayer?.parent?.watch('visible',updateBufferVisibility);
    if(persistentEmergencyMap())for(const {layer,kind} of sources){if(!persistentEmergencyKinds.has(kind)||layer===estateLayer)continue;layer.watch('visible',updateBufferVisibility);layer.parent?.watch('visible',updateBufferVisibility);}
  }
  const connectionLayer=fireAnalysis&&new GraphicsLayer({title:'ระยะเส้นตรงจากจุดเกิดเหตุ',listMode:'hide'});
  if(connectionLayer)map.add(connectionLayer,Math.max(0,map.layers.indexOf(externalLayer)));
  const bufferButtons=new Map();
  let selectedBufferRow=null;
  let recordByGraphic=new Map();
  function selectBufferRecord(row,scroll=false){
    if(!connectionLayer)return;
    connectionLayer.removeAll();selectedBufferRow=row||null;
    for(const [item,button] of bufferButtons)button.setAttribute('aria-pressed',String(item===row));
    if(!row||!origin)return;
    if(scroll)bufferButtons.get(row)?.scrollIntoView({block:'nearest'});
    connectionLayer.add(new Graphic({
      geometry:{type:'polyline',paths:[[[origin.longitude,origin.latitude],[row.lng,row.lat]]],spatialReference:{wkid:4326}},
      symbol:{type:'simple-line',color:'#b06825',width:2.75,style:'short-dash'}
    }));
  }
  if(fireAnalysis)view.on('click',async event=>{
    if(picking||!recordByGraphic.size)return;
    const hit=await view.hitTest(event,{include:[externalLayer]}).catch(()=>null);
    const feature=hit?.results.find(result=>recordByGraphic.has(result.graphic))?.graphic;
    selectBufferRecord(recordByGraphic.get(feature),true);
    updateBufferVisibility();
  });
  async function focusBufferRow(row,graphic){
    if(mobileRaster)mobileRaster.focus(row);
    selectBufferRecord(row);
    if(fireAnalysis)externalLayer.visible=true;
    updateBufferVisibility();
    await view.goTo({target:graphic.geometry,zoom:Math.max(view.zoom,16)},{animate:false}).catch(()=>{});
    if(matchMedia('(max-width:850px)').matches)$('coverageMap').scrollIntoView({block:'nearest'});
    view.openPopup({features:[graphic],location:graphic.geometry});
  }
  function paintBuffer(){
    mobileRaster?.showResources(bufferRecords);
    externalLayer.removeAll();
    selectBufferRecord(null);bufferButtons.clear();
    const list=$('fireExternalList'), fragment=document.createDocumentFragment();
    const term=$('fireBufferFilter').value.trim().toLocaleLowerCase('th');
    const maxDistance=Number($('eaDistance')?.value);
    const visible=bufferRecords.filter(row=>(!(maxDistance>0)||(!row.intersection&&row.distance<=maxDistance))&&(!activeCategory||row.category.id===activeCategory)&&
      [row.name,row.category.label,row.source].some(value=>value.toLocaleLowerCase('th').includes(term)));
    const position=row=>new Point({latitude:row.lat,longitude:row.lng});
    const popup=row=>{
      const box=el('div');
      box.append(el('strong',row.name),el('p',(row.intersection?'พื้นที่ตัดผ่านวงรัศมี':row.distance.toFixed(2)+' กม. จากจุดเกิดเหตุ')+' · '+row.source));
      if(row.url){
        const link=el('a','ดูใน OpenStreetMap');
        link.href=row.url;link.target='_blank';link.rel='noopener';box.append(link);
      }
      return box;
    };
    const graphicsByRow=new Map();
    const mapRows=persistentEmergencyMap()?[...new Set([...visible,...bufferRecords.filter(row=>persistentEmergencyKinds.has(row.category.id))])]:visible;
    for(const row of mapRows){
      const compact=persistentEmergencyMap()&&['hydrant','cctv'].includes(row.category.id)&&officialEmergencyIcons;
      const symbol=compact?officialEmergencyIcons.marker(row.category.id,16):markerSymbol(row.category,row.category.id==='business'?18:fireDssStyle?24:32);
      const graphic=new Graphic({geometry:position(row),symbol,popupTemplate:{title:row.category.label,content:()=>popup(row)}});
      graphicsByRow.set(row,graphic);
    }
    recordByGraphic=new Map(Array.from(graphicsByRow,([row,graphic])=>[graphic,row]));
    externalLayer.addMany([...graphicsByRow.values()]);
    if(fireAnalysis)externalLayer.visible=true;
    updateBufferVisibility();positionRadiusLabels();
    const limit=$('eaDistance')?visible.length:50;
    if($('eaMatchCount')){
      const total=el('strong',number(visible.length),'eaTotal');
      $('eaMatchCount').replaceChildren('แสดง ',total,' จาก '+number(bufferRecords.length)+' รายการ'+(maxDistance>0?' · เฉพาะจุดที่มีระยะทาง':''));
    }
    for(const row of visible.slice(0,limit)){
      const button=el('button',null,'fire-result-row'), image=el('img');
      image.src=iconUrl(row.category);image.alt='';image.width=30;image.height=30;
      const detail=el('span');
      button.title=row.name;
      detail.append(el('strong',row.name),el('small',row.category.label+' · '+row.source));
      button.type='button';button.setAttribute('aria-pressed','false');bufferButtons.set(row,button);button.append(image,detail,el('small',row.intersection?'ตัดวงรัศมี':row.distance.toFixed(2)+' กม.'));
      button.onclick=()=>focusBufferRow(row,graphicsByRow.get(row));
      fragment.append(button);
    }
    if(!visible.length)fragment.append(el('p','ไม่มีผลตรงกับตัวกรอง'));
    if(visible.length>limit)fragment.append(el('p','รายการแสดง '+limit+' อันดับแรก จาก '+number(visible.length)+' จุด'));
    list.replaceChildren(fragment);list.scrollTop=0;
  }
  function renderCategories(){
    const host=$('fireBufferCategories');
    const counts=new Map();
    for(const row of bufferRecords)counts.set(row.category.id,(counts.get(row.category.id)||0)+1);
    host.replaceChildren();
    for(const category of [null,...fireSources.categories]){
      const count=category?counts.get(category.id)||0:bufferRecords.length;
      if(!count&&category)continue;
      const button=el('button'), id=category?.id||'';
      button.type='button';button.setAttribute('aria-pressed',String(activeCategory===id));
      if(category){const icon=el('img');icon.src=iconUrl(category);icon.alt='';icon.width=22;icon.height=22;button.append(icon);}
      const label=(category?.label||'ทั้งหมด')+' '+number(count);
      if(fireAnalysis){
        button.style.setProperty('--filter-color',category?.color||'#262626');
        button.title=label;
        button.setAttribute('aria-label',label);
        if(!category){
          const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
          svg.setAttribute('viewBox','0 0 24 24');
          svg.setAttribute('aria-hidden','true');
          const path=document.createElementNS(svg.namespaceURI,'path');
          path.setAttribute('d','M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z');
          path.setAttribute('fill','currentColor');
          svg.append(path);button.append(svg);
        }
      }else button.append(el('span',label));
      button.onclick=()=>{activeCategory=id;renderCategories();paintBuffer();};
      host.append(button);
    }
  }
  async function queryBufferLayer(source,circle,point,km,signal){
    const {layer,fields}=source;
    await layer.load();
    const available=new Set(layer.fields.map(field=>field.name));
    const names=[...new Set([...fields,layer.displayField])].filter(field=>available.has(field)&&field!==layer.objectIdField);
    const query=layer.createQuery();
    query.geometry=circle;query.spatialRelationship='intersects';
    const ids=await layer.queryObjectIds(query,{signal})||[];
    const rows=[];
    const category=categoryById(source.kind)||categoryById('environment');
    for(let start=0;start<ids.length;start+=150){
      const batch=layer.createQuery();
      batch.objectIds=ids.slice(start,start+150);batch.outFields=[layer.objectIdField,...names];
      batch.returnGeometry=true;batch.outSpatialReference={wkid:4326};
      const response=await layer.queryFeatures(batch,{signal});
      for(const feature of response.features){
        const geometry=feature.geometry;
        const anchor=geometry?.type==='point'?geometry:geometry?.centroid||geometry?.extent?.center;
        if(!Number.isFinite(anchor?.latitude)||!Number.isFinite(anchor?.longitude))continue;
        const distance=fireSources.distanceKm(point.latitude,point.longitude,anchor.latitude,anchor.longitude);
        const intersection=geometry.type!=='point'&&distance>km;
        if(geometry.type==='point'&&distance>km)continue;
        rows.push({category,name:names.map(field=>feature.attributes[field]).find(value=>String(value??'').trim())?.toString()||layer.title+' '+feature.attributes[layer.objectIdField],
          distance,intersection,source:source.source||'กนอ.',sourceLayerId:layer.id,lat:anchor.latitude,lng:anchor.longitude});
      }
    }
    return rows;
  }
  async function refreshExternal() {
    externalRequest?.abort();
    const request=new AbortController();
    externalRequest=request;
    externalLayer.removeAll();selectBufferRecord(null);recordByGraphic.clear();if(bufferLabels)bufferLabels.removeAll();
    const panel=$('fireExternalPlaces'), status=$('fireExternalStatus'), list=$('fireExternalList');
    const circle=draw(), point=origin, km=Number(radius.value);
    panel.hidden=false;
    bufferRecords=[];activeCategory='';
    if($('eaDistance')){$('eaDistance').value='';$('fireBufferFilter').value='';$('eaMatchCount').textContent='';}
    if(fireAnalysis)externalLayer.visible=false;
    $('fireBufferCategories').replaceChildren();list.replaceChildren();
    status.textContent='กำลังค้นหาข้อมูล กนอ. และแหล่งภายนอก ในรัศมี '+km+' กม.…';
    const signal=AbortSignal.any([request.signal,AbortSignal.timeout(35000)]);
    const providers=[...sources.map(source=>({label:source.layer.title,load:()=>queryBufferLayer(source,circle,point,km,signal)})),
      {label:'OpenStreetMap',load:()=>fireSources.nearby(point.latitude,point.longitude,km,signal)}];
    const failures=[], byName=new Map();
    const normalizeName=value=>value.normalize('NFKC').replace(/[\s\p{P}]+/gu,'').toLocaleLowerCase('th');
    await Promise.all(providers.map(async provider=>{
      try{
        const rows=await provider.load();
        if(externalRequest!==request)return;
        for(const row of rows){
          const key=row.category.id+'|'+normalizeName(row.name);
          const candidates=byName.get(key)||[];
          const index=candidates.findIndex(other=>fireSources.distanceKm(row.lat,row.lng,other.lat,other.lng)<.08);
          if(index<0)candidates.push(row);
          else if(candidates[index].source==='OpenStreetMap'&&row.source!=='OpenStreetMap')candidates[index]=row;
          byName.set(key,candidates);
        }
        bufferRecords=[...byName.values()].flat();
        bufferRecords.sort((a,b)=>a.distance-b.distance);
        renderCategories();paintBuffer();
      }catch{
        if(externalRequest===request)failures.push(provider.label);
      }
    }));
    if(externalRequest!==request)return;
    status.textContent='รัศมี '+km+' กม. · พบ '+number(bufferRecords.length)+' รายการ';
    if(failures.length)status.append(el('small','โหลดไม่ได้: '+failures.join(', '),'fire-source-status'));
  }
  if(fireSources){
 $('fireBufferFilter').addEventListener('input',()=>paintBuffer());
 $('eaDistance')?.addEventListener('input',()=>paintBuffer());
 }
  const compass=['เหนือ','ตะวันออกเฉียงเหนือ','ตะวันออก','ตะวันออกเฉียงใต้','ใต้','ตะวันตกเฉียงใต้','ตะวันตก','ตะวันตกเฉียงเหนือ'];
  const direction=deg=>compass[Math.round(deg/45)%8];
  const analysisWindArrow='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 82" aria-hidden="true"><path d="M21 5 37 50 21 39 5 50Z" fill="#000000" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function drawAnalysisWind(bearing,speed){
    const km=Number(radius.value)*.65;
    if(!Number.isFinite(km)||km<=0)return;
    const radians=Math.PI/180,lat=origin.latitude*radians,lon=origin.longitude*radians;
    const destination=(degrees,fraction)=>{
      const angle=degrees*radians,distance=km*fraction/6371;
      const y=Math.asin(Math.sin(lat)*Math.cos(distance)+Math.cos(lat)*Math.sin(distance)*Math.cos(angle));
      const x=lon+Math.atan2(Math.sin(angle)*Math.sin(distance)*Math.cos(lat),Math.cos(distance)-Math.sin(lat)*Math.sin(y));
      return [x/radians,y/radians];
    };
    const start=[origin.longitude,origin.latitude],end=destination(bearing,1),sr={wkid:4326};
    const sector=[start,...Array.from({length:9},(_,i)=>destination(bearing-20+i*5,1)),start];
    const tip=new Point({longitude:end[0],latitude:end[1]});
    windLayer.addMany([
      new Graphic({geometry:{type:'polygon',rings:[sector],spatialReference:sr},symbol:{
        type:'simple-fill',color:document.documentElement.matches('.fire-analysis-page,.chemical-report-view')?[206,17,65,.045]:[112,85,151,.16],outline:{color:document.documentElement.matches('.fire-analysis-page,.chemical-report-view')?'#CE1141':'#71539B',width:1.4,style:'short-dash'}
      }}),
      new Graphic({geometry:{type:'polyline',paths:[[start,end]],spatialReference:sr},symbol:{
        type:'simple-line',color:document.documentElement.matches('.fire-analysis-page,.chemical-report-view')?'#CE1141':'#563880',width:2
      }}),
      new Graphic({geometry:tip,symbol:{type:'simple-marker',path:'M0 -8 L6 6 L0 3 L-6 6 Z',size:13,
        angle:(bearing-view.rotation+360)%360,color:document.documentElement.matches('.fire-analysis-page,.chemical-report-view')?'#CE1141':'#563880',outline:{color:'#fff',width:1.25}}}),
      new Graphic({geometry:tip,symbol:{...fireLabel(document.documentElement.matches('.fire-analysis-page,.chemical-report-view')?'#CE1141':'#473066',10),text:speed+' กม./ชม.',yoffset:-15}})
    ]);
  }
  function showWind(weather){
    mobileRaster?.showWind(weather);
    if(!windBox)return;
    const arrow=windBox.querySelector('svg'), reading=windBox.querySelector('strong'), detail=windBox.querySelector('small');
    const speed=Number(weather?.windSpeed), from=weather?.windDegrees;
    const known=weather?.windSpeed!==''&&weather?.windSpeed!=null&&Number.isFinite(speed)&&speed>=0;
    const moving=known&&speed>0&&Number.isFinite(from);
    if(windLayer){
      windLayer.removeAll();
      if(moving&&origin&&fireAnalysis)drawAnalysisWind((from+180)%360,speed);
      if(moving&&origin&&!fireAnalysis){
        const direction=(from+180)%360;
        const angle=(direction-view.rotation+360)%360;
        const radians=angle*Math.PI/180;
        const symbol={type:'picture-marker',angle,width:39,height:76,
          xoffset:fireAnalysis?Math.sin(radians)*88:0,yoffset:fireAnalysis?Math.cos(radians)*88:-77,
          url:'data:image/svg+xml,'+encodeURIComponent((fireAnalysis?analysisWindArrow:fireSources.windArrow)||'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path d="M18 4 28 28 18 23 8 28Z" fill="#2257c8" stroke="#fff" stroke-width="2"/></svg>')};
        windLayer.add(new Graphic({geometry:origin,symbol}));
      }
    }
    arrow.toggleAttribute('hidden',!moving);
    if(moving){
      const to=(from+180)%360;
      arrow.style.transform='rotate('+to+'deg)';
      reading.textContent='จากทิศ'+direction(from)+' → ไปทิศ'+direction(to);
      detail.textContent='ความเร็ว '+speed+' กม./ชม.'+(weather.time?' · '+weather.time:'');
    }else{
      reading.textContent=known&&speed===0?'ลมสงบ · 0 กม./ชม.':origin?(weather?'ไม่มีข้อมูลทิศทางและความเร็วลม':'กำลังโหลดข้อมูลลมที่จุดเกิดเหตุ…'):'เลือกจุดเกิดเหตุเพื่อดูข้อมูลลม';
      detail.textContent=known&&speed===0?(weather.time||''):'';
    }
  }
  if(windBox){
    if(fireSources?.windArrow)windBox.querySelector('svg').outerHTML=fireAnalysis?analysisWindArrow:fireSources.windArrow;
    view.container.append(windBox);
    windBox.hidden=false;showWind();
  }
  if(fireSources)view.watch('rotation',()=>{if(windWeather)showWind(windWeather);});
  let incidentCallout, calloutRevision=0;
  async function updateIncidentCallout(){
    const revision=++calloutRevision;
    const surface=$('coverageMapView');
    if(!origin||!surface)return;
    if(!incidentCallout){
      const layer=el('div'),label=el('div');
      layer.style.cssText='position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:3';
      label.style.cssText='position:absolute;width:max-content;box-sizing:border-box;padding:7px 11px;background:#fff;border:2px solid '+(fireSources?'#be202c':'#edb800')+';border-radius:9px;color:#172437;text-align:center;font:700 14px Sarabun,sans-serif;overflow-wrap:anywhere';
      if(fireAnalysis){
        label.style.cssText='';
        label.className='fire-incident-name';
      }
      const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),line=document.createElementNS(ns,'line');
      svg.style.cssText='position:absolute;inset:0;width:100%;height:100%';
      line.setAttribute('stroke',fireSources?'#be202c':'#edb800');line.setAttribute('stroke-width','2.5');
      svg.append(line);layer.append(svg,label);
      if(fireAnalysis)svg.style.display='none';
      if(getComputedStyle(surface).position==='static')surface.style.position='relative';
      surface.append(layer);
      incidentCallout={layer,label,line};
      for(const property of ['viewpoint','width','height','stationary','updating'])view.watch(property,updateIncidentCallout);
    }
    const {layer,label,line}=incidentCallout,point=view.toScreen(origin);
    const width=surface.clientWidth,height=surface.clientHeight;
    layer.hidden=!point||point.x<0||point.y<0||point.x>width||point.y>height||width<80||height<80;
    if(layer.hidden)return;
    label.textContent=!fireAnalysis&&fireSources&&name&&!name.startsWith('จุดเกิดเหตุ')?'จุดเกิดเหตุ · '+name:name||'จุดเกิดเหตุ';
    label.style.maxWidth=Math.min(310,width-32)+'px';
    const w=label.offsetWidth,h=label.offsetHeight;
    if(fireAnalysis){
      positionFireIncidentLabel(label,point,width,height,incidentMarkerSize);
      return;
    }
    const clamp=(n,min,max)=>Math.max(min,Math.min(n,max));
    const candidates=[[-w-38,-h-65],[38,-h-65],[-w/2,-h-95],[-w-48,34],[48,34],[-w/2,60]].map(([dx,dy])=>({
      x:clamp(point.x+dx,12,width-w-12),y:clamp(point.y+dy,12,height-h-12)
    })).filter(({x,y})=>point.x<x-18||point.x>x+w+18||point.y<y-18||point.y-33>y+h+18);
    const place=({x,y})=>{
      label.style.left=x+'px';label.style.top=y+'px';
      line.setAttribute('x1',clamp(point.x,x+5,x+w-5));
      line.setAttribute('y1',point.y>=y+h?y+h:y);
      line.setAttribute('x2',point.x);line.setAttribute('y2',clamp(point.y-23,0,height));
    };
    if(!candidates.length){layer.hidden=true;return;}
    place(candidates[0]);
    if(!view.stationary||view.updating)return;
    const include=map.allLayers.filter(item=>item.visible&&(item.geometryType==='point'||item===pinLayer)).toArray();
    const scores=await Promise.all(candidates.map(async ({x,y})=>{
      const samples=[];
      for(let sx=12;sx<w;sx+=24)for(let sy=8;sy<h;sy+=16)samples.push(view.hitTest({x:x+sx,y:y+sy},{include}).then(hit=>Number(hit.results.length>0)).catch(()=>0));
      const hits=await Promise.all(samples);
      return hits.reduce((total,count)=>total+count,0)+(x<64||x+w>width-64?2:0);
    }));
    if(revision===calloutRevision)place(candidates[scores.indexOf(Math.min(...scores))]);
  }
  window.ieatCoverageCalloutSnapshot=async()=>{
    await updateIncidentCallout();
    if(!incidentCallout||incidentCallout.layer.hidden)return null;
    const {label,line}=incidentCallout,css=getComputedStyle(label);
    return {text:label.textContent,x:label.offsetLeft,y:label.offsetTop,width:label.offsetWidth,height:label.offsetHeight,
      font:css.fontWeight+' '+css.fontSize+' '+css.fontFamily,color:css.color,background:css.backgroundColor,border:css.borderColor,borderWidth:parseFloat(css.borderWidth)||2,
      paddingX:parseFloat(css.paddingLeft)||10,paddingY:parseFloat(css.paddingTop)||6,lineHeight:parseFloat(css.lineHeight)||20,
      side:fireAnalysis?label.dataset.side:null,
      line:['x1','y1','x2','y2'].map(key=>Number(line.getAttribute(key)))};
  };
  const publishPoint=()=>{window.ieatCoverageIncident=origin&&{company:name,lat:origin.latitude,lng:origin.longitude,km:Number(radius.value)};};
  let syncTimer, incidentRevision=0, hasSearched=false;
  const queueReport=()=>{incidentRevision++;clearTimeout(syncTimer);if(hasSearched)syncTimer=setTimeout(()=>syncReport(false),350);};
  const sql=value=>String(value).replace(/'/g,"''");
  function incidentDetails(){
    const box=el('div'),table=el('table');
    const attrs=selectedFactory||{};
    const rows=[
      [independent?'สถานที่เกิดเหตุ':'สถานประกอบการ',name],
      ['นิคมอุตสาหกรรม',attrs['นิคมอุตสาหกรรม']||'ไม่พบข้อมูล'],
      ['เลขทะเบียนใหม่',attrs[newReg]||'ไม่พบข้อมูล'],
      ['เลขทะเบียนเดิม',attrs[oldReg]||'ไม่พบข้อมูล'],
      ['ประเภทเหตุ',type.selectedOptions[0]?.textContent||'ยังไม่ระบุ'],
      ['รัศมีค้นหา',radius.value+' กม.'],
      ['พิกัด',origin?origin.latitude.toFixed(6)+', '+origin.longitude.toFixed(6):'']
    ];
    for(const [label,value] of rows){const row=el('tr');row.append(el('th',label),el('td',value));table.append(row);}
    table.style.cssText='width:100%;font:14px/1.7 Sarabun,sans-serif;text-align:left';
    box.append(table);return box;
  }


  // Reposition the screening-radius label along the real ring. Prefer its lower
  // side and avoid known support symbols, their text, and the map's HTML callouts.
  function positionRadiusLabels(){
    if(!persistentEmergencyMap()||!origin||!radiusLabelEntries.length||!view.ready||!view.width||!view.height)return;
    const center=view.toScreen(origin);if(!center)return;
    const blocked=[];
    const box=(x,y,w,h)=>({left:x-w/2,right:x+w/2,top:y-h/2,bottom:y+h/2});
    blocked.push(box(center.x,center.y-15,78,90));
    const host=$('coverageMapView'),hostRect=host?.getBoundingClientRect();
    if(hostRect)for(const node of [host.querySelector('.fire-incident-name'),$('coverageWind'),host.querySelector('.fire-map-summary')]){
      if(!node||node.closest('[hidden]'))continue;
      const r=node.getBoundingClientRect();if(r.width&&r.height)blocked.push({left:r.left-hostRect.left-5,right:r.right-hostRect.left+5,top:r.top-hostRect.top-5,bottom:r.bottom-hostRect.top+5});
    }
    for(const row of bufferRecords){
      if(!persistentEmergencyKinds.has(row.category.id)||!Number.isFinite(row.lat)||!Number.isFinite(row.lng))continue;
      const p=view.toScreen(new Point({latitude:row.lat,longitude:row.lng}));
      if(!p)continue;
      const labelWidth=Math.max(54,Math.min(230,String(row.name||'').length*7+12));
      // The important pins extend above the real coordinate; their names can be below it.
      blocked.push(box(p.x,p.y-3,labelWidth,82));
    }
    const overlap=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
    const angles=[45,135,90,0,180,20,160,65,115,315,225,270];
    for(const entry of radiusLabelEntries){
      const {graphic,ringGeometry}=entry;
      const vertices=ringGeometry.rings[0].map(([x,y])=>{
        const point=new Point({x,y,spatialReference:ringGeometry.spatialReference}),screen=view.toScreen(point);
        if(!screen)return null;
        const dx=screen.x-center.x,dy=screen.y-center.y,d=Math.hypot(dx,dy);
        return d>0?{point,screen,dx,dy,d}:null;
      }).filter(Boolean);
      const labelWidth=Math.max(64,graphic.symbol.text.length*9+20);
      const choices=angles.flatMap((degrees,index)=>{
        const a=degrees*Math.PI/180,cx=Math.cos(a),cy=Math.sin(a);
        const p=vertices.reduce((best,next)=>!best||(next.dx*cx+next.dy*cy)/next.d>(best.dx*cx+best.dy*cy)/best.d?next:best,null);
        if(!p)return [];
        const dx=-p.dx/p.d*18,dy=-p.dy/p.d*18;
        const bounds=box(p.screen.x+dx,p.screen.y+dy,labelWidth,25);
        if(bounds.left<8||bounds.right>view.width-8||bounds.top<8||bounds.bottom>view.height-8)return [];
        return [{...p,dx,dy,bounds,score:blocked.filter(b=>overlap(b,bounds)).length*100+index}];
      }).sort((a,b)=>a.score-b.score);
      const chosen=choices[0];
      if(!chosen)continue;
      blocked.push(chosen.bounds);
      const xoffset=chosen.dx*.75,yoffset=-chosen.dy*.75;
      if(graphic.geometry.x!==chosen.point.x||graphic.geometry.y!==chosen.point.y)graphic.geometry=chosen.point;
      if(Math.abs(Number(graphic.symbol.xoffset||0)-xoffset)>.25||Math.abs(Number(graphic.symbol.yoffset||0)-yoffset)>.25){
        const symbol=graphic.symbol.clone();symbol.xoffset=xoffset;symbol.yoffset=yoffset;graphic.symbol=symbol;
      }
    }
  }

  function draw(){
    if(!origin)return;
    if(pin)pin.popupTemplate={title:'จุดเกิดเหตุ',content:incidentDetails};
    graphics.removeAll();radiusLabelEntries=[];
    if(fireAnalysis)showWind(windWeather);
    const selectedRadius=Number(radius.value);
    mobileRaster?.renderIncident(origin,name,selectedRadius);
    const circle=new Circle({center:origin,radius:selectedRadius,radiusUnit:'kilometers',geodesic:true});
    if(fireAnalysis||fireReportPage){
      const fireMapMode=document.documentElement.matches('.fire-analysis-page,.chemical-report-view');
      const rings=[{km:1,color:'#D92D45',width:3.2},{km:3,color:'#E58A28',width:2.8},{km:5,color:'#C69B22',width:2.6}];
      const activeRings=rings.filter(ring=>ring.km<selectedRadius-.001);
      activeRings.push({km:selectedRadius,color:selectedRadius<=1?'#D92D45':selectedRadius<=3?'#E58A28':'#D3A72C',width:2.7,selected:true});
      activeRings.forEach(ring=>{
        const ringGeometry=new Circle({center:origin,radius:ring.km,radiusUnit:'kilometers',geodesic:true});
        graphics.add(new Graphic({geometry:ringGeometry,symbol:{type:'simple-fill',style:'none',
          outline:{color:fireMapMode?ring.color:'#000000',width:persistentEmergencyMap()?(ring.selected?1.45:1.1):(ring.selected?3.6:ring.width),style:ring.selected?'solid':'short-dash'}}}));
        const edge=ringGeometry.rings[0].reduce((best,vertex)=>persistentEmergencyMap()?(vertex[0]-vertex[1]>best[0]-best[1]?vertex:best):(vertex[1]>best[1]?vertex:best));
        const labelText=new Intl.NumberFormat('th',{maximumFractionDigits:1}).format(ring.km)+' กม.';
        const labelGraphic=new Graphic({
          geometry:new Point({x:edge[0],y:edge[1],spatialReference:ringGeometry.spatialReference}),
          symbol:persistentEmergencyMap()?{type:'text',text:labelText,color:ring.color,haloColor:'#fff',haloSize:2,font:{family:'Sarabun',size:11,weight:'normal'},horizontalAlignment:'center',verticalAlignment:'middle',xoffset:-10,yoffset:10}:{...fireLabel(fireMapMode?ring.color:'#000',11),text:labelText,backgroundColor:'#fff',borderLineColor:ring.color,borderLineSize:1,yoffset:7,font:{family:'Sarabun',size:11,weight:'bold'}}
        });
        graphics.add(labelGraphic);if(persistentEmergencyMap())radiusLabelEntries.push({graphic:labelGraphic,ringGeometry});
      });
    }else{
      graphics.add(new Graphic({geometry:circle,symbol:{type:'simple-fill',color:fireView?[37,79,194,.10]:[184,46,52,.025],
        outline:fireView?{color:'#3155d4',width:2.5,style:'short-dash'}:{color:'#b82e34',width:1.5}}}));
    }
    const cue = {type:'simple-marker',style:'circle',size:24,color:[198,64,50,.08],outline:{color:[198,64,50,.5],width:1}};
    const leader = {type:'picture-marker',width:5,height:13,yoffset:37,
      url:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5 13"><path d="M2.5 1v11" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M2.5 1v11" stroke="#6f695f" stroke-width="1.4" stroke-linecap="round"/></svg>')};
    const label = {type:'text',text:name||'จุดเกิดเหตุ',color:'#292824',backgroundColor:fireView?'#fffdf6':'#fff',
      borderLineColor:fireView?'#928b7f':'#d8c8df',borderLineSize:1,
      horizontalAlignment:'center',verticalAlignment:'bottom',yoffset:44,font:{family:'Sarabun',size:11,weight:'bold'}};
    positionRadiusLabels();
    if(fireAnalysis)updateDetailMap?.(origin,pin?.symbol,name);
    if(fireView)updateIncidentCallout();
    else graphics.addMany([cue,leader,label].map(symbol=>new Graphic({geometry:origin,symbol})));
    return circle;
  }
  async function updateNearby(forReport=false,auxiliary=false){
    if(!origin||!form.reportValidity())return;
    publishPoint();
    const results=auxiliary?$('coverageAuxiliaryResults'): $('coverageNearbyResults');
    const id=auxiliary?++auxiliaryId:++nearbyId, circle=draw(), term=auxiliary?keyword.value.trim().toLowerCase():'';
    if(!auxiliary)results.hidden=false;
    results.replaceChildren(el('p','กำลังค้นหาข้อมูลสนับสนุน…'));
    const agencies=auxiliary&&fireAnalysis&&$('coverageChemicalRadius');
    const eligible=agencies?sources.filter(({kind})=>['fire','police','hospital','estate'].includes(kind)):sources;
    const tasks=eligible.map(async ({layer,kind,fields:preferred})=>{
      await layer.load();
      const available=new Set(layer.fields.map(field=>field.name));
      const names=preferred.filter(field=>available.has(field));
      if(!names.length&&layer.displayField&&available.has(layer.displayField))names.push(layer.displayField);
      const q=layer.createQuery();
      if(independent)q.where='1=1';
      q.geometry=circle;q.spatialRelationship='intersects';q.returnGeometry=false;q.num=25;
      q.outFields=names.length?names:[layer.objectIdField];
      if(term&&!layer.title.toLowerCase().includes(term)){
        if(!names.length)return null;
        q.where=names.map(field=>"UPPER("+field+") LIKE '%"+sql(term.toUpperCase())+"%'").join(' OR ');
      }
      if(agencies){q.outFields=['*'];q.returnGeometry=true;q.outSpatialReference={wkid:4326};}
      const data=await layer.queryFeatures(q);
      if(agencies)return {title:layer.title,truncated:data.exceededTransferLimit,items:data.features.map(({attributes,geometry})=>({
        name:names.map(field=>attributes[field]).filter(Boolean).join(' · ')||layer.title,attributes,kind,
        point:geometry?.type==='point'?geometry:geometry?.centroid
      }))};
      return {title:layer.title,truncated:data.exceededTransferLimit||data.features.length===25,items:data.features.map(f=>names.map(field=>f.attributes[field]).filter(Boolean).join(' · ')||'รายการ '+f.attributes[layer.objectIdField])};
    });
    if(!agencies&&term&&selectedFactory&&window.IEATDssChemicalCatalog){
      tasks.push(window.IEATDssChemicalCatalog.load().then(data=>{
        const ids=new Set(window.IEATDssChemicalCatalog.findCompanies(data,name,'',[]));
        const matching=data.rows.filter(([company,chemical,cas])=>ids.has(company)&&[data.names[chemical],data.cas[cas]].some(value=>String(value).toLowerCase().includes(term)));
        return {title:'สารเคมี DSS ของโรงงานที่เลือก',truncated:matching.length>25,items:matching.slice(0,25).map(([,chemical,cas])=>[data.names[chemical],data.cas[cas]].filter(Boolean).join(' · '))};
      }));
    }
    const settled=await Promise.allSettled(tasks);
    if(id!==(auxiliary?auxiliaryId:nearbyId))return;
    results.replaceChildren(el('h3','ข้อมูลในรัศมี '+radius.value+' กม. · '+type.selectedOptions[0].textContent));
    let found=false;
    const cards=el('div',null,'incident-result-cards');
    if(forReport)results.append(cards);
    settled.forEach((result,i)=>{
      if(result.status==='rejected'){(forReport?cards:results).append(el('p','โหลดไม่ได้ · '+(eligible[i]?.layer.title||'DSS')));return;}
      const section=result.value;
      if(!section)return;
      found ||= section.items.length>0;
      if(forReport!==true&&!section.items.length)return;
      const group=el('details'), list=el('ul');
      group.append(el('summary',section.title+' ('+section.items.length+(section.truncated?'+':'')+')'));
      section.items.forEach(item=>{
        const entry=el('li',agencies?item.name:item);
        if(agencies){
          const address=Object.entries(item.attributes).find(([key,value])=>value&&/ที่อยู่|address/i.test(key));
          if(address)entry.append(el('div',String(address[1])));
          if(Number.isFinite(item.point?.latitude)&&Number.isFinite(item.point?.longitude)){
            const link=el('a','ดูตำแหน่ง · '+fireSources.distanceKm(origin.latitude,origin.longitude,item.point.latitude,item.point.longitude).toFixed(2)+' กม.');
            link.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(item.point.latitude+','+item.point.longitude);
            link.target='_blank';link.rel='noopener';
            const location=el('div');location.append(link);entry.append(location);
          }
          appendContact(entry,contactDetails(item.name,item.kind,item.attributes));
        }
        list.append(entry);
      });
      group.append(list);(forReport?cards:results).append(group);
    });
    if(!found)results.append(el('p','ไม่พบรายการที่ตรงกันจากแหล่งที่โหลดสำเร็จ'));
    if(forReport===true)return settled.map((entry,i)=>entry.status==='fulfilled'?entry.value:{title:sources[i]?.layer.title||'DSS',failed:true}).filter(Boolean);
  }
  function place(point,label){
    if(fireAnalysis){
      nearbyId++;auxiliaryId++;
      externalRequest?.abort();externalRequest=null;
      externalLayer.removeAll();selectBufferRecord(null);recordByGraphic.clear();
      if(bufferLabels)bufferLabels.removeAll();
      $('fireExternalPlaces').hidden=true;
      $('fireExternalList').replaceChildren();
      $('fireBufferCategories').replaceChildren();
      $('fireExternalStatus').textContent='เลือกจุดเกิดเหตุแล้ว · กดวิเคราะห์เพื่อค้นหาข้อมูลรอบพื้นที่';
      $('coverageNearbyResults').replaceChildren();$('coverageNearbyResults').hidden=true;
    }
    sketch.cancel();
    origin=point;name=label;
    if(chemicalWorkspace)window.dispatchEvent(new CustomEvent('ieat-chemical-incident-selected',{detail:{company:name,point:{lat:origin.latitude,lng:origin.longitude},attributes:{...selectedFactory},independent}}));
    if(fireAnalysis){
      const summary=$('fireSelectedIncidentSummary');
      if(summary){summary.hidden=false;summary.replaceChildren(el('strong','จุดเกิดเหตุที่เลือก'),el('span',name),el('small',origin.latitude.toFixed(5)+', '+origin.longitude.toFixed(5)));}
      $('fireApplyRadius').disabled=false;
    }
    pinLayer.removeAll();
    pin=new Graphic({geometry:point,symbol:officialEmergencyIcons?officialEmergencyIcons.marker('incident',incidentMarkerSize):fireAnalysis?{type:'picture-marker',url:fireIncidentPinUrl,width:incidentMarkerSize,height:incidentMarkerSize,yoffset:incidentMarkerSize/2}:fireSources?markerSymbol(fireSources.incident,incidentMarkerSize):fireView?{type:'picture-marker',url:fireIncidentIcon,width:34,height:34}:{type:'picture-marker',url:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 40"><defs><linearGradient id="pin" x2="1" y2="1"><stop stop-color="#ff9770"/><stop offset=".47" stop-color="#d44938"/><stop offset="1" stop-color="#7b202a"/></linearGradient></defs><path fill="url(#pin)" stroke="#fff" stroke-width="2" d="M16 1C8 1 2 7 2 15c0 10 14 24 14 24s14-14 14-24C30 7 24 1 16 1Z"/><circle cx="16" cy="15" r="8" fill="#fff"/><path stroke="#c64032" stroke-width="2.5" stroke-linecap="round" d="M16 10v6m0 4v.2"/></svg>'),width:27.2,height:34,yoffset:17}});
    pinLayer.add(pin);
    view.closePopup();draw();if(!independent&&!fireSources)updateNearby();queueReport();
    if(!fireSources)view.goTo({target:point,zoom:Math.max(view.zoom,17)},{animate:false}).catch(()=>{});
    message.textContent='จุดเกิดเหตุ · '+name+(fireView?' · ลากหมุดเพื่อย้ายจุด':' · คลิกหมุดแล้วลากเพื่อย้ายจุด');
  }
  sketch.on('update',event=>{
    const moved=event.graphics[0];
    if(moved!==pin||!moved?.geometry)return;
    if(event.state==='active'||event.state==='complete'){origin=moved.geometry;draw();}
    if(event.state==='complete'){updateNearby();queueReport();}
  });
  if(fireView){
    let drag=null;
    view.on('drag',event=>{
      if(event.action==='start'){
        drag=null;
        if(!pin||picking||event.button>0)return;
        const screen=view.toScreen(pin.geometry),start=event.origin||event;
        const halfWidth=fireAnalysis?incidentMarkerSize/2+4:17;
        const markerHeight=officialEmergencyIcons?incidentMarkerSize*4/3:fireAnalysis?incidentMarkerSize:35;
        if(!screen||Math.abs(start.x-screen.x)>halfWidth||start.y<screen.y-markerHeight||start.y>screen.y+6)return;
        drag={pin,offsetX:screen.x-start.x,offsetY:screen.y-start.y};
        incidentRevision++;nearbyId++;auxiliaryId++;clearTimeout(syncTimer);
        if(window.ieatCoverageReport)window.ieatCoverageReport.status='changed';
        window.dispatchEvent(new Event('ieat-coverage-context-updated'));
        view.closePopup();
        if(fireSources){externalRequest?.abort();externalRequest=null;externalLayer.removeAll();selectBufferRecord(null);recordByGraphic.clear();if(bufferLabels)bufferLabels.removeAll();$('fireExternalList').replaceChildren();$('fireExternalStatus').textContent='กำลังย้ายจุดเกิดเหตุ…';windRequest?.abort();windRequest=null;windWeather=null;}
        showWind();message.textContent='กำลังย้ายหมุดจุดเกิดเหตุ';
      }
      if(!drag||drag.pin!==pin)return;
      event.stopPropagation();
      const point=view.toMap({x:event.x+drag.offsetX,y:event.y+drag.offsetY});
      if(point){pin.geometry=point;origin=point;publishPoint();draw();}
      if(event.action==='end'){
        drag=null;
        message.textContent='ย้ายจุดเกิดเหตุแล้ว · กำลังอัปเดตข้อมูลตามพิกัดใหม่';
        if(!hasSearched)updateNearby();
        queueReport();
      }
    });
  }
  $('coveragePickIncident').onclick=()=>{if(placeInput&&!form.reportValidity())return;picking=true;message.textContent='คลิกบนแผนที่เพื่อกำหนดจุดเกิดเหตุ';$('coverageMap').scrollIntoView({block:'nearest'});};
  view.on('click',event=>{
    if(!picking||!event.mapPoint)return;
    event.stopPropagation();picking=false;
    if(placeInput)selectPlace(event.mapPoint,'จุดเกิดเหตุ ('+event.mapPoint.latitude.toFixed(5)+', '+event.mapPoint.longitude.toFixed(5)+')');
    else place(event.mapPoint,name||'จุดเกิดเหตุ');
  });
  let completedFireAnalysisRevision=-1;
  let chemicalNearbyCache=null;
  async function syncReport(manual=true,inlineReport=document.documentElement.classList.contains('fire-inline-report-open')){
    if(!origin||(!selectedFactory&&!independent)){message.textContent='เลือกโรงงานก่อนเปิดรายงาน';return;}
    if(!form.reportValidity())return;
    const button=$('coverageOpenReport'),frame=$('emergencyReportFrame');
    const point={lat:origin.latitude,lng:origin.longitude},attrs={...selectedFactory};
    const km=Number(radius.value),incidentType=type.value;
    const revision=incidentRevision;
    let externalReady;
    if(inlineReport||fireReportPage){
      window.ieatCoverageReport={company:name,point,km,incidentType,factoryReport:null,status:'loading'};
      window.dispatchEvent(new Event('ieat-coverage-context-updated'));
    }
    if(fireSources){
      window.ieatIncidentChosen=true;
      const reuseAnalysis=dedicatedFireAnalysis&&inlineReport&&(completedFireAnalysisRevision===revision-1||(chemicalWorkspace&&completedFireAnalysisRevision===revision));
      externalReady=reuseAnalysis?Promise.resolve():Promise.allSettled([refreshFireWind(),refreshExternal()]);
      if(inlineReport)completedFireAnalysisRevision=-1;
      if(fireAnalysis){
        const extent=draw().extent;
        if(manual){
          const target=extent.expand(1.38);
          const landscape=view.width>=650;
          if(landscape){
            const dx=target.width*.24,dy=target.height*.10;
            target.xmin+=dx;target.xmax+=dx;target.ymin-=dy;target.ymax-=dy;
          }
          await view.goTo(target,{animate:false}).catch(()=>{});
        }
        if(revision!==incidentRevision)return;
        await externalReady;
        if(revision===incidentRevision)message.textContent='จุดเกิดเหตุ · '+name+' · รัศมี '+km+' กม.';
        if(!inlineReport&&revision===incidentRevision&&dedicatedFireAnalysis)completedFireAnalysisRevision=revision;
        if(!inlineReport||revision!==incidentRevision)return;
      }
    }
    if(independent)window.ieatIncidentChosen=true;
    if(!fireSources)showWind();
    if(fireReportPage||inlineReport)$('fireReportStatus').textContent=name+' · รัศมี '+km+' กม. · กำลังจัดทำรายงาน…';
    button.disabled=true;
    window.ieatCoverageReport={company:name,point,km,incidentType,status:'loading'};
    window.dispatchEvent(new Event('ieat-coverage-context-updated'));
    try{
      const [rows,factoryReport]=await Promise.all([
        chemicalWorkspace&&chemicalNearbyCache?.revision===revision?chemicalNearbyCache.promise:updateNearby(true),
        fireSources?loadFactoryReport(origin,km):Promise.resolve(null)
      ]);
      if(externalReady)await externalReady;
      if(revision!==incidentRevision)return;
      if(!rows)throw Error('จุดเกิดเหตุหรือเงื่อนไขค้นหาเปลี่ยน กรุณาเปิดรายงานอีกครั้ง');
      window.ieatCoverageReport={company:name,point,km,incidentType,rows,factoryReport,status:'loading'};
      let doc;
      if(chemicalWorkspace)frame.loading='eager';
      for(let i=0;i<(chemicalWorkspace?200:60);i++){
        if(revision!==incidentRevision)return;
        doc=frame.contentDocument;
        if(typeof frame.contentWindow?.dssApplyIncidentContext==='function'&&(!chemicalWorkspace||(doc?.getElementById('pngBtn')?.onclick&&doc.getElementById('bufferKm1'))))break;
        await new Promise(resolve=>setTimeout(resolve,150));
      }
      if(!doc?.getElementById('pngBtn')?.onclick||!doc.getElementById('bufferKm1'))throw Error('รายงานยังโหลดไม่เสร็จ');
      if(revision!==incidentRevision)return;
      window.ieatIncidentChosen=true;
      const context={id:String(Date.now())+'-'+revision,company:name,point,km,incidentType,rows,factoryReport,attributes:attrs,independentLocation:independent,windReading:fireSources?windWeather:null,analysisPlaces:fireSources?bufferRecords.map(({category,name,distance,intersection,source,lat,lng})=>({category:category.label,name,distance,intersection,source:source||'ไม่ระบุแหล่งข้อมูล',lat,lng})):null,status:'loading'};
      if(chemicalWorkspace)context.chemicalInitial=window.ieatReadChemicalInitial?.()||null;
      window.ieatCoverageReport=context;
      window.dispatchEvent(new Event('ieat-coverage-context-updated'));
      if(typeof frame.contentWindow.dssApplyIncidentContext!=='function')throw Error('รายงานเวอร์ชันใหม่ยังไม่พร้อม กรุณารีเฟรชหน้า');
      // Capture while the analysis map is still visible, in parallel with report data.
      const chemicalShot=chemicalWorkspace?window.ieatCaptureCoverageMap({transfer:true}).catch(()=>null):null;
      const summary=await frame.contentWindow.dssApplyIncidentContext(context);
      if(revision!==incidentRevision||(chemicalWorkspace&&context.status==='changed'))return;
      if(!summary){if(chemicalWorkspace)throw Error('รายงานยังไม่ได้รับผลวิเคราะห์ กรุณาวิเคราะห์อีกครั้ง');return;}
      if(chemicalWorkspace&&summary.id!==context.id)throw Error('ข้อมูลรายงานไม่ตรงกับผลวิเคราะห์');
      context.summary=summary;
      context.status='rendering-map';
      window.dispatchEvent(new Event('ieat-coverage-context-updated'));
      if(fireReportPage&&fireSources&&!windWeather&&summary.weather){
        const reading=summary.weather,windSpeed=Number(reading.windSpeed),windDegrees=Number(reading.windDegrees);
        if(reading.windSpeed!==''&&reading.windSpeed!=null&&Number.isFinite(windSpeed)&&
            (windSpeed===0||(reading.windDegrees!=null&&reading.windDegrees!==''&&Number.isFinite(windDegrees)))){
          windWeather={windSpeed,windDegrees,time:reading.time};
          showWind(windWeather);
        }
      }else if(!fireSources)showWind(summary.weather);
      let mapImage;
      if(dedicatedFireAnalysis&&inlineReport){
        if(!chemicalWorkspace)draw();
        const monitoring=Promise.resolve(window.ieatMonitoringReport?.update(context));
        [mapImage]=await Promise.all([chemicalWorkspace?chemicalShot.then(image=>image||window.ieatCaptureCoverageMap({transfer:true})):window.ieatCaptureCoverageMap({transfer:true}),monitoring]);
        if(chemicalWorkspace&&context.status==='changed')return;
      }else{
        await window.ieatMonitoringReport?.update(context);
        if(revision!==incidentRevision)return;
        draw();
        mapImage=await window.ieatCaptureCoverageMap({transfer:inlineReport});
      }
      if(!mapImage)throw Error('ยังบันทึกภาพแผนที่ไม่ได้');
      if(revision!==incidentRevision)return;
      context.mapImage=mapImage;
      const rendered=await frame.contentWindow.dssSetCoverageMapImage(mapImage,context.id);
      if(revision!==incidentRevision||context!==window.ieatCoverageReport||context.status==='changed')return;
      if(rendered===false)throw Error('รายงานไม่สามารถอ่านภาพแผนที่ของเหตุการณ์นี้ได้ กรุณาวิเคราะห์อีกครั้ง');
      context.status='ready';
      window.dispatchEvent(new Event('ieat-coverage-context-updated'));
      if(manual)$('dashboardDownloadImage')?.focus({preventScroll:true});
      message.textContent='อัปเดตจุดเกิดเหตุ รัศมี แผนที่ รายงาน และข้อความ LINE แล้ว';
      if(fireReportPage||inlineReport)$('fireReportStatus').textContent='รายงานพร้อม · '+name+' · รัศมี '+km+' กม.';
    }catch(error){if(revision===incidentRevision){showWind({});if(window.ieatCoverageReport)window.ieatCoverageReport.status='error';window.dispatchEvent(new Event('ieat-coverage-context-updated'));message.textContent=error.message||'เปิดรายงานไม่ได้ กรุณาลองอีกครั้ง';if(fireReportPage||inlineReport)$('fireReportStatus').textContent=message.textContent;}}
    finally{button.disabled=false;}
  };
  $('coverageOpenReport').onclick=event=>{event.preventDefault();hasSearched=true;incidentRevision++;syncReport(true);};
  radius.onchange=()=>{if(fireSources){nearbyId++;externalRequest?.abort();externalRequest=null;externalLayer.removeAll();selectBufferRecord(null);recordByGraphic.clear();if(bufferLabels)bufferLabels.removeAll();$('fireExternalList').replaceChildren();$('fireExternalStatus').textContent='กดวิเคราะห์พื้นที่เพื่อค้นหาตามรัศมีใหม่';if(fireAnalysis){$('fireExternalPlaces').hidden=true;$('coverageNearbyResults').replaceChildren();$('coverageNearbyResults').hidden=true;}}incidentRevision++;if(window.ieatCoverageReport)window.ieatCoverageReport.status='changed';window.dispatchEvent(new Event('ieat-coverage-context-updated'));draw();message.textContent=fireSources?'กดอัปเดตรัศมีเพื่อค้นหาตามระยะใหม่':'กดค้นหาเพื่อใช้ระยะค้นหาใหม่ในรายงาน';};
  type.onchange=()=>{incidentRevision++;if(fireAnalysis){nearbyId++;externalRequest?.abort();externalRequest=null;externalLayer.removeAll();$('fireExternalPlaces').hidden=true;$('coverageNearbyResults').replaceChildren();$('coverageNearbyResults').hidden=true;}if(window.ieatCoverageReport)window.ieatCoverageReport.status='changed';window.dispatchEvent(new Event('ieat-coverage-context-updated'));draw();message.textContent=fireAnalysis?'กดวิเคราะห์พื้นที่อีกครั้งเพื่อใช้ประเภทเหตุใหม่':'กดค้นหาเพื่อใช้ประเภทเหตุใหม่ในรายงาน';};
  $('coverageSearchSupport').onclick=()=>{if(origin&&(selectedFactory||independent||fireAnalysis))updateNearby(false,true);else message.textContent='ค้นหาและเลือกโรงงานก่อนค้นหาข้อมูลสนับสนุน';};
  const searchFactories=async event=>{
    event.preventDefault();
    const value=$('coverageFactoryQuery').value.trim();
    if(!value){$('coverageSearchSupport').click();return;}
    const id=++searchId;picking=false;
    const combined=value.match(/^(\d+)\s*\((.+)\)$/);
    const terms=(combined?[combined[1],combined[2]]:[value]).map(term=>sql(term.toUpperCase()));
    message.textContent='กำลังค้นหาโรงงานจากทะเบียน กนอ.…';matches.replaceChildren();
    try{
      await factory.load();
      const q=factory.createQuery();
      q.where=fields.slice(0,4).flatMap(field=>terms.map(term=>"UPPER("+field+") LIKE '%"+term+"%'")).join(' OR ');
      q.outFields=['*'];q.returnGeometry=true;q.num=30;q.outSpatialReference=view.spatialReference;
      const data=await factory.queryFeatures(q);
      if(id!==searchId)return;
      message.textContent=data.features.length?'เลือกโรงงานจากผลค้นหา':'ไม่พบชื่อหรือเลขทะเบียนที่ตรงกัน';
      const select=async feature=>{
        if(id!==searchId)return;
        const point=feature.geometry?.type==='polygon'?feature.geometry.centroid:feature.geometry;
        if(!point){message.textContent='โรงงานนี้ไม่มีพิกัดสำหรับปักหมุด';return;}
        const label=feature.attributes[factoryName]||feature.attributes['ชื่อบริษัทภาษาอังกฤษ']||'โรงงานที่เลือก';
        hasSearched=false;incidentRevision++;
        independent=false;selectedFactory=feature.attributes;
        matches.replaceChildren();place(point,label);
        if(fireAnalysis){
          hasSearched=false;
          message.textContent='เลือกจุดเกิดเหตุแล้ว · ตรวจสอบหมุดบนแผนที่ จากนั้นกดวิเคราะห์พื้นที่';
          return;
        }
        hasSearched=true;incidentRevision++;
        await syncReport(true);
      };
      if(data.features.length===1){await select(data.features[0]);return;}
      for(const feature of data.features){
        const row=feature.attributes,button=el('button',[row[factoryName],row[newReg],row[oldReg]].filter(Boolean).join(' · ')||'โรงงานที่ไม่ระบุชื่อ');
        button.type='button';button.onclick=()=>select(feature);matches.append(button);
      }
      if(data.exceededTransferLimit||data.features.length===30)matches.append(el('p','แสดงไม่เกิน 30 รายการ โปรดระบุชื่อหรือเลขทะเบียนเพิ่ม'));
    }catch(error){if(id===searchId)message.textContent='ค้นหาทะเบียนโรงงานไม่ได้ กรุณาลองอีกครั้ง';}
  };
  if(fireSources){
    const sessionKey=chemicalWorkspace?'ieat-chemical-analysis-v1':'ieat-fire-analysis-v1';
    const saveIncident=()=>{
      if(!origin||(!independent&&!selectedFactory)){message.textContent='เลือกจุดเกิดเหตุก่อนเปิดรายงาน';return false;}
      if(!form.reportValidity())return false;
      try{
        sessionStorage.setItem(sessionKey,JSON.stringify({
          name,independent,attributes:selectedFactory,lat:origin.latitude,lng:origin.longitude,
          radius:radius.value,type:type.value,basemap:$('coverageBasemap').value,
          center:view.center?.toJSON(),scale:view.scale,rotation:view.rotation,
          windReading:windKey===origin.latitude.toFixed(5)+','+origin.longitude.toFixed(5)?windWeather:null
        }));
        return true;
      }catch{
        message.textContent='ส่งข้อมูลไปหน้ารายงานไม่ได้ กรุณาตรวจสอบการจัดเก็บข้อมูลของเบราว์เซอร์';
        return false;
      }
    };
    if(fireReportPage)window.ieatSaveFireReportView=()=>{
      if(origin&&form.checkValidity())saveIncident();
    };
    let openingFireReport=false;
    window.ieatOpenFireDocument=async (allowEmpty=false)=>{
      if(chemicalWorkspace){window.ieatShowRiskmapReport?.();return;}
      if(openingFireReport)return;
      const empty=allowEmpty&&!origin;
      if(fireAnalysis&&window.parent===window){
        if(!origin||(!independent&&!selectedFactory)){message.textContent='เลือกจุดเกิดเหตุก่อนเปิดรายงาน';return;}
        if(!form.reportValidity())return;
        const panel=$('riskmapReportPanel');
        document.documentElement.classList.add('fire-inline-report-open');
        const current=window.ieatCoverageReport;
        if(current?.status==='ready'&&current.mapImage){window.ieatFireWorkspaceTabs?.show('report');return;}
        openingFireReport=true;
        document.documentElement.classList.add('fire-report-capturing');
        window.ieatFireWorkspaceTabs?.show('analysis');
        clearTimeout(syncTimer);
        incidentRevision++;
        try{
          await syncReport(false,true);
          const result=window.ieatCoverageReport;
          if(result?.status==='ready'&&result.mapImage){
            document.documentElement.classList.remove('fire-report-capturing');
            window.ieatFireWorkspaceTabs?.show('report');
            panel.scrollIntoView({block:'start',behavior:'smooth'});
          }
        }finally{openingFireReport=false;document.documentElement.classList.remove('fire-report-capturing');}
        return;
      }
      if(!empty&&!saveIncident())return;
      openingFireReport=true;
      try{
        sessionStorage.removeItem(fireMapTransferKey);
        if(!empty&&fireAnalysis){
          const revision=incidentRevision;
          const savedOrigin=origin, km=Number(radius.value), incidentType=type.value, company=name;
          message.textContent='กำลังส่งแผนที่ไปหน้ารายงาน…';
          const image=await window.ieatCaptureCoverageMap({transfer:true});
          if(revision!==incidentRevision||savedOrigin!==origin||km!==Number(radius.value)||incidentType!==type.value||company!==name){
            message.textContent='ข้อมูลจุดเกิดเหตุเปลี่ยนแล้ว กรุณาเปิดรายงานอีกครั้ง';
            openingFireReport=false;
            return;
          }
          if(!saveIncident()){openingFireReport=false;return;}
          if(!image||!image.startsWith('data:image/'))throw Error('ยังไม่ได้รับภาพแผนที่จากหน้าแผนที่จริง');
          sessionStorage.setItem(fireMapTransferKey,JSON.stringify({
            lat:origin.latitude,lng:origin.longitude,km,incidentType,company,image
          }));
        }
      }catch(error){
        console.warn('Analysis map transfer unavailable',error);
        if(!empty&&fireAnalysis){
          message.textContent=error?.message||'ไม่สามารถส่งภาพแผนที่ไปยังหน้ารายงานได้ กรุณาลองอีกครั้ง';
          openingFireReport=false;
          return;
        }
      }
      const url=new URL(location.href);
      url.searchParams.set('workspace','report');
      url.searchParams.delete('emptyReport');
      if(empty)url.searchParams.set('emptyReport','1');
      url.hash='';
      if(fireAnalysis&&window.parent!==window&&new URLSearchParams(location.search).get('combinedFire')==='1'){
        window.parent.postMessage({type:'ieat:open-inline-fire-report',empty},location.origin);
        openingFireReport=false;
        return;
      }
      location.assign(url);
    };
    async function analyzeFireArea(){
      if(!origin||(!selectedFactory&&!independent)){message.textContent='กรุณาเลือกโรงงานหรือปักหมุดจุดเกิดเหตุก่อน';return;}
      if(!form.reportValidity())return;
      const button=$('fireApplyRadius'),selectedOrigin=origin,km=Number(radius.value),revision=++incidentRevision;
      if(chemicalWorkspace){window.ieatChemicalAnalysisBusy=true;window.ieatCoverageReport={company:name,point:{lat:origin.latitude,lng:origin.longitude},km,incidentType:type.value,status:'loading'};window.dispatchEvent(new Event('ieat-coverage-context-updated'));}
      button.disabled=true;
      $('coverageNearbyResults').hidden=false;
      $('coverageNearbyResults').replaceChildren(el('p','กำลังค้นหาข้อมูลสนับสนุนจากชั้นข้อมูล GIS…'));
      message.textContent='กำลังวิเคราะห์พื้นที่รัศมี '+km+' กม. · กำลังค้นหาข้อมูลพื้นที่ หน่วยสนับสนุน และทิศทางลม…';
      try{
        const extent=draw()?.extent;
        if(extent){
          const target=extent.expand(1.38);
          if(view.width>=650){const dx=target.width*.24,dy=target.height*.10;target.xmin+=dx;target.xmax+=dx;target.ymin-=dy;target.ymax-=dy;}
          await view.goTo(target,{animate:false}).catch(()=>{});
        }
        const nearbyPromise=updateNearby(chemicalWorkspace);
        if(chemicalWorkspace)chemicalNearbyCache={revision,promise:nearbyPromise};
        const tasks=await Promise.allSettled([refreshFireWind(),refreshExternal(),nearbyPromise]);
        if(revision!==incidentRevision||selectedOrigin!==origin)return;
        const failures=tasks.filter(task=>task.status==='rejected').length;
        window.ieatCoverageAnalysis={company:name,point:{lat:origin.latitude,lng:origin.longitude},km,incidentType:type.value,analysisPlaces:bufferRecords.map(({category,name,distance,intersection})=>({category:category.label,name,distance,intersection})),status:'ready'};
        message.textContent='วิเคราะห์เสร็จแล้ว · '+name+' · รัศมี '+km+' กม. · พบข้อมูลพื้นที่ '+bufferRecords.length+' รายการ'+(failures?' · มีบางแหล่งข้อมูลโหลดไม่สำเร็จ':'');
        if(chemicalWorkspace){completedFireAnalysisRevision=revision;await syncReport(false,true);}
      }catch(error){
        if(revision===incidentRevision){message.textContent='วิเคราะห์พื้นที่ไม่สำเร็จ · '+(error?.message||'กรุณาลองอีกครั้ง');if(chemicalWorkspace&&window.ieatCoverageReport){window.ieatCoverageReport.status='error';window.dispatchEvent(new Event('ieat-coverage-context-updated'));}}
      }finally{
        if(chemicalWorkspace){window.ieatChemicalAnalysisBusy=false;window.dispatchEvent(new Event('ieat-chemical-analysis-finished'));}
        button.disabled=!origin||(!selectedFactory&&!independent);
      }
    }
    $('fireApplyRadius').onclick=()=>{
      if(fireAnalysis){void analyzeFireArea();return;}
      if(!origin){message.textContent='เลือกจุดเกิดเหตุก่อนอัปเดตรัศมี';return;}
      if(!form.reportValidity())return;
      hasSearched=true;incidentRevision++;
      void syncReport(true);
    };
    $('fireApplyRadius').disabled=!origin;
    const radiusPresetButtons=[...document.querySelectorAll('#coverageIncidentForm [data-radius]')];
    const syncRadiusPresets=()=>{
      radiusPresetButtons.forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.radius)===Number(radius.value))));
    };
    radiusPresetButtons.forEach(button=>button.addEventListener('click',()=>{
      radius.value=button.dataset.radius;
      radius.dispatchEvent(new Event('change',{bubbles:true}));
      syncRadiusPresets();
    }));
    radius.addEventListener('input',syncRadiusPresets);
    syncRadiusPresets();
    queueMicrotask(async()=>{
      const params=new URLSearchParams(location.search);
      if(!fireReportPage&&!params.has('restoreFire'))return;
      let saved;
      if(!params.has('emptyReport')){
        try{saved=JSON.parse(sessionStorage.getItem(sessionKey)||'null');}catch{}
      }
      if(!saved||!validCoordinates(saved.lat,saved.lng)){
        if(fireReportPage)$('fireReportStatus').textContent='ยังไม่มีจุดเกิดเหตุ กรุณากลับไปเลือกสถานที่ในหน้าวิเคราะห์';
        return;
      }
      radius.value=saved.radius;type.value=saved.type;
      if(!form.checkValidity())return;
      independent=saved.independent;selectedFactory=saved.attributes;
      (independent?placeInput:$('coverageFactoryQuery')).value=saved.name;
      place(new Point({latitude:saved.lat,longitude:saved.lng}),saved.name);
      hasSearched=true;
      if(saved.windReading&&Number.isFinite(saved.windReading.windSpeed)){
        windKey=origin.latitude.toFixed(5)+','+origin.longitude.toFixed(5);
        windWeather=saved.windReading;
        windRequest=new AbortController();
        windRequest.pending=Promise.resolve(windWeather);
        showWind(windWeather);
      }
      const basemap=$('coverageBasemap');
      basemap.value=saved.basemap;
      basemap.dispatchEvent(new Event('change',{bubbles:true}));
      if(saved.center&&Number.isFinite(saved.scale)){
        await view.goTo({target:new Point(saved.center),scale:saved.scale,rotation:saved.rotation},{animate:false}).catch(()=>{});
      }
      void syncReport(false);
    });
  }

  const validCoordinates=(lat,lng)=>Number.isFinite(lat)&&Number.isFinite(lng)&&lat>=5&&lat<=22&&lng>=97&&lng<=106;
  function selectPlace(point,label){
    if(!validCoordinates(point.latitude,point.longitude)){
      message.textContent='ระบุพิกัดละติจูดและลองจิจูดในประเทศไทย';
      return;
    }
    searchId++;nearbyId++;auxiliaryId++;incidentRevision++;clearTimeout(syncTimer);
    independent=true;selectedFactory=null;hasSearched=false;picking=false;
    if(window.ieatCoverageReport)window.ieatCoverageReport.status='changed';
    window.dispatchEvent(new Event('ieat-coverage-context-updated'));
    matches.replaceChildren();
    place(point,label);
    if(fireAnalysis){
      hasSearched=false;
      message.textContent='เลือกจุดเกิดเหตุแล้ว · ตรวจสอบหมุดบนแผนที่ จากนั้นกดวิเคราะห์พื้นที่';
      return;
    }
    hasSearched=true;
    return syncReport(true);
  }
  async function searchPlaces(){
    if(!form.reportValidity())return;
    const value=placeInput.value.trim();
    if(!value){placeInput.focus();return;}
    const id=++searchId;picking=false;matches.replaceChildren();
    const coords=value.match(/^([+-]?\d+(?:\.\d+)?)\s*[,\s]\s*([+-]?\d+(?:\.\d+)?)$/);
    if(coords){
      const latitude=Number(coords[1]),longitude=Number(coords[2]);
      if(!validCoordinates(latitude,longitude)){message.textContent='กรอกพิกัดในประเทศไทยตามลำดับละติจูด, ลองจิจูด';return;}
      return selectPlace(new Point({latitude,longitude}),'จุดเกิดเหตุ ('+latitude.toFixed(5)+', '+longitude.toFixed(5)+')');
    }
    message.textContent='กำลังค้นหาสถานที่…';
    try{
      const url=new URL('https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/findAddressCandidates');
      url.search=new URLSearchParams({SingleLine:value,sourceCountry:'THA',outSR:'4326',maxLocations:'6',f:'json'});
      const response=await fetch(url,{signal:AbortSignal.timeout(10000)});
      const data=await response.json();
      if(id!==searchId)return;
      if(!response.ok||!Array.isArray(data.candidates))throw Error('geocoding');
      const candidates=data.candidates.filter(({location})=>validCoordinates(location?.y,location?.x));
      message.textContent=candidates.length?'เลือกสถานที่จากผลค้นหา แล้วตรวจสอบตำแหน่งหมุด':'ไม่พบสถานที่ ลองเพิ่มชื่ออำเภอหรือจังหวัด หรือปักหมุดบนแผนที่';
      for(const {location,address} of candidates){
        const button=el('button',address);button.type='button';
        button.onclick=()=>{if(id===searchId)selectPlace(new Point({latitude:location.y,longitude:location.x}),address);};
        matches.append(button);
      }
    }catch(error){if(id===searchId)message.textContent='ค้นหาสถานที่ไม่ได้ ลองกรอกพิกัดหรือปักหมุดบนแผนที่';}
  }
  if(placeInput){
    const placeButton=$('coverageSearchPlace');
    placeButton.disabled=false;
    placeButton.onclick=searchPlaces;
    placeInput.addEventListener('input',()=>{searchId++;matches.replaceChildren();});
    placeInput.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();searchPlaces();}});
  }
  const runSearch=async event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    if(!$('coverageFactoryQuery').value.trim()){message.textContent='กรอกชื่อโรงงานหรือเลขทะเบียนก่อนค้นหา';$('coverageFactoryQuery').focus();return;}
    if(selectedFactory&&origin){
      if(fireAnalysis){message.textContent='เลือกโรงงานนี้เป็นจุดเกิดเหตุแล้ว · กดวิเคราะห์พื้นที่เพื่อดูข้อมูลรอบจุด';return;}
      hasSearched=true;incidentRevision++;await syncReport(true);
    }else await searchFactories(event);
  };
  $('coverageOpenReport').onclick=runSearch;
  $('coverageOpenReport').disabled=false;
  $('coverageFactoryQuery').addEventListener('keydown',event=>{if(event.key==='Enter')runSearch(event);});
  $('coverageFactoryQuery').addEventListener('input',()=>{
    selectedFactory=null;hasSearched=false;searchId++;auxiliaryId++;matches.replaceChildren();incidentRevision++;
    if(fireAnalysis){
      nearbyId++;auxiliaryId++;externalRequest?.abort();externalRequest=null;
      externalLayer.removeAll();selectBufferRecord(null);recordByGraphic.clear();if(bufferLabels)bufferLabels.removeAll();
      $('fireExternalPlaces').hidden=true;$('fireExternalList').replaceChildren();$('fireBufferCategories').replaceChildren();
      $('coverageNearbyResults').replaceChildren();$('coverageNearbyResults').hidden=true;
      $('fireSelectedIncidentSummary').hidden=true;$('fireApplyRadius').disabled=true;
    }
    if(window.ieatCoverageReport)window.ieatCoverageReport.status='changed';
    window.dispatchEvent(new Event('ieat-coverage-context-updated'));
  });
  form.onsubmit=runSearch;

  const chemicalForm=$('coverageChemicalForm'),chemicalOutput=$('coverageChemicalOutput');
  const chemicalDownload=$('coverageChemicalDownload'),chemicalStatus=$('coverageChemicalStatus');
  if(!chemicalForm)return;
  const chemicalRadius=$('coverageChemicalRadius')||radius;
  const chemicalKey=()=>[window.ieatCoverageReport?.id,window.ieatCoverageReport?.status,origin?.latitude,origin?.longitude,selectedFactory?.[newReg],radius.value,...new FormData(chemicalForm).values()].join('|');
  let savedChemicalKey='';
  chemicalForm.addEventListener('input',()=>{chemicalDownload.disabled=true;});
  window.addEventListener('ieat-coverage-context-updated',()=>{chemicalDownload.disabled=!savedChemicalKey||savedChemicalKey!==chemicalKey();});
  chemicalForm.onsubmit=async event=>{
    event.preventDefault();
    chemicalOutput.replaceChildren();chemicalDownload.disabled=true;savedChemicalKey='';
    if(!origin||(!fireAnalysis&&(!selectedFactory||window.ieatCoverageReport?.status!=='ready'))){chemicalStatus.textContent='ระบุจุดเกิดเหตุก่อนค้นหา';return;}
    const term=$('coverageChemicalQuery').value.trim().toLowerCase(),scope=$('coverageChemicalScope').value;
    if(!term){chemicalStatus.textContent='กรอกชื่อสารเคมีหรือเลข CAS';return;}
    const estate=selectedFactory?.['นิคมอุตสาหกรรม'],km=Number(chemicalRadius.value);
    if(scope==='estate'&&(!estate||estate==='—')){chemicalStatus.textContent='โรงงานที่เลือกไม่มีชื่อนิคมฯ ในทะเบียน';return;}
    if(scope==='radius'&&!chemicalRadius.reportValidity())return;
    const key=chemicalKey(),submit=chemicalForm.querySelector('button');
    submit.disabled=true;chemicalStatus.textContent='กำลังค้นหาสารเคมีจาก DSS…';
    try{
      const catalog=window.IEATDssChemicalCatalog;
      if(!catalog)throw Error('โหลดเครื่องมือค้นหา DSS ไม่สำเร็จ');
      await factory.load();
      const q=factory.createQuery();q.outFields=fields;q.returnGeometry=false;
      if(scope==='estate')q.where="นิคมอุตสาหกรรม = '"+sql(estate)+"'";
      else {q.geometry=new Circle({center:origin,radius:km,radiusUnit:'kilometers',geodesic:true});q.spatialRelationship='intersects';}
      const [data,ids]=await Promise.all([catalog.load(),factory.queryObjectIds(q)]);
      if(!data?.companies?.length)throw Error('ฐานข้อมูลสารเคมี DSS ยังไม่พร้อม');
      const companyIds=new Set();
      for(let offset=0;offset<ids.length;offset+=200){
        const page=await factory.queryFeatures({objectIds:ids.slice(offset,offset+200),outFields:fields,returnGeometry:false});
        if(page.exceededTransferLimit)throw Error('ทะเบียนโรงงานส่งข้อมูลมาไม่ครบ กรุณาลดขอบเขตค้นหา');
        for(const {attributes:a} of page.features){
          for(const id of catalog.findCompanies(data,a[factoryName],a['นิคมอุตสาหกรรม'],[a[newReg],a[oldReg]]))companyIds.add(id);
        }
      }
      if(key!==chemicalKey()){chemicalStatus.textContent='เงื่อนไขเปลี่ยน กรุณาค้นหาใหม่';return;}
      const found=new Set();
      for(const [company,chemical,cas] of data.rows){
        if(!companyIds.has(company))continue;
        const label=data.names[chemical],code=data.cas[cas];
        if(![label,code].some(value=>String(value).toLowerCase().includes(term)))continue;
        found.add([data.companies[company][0],label,code&&'CAS '+code].filter(Boolean).join(' · '));
      }
      chemicalOutput.append(el('h4','ผลค้นหาสารเคมี DSS'),el('p',scope==='estate'?estate:name+' · รัศมี '+km+' กม.'));
      chemicalOutput.append(el('p','คำค้น: '+term+' · '+new Date().toLocaleString('th-TH',{timeZone:'Asia/Bangkok'})));
      const list=el('ol');for(const item of found)list.append(el('li',item));
      if(found.size)chemicalOutput.append(list);
      else chemicalOutput.append(el('p','ไม่พบสารที่ตรงคำค้นในทะเบียน DSS ที่จับคู่โรงงานได้'));
      chemicalOutput.append(el('p','แหล่งข้อมูล: ทะเบียนโรงงาน กนอ. และบัญชีสารเคมี DSS · จับคู่ด้วยทะเบียนหรือชื่อและนิคมฯ'));
      chemicalStatus.textContent='จับคู่ทะเบียน DSS ได้ '+companyIds.size+' รายการบริษัท · พบ '+found.size+' รายการสาร';
      savedChemicalKey=key;chemicalDownload.disabled=false;
    }catch(error){chemicalStatus.textContent=error.message||'ค้นหาสารเคมีไม่สำเร็จ';}
    finally{submit.disabled=false;}
  };
  chemicalDownload.onclick=async()=>{
    if(!savedChemicalKey||savedChemicalKey!==chemicalKey()){chemicalDownload.disabled=true;chemicalStatus.textContent='กรุณาค้นหาใหม่ก่อนดาวน์โหลด';return;}
    chemicalDownload.disabled=true;
    try{
      const capture=$('emergencyReportFrame').contentWindow?.html2canvas;
      if(typeof capture!=='function')throw Error('เครื่องมือดาวน์โหลดยังไม่พร้อม');
      const canvas=await capture(chemicalOutput,{backgroundColor:'#fff',scale:2,logging:false});
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
      if(!blob)throw Error('สร้างภาพผลค้นหาไม่สำเร็จ');
      const url=URL.createObjectURL(blob),link=el('a');
      link.href=url;link.download='IEAT-DSS-chemical-'+Date.now()+'.png';link.click();
      setTimeout(()=>URL.revokeObjectURL(url),300000);
      chemicalStatus.textContent='สร้างภาพผลค้นหาแล้ว';
    }catch(error){chemicalStatus.textContent=error.message;}
    finally{chemicalDownload.disabled=savedChemicalKey!==chemicalKey();}
  };
 }

 // Raster recovery for mobile or unavailable WebGL (not a replacement for GIS analysis).
 let emergencyLastIncident=null;
 if(persistentEmergencyMap())window.addEventListener('ieat-chemical-incident-selected',e=>{
   const p=e.detail?.point;if(Number.isFinite(p?.lat)&&Number.isFinite(p?.lng))emergencyLastIncident={...p,name:e.detail.company||'จุดเกิดเหตุ'};
 });
 function emergencyRasterFallback(host,status,reason){
   if(!host||!persistentEmergencyMap()||host.dataset.emccRasterFallback)return;
   host.dataset.emccRasterFallback='active';
   if(status)status.textContent='ใช้แผนที่พื้นฐานสำรอง · '+reason;
   host.style.position='relative';
   const wrap=el('div'),surface=el('div'),note=el('div');
   wrap.style.cssText='position:absolute;inset:0;z-index:65;background:#eef2f5;isolation:isolate';
   surface.style.cssText='position:absolute;inset:0;z-index:0';
   note.setAttribute('role','status');
   note.style.cssText='position:absolute;top:10px;left:54px;right:10px;z-index:1000;background:#fff;box-shadow:0 2px 12px #35475a22;padding:10px 12px;border-radius:12px;color:#24374e;line-height:1.5';
   note.append(el('strong','แผนที่พื้นฐานสำรอง'),el('div','ไม่สามารถแสดงชั้น GIS ได้ · การวิเคราะห์ GIS และข้อมูลสนับสนุนอาจไม่พร้อมใช้งาน'));
   const retry=el('button','ลองเปิด GIS ใหม่');retry.type='button';retry.style.cssText='margin-top:6px;padding:6px 10px;border-radius:8px;cursor:pointer';
   retry.onclick=()=>location.reload();note.append(retry);wrap.append(surface,note);host.append(wrap);
   if(!window.L){note.append(el('div','ไม่สามารถโหลดระบบแผนที่สำรองได้'));return;}
   try{
     const p=emergencyLastIncident;
     const raster=L.map(surface,{zoomControl:true,preferCanvas:false,scrollWheelZoom:false}).setView(p?[p.lat,p.lng]:[14,101],p?14:6);
     const root='https://server.arcgisonline.com/ArcGIS/rest/services/';
     const tiles=L.tileLayer(root+'World_Street_Map/MapServer/tile/{z}/{y}/{x}',{attribution:'Tiles © Esri',maxZoom:19,updateWhenIdle:true}).addTo(raster);
     let loaded=0,failed=0,changed=false;
     tiles.on('tileload',()=>loaded++);
     tiles.on('tileerror',()=>{if(!loaded&&++failed>=3){
       if(!changed){changed=true;failed=0;tiles.setUrl(root+'World_Topo_Map/MapServer/tile/{z}/{y}/{x}');}
       else if(!note.dataset.tileError){note.dataset.tileError='1';note.append(el('div','โหลดภาพแผนที่ไม่ได้ กรุณาตรวจสอบอินเทอร์เน็ต'));}
     }});
     L.control.scale({position:'bottomleft',imperial:false}).addTo(raster);
     let marker,circle;
     function showIncident(){
       if(!emergencyLastIncident)return;
       const {lat,lng,name}=emergencyLastIncident;
       if(marker)raster.removeLayer(marker);if(circle)raster.removeLayer(circle);
       marker=L.circleMarker([lat,lng],{radius:8,color:'#fff',weight:2,fillColor:'#CE1141',fillOpacity:1}).addTo(raster);
       marker.bindTooltip(el('span',name));
       const km=Number($('coverageIncidentRadius')?.value);
       if(Number.isFinite(km)&&km>0){circle=L.circle([lat,lng],{radius:km*1000,color:'#CE1141',weight:2,fillOpacity:.09}).addTo(raster);circle.bindTooltip('รัศมีค้นหา ไม่ใช่ขอบเขตผลกระทบ');raster.fitBounds(circle.getBounds(),{padding:[32,32],maxZoom:16});}
       else raster.setView([lat,lng],15);
     }
     showIncident();
     $('coverageIncidentRadius')?.addEventListener('change',showIncident);
     window.addEventListener('ieat-chemical-incident-selected',showIncident);
     if(window.ResizeObserver)new ResizeObserver(()=>raster.invalidateSize({pan:false})).observe(host);
     requestAnimationFrame(()=>raster.invalidateSize({pan:false}));
   }catch(error){console.warn('Emergency raster fallback:',error);note.append(el('div','ไม่สามารถเปิดระบบแผนที่สำรองได้'));}
 }
 function createCoverageMap(){
  const host=$('coverageMapView'), status=$('coverageMapStatus');
  if(!host)return;
  if(persistentEmergencyMap()&&!host.dataset.emergencyGpuChecked){
   host.dataset.emergencyGpuChecked='1';
   let probe;try{probe=document.createElement('canvas').getContext('webgl2');}catch{}
   if(!probe){emergencyRasterFallback(host,status,'WebGL2 ไม่พร้อมใช้งาน');return;}
   try{probe.getExtension('WEBGL_lose_context')?.loseContext();}catch{}
  }
  if(typeof window.require!=='function'){
   // ArcGIS may arrive after the application code on slow/mobile connections.
   const attempts=Number(host.dataset.arcgisInitAttempts||0);
   if(attempts<30){host.dataset.arcgisInitAttempts=String(attempts+1);status.textContent='กำลังเชื่อมต่อระบบแผนที่ ArcGIS…';setTimeout(createCoverageMap,500);}
   else {status.textContent='ไม่สามารถโหลด ArcGIS ได้ กรุณาตรวจสอบการเชื่อมต่อแล้วโหลดหน้าใหม่';emergencyRasterFallback(host,status,'ไม่สามารถโหลด ArcGIS');}
   return;
  }
  window.require(['esri/Map','esri/views/MapView','esri/layers/FeatureLayer','esri/layers/GroupLayer','esri/widgets/LayerList','esri/widgets/Expand','esri/widgets/Home','esri/widgets/Legend','esri/layers/GraphicsLayer','esri/Graphic','esri/geometry/Circle','esri/widgets/Sketch/SketchViewModel','esri/layers/GeoJSONLayer','esri/widgets/DistanceMeasurement2D','esri/geometry/Point','esri/widgets/Compass'],
    (ArcMap,MapView,FeatureLayer,GroupLayer,LayerList,Expand,Home,Legend,GraphicsLayer,Graphic,Circle,SketchViewModel,GeoJSONLayer,DistanceMeasurement2D,Point,Compass)=>{
    // Reuse the fire report's map presentation and layers without changing the incident type.
  const fireView=new URLSearchParams(location.search).get('hazard')==='fire'||document.documentElement.classList.contains('chemical-report-view');
    const dedicatedFireAnalysis=document.documentElement.matches('.fire-analysis-page,.chemical-report-view');
    const chemicalWorkspace=document.documentElement.classList.contains('chemical-report-view');
    const riskNames=riskFields.map(f=>f.field);
    const marker=(style,color,size=11)=>({type:'simple-marker',style,color,size,outline:{color:'#fff',width:1}});
    const svgMarker=(drawing,width,height,yoffset=0)=>({
      type:'picture-marker',url:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">'+drawing+'</svg>'),
      width,height,yoffset
    });
    const badge=(drawing,color,size=24)=>svgMarker(fireView
      ? mapIconRing(color)+'<g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(3 3) scale(.75)">'+drawing+'</g>'
      : '<g fill="'+color+'" fill-opacity=".75" stroke="#26312f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" transform="translate(1 1) scale(.92)">'+drawing+'</g>',size,size);
    const pin=fireView?badge('<path d="M3 20v-9l6 3v-4l6 3V4h6v16H3Zm4-3h1m3 0h1m4 0h1"/>','#8b6200'):svgMarker('<path fill="#e8ba3f" stroke="#26312f" stroke-width="1.3" d="M2 21V10l6 3V8l6 3V3h7v18H2Z"/><path fill="none" stroke="#26312f" stroke-width="1.5" d="M5 17h2m3 0h2m4 0h2M16 6h3"/>',21,21,0);
    const fireStation=badge('<path d="M13 3c2 5-2 6 0 9 1-2 3-3 4-4 4 6 3 12-5 13C4 20 3 14 8 8c0 3 1 4 2 4-1-4 2-5 3-9Z"/>',fireView?'#a43d12':'#cc5257');
    const hospital=badge('<path d="M9 5h6v4h4v6h-4v4H9v-4H5V9h4Z"/>',fireView?'#a2224c':'#cc5257');
    const supportSymbols={
      fire:fireStation,hospital,
      hydrant:badge('<path d="M9 18V9a3 3 0 0 1 6 0v9M7 18h10M8 10H6v4h3m7-4h2v4h-3M9 7h6M12 4v2"/><circle cx="12" cy="12" r="1.6"/>',fireView?'#0864aa':'#24845a'),
      police:badge('<path d="m12 4 7 3v5c0 4-7 8-7 8s-7-4-7-8V7l7-3Z"/><path d="m12 8 1.1 2.2 2.4.3-1.8 1.8.4 2.5-2.1-1.2-2.1 1.2.4-2.5-1.8-1.8 2.4-.3Z"/>',fireView?'#253d80':'#24845a'),
      community:badge('<path d="m4 12 5-4 5 4m-8-1v7h6v-7m0-3 3-3 5 4m-6 0v9h4V9M8 18v-3h2"/>',fireView?'#237440':'#24845a'),
      communityRisk:badge('<path d="m4 12 5-4 5 4m-8-1v7h6v-7m0-3 3-3 5 4m-6 0v9h4V9M8 18v-3h2"/>',fireView?'#955826':'#24845a'),
      waterWatch:badge('<path d="M12 4s-5 6-5 9a5 5 0 0 0 10 0c0-3-5-9-5-9Z"/><path d="M5 19h14m-8-6h2m-2 3h2"/>',fireView?'#007080':'#b88b20'),
      school:badge('<path d="m4 9 8-4 8 4-8 4-8-4Zm4 2v5c3 2 5 2 8 0v-5m4-2v6"/>',fireView?'#8b6200':'#b88b20'),
      cctv:badge('<path d="m5 7 12 3-2 7L3 14l2-7Zm12 5 4-1-2 6-3-2M9 16v3h7"/><circle cx="7" cy="11" r="1"/>',fireView?'#67449e':'#24845a',fireView?20:18)
    };
    const monitoringSymbol=badge('<path d="M4 20h16M9 20V9h6v11M12 9V5m-4 2a5 5 0 0 1 8 0M6 5a8 8 0 0 1 12 0"/><path d="M11 13h2"/>',fireView?'#08705b':'#55bfba',24);
    const legend=document.querySelector('.riskmap-map-key');
    if(dedicatedFireAnalysis){const incidentKey=document.querySelector('.fire-map-key .fire-key-incident');if(incidentKey){const icon=document.createElement('img');icon.className='fire-key-incident-icon';icon.src=fireIncidentPinUrl;icon.alt='';incidentKey.replaceWith(icon);}}
    if(legend){
      const legends=[['นิคมฯ',pin],['ดับเพลิง',supportSymbols.fire],['โรงพยาบาล',supportSymbols.hospital],['หัวจ่ายน้ำ',supportSymbols.hydrant],['ตำรวจ',supportSymbols.police],['ชุมชน',supportSymbols.community],['CCTV',supportSymbols.cctv],['โรงเรียน',supportSymbols.school],['เฝ้าระวังน้ำ',supportSymbols.waterWatch]];
      if(fireView)legends.push(['สถานี e-Monitoring · AQMs / WQMs / CEMs',monitoringSymbol]);
      legend.replaceChildren(...legends.map(([title,symbol])=>{
        const li=el('li'),img=el('img');img.src=officialEmergencyIcons?officialEmergencyIcons.url({'นิคมฯ':'estate','ดับเพลิง':'fire','โรงพยาบาล':'hospital','หัวจ่ายน้ำ':'hydrant','ตำรวจ':'police','ชุมชน':'community','CCTV':'cctv','โรงเรียน':'school','เฝ้าระวังน้ำ':'waterWatch','สถานี e-Monitoring · AQMs / WQMs / CEMs':'environment'}[title]):symbol.url;img.alt='';li.append(img,el('span',title));return li;
      }));
      const incident=el('li','จุดเกิดเหตุ');incident.style.setProperty('--key','#c64032');const dot=el('span','●');dot.style.color='#c64032';incident.prepend(dot);
      const radius=el('li','รัศมีค้นหา','radius');if(fireView){const img=el('img');img.src=officialEmergencyIcons?officialEmergencyIcons.url('incident'):fireIncidentIcon;img.className='fire-key-incident-icon';img.alt='';dot.replaceWith(img);legend.prepend(incident);}else legend.prepend(incident,radius);
      for(const risk of riskFields){
        const key=el('li',risk.label,'riskmap-risk-key');
        key.style.setProperty('--key',risk.color);legend.append(key);
      }
    }
    const polygon=(color,outline)=>({type:'simple-fill',color,outline:{color:outline,width:1}});
    const layer=(path,title,{visible=false,url=base+encodeURI(path),fields=[],definitionExpression,symbol,minScale=0,opacity=1}={})=>new FeatureLayer({
      url,title,visible,definitionExpression,minScale,opacity,
      ...(symbol?{renderer:{type:'simple',symbol}}:{}),
      popupEnabled:fields.length>0,
      ...(fields.length?{popupTemplate:{title:'{'+fields[0]+'}',content:[{type:'fields',fieldInfos:fields.map(fieldName=>({fieldName}))}]}}:{})
    });
    const center=layer('e_PP_2025/FeatureServer/1','จุดศูนย์กลางนิคมฯ / ท่าเรือฯ',{visible:true,fields:['สำนักงานนิคมฯ'],symbol:pin});
    const zones=layer('Map/FeatureServer/10','เขตประกอบการภายในนิคมฯ (กนอ.)',dedicatedFireAnalysis?{
      visible:true,minScale:1500000,symbol:{type:'simple-fill',style:'none',outline:{color:'#8196A5',width:1.1}}
    }:{visible:true,opacity:.55,minScale:1500000});
    const businesses=layer('EPP_2026_V1/FeatureServer/0','แปลงผู้ประกอบการ EPP 2026',dedicatedFireAnalysis?{
      visible:true,minScale:35000,symbol:{type:'simple-fill',color:[220,229,236,.13],outline:{color:'#A8B7C3',width:.75}}
    }:{minScale:350000,symbol:polygon([36,132,90,.12],'#7b9a83')});
    const eppPath='e_PP/FeatureServer/0';
    const zoneField='เขตประกอบการ';
    const eppZones=layer(eppPath,'เขตประกอบการ e-PP',{
      visible:!dedicatedFireAnalysis,minScale:350000,fields:[zoneField,'นิคมอุตสาหกรรม'],
      symbol:polygon([143,150,160,.2],'#8f96a0')
    });
    eppZones.when(async()=>{
      const query=eppZones.createQuery();
      query.where=zoneField+' IS NOT NULL';
      query.outFields=[zoneField];
      query.returnDistinctValues=true;
      query.returnGeometry=false;
      const result=await eppZones.queryFeatures(query);
      const values=[...new Set(result.features.map(feature=>feature.attributes[zoneField]).filter(value=>String(value||'').trim()))].sort((a,b)=>a.localeCompare(b,'th'));
      const palette=['#7554a3','#397fb5','#5d8a3d','#a053b7','#348b85','#9b5b89','#8a7837','#606aaf'];
      eppZones.renderer={
        type:'unique-value',field:zoneField,legendOptions:{title:'สีพื้นแปลงตามเขตประกอบการ'},
        defaultLabel:'เขตอื่นหรือไม่ระบุ',defaultSymbol:polygon([143,150,160,.2],'#8f96a0'),
        uniqueValueInfos:values.map((value,index)=>{
          const color=palette[index%palette.length];
          return {value,label:value,symbol:polygon([...color.slice(1).match(/../g).map(channel=>parseInt(channel,16)),.19],color)};
        })
      };
      if(dedicatedFireAnalysis)eppZones.renderer={type:'simple',symbol:{type:'simple-fill',color:[226,233,238,.13],outline:{color:'#A8B7C3',width:.75}}};
    }).catch(()=>{});
    [zones,businesses,eppZones].forEach(item=>{item.labelsVisible=false;});
    const fireRiskFillColors=[[40,120,185,.045],[217,45,69,.055],[227,179,44,.05]];
    const risks=riskFields.map((f,i)=>layer(eppPath,f.label,{
      visible:!dedicatedFireAnalysis&&!fireView,minScale:fireView?35000:1000000,
      symbol:{type:'simple-fill',
        color:dedicatedFireAnalysis?fireRiskFillColors[i]:[0,0,0,0],
        outline:{color:dedicatedFireAnalysis?['#2878B9','#D92D45','#E3B32C'][i]:f.color,
          width:dedicatedFireAnalysis?1.15:2.2-i*.45}},
      definitionExpression:f.field+" = 'เข้าข่าย'",fields:['ชื่อบริษัทภาษาไทย','นิคมอุตสาหกรรม',...riskNames]
    }));
    risks.forEach((risk,index)=>{
      risk.labelsVisible=false;
      riskMapLayers.set(riskFields[index].field,risk);
      risk.watch('visible',syncRiskCards);
    });
    syncRiskCards();
    const fireMapIcons=document.documentElement.matches('.fire-analysis-page,.chemical-report-view')?window.ieatFireAnalysisSources:null;
    const supplementalKinds=['waterWatch','wastewater','airWatch','waste'];
    function firePointSymbol(kind,size=26){
      const category=fireMapIcons?.categories.find(item=>item.id===kind);
      return category?(officialEmergencyIcons?officialEmergencyIcons.marker(category.id,32):{type:'picture-marker',url:'data:image/svg+xml,'+encodeURIComponent(dedicatedFireAnalysis?fireDssBadge(category):fireMapIcons.badge(category)),width:dedicatedFireAnalysis?34:size,height:dedicatedFireAnalysis?34:size,yoffset:dedicatedFireAnalysis?0:kind==='business'?size*.42:['aqm','wqm','cem'].includes(kind)?0:size/9}):null;
    }
    function applyFirePointLabels(item,kind,expression){
      const category=fireMapIcons?.categories.find(value=>value.id===kind);
      if(!category)return;
      item.minScale=persistentEmergencyMap()&&persistentEmergencyKinds.has(kind)?0:firePointScale(kind);
      item.labelsVisible=true;
      item.labelingInfo=[{minScale:fireLabelScale(kind),labelPlacement:'below-center',
        labelExpressionInfo:{expression},symbol:{...fireLabel('#000'),yoffset:kind==='estate'?-6:-9}}];
    }
    const support=datasets.filter(d=>!['estate','business'].includes(d.id)).concat(extraSupport).map(d=>layer(d.path,d.label,{
      visible:dedicatedFireAnalysis?(persistentEmergencyMap()?persistentEmergencyKinds.has(d.id):d.id==='hydrant'):['fire','hospital','hydrant','police','community','cctv'].includes(d.id),minScale:persistentEmergencyMap()?0:1000000,symbol:firePointSymbol(d.id==='communityRisk'?'community':d.id)||supportSymbols[d.id],
      fields:[...new Set([...d.names.slice(0,1),...d.estates.slice(0,1)])]
    }));
    const supportColors={fire:'#cc5257',hospital:'#cc5257',hydrant:'#24845a',police:'#24845a',community:'#24845a',communityRisk:'#24845a',waterWatch:'#b88b20',school:'#b88b20',cctv:'#24845a'};
    const supportDefinitions=datasets.filter(d=>!['estate','business'].includes(d.id)).concat(extraSupport);
    support.forEach((item,index)=>{
      const def=supportDefinitions[index];
      const fireClusterColors={fire:'#a43d12',hospital:'#a2224c',hydrant:'#0864aa',police:'#253d80',community:'#237440',communityRisk:'#955826',waterWatch:'#007080',school:'#8b6200',cctv:'#67449e'};
      const color=fireMapIcons?.categories.find(item=>item.id===(def.id==='communityRisk'?'community':def.id))?.color||(fireView?fireClusterColors:supportColors)[def.id]||'#586b7f';
      if(['hospital','fire','police'].includes(def.id)){
        item.outFields=['*'];item.popupEnabled=true;
        item.popupTemplate={title:'{'+def.names[0]+'}',outFields:['*'],content:feature=>{
          const attrs=feature.graphic?.attributes||{},box=el('div');
          const name=String(pick(attrs,def.names));
          box.append(el('strong',name),el('p',String(pick(attrs,def.estates))));
          appendContact(box,contactDetails(name,def.id,attrs));
          return box;
        }};
      }

      if(!persistentEmergencyMap()){
        if(def.id==='hydrant'||def.id==='cctv')item.minScale=18000;
        if(def.id==='community'||def.id==='communityRisk')item.minScale=30000;
      }
      item.labelsVisible=!['hydrant','cctv'].includes(def.id);
      item.labelingInfo=[{
        minScale:4500,labelPlacement:'above-center',
        labelExpressionInfo:{expression:'$feature["'+def.names[0]+'"]'},
        symbol:{type:'text',color:'#334155',haloColor:'#ffffff',haloSize:2.5,font:{family:'Sarabun',size:9,weight:'bold'},yoffset:12}
      }];

      item.when(()=>{
        if(item.geometryType!=='point')return;
        if(fireMapIcons){
          const field=item.fields.find(field=>field.name===def.names[0])?.name||item.displayField;
          if(field)applyFirePointLabels(item,def.id==='communityRisk'?'community':def.id,'$feature['+JSON.stringify(field)+']');
          if(false&&dedicatedFireAnalysis&&def.id==='hydrant'){
            item.minScale=7500;
            item.renderer={type:'simple',symbol:{type:'simple-marker',style:'circle',size:7,color:'#e61928',outline:{color:'#292021',width:1.25}}};
            if(item.labelingInfo?.[0])item.labelingInfo[0].minScale=7500;
          }
        }
        if(fireMapIcons&&!persistentEmergencyMap())return;
        const denseSupport=persistentEmergencyMap()&&['hydrant','cctv'].includes(def.id);
        const clusterColor=denseSupport?(def.id==='hydrant'?'#B55318':'#384C68'):color;
        item.featureReduction={
          type:'cluster',clusterRadius:denseSupport?(def.id==='hydrant'?'76px':'66px'):(def.id==='hydrant'?'65px':'55px'),
          clusterMinSize:denseSupport?'20px':'18px',clusterMaxSize:denseSupport?'30px':'25px',
          maxScale:persistentEmergencyMap()?(denseSupport?4500:35000):fireMapIcons?4500:fireView?500: ['hydrant','cctv'].includes(def.id)?600:2000,
          symbol:{type:'simple-marker',style:'circle',color:clusterColor,outline:{color:'#fff',width:fireView?2.5:1.5}},
          labelingInfo:[{
            deconflictionStrategy:'none',labelPlacement:'center-center',
            labelExpressionInfo:{expression:"Text($feature.cluster_count, '#,###')"},
            symbol:{type:'text',color:'#fff',font:{family:'Sarabun',size:9,weight:'bold'}}
          }],
          popupTemplate:{title:def.label+' · {cluster_count} จุด',content:'กลุ่มจุดข้อมูลที่อยู่ใกล้กัน ซูมเข้าเพื่อดูตำแหน่งและรายละเอียดรายจุด'}
        };
      }).catch(()=>{});
    });
    const publicBase='https://gistdaportal.gistda.or.th/arcgis/rest/services/Hosted/Identity_gdb/FeatureServer/';
    const supplemental=[[0,'จุดตรวจวัดน้ำ'],[1,'ระบบบำบัดน้ำเสีย'],[2,'สถานีตรวจวัดคุณภาพอากาศ'],[3,'สถานที่รวบรวมและจัดการขยะ']].map(([id,title])=>layer('',title,{url:publicBase+id,visible:false,minScale:fireMapIcons?firePointScale(supplementalKinds[id]):0}));
    const extraSymbols=[
      supportSymbols.waterWatch,
      badge('<path d="M5 8h14v9H5Zm0 3h14M8 5v3m8-3v3M8 14h2m4 0h2"/>','#168f9a'),
      badge('<path d="M5 8h10a2 2 0 1 0-2-2M5 12h14a2 2 0 1 1-2 2M5 16h5"/>','#388578'),
      badge('<path d="M7 8h10l-1 11H8L7 8Zm-2 0h14M9 8V5h6v3m-4 3v5m3-5v5"/>','#768338')
    ];
    supplemental.forEach((item,index)=>item.when(()=>{if(item.geometryType==='point'){
      item.renderer={type:'simple',symbol:firePointSymbol(supplementalKinds[index])||extraSymbols[index]};
      const field=item.fields.find(field=>/^(name|ชื่อ)$/i.test(field.name))?.name||item.displayField;
      if(field)applyFirePointLabels(item,supplementalKinds[index],'$feature['+JSON.stringify(field)+']');
    }}).catch(()=>{}));
    const group=(title,layers)=>new GroupLayer({title,layers,visibilityMode:'independent'});
    if(fireView){
      center.renderer={type:'simple',symbol:firePointSymbol('estate')||svgMarker('<path d="M12 2v7" stroke="#6f695f" stroke-width="1.2"/><path fill="#edb552" stroke="#383630" stroke-width="1.3" d="M3 22V12l6 3v-4l6 3V8h6v14Z"/><path d="M6 19h2m3 0h2m3 0h2" stroke="#383630" stroke-width="1.3"/>',22,22,0)};
      center.labelsVisible=true;
      center.labelingInfo=[{minScale:400000,labelPlacement:'above-center',
        labelExpressionInfo:{expression:'$feature["สำนักงานนิคมฯ"]'},
        symbol:{type:'text',color:'#292824',backgroundColor:'#fffdf6',borderLineColor:'#928b7f',borderLineSize:1,yoffset:0,font:{family:'Sarabun',size:12,weight:'bold'}}}];
      zones.opacity=.42;
    }
    const parcelGroup=group('พื้นที่และแปลงผู้ประกอบการ กนอ.',[zones,businesses,eppZones]);
    parcelGroup.visible=dedicatedFireAnalysis||!fireView;
    if(fireMapIcons){
      applyFirePointLabels(center,'estate','$feature["สำนักงานนิคมฯ"]');
    }
    const referenceBasemap=chemicalWorkspace?'streets':'streets-navigation-vector';
    const dedicatedFireMap=document.documentElement.matches('.fire-analysis-page,.fire-document-page,.chemical-report-view');
    const useReferencePalette=dedicatedFireMap&&!chemicalWorkspace;
    async function styleNavigationBasemap(basemap){
      await basemap.load();
      const palette={
        background:'#f4f2e8', land:'#f4f2e8', buildings:'#efede3', parks:'#bde1a1',
        water:'#90daef', highway:'#c9c9b9', major:'#e9e7d9', local:'#fffdf5',
        roadOutline:'#e3e0d2', text:'#454950', halo:'#f5f3ec'
      };
      await Promise.all([...basemap.baseLayers.toArray(),...basemap.referenceLayers.toArray()].map(async layer=>{
        if(layer.type!=='vector-tile')return;
        await layer.load();
        for(const style of layer.currentStyleInfo?.style?.layers||[]){
          const id=(style.id+' '+(style['source-layer']||'')).toLowerCase();
          const paint=style.paint||{};
          let changes;
          if(style.type==='background')changes={'background-color':palette.background};
          if(style.type==='fill'){
            const color=/water|river|ocean|lake/.test(id)?palette.water:
              /park|forest|grass|garden|cemetery|recreation|wood|green/.test(id)?palette.parks:
              /building/.test(id)?palette.buildings:
              /(?:^|[ /_-])(land|urban|developed)(?:$|[ /_-])/.test(id)?palette.land:null;
            if(color)changes={'fill-color':color};
          }
          if(style.type==='line'){
            const isRoad=/road|street|highway|motorway|freeway|expressway|ramp/.test(id);
            const highway=/highway|motorway|freeway|expressway|interstate/.test(id);
            const major=/major|primary|arterial|trunk|secondary/.test(id);
            const color=isRoad?(/casing|outline|tunnel/.test(id)?palette.roadOutline:
              highway?palette.highway:major?palette.major:palette.local):
              /river|stream|canal|waterway/.test(id)?palette.water:null;
            if(color)changes={'line-color':color};
          }
          if(style.type==='symbol'&&style.layout?.['text-field']&&/road|street|highway|place|settlement/.test(id)){
            changes={'text-color':palette.text,'text-halo-color':palette.halo};
          }
          if(style.type==='line'&&/road|street/.test(id)&&!/highway|motorway|primary/.test(id)&&typeof paint['line-width']==='number'){
            changes={...changes,'line-width':paint['line-width']*.75};
          }
          if(changes)layer.setPaintProperties(style.id,{...paint,...changes});
        }
      }));
    }
    let styledBasemap;
    function applyReferencePalette(map){
      const basemap=map.basemap;
      if(!useReferencePalette||$('coverageBasemap')?.value!==referenceBasemap||!basemap||basemap===styledBasemap)return;
      styledBasemap=basemap;
      styleNavigationBasemap(basemap).catch(error=>console.warn('Fire navigation basemap palette:',error));
    }
    if(dedicatedFireAnalysis&&$('coverageBasemap'))$('coverageBasemap').value=referenceBasemap;
    const map=new ArcMap({basemap:dedicatedFireAnalysis?referenceBasemap:($('coverageBasemap')?.value||'gray-vector'),layers:[parcelGroup,group('ความเสี่ยงโรงงาน',risks),group('ข้อมูลภูมิศาสตร์เสริม · GISTDA',supplemental),group('หน่วยสนับสนุนเหตุฉุกเฉิน',support),group('ขอบเขตนิคมอุตสาหกรรม',[center])]});
    if(fireView)window.ieatMonitoringReport.load().then(dataset=>map.add(new GeoJSONLayer({
      url:URL.createObjectURL(new Blob([JSON.stringify({type:'FeatureCollection',features:dataset.features})],{type:'application/json'})),
      title:'สถานี e-Monitoring',
      copyright:'การนิคมอุตสาหกรรมแห่งประเทศไทย',
      visible:true,
      minScale:persistentEmergencyMap()?0:fireMapIcons?firePointScale('aqm'):0,
      renderer:fireMapIcons?{
        type:'unique-value',
        valueExpression:"Decode(Upper($feature.Type), 'AIR QUALITY', 'aqm', 'AQMS', 'aqm', 'WQMS', 'wqm', 'CEMS', 'cem', '')",
        uniqueValueInfos:['aqm','wqm','cem'].map(kind=>({
          value:kind,label:fireMapIcons.categories.find(category=>category.id===kind).label,symbol:firePointSymbol(kind,22)
        })),
        defaultSymbol:firePointSymbol('environment',22)
      }:{type:'simple',symbol:monitoringSymbol},
      labelingInfo:[{minScale:fireMapIcons?6500:150000,labelPlacement:fireMapIcons?'below-center':'above-center',
        labelExpressionInfo:{expression:fireMapIcons?"DefaultValue($feature.StationTH, $feature.Type)":"Decode(Upper($feature.Type), 'AIR QUALITY', 'AQMs', 'WQMS', 'WQMs', 'CEMS', 'CEMs', 'สถานี e-Monitoring')"},
        symbol:fireMapIcons?{...fireLabel('#000',10),yoffset:3}:fireLabel('#153a38')}],
      featureReduction:fireMapIcons&&!persistentEmergencyMap()?null:{type:'cluster',clusterRadius:'38px',clusterMinSize:'18px',clusterMaxSize:'28px',maxScale:35000,
        labelingInfo:[{labelPlacement:'center-center',labelExpressionInfo:{expression:'Text($feature.cluster_count)'},symbol:{type:'text',color:'#153a38',font:{size:9,weight:'bold'}}}]},
      popupTemplate:{title:'{StationTH}',expressionInfos:[{name:'stationCategory',title:'ประเภทสถานี',expression:"Decode(Upper($feature.Type), 'AIR QUALITY', 'AQMs', 'WQMS', 'WQMs', 'CEMS', 'CEMs', DefaultValue($feature.Type, 'ไม่ระบุ'))"}],content:[{type:'fields',fieldInfos:[
        {fieldName:'IndustryZone',label:'นิคมอุตสาหกรรม'},
        {fieldName:'expression/stationCategory',label:'ประเภทสถานี'},
        {fieldName:'Status',label:'สถานะ'},
        {fieldName:'LastUpdate',label:'อัปเดตล่าสุด'}
      ]}]}
    }))).catch(error=>console.warn('Monitoring stations',error));
    const view=new MapView({container:host,map,center:[101,14],zoom:5});
    if(chemicalWorkspace){
      let fallbackUsed=false,recoveryTimer;
      const recoverBasemap=()=>{
        if(fallbackUsed||host.dataset.emccRasterFallback)return;fallbackUsed=true;
        const select=$('coverageBasemap');
        if(select){select.value='satellite';select.dispatchEvent(new Event('change',{bubbles:true}));}
        else map.basemap='satellite';
      };
      map.basemap.load().catch(recoverBasemap);
      view.watch('fatalError',error=>{
        clearTimeout(recoveryTimer);
        if(!error)return;
        try{view.tryFatalErrorRecovery();}catch{}
        recoverBasemap();
        recoveryTimer=setTimeout(()=>{if(view.fatalError)emergencyRasterFallback(host,status,'ตัวเรนเดอร์ GIS ไม่สามารถกู้คืนได้');},3500);
      });
      view.when(()=>{const layer=map.basemap.baseLayers.getItemAt(0);if(layer)view.whenLayerView(layer).catch(recoverBasemap);},error=>{
        emergencyRasterFallback(host,status,error?.message||'เปิดแผนที่ GIS ไม่ได้');
      });
    }
    function updateDetailMap(){}
    const trafficServiceUrl=window.ieatFireTrafficServiceUrl;
    if(fireMapIcons&&!trafficServiceUrl){
      const trafficLink=el('a','ดูสภาพจราจรจาก กทพ.');
      trafficLink.href='https://data.go.th/en/dataset/gdpublish-trafficmap';
      trafficLink.target='_blank';trafficLink.rel='noopener';
      const key=document.querySelector('#coverageMap .fire-map-key');
      if(key){const item=el('li');item.append(trafficLink);key.append(item);}
    }
    if(fireMapIcons&&trafficServiceUrl)window.require(['esri/layers/MapImageLayer'],MapImageLayer=>{
      const traffic=new MapImageLayer({
        url:trafficServiceUrl,
        title:'สภาพจราจร · Esri',visible:!dedicatedFireAnalysis,minScale:130000,refreshInterval:5
      });
      traffic.load().then(()=>map.add(traffic)).catch(()=>{
        const note=el('p','สภาพจราจรยังไม่พร้อม · ต้องเชื่อมต่อบริการจราจร Esri ที่มีสิทธิ์เข้าถึง');
        note.className='fire-traffic-status';
        $('coverageMapView').after(note);
      });
    });
    window.ieatCoverageOverviewMap={view,map};window.dispatchEvent(new Event('ieat-coverage-map-created'));
    const factorySelection=new GraphicsLayer({title:'โรงงานที่เลือกจากทะเบียน',listMode:'hide'});
    map.add(factorySelection);
    let factorySelectionSequence=0;
    const dssCache=new Map();
    const normIdentity=value=>String(value||'').normalize('NFKC').toLowerCase().replace(/นิคมอุตสาหกรรม|นิคมฯ|สำนักงานนิคมฯ|[\s\u200b-\u200d]/g,'');
    const rowsOf=data=>{
      const rows=Array.isArray(data)?data:data.features||data.data||data.records;
      if(!Array.isArray(rows))throw Error('รูปแบบข้อมูลไม่ถูกต้อง');
      return rows.map(row=>row.properties||row.attributes||row);
    };
    function loadPopupSource(url){
      if(!dssCache.has(url))dssCache.set(url,fetch(url,{signal:AbortSignal.timeout(25000)}).then(response=>{
        if(!response.ok)throw Error('HTTP '+response.status);return response.json();
      }).then(rowsOf).catch(error=>{dssCache.delete(url);throw error;}));
      return dssCache.get(url);
    }
    function matchPopupCompany(rows,row){
      const attrs=row.attrs||{};
      const numbers=[attrs['เลขทะเบียนใหม่'],attrs['เลขทะเบียนเดิม'],row.registration].filter(value=>value&&value!=='—').map(normIdentity);
      let candidates=rows.filter(p=>numbers.includes(normIdentity(p.comp_no)));
      if(!candidates.length)candidates=rows.filter(p=>normIdentity(p.comp_name)===normIdentity(row.name)&&normIdentity(p.comp_zone)===normIdentity(row.estate));
      if(candidates.length>1){const active=candidates.filter(p=>p.doc_active===true);if(active.length===1)return active[0];throw Error('พบหลายระเบียน ยังยืนยันการจับคู่โรงงานไม่ได้');}
      return candidates[0]||null;
    }
    const popupSources=[
      {title:'ข้อมูลสารเคมี',url:'./dss-data.json',kind:'chemical'},
      {title:'อุปกรณ์ระงับเหตุ',url:'./data/equipment_latest.json',kind:'equipment'},
      {title:'แผนผังโรงงาน',url:'https://emonitor.ieat.go.th/envisys/gis/file/chartXGGEz35P2ksHhyywS7A4SzLddPpt8fqqVTCoaR1i18T2Bt5OMxIsUgvzGMUu5gAb.json',kind:'plan'},
      {title:'แผนผังทีมตอบโต้ภาวะฉุกเฉิน',url:'https://emonitor.ieat.go.th/envisys/gis/file/plotplanPFdxm48K5k8oWuAg8G3Av0yjyWEOLrmiVifKJiyF5d5vL4EM6gCDw3tKEhmvKT9q.json',kind:'plan'}
    ];
    function renderPopupRecord(host,p,kind){
      host.replaceChildren();
      if(!p){host.append(el('p','ไม่พบข้อมูลที่จับคู่กับโรงงานนี้'));return;}
      if(p.doc_active===false){host.append(el('p','ระเบียนนี้ไม่ได้ใช้งานในระบบ DSS'));return;}
      const list=el('ul');
      if(kind==='chemical'||kind==='equipment'){
        const prefix=kind==='chemical'?'hazard':'equipment';
        const keys=Object.keys(p).filter(key=>new RegExp('^'+prefix+'\\d+_name$').test(key)&&p[key]).sort((a,b)=>Number(a.match(/\d+/)[0])-Number(b.match(/\d+/)[0]));
        for(const key of keys){
          const stem=key.slice(0,-4);
          const parts=kind==='chemical'?[p[key],p[stem+'casNo']?'CAS '+p[stem+'casNo']:'',p[stem+'volume'],p[stem+'storageUnit']]:[p[key],p[stem+'type'],p[stem+'amount']!=null?'จำนวน '+p[stem+'amount']:'',p[stem+'amountUnit'],p[stem+'volume']!=null?'ขนาด '+p[stem+'volume']:'',p[stem+'volumeUnit']];
          list.append(el('li',parts.filter(value=>value!=null&&String(value).trim()).join(' · ')));
        }
        host.append(list.children.length?list:el('p','ไม่พบรายการในระเบียนนี้'));
      }else{
        const links=new Set();
        for(const [key,value] of Object.entries(p)){
          if(typeof value!=='string'||!/(?:url|path|file)$/i.test(key))continue;
          try{const url=new URL(value);if(['https:','http:'].includes(url.protocol))links.add(url.href);}catch{}
          if(/<(?:a|img)\b/i.test(value)){
            const doc=new DOMParser().parseFromString(value,'text/html');
            doc.querySelectorAll('a[href],img[src]').forEach(item=>{
              try{const url=new URL(item.getAttribute('href')||item.getAttribute('src'),'https://emonitor.ieat.go.th/');if(['https:','http:'].includes(url.protocol))links.add(url.href);}catch{}
            });
          }
        }
        for(const url of links){
          const link=el('a','เปิดแผนผัง / เอกสารแนบ');link.href=url;link.target='_blank';link.rel='noopener noreferrer';host.append(link);
          if(/\.(?:png|jpe?g|webp)(?:[?#]|$)/i.test(url)){const image=el('img');image.src=url;image.alt='แผนผังของโรงงานที่เลือก';image.loading='lazy';image.onerror=()=>image.remove();host.append(image);}
        }
        if(!links.size)host.append(el('p','ไม่พบไฟล์แผนผังที่เปิดดูได้ในข้อมูลต้นทาง'));
      }
    }
    window.ieatOpenFactoryPopup=async(row,path)=>{
      const sequence=++factorySelectionSequence;
      await view.when();
      const result=await json(base+path+'/query',new URLSearchParams({f:'json',objectIds:String(row.id),outFields:'*',returnGeometry:'true',outSR:'4326'}));
      if(sequence!==factorySelectionSequence)return;
      const feature=result.features?.[0],raw=feature?.geometry;
      if(!raw)throw Error('ไม่มีพิกัดโรงงาน');
      const geometry={...raw,type:raw.rings?'polygon':raw.paths?'polyline':'point',spatialReference:{wkid:4326}};
      const box=el('div',null,'factory-dss-popup');
      box.append(el('strong',row.name),el('p',row.estate+' · เลขทะเบียน '+row.registration));
      const factoryPhoneBox=el('div');
      factoryPhoneBox.append(el('h4','เบอร์ติดต่อโรงงาน / สำนักงาน'));
      appendContact(factoryPhoneBox,contactDetails(row.name,'business',feature.attributes||row.attrs));
      box.append(factoryPhoneBox);

      const hosts=popupSources.map(source=>{box.append(el('h4',source.title));const content=el('div');content.append(el('p','กำลังโหลดข้อมูล…'));box.append(content);return content;});
      box.append(el('small','แหล่งข้อมูล: ระบบ DSS กนอ. · แสดงตามระเบียนที่จับคู่ได้'));
      const graphic=new Graphic({geometry,attributes:feature.attributes,symbol:geometry.type==='point'?{type:'simple-marker',size:15,color:'#b88b20',outline:{color:'#fff',width:2}}:geometry.type==='polygon'?{type:'simple-fill',color:[232,186,63,.18],outline:{color:'#b88b20',width:2}}:{type:'simple-line',color:'#b88b20',width:3},popupTemplate:{title:row.name,content:()=>box}});
      factorySelection.removeAll();factorySelection.add(graphic);
      await view.goTo(geometry.type==='point'?{target:geometry,zoom:17}:{target:geometry});
      if(sequence!==factorySelectionSequence)return;
      view.openPopup({features:[graphic],location:geometry.type==='point'?geometry:graphic.geometry.extent.center});
      popupSources.forEach((source,index)=>{
        loadPopupSource(source.url).then(rows=>{if(sequence===factorySelectionSequence)renderPopupRecord(hosts[index],matchPopupCompany(rows,row),source.kind);}).catch(error=>{
          if(sequence!==factorySelectionSequence)return;
          hosts[index].replaceChildren(el('p',error.message.includes('หลายระเบียน')?error.message:'โหลดข้อมูลไม่สำเร็จ'));
          const retry=el('button','ลองโหลดใหม่');retry.type='button';retry.onclick=()=>{hosts[index].replaceChildren(el('p','กำลังโหลดข้อมูล…'));loadPopupSource(source.url).then(rows=>renderPopupRecord(hosts[index],matchPopupCompany(rows,row),source.kind)).catch(()=>hosts[index].replaceChildren(el('p','โหลดข้อมูลไม่สำเร็จ')));};hosts[index].append(retry);
        });
      });
    };

    function resizeSupportSymbols(){
      const baseSize=fireMapIcons?(view.scale>100000?24:view.scale>20000?28:view.scale>5000?32:34):(view.scale>100000?18:view.scale>20000?21:view.scale>5000?24:27);
      support.forEach((item,index)=>{
        if(item.renderer?.symbol?.type!=='picture-marker')return;
        const def=supportDefinitions[index],size=fireView?baseSize:Math.max(9,baseSize-(['hydrant','cctv'].includes(def.id)?7:3));
        if(persistentEmergencyMap()&&officialEmergencyIcons){
          const height=['hydrant','cctv'].includes(def.id)?(view.scale>4500?16:22):Math.max(24,baseSize-3);
          const symbol=officialEmergencyIcons.marker(def.id,height);
          if(Math.abs(Number(item.renderer.symbol.height)-height)<.01&&Math.abs(Number(item.renderer.symbol.width)-symbol.width)<.01&&Math.abs(Number(item.renderer.symbol.yoffset)-symbol.yoffset)<.01)return;
          const renderer=item.renderer.clone();renderer.symbol=symbol;item.renderer=renderer;return;
        }
        if(Number(item.renderer.symbol.width)===size)return;
        const renderer=item.renderer.clone();renderer.symbol.width=size;renderer.symbol.height=size;if(fireMapIcons)renderer.symbol.yoffset=0;item.renderer=renderer;
      });
    }
    view.watch('stationary',stationary=>{if(stationary)resizeSupportSymbols();});
    view.when(resizeSupportSymbols).catch(()=>{});

    const basemapSelect=$('coverageBasemap');
    if(basemapSelect){
      basemapSelect.disabled=false;
      basemapSelect.onchange=()=>{map.basemap=basemapSelect.value;applyReferencePalette(map);};
      applyReferencePalette(map);
    }
    let useTransferredFireMap=document.documentElement.classList.contains('fire-document-page');
    window.ieatCoverageMapNavigate=async data=>{
      if(!view.ready)return;
      if(data.type==='dss:report-map-pan'&&[data.dx,data.dy].every(Number.isFinite)){
        const center=view.toMap({x:view.width*(.5-data.dx),y:view.height*(.5-data.dy)});
        if(center){
          useTransferredFireMap=false;
          await view.goTo({target:center,zoom:view.zoom},{animate:false});
        }
      }else if(data.type==='dss:report-map-zoom'&&[1,-1].includes(data.delta)){
        const x=Number.isFinite(data.x)?Math.max(0,Math.min(1,data.x)):.5,y=Number.isFinite(data.y)?Math.max(0,Math.min(1,data.y)):.5;
        const target=view.toMap({x:view.width*x,y:view.height*y});
        if(target){
          useTransferredFireMap=false;
          await view.goTo({target,zoom:view.zoom+data.delta},{animate:false});
        }
      }
    };

    let previewTimer,previewSequence=0,previewBusy=false,previewAgain=false;
    window.ieatCaptureCoverageMap=async({transfer=false}={})=>{
      const context=window.ieatCoverageReport;
      const transferred=useTransferredFireMap&&transferredFireMap(context);
      if(transferred)return transferred;
      if(window.ieatCaptureMobileRaster){const rasterImage=await window.ieatCaptureMobileRaster(transfer);if(rasterImage)return rasterImage;}
      if(!view.ready||(!context&&!transfer)||!view.width||!view.height)return null;
      await view.when();
      if(!view.stationary||view.updating)await new Promise((resolve,reject)=>{
        let timer;
        const handles=[];
        const cleanup=()=>{clearTimeout(timer);handles.forEach(handle=>handle.remove());};
        const ready=()=>{if(view.stationary&&!view.updating){cleanup();resolve();}};
        handles.push(view.watch('stationary',ready),view.watch('updating',ready));
        timer=setTimeout(()=>{cleanup();if(chemicalWorkspace)resolve();else reject(Error('แผนที่ยังโหลดไม่ครบ กรุณารอสักครู่'));},chemicalWorkspace?4500:12000);
        ready();
      });
      // Capture the entire source viewport so every visible feature is retained.
      const width=chemicalWorkspace?1600:1972,height=Math.max(1,Math.round(width*view.height/view.width));
      const callout=await window.ieatCoverageCalloutSnapshot?.();
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      const takeStableShot=async()=>{
        const result=await view.takeScreenshot({format:transfer?'jpg':'png',quality:90,width,height});
        if(!result?.dataUrl?.startsWith('data:image/'))throw Error('ไม่สามารถสร้างภาพจากแผนที่วิเคราะห์ได้');
        const probe=new Image();probe.src=result.dataUrl;await probe.decode();
        const sample=document.createElement('canvas');sample.width=24;sample.height=24;
        const sampleContext=sample.getContext('2d',{willReadFrequently:true});
        sampleContext.fillStyle='#fff';sampleContext.fillRect(0,0,24,24);sampleContext.drawImage(probe,0,0,24,24);
        const pixels=sampleContext.getImageData(0,0,24,24).data;let brightness=0,visible=0;
        for(let i=0;i<pixels.length;i+=4){const value=(pixels[i]*.299)+(pixels[i+1]*.587)+(pixels[i+2]*.114);brightness+=value;if(value>14)visible++;}
        const mean=brightness/(pixels.length/4);
        let variation=0;
        for(let i=4;i<pixels.length;i+=4)if(i%96&&Math.abs(pixels[i]-pixels[i-4])+Math.abs(pixels[i+1]-pixels[i-3])+Math.abs(pixels[i+2]-pixels[i-1])>6)variation++;
        return (mean<7&&visible<12)||variation<4?null:result;
      };
      let shot=await takeStableShot();
      if(!shot){
        await new Promise(resolve=>setTimeout(resolve,350));
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        shot=await takeStableShot();
      }
      if(!shot)throw Error('ภาพแผนที่ยังว่างหรือเป็นสีดำ กรุณารอให้ชั้นข้อมูลโหลดครบแล้วลองอีกครั้ง');
      if(!callout)return shot.dataUrl;
      // ArcGIS screenshots omit HTML overlays. Paint the same label and leader onto the exported map.
      const image=new Image();image.src=shot.dataUrl;await image.decode();
      const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
      const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0,width,height);
      ctx.save();ctx.scale(width/view.width,height/view.height);
      ctx.fillStyle=callout.background;
      if(callout.side){
        const left=callout.side==='right',x=left?callout.x:callout.x+callout.width,y=callout.y+callout.height/2;
        ctx.beginPath();ctx.roundRect(callout.x,callout.y,callout.width,callout.height,7);ctx.fill();
        ctx.beginPath();ctx.moveTo(x,y-5);ctx.lineTo(x+(left?-5:5),y);ctx.lineTo(x,y+5);ctx.fill();
      }else{
        ctx.strokeStyle=fireView&&!dedicatedFireMap?'#286ed2':callout.border;ctx.lineWidth=2.5;
        ctx.beginPath();ctx.moveTo(callout.line[0],callout.line[1]);ctx.lineTo(callout.line[2],callout.line[3]);ctx.stroke();
        if(fireView&&!dedicatedFireMap)ctx.strokeStyle='#80b4f4';
        ctx.fillRect(callout.x,callout.y,callout.width,callout.height);
        ctx.lineWidth=callout.borderWidth;ctx.strokeRect(callout.x+1,callout.y+1,callout.width-2,callout.height-2);
      }
      ctx.font=callout.font;ctx.fillStyle=fireView&&!callout.side?'#000':callout.color;ctx.textAlign='center';ctx.textBaseline='top';
      const textWidth=callout.width-2*(callout.paddingX+callout.borderWidth);
      const measuredWidth=ctx.measureText(callout.text).width;
      const textScale=Math.min(1,textWidth/measuredWidth);
      ctx.translate(callout.x+callout.width/2,callout.y+callout.height/2);
      ctx.scale(textScale,textScale);
      ctx.textBaseline='middle';
      ctx.fillText(callout.text,0,0);
      ctx.restore();return transfer?canvas.toDataURL('image/jpeg',.9):canvas.toDataURL('image/png');
    };
    window.ieatSyncCoverageMapPreview=async()=>{
      if(window.ieatReportMapCaptureBusy)return;
      const context=window.ieatCoverageReport;
      if(!context?.id||context.status!=='ready')return;
      if(dedicatedFireAnalysis&&(document.documentElement.dataset.fireWorkspaceTab||document.documentElement.dataset.chemicalWorkspaceTab)!=='analysis')return;
      if(previewBusy){previewAgain=true;return;}
      previewBusy=true;
      const id=previewSequence;
      try{
        const image=await window.ieatCaptureCoverageMap({transfer:dedicatedFireAnalysis});
        if(!image||window.ieatReportMapCaptureBusy||id!==previewSequence||window.ieatCoverageReport?.id!==context.id||context.status!=='ready')return;
        const frame=$('emergencyReportFrame');
        if(dedicatedFireAnalysis)context.mapImage=image;
        frame?.contentWindow?.dssSetCoverageMapImage?.(image,context.id);
      }finally{
        previewBusy=false;
        if(previewAgain){previewAgain=false;schedulePreview();}
      }
    };
    const schedulePreview=()=>{
      ++previewSequence;
      clearTimeout(previewTimer);
      if(chemicalWorkspace&&(!view.stationary||view.updating||window.ieatCoverageReport?.status!=='ready'))return;
      previewTimer=setTimeout(()=>window.ieatSyncCoverageMapPreview().catch(error=>console.warn('Report map sync',error)),chemicalWorkspace?900:200);
    };
    // Use the ArcGIS source, including group visibility and graphics edits.
    for(const property of ['stationary','updating','width','height','rotation'])
      view.watch(property,schedulePreview);
    const layerHandles=new Map();
    const bindLayers=()=>{
      const current=new Set(map.allLayers.toArray());
      for(const [item,handles] of layerHandles){
        if(current.has(item))continue;
        handles.forEach(handle=>handle.remove());layerHandles.delete(item);
      }
      for(const item of current){
        if(layerHandles.has(item))continue;
        const handles=['visible','opacity','renderer','definitionExpression','minScale','maxScale']
          .map(property=>item.watch(property,schedulePreview));
        if(item.graphics)handles.push(item.graphics.on('change',schedulePreview));
        layerHandles.set(item,handles);
      }
      schedulePreview();
    };
    map.allLayers.on('change',bindLayers);
    map.watch('basemap',schedulePreview);
    view.graphics.on('change',schedulePreview);
    bindLayers();
    $('coverageBasemap')?.addEventListener('change',schedulePreview);
    $('emergencyReportFrame')?.addEventListener('load',schedulePreview);
    window.addEventListener('ieat-coverage-context-updated',schedulePreview);
    window.addEventListener('message',event=>{
      if(event.origin===location.origin&&event.source===$('emergencyReportFrame')?.contentWindow&&
        event.data?.type==='dss:request-dashboard-map')schedulePreview();
    });

    if(fireView){
      const measure=new DistanceMeasurement2D({view});
      const tool=new Expand({view,content:measure,expandIcon:'measure-line',expandTooltip:'วัดระยะทาง',group:'fire-map-tools'});
      tool.watch('expanded',expanded=>{if(!expanded)measure.viewModel.clear();});
      view.ui.add(tool,'top-right');
    }
    view.ui.add(new Home({view}),'top-left');
    const layerList=new LayerList({view,selectionEnabled:false,listItemCreatedFunction:dedicatedFireAnalysis?({item})=>{if(item.children?.length||item.layer?.type==='group')item.open=false;}:undefined});
    const layerPanel=dedicatedFireAnalysis?el('div',null,'fire-layer-panel'):layerList;
    if(dedicatedFireAnalysis){
      const listHost=el('div');
      layerPanel.append(el('h3','ชั้นข้อมูลแผนที่'),el('p','เปิด–ปิดชั้นข้อมูลตามภารกิจ · ผลค้นหาในรัศมีใช้ตัวกรองเดิม','fire-dss-layer-note'),listHost);
      layerList.container=listHost;
    }
    if(document.documentElement.matches('.fire-analysis-page,.chemical-report-view')){
      const picker=$('coverageBasemap')?.closest('.coverage-basemap-control');
      if(picker){
        const choices=$('fireBasemapChoices');
        if(choices){
          picker.querySelector('label').hidden=true;
          basemapSelect.hidden=true;
          choices.hidden=false;
          const buttons=choices.querySelectorAll('button');
          const refresh=()=>buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.value===basemapSelect.value)));
          for(const button of buttons)button.onclick=()=>{
            basemapSelect.value=button.value;
            basemapSelect.dispatchEvent(new Event('change',{bubbles:true}));
          };
          basemapSelect.addEventListener('change',refresh);
          refresh();
        }
        view.ui.add(new Expand({view,content:picker,expandIcon:'basemap',expandTooltip:'แผนที่พื้นฐาน',collapseTooltip:'ปิดตัวเลือกแผนที่พื้นฐาน',group:'fire-map-tools'}),'top-right');
      }
    }
    view.ui.add(new Expand({view,content:layerPanel,expandIcon:'layers',expandTooltip:'ชั้นข้อมูลแผนที่',group:'fire-map-tools'}),'top-right');
    const windInfo=$('coverageWind');
    if(dedicatedFireAnalysis){
      view.ui.add(new Compass({view}),'top-right');
      const fullscreen=el('button',null,'esri-widget esri-widget--button esri-component fire-map-fullscreen-button');
      fullscreen.type='button';
      const glyph=el('span',null,'esri-icon-zoom-out-fixed');
      glyph.setAttribute('aria-hidden','true');
      fullscreen.append(glyph);
      const setExpanded=expanded=>{
        document.documentElement.classList.toggle('fire-map-expanded',expanded);
        fullscreen.setAttribute('aria-pressed',String(expanded));
        fullscreen.title=expanded?'ออกจากแผนที่เต็มจอ':'เปิดแผนที่เต็มจอ';
        fullscreen.setAttribute('aria-label',fullscreen.title);
        glyph.className=expanded?'esri-icon-zoom-in-fixed':'esri-icon-zoom-out-fixed';
      };
      setExpanded(false);
      fullscreen.addEventListener('click',()=>setExpanded(fullscreen.getAttribute('aria-pressed')!=='true'));
      document.addEventListener('keydown',event=>{
        if(event.key==='Escape'&&fullscreen.getAttribute('aria-pressed')==='true'){
          setExpanded(false);
          fullscreen.focus({preventScroll:true});
        }
      });
      view.ui.add(fullscreen,'top-right');
    }
    const mapInfo=$('fireMapInfo');
    if(fireMapIcons&&mapInfo){
      if(!dedicatedFireAnalysis&&windInfo)mapInfo.append(windInfo);
      mapInfo.append(document.querySelector('#coverageMap .fire-map-key'));
      const supportKey=el('ul',null,'fire-support-key');
      for(const category of fireMapIcons.categories.filter(item=>['hospital','fire','police','community','school','hydrant','cctv','business','estate','aqm','wqm','cem'].includes(item.id))){
        const row=el('li'), icon=el('img');
        icon.src=officialEmergencyIcons?officialEmergencyIcons.url(category.id):'data:image/svg+xml,'+encodeURIComponent(dedicatedFireAnalysis?fireDssBadge(category):fireMapIcons.badge(category));
        icon.alt='';
        row.append(icon,el('span',category.label));
        supportKey.append(row);
      }
      mapInfo.append(supportKey);
      const layerLegend=el('details',null,'fire-layer-legend');
      const legendBody=el('div');
      layerLegend.append(el('summary','สัญลักษณ์ตามชั้นข้อมูล'),legendBody);
      mapInfo.append(layerLegend);
      new Legend({view,container:legendBody});
      const details=el('details',null,'fire-layer-details');
      details.append(el('summary',dedicatedFireAnalysis?'คำอธิบายสัญลักษณ์':'ข้อมูลลมและสัญลักษณ์'),mapInfo);
      layerPanel.append(details);
    }else if(!dedicatedFireAnalysis){
      view.ui.add(new Expand({view,content:new Legend({view}),expandTooltip:'คำอธิบายสัญลักษณ์'}),'bottom-left');
    }
    const factory=layer('e_PP/FeatureServer/0','โรงงานใกล้เคียง');
    if(document.documentElement.classList.contains('chemical-report-view')){
      window.ieatChemicalMap={view,map,layers:[factory,...support]};
      window.dispatchEvent(new Event('ieat-chemical-map-ready'));
    }
    const supportData=datasets.filter(d=>!['estate','business'].includes(d.id)).concat(extraSupport);
    view.when(()=>bindIncidentSearch(view,map,factory,[
      {layer:factory,kind:'business',fields:['ชื่อบริษัทภาษาไทย','ชื่อบริษัทภาษาอังกฤษ','เลขทะเบียนใหม่','เลขทะเบียนเดิม']},
      ...(window.ieatFireAnalysisSources?[{layer:center,kind:'estate',fields:['สำนักงานนิคมฯ']},...(!dedicatedFireAnalysis?[{layer:zones,kind:'estate',fields:['สำนักงานนิคมฯ','Name']}]:[])]:[]),
      ...support.map((item,i)=>({layer:item,kind:({communityRisk:'community'})[supportData[i].id]||supportData[i].id,fields:supportData[i].names})),
      ...supplemental.map((item,i)=>({layer:item,kind:supplementalKinds[i],source:'GISTDA',fields:['Name','name','ชื่อ']}))
    ],GraphicsLayer,Graphic,Circle,SketchViewModel,Point,updateDetailMap)).catch(()=>{});
    const layers=[center,zones,businesses,eppZones,...support,...risks,...supplemental];
    view.when(()=>{view.resize?.();requestAnimationFrame(()=>view.resize?.());status.textContent='ซูมเข้าหรือเลือกนิคมฯ เพื่อดูเขตประกอบการและทรัพยากรใกล้เคียง';},error=>{console.error('Fire analysis map failed to initialize',error);status.textContent='โหลดแผนที่ไม่ได้ · '+(error?.message||'กรุณาลองโหลดหน้าใหม่');});
    Promise.allSettled(layers.map(l=>l.load())).then(results=>{
      const failures=results.flatMap((r,i)=>r.status==='rejected'?[layers[i].title]:[]);
      if(failures.length)status.textContent='โหลดบางชั้นไม่ได้ · '+failures.join(' · ');
    });
    // Filter the visible coverage map with the same records used by the cards.
    const supportBaseFilters=new Map(support.map(item=>[item,item.definitionExpression||'']));
    let coverageFilterRevision=0;
    const updateCoverageFilters=async()=>{
      const revision=++coverageFilterRevision;
      const estate=$('coverageEstate').value;
      await Promise.allSettled(support.map(async(item,index)=>{
        const def=supportDefinitions[index];
        await item.load();
        if(revision!==coverageFilterRevision)return;
        const ids=def.rows.filter(row=>!estate||normalize(row.estate)===estate).map(row=>Number(row.id)).filter(Number.isFinite);
        const original=supportBaseFilters.get(item);
        const filter=estate&&!persistentEmergencyMap()?item.objectIdField+' IN ('+(ids.length?ids.join(','):'-1')+')':'';
        item.definitionExpression=[original,filter].filter(Boolean).map(clause=>'('+clause+')').join(' AND ')||null;
      }));
    };
    window.addEventListener('ieat-coverage-data-filtered',updateCoverageFilters);
    window.addEventListener('ieat-coverage-support-select',async event=>{
      const index=supportDefinitions.findIndex(def=>def.id===event.detail.id);
      if(index<0)return;
      const item=support[index];
      try{
        await view.when();await updateCoverageFilters();
        item.visible=true;
        const q=item.createQuery();
        if(persistentEmergencyMap()&&$('coverageEstate').value){const def=supportDefinitions[index],estate=$('coverageEstate').value;const ids=def.rows.filter(row=>normalize(row.estate)===estate).map(row=>Number(row.id)).filter(Number.isFinite);if(ids.length)q.objectIds=ids;else q.where='1=0';}
        const result=await item.queryExtent(q);
        if(result.extent)await view.goTo(result.extent.expand(1.3));
        status.textContent=item.title+(persistentEmergencyMap()?' · แสดงตำแหน่งตามพื้นที่บนแผนที่':' · แสดงตามนิคมฯ ที่เลือก');
      }catch(error){if(error.name!=='AbortError')status.textContent='เปิดตำแหน่งข้อมูลสนับสนุนไม่ได้ กรุณาลองอีกครั้ง';}
    });
    let request=0;
    $('coverageEstate').addEventListener('change',async event=>{
      const sequence=++request,select=event.currentTarget;
      const name=select.selectedOptions[0]?.textContent;
      try{
        await view.when();
        if(!select.value){if(sequence===request)await view.goTo({center:[101,14],zoom:5});return;}
        const query=center.createQuery();
        query.where="สำนักงานนิคมฯ = '"+name.replace(/'/g,"''")+"'";
        query.returnGeometry=true;
        const result=await center.queryFeatures(query);
        if(sequence===request&&result.features.length)await view.goTo({target:result.features,zoom:13});
      }catch(error){if(sequence===request&&error.name!=='AbortError')status.textContent='ซูมไปยังนิคมฯ ที่เลือกไม่ได้';}
    });
  },()=>{status.textContent='โหลดเครื่องมือแผนที่ไม่ได้';emergencyRasterFallback(host,status,'โหลดเครื่องมือแผนที่ GIS ไม่ได้');});
 }

  function createCoverageOverview(){
  const search=$('coverageEstateSearch'), select=$('coverageEstate');
  const risk=$('coverageRisk'), detail=$('coverageDetail');
  const registry=datasets.find(d=>d.id==='estate');
  const business=riskRegister;
  const supportLayers=datasets.filter(d=>!['estate','business'].includes(d.id)).concat(extraSupport);
  const groups=[riskFields[0],riskFields[2],riskFields[1]];
  const stateLabel={loading:'กำลังโหลด',error:'เชื่อมต่อไม่ได้',partial:'ข้อมูลยังไม่ครบ'};
  let drill='';
  let estateNames=[], showEstateMatches=false;
  const estateForm=$('coverageEstateForm');
  const estateResults=el('div',null,'coverage-estate-results');
  const estateStatus=el('p');
  estateStatus.setAttribute('role','status');
  estateResults.append(estateStatus);
  estateResults.hidden=true;
  estateForm.append(estateResults);

  function matchingEstates(){
    const query=normalize(search.value);
    return query?estateNames.filter(([key])=>key.includes(query)):[];
  }
  function chooseEstate(key,name=''){
    showEstateMatches=false;
    search.value=name;
    select.value=key;
    select.dispatchEvent(new Event('change'));
  }
  function renderEstateMatches(){
    const matches=matchingEstates();
    estateResults.hidden=!showEstateMatches||!normalize(search.value);
    if(estateResults.hidden)return;
    estateStatus.textContent=matches.length?'เลือกนิคมฯ จากผลค้นหา':
      registry.status==='loading'?'กำลังโหลดรายชื่อนิคมฯ…':
      registry.status==='error'?'โหลดรายชื่อนิคมฯ ไม่ได้':'ไม่พบชื่อนิคมฯ ที่ตรงกัน';
    estateResults.replaceChildren(estateStatus,...matches.map(([key,name])=>{
      const option=el('button',name);
      option.type='button';
      option.onclick=()=>{
        search.focus();
        chooseEstate(key,name);
      };
      return option;
    }));
  }
  function line(label,count,max,description,onClick){
    const row=el(onClick?'button':'div',null,'coverage-bar');
    if(onClick){row.type='button';row.onclick=onClick;}
    const plot=el('span',null,'coverage-track'),fill=el('span');
    const value=el('strong',count===null?'—':number(count));
    plot.setAttribute('aria-hidden','true');
    fill.style.height=(count===null?0:count/Math.max(1,max)*100)+'%';
    plot.append(fill);
    row.append(value,plot,el('span',label,'coverage-bar-label'));
    if(description)row.append(el('small',description));
    return row;
  }
  function renderCoverage(){
    const estates=new Map(registry.rows.filter(r=>r.estate!=='—').map(r=>[normalize(r.estate),r.estate]));
    const selectedKey=select.value;
    estateNames=[...estates].sort((a,b)=>a[1].localeCompare(b[1],'th'));
    select.replaceChildren(new Option('ทุกนิคมฯ',''),...estateNames.map(([key,name])=>new Option(name,key)));
    select.value=estates.has(selectedKey)?selectedKey:'';
    renderEstateMatches();
    const key=select.value;
    window.dispatchEvent(new Event('ieat-coverage-data-filtered'));
    const match=r=>!key||normalize(r.estate)===key;
    const rowsByLayer=supportLayers.map(layer=>({layer,rows:layer.rows.filter(match)}));
    $('coverageSupportCards').replaceChildren(...rowsByLayer.map(({layer,rows})=>{
      const card=el('button',null,'coverage-support-card');
      card.type='button';
      card.setAttribute('aria-label',layer.label+' ดูตำแหน่งบนแผนที่');
      card.onclick=()=>window.dispatchEvent(new CustomEvent('ieat-coverage-support-select',{detail:{id:layer.id}}));
      const visibleCount=layer.status==='ready'||layer.status==='partial';
      card.append(el('h3',layer.label),el('strong',visibleCount?number(rows.length):'—'));
      if(stateLabel[layer.status])card.append(el('small',stateLabel[layer.status]));
      return card;
    }));

    const contactHost=$('coverageContactDirectory');
    if(contactHost){
      const table=el('table',null,'dss-risk-table'),head=table.createTHead().insertRow();
      ['หน่วยงาน','นิคมฯ','เบอร์ติดต่อ','แหล่งอ้างอิง'].forEach(title=>{const th=el('th',title);th.scope='col';head.append(th);});
      const tbody=table.createTBody();
      const contacts=rowsByLayer.filter(({layer})=>['hospital','fire','police'].includes(layer.id)).flatMap(({layer,rows})=>rows.map(row=>({layer,row,info:contactDetails(row.name,layer.id,row.attrs)})));
      contacts.sort((a,b)=>Number(b.info.verified)-Number(a.info.verified)||a.row.name.localeCompare(b.row.name,'th'));
      for(const {layer,row,info} of contacts){
        const tr=tbody.insertRow();tr.append(el('td',row.name),el('td',row.estate));
        const phone=el('td');appendContact(phone,info);tr.append(phone);
        const source=el('td');
        let url=info.source;
        if(!url)url=base+layer.path+'/query?'+new URLSearchParams({f:'pjson',objectIds:String(row.id),outFields:'*',returnGeometry:'false'});
        try{const target=new URL(url);if(['https:','http:'].includes(target.protocol)){const a=el('a',info.verified?'เว็บไซต์ทางการ':'ข้อมูลต้นทาง');a.href=target.href;a.target='_blank';a.rel='noopener noreferrer';source.append(a);}}catch{}
        tr.append(source);
      }
      contactHost.replaceChildren(contacts.length?table:el('p','กำลังโหลดหรือไม่พบหน่วยงานในนิคมฯ ที่เลือก'));
    }
    const facilities=new Map();
    for(const row of business.rows.filter(match)){
      const registration=row.registration==='—'?'':row.registration.replace(/\s+/g,'');
      const identity=registration||'record:'+row.id;
      if(!facilities.has(identity))facilities.set(identity,{row,flags:new Set()});
      const item=facilities.get(identity);
      for(const group of groups){
        const value=String(row.attrs[group.field]??'').trim();
        if(flagged(value))item.flags.add(group.field);
      }
    }
    const items=[...facilities.values()];
    window.ieatFactoryRegister={rows:items.map(item=>item.row),status:business.status};
    window.dispatchEvent(new CustomEvent('ieat-factory-register-updated',{detail:window.ieatFactoryRegister}));
    window.ieatFocusCoverageFactory=async id=>{
      const row=business.rows.find(item=>String(item.id)===String(id));
      if(!row)throw Error('ไม่พบโรงงาน');
      if(!window.ieatOpenFactoryPopup)throw Error('แผนที่ยังโหลดไม่เสร็จ');
      return window.ieatOpenFactoryPopup(row,business.path);
    };

    const available=business.status==='ready'||business.status==='partial';
    const status=stateLabel[business.status];
    const counts=groups.map(group=>available&&business.fields?.includes(group.field)
      ?items.filter(item=>item.flags.has(group.field)).length:null);
    const max=Math.max(1,...counts);
    const riskRows=groups.map((group,index)=>{
      const count=counts[index];
      const card=line(group.label,count,max,status||(count===null?'ไม่มีข้อมูล':''),()=>{
        const layer=riskMapLayers.get(group.field);
        if(!layer)return;
        layer.visible=!layer.visible;
        if(layer.visible)drill=group.field;
        else if(drill===group.field)drill='';
        renderCoverage();
        risk.children[index]?.focus({preventScroll:true});
      });
      card.dataset.riskField=group.field;
      card.append(el('small','','risk-layer-state'));
      return card;
    });
    risk.replaceChildren(...riskRows);
    syncRiskCards();
    const group=groups.find(g=>g.field===drill);
    detail.hidden=false;
    const sorted=items.filter(item=>drill?item.flags.has(drill):item.flags.size>0).sort((a,b)=>a.row.name.localeCompare(b.row.name,'th'));
    const heading=el('h3',(group?.label||'รายชื่อโรงงานที่เข้าข่ายความเสี่ยง')+' · '+(available?number(sorted.length):'—')+' ราย');
    const actions=el('div',null,'risk-table-actions'),reset=el('button','ดูทุกกลุ่มความเสี่ยง');
    reset.type='button';reset.disabled=!drill;reset.onclick=()=>{drill='';renderCoverage();};
    actions.append(reset);
    const table=el('table',null,'dss-risk-table');
    const head=table.createTHead().insertRow();
    for(const label of ['โรงงาน','นิคมฯ','เลขทะเบียน',...groups.map(group=>group.label)]){
      const th=el('th',label);th.scope='col';head.append(th);
    }
    const body=table.createTBody();
    for(const {row,flags} of sorted){
      const tr=body.insertRow();
      for(const value of [row.name,row.estate,row.registration])tr.append(el('td',value));
      for(const group of groups){
        const known=business.fields?.includes(group.field);
        tr.append(el('td',flags.has(group.field)?'เข้าข่าย':known?'ไม่ระบุว่าเข้าข่าย':'ไม่มีข้อมูล'));
      }
      const td=el('td'),button=el('button','ดูแผนที่');button.type='button';
      button.onclick=async()=>{
        button.disabled=true;
        try{await window.ieatFocusCoverageFactory(row.id);$('coverageMap').scrollIntoView({block:'nearest',behavior:'smooth'});}
        catch{note.textContent='เปิดตำแหน่งไม่ได้ แผนที่อาจยังโหลดไม่เสร็จ กรุณาลองอีกครั้ง';}
        finally{button.disabled=false;}
      };
      button.textContent=row.name;button.className='factory-name-link';button.title='ดูตำแหน่งและข้อมูลโรงงานบนแผนที่';tr.cells[0].replaceChildren(button);
    }
    const wrap=el('div',null,'dss-risk-table-wrap');
    wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label','รายชื่อโรงงานเสี่ยง เลื่อนดูรายการเพิ่มเติม');
    wrap.append(table);
    const sourceNote=el('p','แหล่งข้อมูล: ทะเบียน e_PP กนอ. · แสดงตามธงความเสี่ยงในทะเบียน ไม่ใช่ผลประเมินอุบัติเหตุ ณ เวลาปัจจุบัน');
    detail.replaceChildren(heading,actions,...(!available?[el('p','กำลังโหลดหรือเชื่อมต่อทะเบียนโรงงานไม่ได้')]:[]),...(sorted.length?[wrap]:[el('p',available?'ไม่พบรายการในขอบเขตที่เลือก':'ยังแสดงรายชื่อไม่ได้')]),sourceNote);
    if(sorted.length)requestAnimationFrame(()=>{
      const rows=[...body.rows].slice(0,3);
      wrap.style.maxHeight=(table.tHead.getBoundingClientRect().height+rows.reduce((sum,row)=>sum+row.getBoundingClientRect().height,0)+2)+'px';
    });
  }
  select.onchange=renderCoverage;
  search.oninput=()=>{
    if(!search.value.trim()&&select.value){chooseEstate('');return;}
    showEstateMatches=true;
    renderEstateMatches();
  };
  estateForm.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!estateResults.hidden){
      event.preventDefault();
      showEstateMatches=false;
      renderEstateMatches();
      search.focus();
    }
  });
  estateForm.onsubmit=event=>{
    event.preventDefault();
    const query=normalize(search.value);
    if(!query){chooseEstate('');return;}
    const matches=matchingEstates();
    const exact=matches.find(([key])=>key===query);
    if(exact||matches.length===1){chooseEstate(...(exact||matches[0]));return;}
    showEstateMatches=true;
    renderEstateMatches();
  };
  return renderCoverage;
 }
 let renderCoverage=null;
 try{if($('riskCoverage'))renderCoverage=createCoverageOverview();}
 catch(error){console.error('Risk Map supporting panel initialization',error);const status=$('coverageIncidentStatus');if(status)status.textContent='ข้อมูลสนับสนุนบางส่วนยังไม่พร้อม แต่แผนที่สามารถใช้งานได้';}

 function render(){updateOptions();renderCoverage?.();$('inventory').replaceChildren();datasets.forEach(d=>{const card=el('button',null,'inventory-card'+(selected.type===d.id?' active':''));card.type='button';card.style.setProperty('--accent',window.ieatInventoryCardColors?.[d.id]||d.color);const count=visibleRows(d,false).length;const icon=el('i',null,'card-art');icon.innerHTML=window.ieatInventoryCardIcons?.[d.id]||window.ieatInventoryCardIcon||cardIcons[d.id];icon.setAttribute('aria-hidden','true');const main=el('div',null,'card-value');main.append(icon,el('strong',d.status==='loading'?'…':d.status==='error'?'—':number(count)));card.append(el('span',d.label,'card-label'),main,el('small',d.status==='loading'?'กำลังโหลด':d.status==='error'?'เชื่อมต่อไม่ได้':d.status==='partial'?'ข้อมูลยังไม่ครบ':cardUnits[d.id]));card.setAttribute('aria-pressed',String(selected.type===d.id));card.onclick=()=>{$('type').value=selected.type===d.id?'':d.id;changed();zoomCardData(d.id)};$('inventory').append(card)});
  const business=datasets.find(d=>d.id==='business'),rows=visibleRows(business,!(location.pathname.endsWith('/hub.html')&&(new URLSearchParams(location.search).get('view')||'hazard')==='hazard')); 
  renderOperatingZones();
  const byEstate=new Map();rows.forEach(r=>{const key=normalize(r.estate);if(!byEstate.has(key))byEstate.set(key,{name:r.estate,total:0,counts:[0,0,0]});const e=byEstate.get(key);e.total++;riskFields.forEach((f,i)=>{if(flagged(r.attrs[f.field]))e.counts[i]++})});
  $('matrixBody').replaceChildren();
  const tableRows=[...byEstate.values()].sort((a,b)=>Math.max(...b.counts)-Math.max(...a.counts)||a.name.localeCompare(b.name,'th'));
  const maxima=riskFields.map((_,i)=>Math.max(1,...tableRows.map(e=>e.counts[i])));
  const totals=[0,0,0,0],riskLoading=['loading','error'].includes(business.status);
  const appendMetric=(tr,value,maxValue)=>{const td=el('td',value==null?'—':number(value));if(value!=null)td.style.background='rgba(217,54,30,'+(value===0?.06:.12+.52*value/maxValue)+')';tr.append(td);};
  $('matrixBody').replaceChildren();
  tableRows.forEach(e=>{
   const tr=el('tr');tr.tabIndex=0;tr.setAttribute('role','button');tr.setAttribute('aria-label',e.name+' ดูผู้ประกอบการบนแผนที่');
   const activate=field=>{if(riskLoading)return;$('estate').value=normalize(e.name);$('type').value='business';$('risk').value=field||'';changed();zoomCardData('business');};
   tr.onclick=()=>activate('');tr.onkeydown=event=>{if(event.target!==tr)return;if(event.key==='Enter'||event.key===' '){event.preventDefault();activate('');}};
   tr.append(el('th',e.name));
   for(const i of [0,2,1]){appendMetric(tr,riskLoading?null:e.counts[i],maxima[i]);const td=tr.lastElementChild;td.tabIndex=0;td.setAttribute('role','button');td.setAttribute('aria-label',e.name+' '+riskFields[i].label+' '+number(e.counts[i])+' รายการ ดูบนแผนที่');td.onclick=event=>{event.stopPropagation();activate(riskFields[i].field);};td.onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();event.stopPropagation();activate(riskFields[i].field);}};}
   tr.append(el('td',riskLoading?'—':number(e.total)));$('matrixBody').append(tr);
   [e.counts[0],e.counts[2],e.counts[1],e.total].forEach((v,i)=>totals[i]+=v);
  });
  if(tableRows.length){const tr=el('tr',null,'matrix-total');tr.append(el('th','รวม'));totals.forEach(n=>tr.append(el('td',riskLoading?'—':number(n))));$('matrixBody').append(tr);}
  applyMapFilters();
 }

 function renderOperatingZones(){
  const host=$('operatingZoneDonut');if(!host)return;
  if(operatingZoneError){host.replaceChildren(el('p','โหลดข้อมูลเขตประกอบการไม่สำเร็จ กรุณารีเฟรชหน้า','empty'));return;}
  if(!operatingZoneRows){host.replaceChildren(el('p','กำลังโหลดเขตประกอบการ…','empty'));return;}
  const counts=new Map();
  operatingZoneRows.filter(r=>!selected.estate||normalize(r.estate)===selected.estate).forEach(r=>counts.set(r.zone,(counts.get(r.zone)||0)+r.count));
  const colors=['#0066b2','#00a6a6','#fdbd10','#ed7902','#667ab7','#438c69','#8d68a6','#58a9d6','#9b805e','#738592','#ad7b9e','#a6b66b'];
  const entries=[...counts].sort((a,b)=>b[1]-a[1]).map(([label,count],i)=>({label,count,color:colors[i%colors.length]}));
  if(!entries.length){host.replaceChildren(el('p','ไม่พบเขตประกอบการในพื้นที่ที่เลือก','empty'));return;}
  donut('operatingZoneDonut',entries,'รายการ');
 }
 async function loadOperatingZones(){
  try{
   const params=new URLSearchParams({f:'json',where:'ชื่อบริษัทภาษาไทย IS NOT NULL',groupByFieldsForStatistics:'นิคมอุตสาหกรรม,เขตประกอบการ',outStatistics:JSON.stringify([{statisticType:'count',onStatisticField:'OBJECTID',outStatisticFieldName:'record_count'}]),returnGeometry:'false',resultRecordCount:'2000'});
   const result=await json(base+'e_PP/FeatureServer/0/query',params);
   if(result.exceededTransferLimit||!Array.isArray(result.features))throw Error('Incomplete zone statistics');
   operatingZoneRows=result.features.map(f=>({estate:String(f.attributes['นิคมอุตสาหกรรม']||'—'),zone:String(f.attributes['เขตประกอบการ']||'ไม่ระบุเขตประกอบการ').trim(),count:Number(f.attributes.record_count)}));
   if(!operatingZoneRows.every(r=>Number.isInteger(r.count)&&r.count>=0))throw Error('Invalid zone counts');
  }catch(e){operatingZoneError=e.message;console.warn('Operating zone statistics',e);}schedule();
 }

 function schedule(){clearTimeout(renderTimer);renderTimer=setTimeout(render,120)}
 function applyMapFilters(){if(fallbackView&&fallbackView.refreshData){const key=JSON.stringify([selected.estate,selected.type,selected.risk,selected.query,(selected.estate||selected.risk||selected.query)?datasets.map(d=>[d.id,d.rows.length,d.status]):null]);if(key!==lastMapFilterKey){lastMapFilterKey=key;fallbackView.refreshData();}}datasets.forEach(d=>{if(!d.layer)return;d.layer.visible=selected.type?selected.type===d.id:d.defaultVisibility!==false;if(selected.risk&&d.id!=='business')d.layer.visible=false;const lv=layerViews[d.id];if(lv){lv.filter=(selected.estate||selected.query||selected.risk)?{objectIds:visibleRows(d).map(r=>r.id).concat([-1])}:null;}});}

 async function zoomCardData(id){
  const d=datasets.find(item=>item.id===id);if(!d)return;
  const requestId=++cardZoomRequest;
  if(!mapReady||!fallbackView){pendingCardZoom=id;$('mapStatus').textContent='กำลังเตรียมแผนที่สำหรับข้อมูลที่เลือก…';return;}
  const rows=visibleRows(d,false),ids=rows.map(r=>r.id);
  if(!ids.length){$('mapStatus').textContent=d.status==='loading'?'กำลังโหลดข้อมูล กรุณาเลือกอีกครั้งเมื่อโหลดเสร็จ':'ไม่พบข้อมูลตามตัวกรองที่เลือก';return;}
  try{
   const params=new URLSearchParams({f:'json',where:d.where||'1=1',objectIds:ids.join(','),returnExtentOnly:'true',outSR:'4326'});
   const result=await json(base+encodeURI(d.path)+'/query',params);
   if(requestId!==cardZoomRequest)return;
   const e=result.extent;
   if(!e||![e.xmin,e.ymin,e.xmax,e.ymax].every(Number.isFinite))throw Error('No extent');
   fallbackView.invalidateSize();
   if(e.xmin===e.xmax&&e.ymin===e.ymax)fallbackView.setView([e.ymin,e.xmin],16);
   else fallbackView.fitBounds([[e.ymin,e.xmin],[e.ymax,e.xmax]],{padding:[35,35],maxZoom:16});
   $('map').scrollIntoView({behavior:'smooth',block:'center'});
   $('mapStatus').textContent=d.label+' · '+number(ids.length)+' รายการตามตัวกรอง';
  }catch(error){if(requestId===cardZoomRequest)$('mapStatus').textContent='ไม่สามารถซูมข้อมูลที่เลือกได้ กรุณาลองอีกครั้ง';}
 }

 function changed(){selected.estate=$('estate').value;selected.type=$('type').value;selected.risk=$('risk').value;selected.query=normalize($('search').value);render();}
 async function zoomRow(d,r,button,reveal=true){if(!mapReady){pendingZoom={d,r,button,reveal};$('mapStatus').textContent='กำลังเตรียมแผนที่สำหรับตำแหน่งที่เลือก…';return;}if(reveal)$('map').scrollIntoView({behavior:'smooth',block:'center'});selectedItem=d.id+':'+r.id;document.querySelectorAll('.directory-item').forEach(b=>{const chosen=b.dataset.key===selectedItem;b.classList.toggle('active',chosen);b.setAttribute('aria-pressed',String(chosen))});active=button;if(fallbackView){try{fallbackView.invalidateSize();const result=await json(base+encodeURI(d.path)+'/query',new URLSearchParams({f:'geojson',objectIds:String(r.id),outFields:(d.fields||[d.oid]).join(','),outSR:'4326',returnGeometry:'true'}));if(fallbackHighlight)fallbackView.removeLayer(fallbackHighlight);const feature=L.geoJSON(result,{style:{color:'#176a42',weight:3,fillColor:'#01b287',fillOpacity:.2},pointToLayer:(f,latlng)=>L.circleMarker(latlng,{radius:9,color:'#fff',weight:3,fillColor:'#176a42',fillOpacity:1}),onEachFeature:(f,layer)=>{const box=el('div');box.append(el('b',r.name),el('p',d.label+' · '+r.estate));layer.bindPopup(box)}}).addTo(fallbackView);fallbackHighlight=feature;if(!feature.getBounds().isValid())throw Error('ไม่มีพิกัด');fallbackView.fitBounds(feature.getBounds(),{maxZoom:16,padding:[45,45],animate:false});$('mapStatus').textContent='ตำแหน่งที่เลือก: '+r.name;feature.eachLayer(layer=>{if(layer.getPopup())layer.openPopup();});}catch(e){$('mapStatus').textContent='ไม่สามารถโหลดตำแหน่งนี้ได้';}return;}if(!view)return;try{const result=await json(base+encodeURI(d.path)+'/query',new URLSearchParams({f:'json',objectIds:String(r.id),outFields:'*',returnGeometry:'true',outSR:'4326'}));const raw=result.features?.[0];if(!raw?.geometry)throw Error('ไม่มีพิกัด');const geometry={...raw.geometry,spatialReference:{wkid:4326},type:raw.geometry.x!=null?'point':raw.geometry.rings?'polygon':'polyline'};require(['esri/Graphic'],async Graphic=>{try{const graphic=new Graphic({geometry,attributes:raw.attributes,symbol:geometry.type==='point'?{type:'simple-marker',size:16,color:'#176a42',outline:{color:'white',width:2}}:{type:'simple-fill',color:[1,178,135,.2],outline:{color:'#176a42',width:3}},popupTemplate:{title:r.name,content:d.label+' · '+r.estate}});view.graphics.removeAll();view.graphics.add(graphic);await view.goTo(geometry.type==='point'?{target:geometry,zoom:16}:{target:geometry},{duration:650});view.openPopup({features:[graphic],location:geometry.type==='point'?geometry:graphic.geometry.extent.center});}catch(e){$('mapStatus').textContent='ไม่สามารถเปิดตำแหน่ง '+r.name+' ได้';}});}catch(e){$('mapStatus').textContent='ไม่สามารถโหลดตำแหน่ง '+r.name+' ได้ กรุณาลองอีกครั้ง';}}

 async function json(url,body){let last;for(let attempt=0;attempt<3;attempt++){try{const response=await fetch(url,{signal:AbortSignal.timeout(30000),...(body?{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:String(body)}:{})});if(!response.ok)throw Error('HTTP '+response.status);const value=await response.json();if(value.error)throw Error(value.error.message);return value;}catch(error){last=error;if(attempt<2)await new Promise(resolve=>setTimeout(resolve,600*(attempt+1)));}}throw last;}
 async function load(d){try{const url=base+encodeURI(d.path),meta=await json(url+'?f=json');d.meta=meta;d.oid=meta.objectIdField;const available=new Set(meta.fields.map(f=>f.name)),contactFields=meta.fields.filter(f=>/โทร|phone|telephone|(^|_)tel($|_)|แหล่งอ้างอิง|สถานะตรวจสอบ|สายด่วน/i.test(f.name)&&!/fax|แฟกซ์/i.test(f.name)).map(f=>f.name),fields=[...contactFields,d.oid,...d.names,...d.estates,'เลขทะเบียนเดิม','เลขทะเบียนใหม่',...riskFields.map(f=>f.field)].filter((f,i,a)=>available.has(f)&&a.indexOf(f)===i);d.fields=fields;
   const idsResult=await json(url+'/query?'+new URLSearchParams({f:'json',where:d.where||'1=1',returnIdsOnly:'true'}));const ids=idsResult.objectIds||[];d.total=ids.length;
   for(let i=0;i<ids.length;i+=400){const pageIds=ids.slice(i,i+400),params=new URLSearchParams({f:'json',objectIds:pageIds.join(','),where:d.where||'1=1',outFields:fields.join(','),returnGeometry:'false'});let page;try{page=await json(url+'/query',params);}catch(e){page=await json(url+'/query',params);}
    const seen=new Set(d.rows.map(r=>r.id));(page.features||[]).forEach(f=>{const a=f.attributes,id=a[d.oid];if(seen.has(id))return;seen.add(id);d.rows.push({id,attrs:a,name:String(pick(a,d.names)),estate:String(pick(a,d.estates)),registration:String(pick(a,['เลขทะเบียนใหม่','เลขทะเบียนเดิม']))})});schedule();}
   d.status=d.rows.length===ids.length?'ready':'partial';schedule();
  }catch(e){d.status=d.rows.length?'partial':'error';d.error=e.message;console.warn('Risk Map: '+d.label,e);schedule();}
 }
 function zoomMatches(reveal=false){
  if(selected.estate&&document.querySelector('.dashboard-buffer-tools'))return;
  if(!selected.estate&&!selected.query)return;
  let match;
  const estate=datasets.find(d=>d.id==='estate');
  if(selected.estate)match=estate.rows.filter(r=>normalize(r.estate)===selected.estate).map(r=>({d:estate,r}))[0];
  if(!match)match=datasets.flatMap(d=>visibleRows(d).map(r=>({d,r}))).find(v=>v.d.id==='estate')||datasets.flatMap(d=>visibleRows(d).map(r=>({d,r})))[0];
  if(match){const key=match.d.id+':'+match.r.id;const button=[...document.querySelectorAll('.directory-item')].find(b=>b.dataset.key===key);zoomRow(match.d,match.r,button,reveal);}
}
datasets.forEach(d=>$('type').add(new Option(d.label,d.id)));
$('estate').onchange=()=>{if(!$('estate').value){['type','risk','search'].forEach(id=>$(id).value='');selectedItem=null;pendingZoom=null;pendingCardZoom=null;cardZoomRequest++;changed();if(fallbackView)fallbackView.fitBounds(fallbackInitialBounds||[[5.5,97.3],[20.6,105.7]],{padding:[20,20]});}else{changed();zoomMatches(true)}};$('type').onchange=()=>{changed();zoomMatches(false)};$('risk').onchange=()=>{changed();zoomMatches(false)};
let searchTimer;$('search').oninput=()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>{changed();if(selected.query.length>=2)zoomMatches(false)},600)};
$('search').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();clearTimeout(searchTimer);changed();zoomMatches(true)}};
$('searchButton').onclick=()=>{clearTimeout(searchTimer);changed();zoomMatches(true)};
 $('reset').onclick=()=>{clearTimeout(searchTimer);pendingZoom=null;selectedItem=null;if(fallbackHighlight&&fallbackView){fallbackView.removeLayer(fallbackHighlight);fallbackHighlight=null;}['estate','type','risk','search'].forEach(id=>$(id).value='');changed();if(fallbackView){if(fallbackInitialBounds)fallbackView.fitBounds(fallbackInitialBounds);else fallbackView.setView([14,101],6);}else if(view)view.goTo(initialViewpoint||{center:[101,14],zoom:6}).catch(()=>{});};
 $('refresh').onclick=()=>location.reload();$('basemap').onchange=()=>{if(map)map.basemap=$('basemap').value};
 document.querySelectorAll('.nav-tab').forEach(button=>button.onclick=()=>{document.querySelectorAll('.nav-tab').forEach(b=>b.classList.toggle('active',b===button));const page=button.dataset.page;$('riskDashboard').hidden=page!=='risk';$('otherPage').hidden=page==='risk';if(page!=='risk'){const paths={flood:'./flood-report.html?v=20261027-popup',drought:'./drought.html?v=20261023-water-security',pm25:'./pm25.html',earthquake:'./earthquake.html?v=20261020-sarabun-2'};if($('otherFrame').getAttribute('src')!==paths[page])$('otherFrame').src=paths[page];}});
 loadOperatingZones();
 window.addEventListener('ieat-dss-chemical-ready',schedule);
 if(document.documentElement.hasAttribute('data-emergency')){
  // Start the ArcGIS viewport independently; a failure in cards/tables must not blank the emergency map.
  try{createCoverageMap();}catch(error){console.error('Emergency ArcGIS map initialization',error);const status=$('coverageMapStatus');if(status){status.textContent='เปิดแผนที่ไม่สำเร็จ: '+(error.message||error);emergencyRasterFallback($('coverageMapView'),status,'ระบบแผนที่เริ่มต้นไม่สำเร็จ');}}
  try{render();}catch(error){console.error('Emergency supporting data initial render',error);}
 }else{render();createCoverageMap();}
 (async()=>{const queue=[riskRegister,...datasets,...extraSupport];let next=0;async function worker(){while(next<queue.length)await load(queue[next++]);}await Promise.allSettled([worker(),worker(),worker()]);})();


 function symbolStyle(def,attributes){
  const renderer=def.layerDefinition?.drawingInfo?.renderer||{};
  let symbol=renderer.symbol||renderer.defaultSymbol;
  if(renderer.type==='uniqueValue'){
   const val=String(attributes[renderer.field1]??'');
   symbol=(renderer.uniqueValueInfos||[]).find(i=>String(i.value)===val)?.symbol||symbol;
   for(const group of renderer.uniqueValueGroups||[])for(const item of group.classes||[])if((item.values||[]).some(v=>String(v[0])===val))symbol=item.symbol;
  }
  const rgba=a=>Array.isArray(a)?'rgb('+a.slice(0,3).join(',')+')':'#854c9e';
  const parts=symbol?.symbol?.symbolLayers||[],stroke=parts.find(s=>s.type==='CIMSolidStroke'),fill=parts.find(s=>s.type==='CIMSolidFill');
  return {symbol,color:rgba(stroke?.color||symbol?.outline?.color||symbol?.color),weight:Math.max(1,(stroke?.width||symbol?.outline?.width||1)*1.33),fillColor:rgba(fill?.color||symbol?.color),fillOpacity:((fill?.color||symbol?.color||[0,0,0,80])[3]??80)/255};
 }
 const dashboardIconCache=new Map();
 function mapPoint(def,feature,latlng){
  const category=def.dataset?.id||(/สารเคมี/.test(def.title)?'chemical':/อุปกรณ์/.test(def.title)?'equipment':/ทีม|บุคลากร/.test(def.title)?'team':/แผนผัง|ผัง/.test(def.title)?'plan':/คลอง|น้ำ/.test(def.title)?'water':null);
  {
   const solar={hospital:'health',fire:'flame',police:'shield-check',community:'home-2',hydrant:'waterdrop',cctv:'videocamera',estate:'buildings-2',business:'buildings',chemical:'dropper',equipment:'settings',team:'users-group-rounded',plan:'map',water:'waterdrop'};
   const colors={hospital:'#C43C4C',fire:'#D16637',police:'#535F9F',community:'#4F886F',hydrant:'#3483A2',cctv:'#606C76',estate:'#9B4DCA',business:'#8C627E',chemical:'#B45587',equipment:'#A7813F',team:'#3D8E8B',plan:'#7662A3',water:'#3483A2'};
   if(solar[category]){
    const src='https://api.iconify.design/solar/'+solar[category]+'-outline.svg?color=%23ffffff';
    const html='<span style="display:flex;align-items:center;justify-content:center;width:32px;height:32px;box-sizing:border-box;border:2px solid white;border-radius:50%;background:'+colors[category]+';box-shadow:0 2px 7px rgba(43,38,54,.35)"><img src="'+src+'" alt="" width="19" height="19" style="display:block;width:19px;height:19px"></span>';
    const icon=L.divIcon({className:'solar-map-point',html,iconSize:[32,32],iconAnchor:[16,16],popupAnchor:[0,-16]});
    return L.marker(latlng,{icon,title:def.dataset?.label||def.title,riseOnHover:true,zIndexOffset:category==='estate'?150:0});
   }
  }
  const mapGlyphs={"hospital":"<path d=\"M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z\"/>","fire":"<path d=\"M13 3c2 5-2 6 0 9 1-2 3-3 4-4 4 6 3 12-5 13C4 20 3 14 8 8c0 3 1 4 2 4-1-4 2-5 3-9Z\"/>","police":"<path d=\"m12 3 8 3v6c0 4-4 7-8 9-4-2-8-5-8-9V6z\"/><path d=\"m9 12 2 2 4-5\"/>","community":"<path d=\"m3 11 9-8 9 8M5 10v11h14V10M10 21v-7h4v7\"/>","hydrant":"<path d=\"M9 6V4h6v2M8 9h8v11H8zM6 8h12M5 12H3v4h5m8-4h5v4h-5M6 21h12\"/><circle cx=\"12\" cy=\"14\" r=\"2\"/>","cctv":"<path d=\"m3 5 16 5-3 8L1 12zM18 11l4 1-2 5-3-1M8 15l-2 6H2v-6\"/>","estate":"<path d=\"M4 21V8l6 3V6l6 4V3h4v18zM8 15v2m4-2v2m4-2v2\"/>","business":"<path d=\"M3 21V10l6 3V8l6 3V4h6v17zM7 16h2m3 0h2m3 0h2\"/>"},mapColors={"hospital":"#8B1E2D","fire":"#D9361E","police":"#4C2365","community":"#4F7D32","hydrant":"#457B9D","cctv":"#8B1E2D","estate":"#7F5D99","business":"#E96A60"};
  Object.assign(mapGlyphs,{chemical:'<path d="M9 3h6M10 3v7L4 20h16l-6-10V3M8 14h8"/>',equipment:'<path d="M9 7h7v14H8V9l4-5h6M16 8l5 4M10 3h5"/>',team:'<circle cx="8" cy="7" r="3"/><circle cx="17" cy="8" r="2"/><path d="M2 21v-5a6 6 0 0 1 12 0v5m2-8a4 4 0 0 1 6 4v4"/>',plan:'<path d="M5 2h11l4 4v16H5zM9 8h6M9 12h7M9 16h5"/>',water:'<path d="M12 2C8 8 4 12 4 16a8 8 0 0 0 16 0c0-4-4-8-8-14Z"/>'});
  Object.assign(mapColors,{hospital:'#c62828',fire:'#e65100',police:'#283593',community:'#2e7d32',hydrant:'#0277bd',cctv:'#37474f',estate:'#6a1b9a',business:'#795548',chemical:'#ad1457',equipment:'#f57f17',team:'#00897b',plan:'#5e35b1',water:'#039be5'});
  if(category&&mapGlyphs[category]){
   let icon=dashboardIconCache.get(category);
   if(!icon){
    const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" role="img"><circle cx="22" cy="22" r="19.5" fill="#ffffff" stroke="#ffffff" stroke-width="3"/><circle cx="22" cy="22" r="17" fill="'+mapColors[category]+'"/><circle cx="22" cy="22" r="15" fill="none" stroke="#ffffff" stroke-opacity=".28" stroke-width="1"/><g transform="translate(11 11) scale(.92)" fill="none" stroke="#ffffff" stroke-width="2.15" stroke-linejoin="round" stroke-linecap="round">'+mapGlyphs[category]+'</g></svg>';
    icon=L.icon({iconUrl:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),iconSize:[34,34],iconAnchor:[17,17],popupAnchor:[0,-18],className:'dashboard-point-icon'});dashboardIconCache.set(category,icon);
   }
   return L.marker(latlng,{icon,title:def.dataset?.label||def.title,riseOnHover:true,zIndexOffset:category==='estate'?150:0});
  }

  const style=symbolStyle(def,feature.properties||{}),s=style.symbol;
  if(s?.type==='esriPMS'&&s.imageData){
   const sourceWidth=Math.max(1,Number(s.width)||20),sourceHeight=Math.max(1,Number(s.height)||20);
   const scale=Math.min(1.33,38/Math.max(sourceWidth,sourceHeight));
   const width=sourceWidth*scale,height=sourceHeight*scale;
   return L.marker(latlng,{icon:L.icon({iconUrl:'data:'+(s.contentType||'image/png')+';base64,'+s.imageData,iconSize:[width,height],iconAnchor:[width/2,height/2]})});
  }
  if(s?.type==='CIMSymbolReference'){
   const marker=s.symbol?.symbolLayers?.find(v=>v.type==='CIMVectorMarker'),frame=marker?.frame;
   if(marker&&frame){const w=frame.xmax-frame.xmin,h=frame.ymax-frame.ymin,paths=[];
    for(const graphic of marker.markerGraphics||[]){const paint=graphic.symbol?.symbolLayers?.find(v=>v.type==='CIMSolidFill')?.color||[210,9,98,255];const d=(graphic.geometry?.rings||graphic.geometry?.paths||[]).map(r=>'M'+r.map(p=>(p[0]-frame.xmin)+','+(frame.ymax-p[1])).join('L')+'Z').join('');paths.push('<path fill="rgb('+paint.slice(0,3).join(',')+')" fill-rule="evenodd" d="'+d+'"/>');}
    const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'">'+paths.join('')+'</svg>';
    const maxSize=Math.min(34,(marker.size||18)*1.33),scale=maxSize/Math.max(w,h);
    const width=w*scale,height=h*scale;
    return L.marker(latlng,{icon:L.icon({iconUrl:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),iconSize:[width,height],iconAnchor:[width/2,height]})});
   }
  }
  return L.circleMarker(latlng,{radius:5,color:'#fff',weight:1,fillColor:style.fillColor,fillOpacity:1});
 }


 window.ieatSupportPointMarker=mapPoint;
 async function queryAllMapFeatures(url,params,onBatch,isCurrent=()=>true){
  const idParams=new URLSearchParams(params);idParams.set('f','json');idParams.set('returnIdsOnly','true');idParams.set('returnGeometry','false');idParams.delete('outFields');idParams.delete('resultRecordCount');
  const idData=await json(url+'/query',idParams);if(!isCurrent())throw Error('Map view changed');
  if(idData.exceededTransferLimit)throw Error('Incomplete object ID response');
  const ids=idData.objectIds||[];if(!Array.isArray(ids))throw Error('Invalid object IDs');
  const field=idData.objectIdFieldName||'OBJECTID',features=new Map();
  async function fetchBatch(batch){
   if(!isCurrent())return;
   const page=new URLSearchParams(params);page.set('f','geojson');page.set('objectIds',batch.join(','));page.set('returnGeometry','true');page.set('resultRecordCount',String(batch.length));page.delete('returnIdsOnly');
   const data=await json(url+'/query',page);if(!isCurrent())return;
   const rows=data.type==='FeatureCollection'?data.features:data.type==='Feature'?[data]:null;
   if(!Array.isArray(rows))throw Error('Invalid feature collection');
   if(data.exceededTransferLimit||data.properties?.exceededTransferLimit||rows.length<batch.length){if(batch.length===1)throw Error('Missing feature geometry');const mid=Math.ceil(batch.length/2);await fetchBatch(batch.slice(0,mid));await fetchBatch(batch.slice(mid));return;}
   const fresh=[];for(const feature of rows){const id=feature.properties?.[field]??feature.id;if(id==null)throw Error('Missing feature ID');if(!features.has(String(id))){features.set(String(id),feature);fresh.push(feature);}}
   if(onBatch&&fresh.length)onBatch(fresh,features.size,ids.length);
  }
  let next=0;async function worker(){while(next<ids.length&&isCurrent()){const start=next;next+=100;await fetchBatch(ids.slice(start,start+100));}}
  await Promise.all([worker(),worker(),worker()]);
  if(!isCurrent())throw Error('Map view changed');
  if(features.size!==new Set(ids.map(String)).size)throw Error('Incomplete map features');
  return {type:'FeatureCollection',features:[...features.values()]};
 }
 async function fallbackMap(){
  if(fallbackView)return;
  try{
   try{view.destroy()}catch(e){}$('map').replaceChildren();
   if(!window.L)throw Error('Leaflet unavailable');
   const data=await json(portalUrl+'/sharing/rest/content/items/'+webmapId+'/data?f=json');
   fallbackView=L.map('map',{zoomControl:false,preferCanvas:true}).setView([14,101],6);
   window.ieatSupportMap=fallbackView;window.dispatchEvent(new CustomEvent('ieat-support-map-ready',{detail:{map:fallbackView}}));L.control.zoom({position:'bottomright'}).addTo(fallbackView);
   const tileRoot='https://server.arcgisonline.com/ArcGIS/rest/services/';
   const basemaps={'dashboard-light':{path:'World_Street_Map',native:19},'gray-vector':{path:'Canvas/World_Light_Gray_Base',reference:'Canvas/World_Light_Gray_Reference',native:16},'streets-vector':{path:'World_Street_Map',native:19},satellite:{path:'World_Imagery',reference:'Reference/World_Boundaries_and_Places',native:19},'topo-vector':{path:'World_Topo_Map',native:19}};
   const tiles=L.tileLayer('',{attribution:'Tiles © Esri',maxZoom:20,updateWhenIdle:true,updateWhenZooming:false,keepBuffer:2}).addTo(fallbackView);
   fallbackView.createPane('referenceLabels');fallbackView.getPane('referenceLabels').style.zIndex=350;fallbackView.getPane('referenceLabels').style.pointerEvents='none';
   let referenceTiles=null;
   const lightOption=document.createElement('option');lightOption.value='dashboard-light';lightOption.textContent='แผนที่ถนนโทนอ่อน · Dashboard';$('basemap').prepend(lightOption);
   function changeBasemap(){$('map').classList.toggle('dashboard-light-basemap',$('basemap').value==='dashboard-light');const config=basemaps[$('basemap').value]||basemaps['gray-vector'];tiles.options.maxNativeZoom=config.native;tiles.setUrl(tileRoot+config.path+'/MapServer/tile/{z}/{y}/{x}');if(referenceTiles){fallbackView.removeLayer(referenceTiles);referenceTiles=null;}if(config.reference)referenceTiles=L.tileLayer(tileRoot+config.reference+'/MapServer/tile/{z}/{y}/{x}',{pane:'referenceLabels',maxZoom:20,maxNativeZoom:config.native,interactive:false}).addTo(fallbackView);}
   changeBasemap();
   L.control.scale({position:'bottomleft',imperial:false,maxWidth:110}).addTo(fallbackView);
   const dashboardTools=L.control({position:'topleft'});
   dashboardTools.onAdd=()=>{const box=L.DomUtil.create('div','dashboard-map-tools leaflet-bar');
    const home=L.DomUtil.create('button','dashboard-map-tool',box);home.type='button';home.title='กลับมุมมองเริ่มต้น';home.setAttribute('aria-label','กลับมุมมองเริ่มต้น');home.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m3 11 9-8 9 8M5 10v10h5v-6h4v6h5V10"/></svg>';home.onclick=()=>{if(fallbackInitialBounds)fallbackView.fitBounds(fallbackInitialBounds);else fallbackView.setView([14,101],6);};
    const full=L.DomUtil.create('button','dashboard-map-tool',box);full.type='button';full.title='เปิด Dashboard เต็มจอ';full.setAttribute('aria-label','เปิด Dashboard เต็มจอ');full.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg>';
    const section=$('riskMapSection');
    full.onclick=async()=>{if(window.ieatToggleDashboardFullscreen){await window.ieatToggleDashboardFullscreen();return}try{if(document.fullscreenElement===section)await document.exitFullscreen();else if(section.requestFullscreen)await section.requestFullscreen();else section.classList.toggle('dashboard-map-expanded');}catch(e){section.classList.toggle('dashboard-map-expanded');}fallbackView.invalidateSize({pan:false});};
    document.addEventListener('fullscreenchange',()=>{const expanded=document.fullscreenElement===section||document.fullscreenElement===$('riskDashboard');full.setAttribute('aria-label',expanded?'ออกจากเต็มจอ':'เปิด Dashboard เต็มจอ');full.title=expanded?'ออกจากเต็มจอ':'เปิด Dashboard เต็มจอ';fallbackView.invalidateSize({pan:false});});
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&section.classList.contains('dashboard-map-expanded')){section.classList.remove('dashboard-map-expanded');fallbackView.invalidateSize({pan:false});}});
    L.DomEvent.disableClickPropagation(box);L.DomEvent.disableScrollPropagation(box);return box;};dashboardTools.addTo(fallbackView);
   if(window.ResizeObserver){let width=0,height=0,resizePending=false;new ResizeObserver(entries=>{const size=entries[0].contentRect,w=Math.round(size.width),h=Math.round(size.height);if(w===width&&h===height)return;width=w;height=h;if(resizePending)return;resizePending=true;requestAnimationFrame(()=>{resizePending=false;fallbackView.invalidateSize({pan:false})})}).observe($('map'));}
   fallbackInitialBounds=[[5.5,97.3],[20.6,105.7]];fallbackView.fitBounds(fallbackInitialBounds,{padding:[20,20]});
   const geoDataCache=new Map();async function geoData(url){if(!geoDataCache.has(url))geoDataCache.set(url,fetch(url,{signal:AbortSignal.timeout(20000)}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json();}).catch(e=>{geoDataCache.delete(url);throw e;}));return geoDataCache.get(url);}
   const definitions=[];function collect(layers,parentVisible=true){for(const def of layers||[]){if(/create[\s_]*buffers/i.test(String(def.title||'')))continue;const shown=true;if(def.layers)collect(def.layers,shown);else if(def.url&&['ArcGISFeatureLayer','GeoJSON'].includes(def.layerType))definitions.push({...def,shown});}}collect(data.operationalLayers);
   const groups={},canonical=u=>decodeURI(u||'').replace(/\/$/,'').toLowerCase();
   for(const d of datasets){const url=base+encodeURI(d.path);if(!definitions.some(def=>canonical(def.url)===canonical(url)))definitions.push({title:d.label,url,layerType:'ArcGISFeatureLayer',shown:true});}
   for(const def of definitions){def.group=L.layerGroup();groups[def.title]=def.group;def.dataset=datasets.find(d=>canonical(base+encodeURI(d.path))===canonical(def.url));if(new URLSearchParams(location.search).get('view')==='data'?def.dataset?.id==='estate':def.shown)def.group.addTo(fallbackView);def.contextParcel=/\/e_pp\/featureserver\/0$/i.test(canonical(def.url));}
   const layerControl=L.control.layers({},groups,{collapsed:true,position:'topright'}).addTo(fallbackView);layerControl.getContainer().setAttribute('aria-label','เลือกชั้นข้อมูลบนแผนที่');layerControl.getContainer().title='เลือกชั้นข้อมูล';

   let busy=false,pending=false,drawGeneration=0;const lastErrors=new Set();
   const priority=def=>def.dataset?.id==='estate'?0:def.contextParcel?1:({hospital:2,fire:3,police:4,hydrant:5,cctv:6,community:7,business:8}[def.dataset?.id]??(def.layerType==='GeoJSON'?20:10));
   function paintMapFeatures(def,result,group,replace=true){const d=def.dataset;
      const features=result.type==='FeatureCollection'?result.features:result.type==='Feature'?[result]:[];
      const staging=L.layerGroup();
      if(features.length>40&&fallbackView.getZoom()<18){
       const buckets=new Map(),keep=[];
       for(const feature of features){if(feature.geometry?.type!=='Point'){keep.push(feature);continue;}const coords=feature.geometry.coordinates,p=fallbackView.latLngToLayerPoint([coords[1],coords[0]]),cell=fallbackView.getZoom()<=7&&d?.id!=='estate'?88:52,key=Math.floor(p.x/cell)+':'+Math.floor(p.y/cell);if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(feature);}
       const palette=true?{hospital:'#C43C4C',fire:'#D16637',police:'#535F9F',community:'#4F886F',hydrant:'#3483A2',cctv:'#606C76',estate:'#9B4DCA',business:'#8C627E'}:{hospital:'#8B1E2D',fire:'#D9361E',police:'#4C2365',community:'#4F7D32',hydrant:'#457B9D',cctv:'#8B1E2D',estate:'#7F5D99',business:'#E96A60'};
       for(const bucket of buckets.values()){if(bucket.length===1){keep.push(bucket[0]);continue;}const lat=bucket.reduce((n,f)=>n+f.geometry.coordinates[1],0)/bucket.length,lon=bucket.reduce((n,f)=>n+f.geometry.coordinates[0],0)/bucket.length,c=palette[d?.id]||'#7F5D99',size=bucket.length>99?40:34;
        const compact=fallbackView.getZoom()<=7;
        const labels={hospital:'รพ.',fire:'ดับเพลิง',police:'ตำรวจ',community:'ชุมชน',hydrant:'หัวจ่ายน้ำ',cctv:'CCTV',estate:'นิคมฯ',business:'โรงงาน'};
        const iconForCluster=mapPoint(def,bucket[0],L.latLng(lat,lon)).options.icon;
        const clusterHtml=iconForCluster?.options?.html||'<img alt="" width="30" height="30" src="'+(iconForCluster?.options?.iconUrl||'')+'">';
        const cluster=L.marker([lat,lon],{icon:L.divIcon({className:'dashboard-point-cluster',html:clusterHtml,iconSize:[32,32],iconAnchor:[16,16]}),zIndexOffset:d?.id==='estate'?300:0,riseOnHover:true,title:bucket.length+' '+(d?.label||def.title)+' · คลิกเพื่อซูม'}).addTo(staging);
        cluster.bindTooltip(el('span',bucket.length+' '+(d?.label||def.title)));
        cluster.on('click',()=>{const bounds=L.latLngBounds(bucket.map(f=>[f.geometry.coordinates[1],f.geometry.coordinates[0]]));fallbackView.fitBounds(bounds,{padding:[50,50],maxZoom:18});});
       }
       result={type:'FeatureCollection',features:keep};
      }
      L.geoJSON(result,{style:f=>symbolStyle(def,f.properties||{}),pointToLayer:(f,ll)=>mapPoint(def,f,ll),onEachFeature:(feature,layer)=>{
       const a=feature.properties||{},name=d?String(pick(a,d.names)):String(pick(a,['Name','Name_Parcel','mercant_na','ชื่อผู้ประกอบการ','ชื่อบริษัทภาษาไทย','comp_name','StationTH','name'])),box=el('div');
       box.append(el('b',name),el('p',def.title));const phone=Object.entries(a).filter(([k,v])=>v&&/โทร|phone|telephone|(^|_)tel($|_)/i.test(k)&&!/fax/i.test(k)).map(([,v])=>String(v)).join(' / ');box.append(el('p','โทร: '+(phone||'ยังไม่มีข้อมูลติดต่อจากต้นทาง')));if(d)box.append(el('p',String(pick(a,d.estates))));riskFields.forEach(f=>{if(flagged(a[f.field]))box.append(el('p',f.label+' · เข้าข่าย'))});
       const details=el('details'),summary=el('summary','รายละเอียดจากต้นทาง');details.append(summary);const aliases=new Map((def.popupInfo?.fieldInfos||[]).map(v=>[v.fieldName,v.label]));
       for(const [key,value]of Object.entries(a).filter(([k,v])=>v!=null&&String(v).trim()&&!/^objectid$|^fid$|^shape_/i.test(k)).slice(0,35)){const label=aliases.get(key)||key;if(typeof value==='string'&&/^https:\/\//i.test(value.trim())){const link=el('a',label+' ↗');link.href=value.trim();link.target='_blank';link.rel='noopener';const line=el('p');line.append(link);details.append(line);if(/\.(png|jpe?g|webp)(?:[?#]|$)/i.test(value)){const img=el('img');img.src=value.trim();img.alt=label;img.loading='lazy';img.style.cssText='display:block;width:100%;max-height:260px;object-fit:contain';details.append(img);}}else details.append(el('p',label+': '+String(value).slice(0,900)));}box.append(details);layer.bindPopup(box,{maxWidth:380});
       if(d?.id==='estate')layer.bindTooltip(name,{direction:'top',className:'estate-map-label'});
      }}).addTo(staging);
      if(replace)group.clearLayers();group.addLayer(staging);
   }
   async function draw(){
    if(busy){pending=true;return;}busy=true;pending=false;lastErrors.clear();
    const generation=drawGeneration,isCurrent=()=>generation===drawGeneration,bounds=fallbackView.getBounds(),loaded=new Map();
    function status(done=false){
     if(!isCurrent())return;
     const host=$('mapStatus'),count=[...loaded.values()].reduce((a,b)=>a+b,0);
     host.setAttribute('aria-busy',String(!done));
     host.replaceChildren(document.createTextNode((done?'แสดง ':'กำลังโหลด · แสดงแล้ว ')+number(count)+' รายการ'+(lastErrors.size?' · บางชั้นข้อมูลเชื่อมต่อไม่ได้':'')));
     if(done&&lastErrors.size){
      const details=el('details'),summary=el('summary','ดูชั้นข้อมูลที่โหลดไม่สำเร็จ ('+lastErrors.size+')');
      details.append(summary,el('p',[...lastErrors].join(' · ')));
      const retry=el('button','ลองโหลดแผนที่อีกครั้ง');retry.type='button';
      retry.onclick=()=>fallbackView.refreshData();
      details.append(retry);host.append(details);
     }
    }
    status();
    const ordered=[...definitions].sort((a,b)=>priority(a)-priority(b));
    async function drawLayer(def){
     if(!isCurrent())return;
     const group=def.group,d=def.dataset;if(!fallbackView.hasLayer(group))return;
     
     
     const filtered=Boolean(selected.estate);
     if(filtered&&!d&&!def.contextParcel&&def.layerType!=='GeoJSON'){group.clearLayers();return;}
     const ids=d?visibleRows(d).map(r=>r.id):[];if(filtered&&d&&!ids.length){group.clearLayers();return;}
     try{
      let result;
      if(def.layerType==='GeoJSON'){
       result=await geoData(def.url);if(result.type==='FeatureCollection'){result={...result,features:result.features.filter(f=>{const p=f.properties||{},g=f.geometry;if(g?.type==='Point'){const c=g.coordinates;if(!c||!Number.isFinite(c[0])||!Number.isFinite(c[1])||!bounds.contains([c[1],c[0]]))return false;}return true;})};}
      }else{
       const params=new URLSearchParams({f:'geojson',where:[def.layerDefinition?.definitionExpression,d?.where].filter(Boolean).map(clause=>'('+clause+')').join(' AND ')||'1=1',outFields:'*',returnGeometry:'true',outSR:'4326',geometry:JSON.stringify({xmin:bounds.getWest(),ymin:bounds.getSouth(),xmax:bounds.getEast(),ymax:bounds.getNorth(),spatialReference:{wkid:4326}}),geometryType:'esriGeometryEnvelope',inSR:'4326',spatialRel:'esriSpatialRelIntersects'});
       if(filtered&&d)params.set('objectIds',ids.join(','));
       // Paint the complete result once; batch-by-batch plus final painting duplicated all map work.
       result=await queryAllMapFeatures(def.url,params,null,isCurrent);
      }
      if(!isCurrent()||!fallbackView.hasLayer(group))return;
      paintMapFeatures(def,result,group,true);loaded.set(def,result.type==='FeatureCollection'?result.features.length:result.type==='Feature'?1:0);status();
     }catch(error){if(!isCurrent())return;lastErrors.add(def.title);console.warn('Web Map: '+def.title,error.message);status();}
    }
    try{let next=0;async function worker(){while(next<ordered.length&&isCurrent()){const def=ordered[next++];await drawLayer(def);}}await Promise.allSettled([worker(),worker(),worker(),worker()]);}
    finally{busy=false;status(true);if(pending||!isCurrent())draw();}
   }
   let debounce;
   fallbackView.refreshData=()=>{drawGeneration++;clearTimeout(debounce);debounce=setTimeout(draw,250);};
   $('basemap').onchange=changeBasemap;
   fallbackView.on('moveend overlayadd overlayremove',()=>{drawGeneration++;clearTimeout(debounce);debounce=setTimeout(draw,250);});
   mapReady=true;if(pendingCardZoom){const id=pendingCardZoom;pendingCardZoom=null;zoomCardData(id);}if(pendingZoom){const p=pendingZoom;pendingZoom=null;zoomRow(p.d,p.r,p.button,p.reveal);}draw();
  }catch(e){$('mapStatus').textContent='ไม่สามารถโหลด Web Map กนอ. ได้ กรุณาลองรีเฟรช';console.warn(e);}
 }
 fallbackMap();
})();

