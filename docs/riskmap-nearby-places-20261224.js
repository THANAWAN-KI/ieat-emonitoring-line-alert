/* Nearby places: OpenStreetMap on-demand (no key, exportable) and Google Places UI Kit (live only). No credential persistence. */
(() => {
  'use strict';
  if (new URLSearchParams(location.search).get('maponly') === 'contour') return;
  const coverage = document.getElementById('coverageMap');
  const header = coverage?.querySelector('.risk-map-header');
  if (!header || document.getElementById('emccGooglePlacesBtn')) return;
  const style = document.createElement('style');
  style.textContent = `
#emccGooglePlacesBtn{background:#fff;color:#292929;border:1px solid #292929;border-radius:8px;min-height:34px;padding:5px 10px;white-space:nowrap}
#emccPlacesPanel[hidden],#emccPlacesPanel [hidden]{display:none!important}
#emccPlacesPanel{--gp-ink:#242322;--gp-muted:#5e6269;--gp-line:#e6e5e9;--gp-purple:#563487;--gp-accent:#ffe786;position:fixed;left:16px;top:82px;z-index:30005;width:min(396px,calc(100vw - 32px));max-height:calc(100dvh - 100px);display:flex;flex-direction:column;overflow:hidden;background:#fff;border:1px solid var(--gp-line);border-radius:16px;box-shadow:0 8px 36px #27233826;color:var(--gp-ink);font:400 14px/1.45 Noto Sans Thai Looped,Tahoma,sans-serif;box-sizing:border-box}
#emccPlacesPanel *{box-sizing:border-box}
#emccPlacesPanel .gp-head{padding:14px 16px 11px;border-bottom:1px solid var(--gp-line)}
#emccPlacesPanel .gp-title{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 9px}
#emccPlacesPanel .gp-title strong{font-size:18px;font-weight:700}
#emccPlacesPanel .gp-scope{display:inline-block;padding:4px 9px;background:#f5f5f6;border-radius:7px;color:#303237;font-size:13px;font-weight:600}
#emccPlacesPanel .gp-body{padding:11px 16px 14px;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}
#emccPlacesPanel .gp-form-row{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:7px}
#emccPlacesPanel label{display:block;margin:0 0 4px;font-size:13px;font-weight:600}
#emccPlacesPanel :is(input,select){width:100%;min-width:0;min-height:40px;border:1px solid #cecdd2;border-radius:8px;padding:6px 9px;color:var(--gp-ink);background:#fff;font:inherit}
#emccPlacesPanel button{display:inline-flex;align-items:center;justify-content:center;gap:5px;border:1px solid #292929;background:var(--gp-accent);color:#302909;border-radius:8px;min-height:40px;padding:6px 10px;font:600 13px/1.2 Noto Sans Thai Looped,Tahoma,sans-serif}
#emccPlacesPanel button:hover:not(:disabled){background:#ffdf62}
#emccPlacesPanel button:disabled{opacity:.55;cursor:not-allowed}
#emccPlacesPanel :is(button,input,select):focus-visible{outline:2px solid var(--gp-purple);outline-offset:2px}
#emccPlacesPanel #emccPlacesClose{width:34px;min-height:34px;flex:0 0 34px;padding:0;background:#fff;border-color:#ddd;color:#292929}
#emccPlacesPanel #emccPlacesClose:hover,#emccPlacesPanel #emccPlacesBack:hover{background:#f1edf8}
#emccPlacesPanel #emccPlacesBack{background:#fff;border-color:#ddd;color:var(--gp-purple);margin-bottom:7px;min-height:32px}
#emccPlacesPanel .gp-muted{font-size:12px;color:var(--gp-muted)}
#emccPlacesPanel .gp-hint{margin-top:7px}
#emccPlacesPanel .gp-source-key{display:flex;align-items:center;gap:6px;margin-top:8px;color:var(--gp-purple);font-weight:600}
#emccPlacesPanel .gp-source-dot{display:inline-grid;place-items:center;width:17px;height:17px;border-radius:50%;background:var(--gp-purple);color:#fff;font:700 10px/1 Arial,sans-serif}
#emccPlacesStatus:empty{display:none}
#emccPlacesStatus{margin:9px 0 6px;font-size:13px;font-weight:600;color:#34383c}
#emccPlacesPanel :is(gmp-place-search,gmp-place-details){display:block;width:100%;color-scheme:light;--gmp-mat-font-family:Noto Sans Thai Looped,Tahoma,sans-serif;--gmp-mat-color-surface:#ffffff;--gmp-mat-color-on-surface:#242322;--gmp-mat-color-on-surface-variant:#525863;--gmp-mat-color-primary:#563487;--gmp-mat-color-secondary-container:#f1ebfa;--gmp-mat-color-on-secondary-container:#463069;--gmp-mat-color-outline-decorative:#e4e2e8}
#emccPlacesPanel a{color:var(--gp-purple)}
#emccPlacesPanel .gp-foot{padding:9px 16px;border-top:1px solid var(--gp-line);background:#fafafa;color:var(--gp-muted);font-size:11px}
#emccPlacesCoords{margin:7px 0 0}
#emccPlacesPanel .gp-contact-bar{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;margin:0 0 9px;padding:9px 10px;border:1px solid #e7dfef;border-radius:10px;background:#fbf8fe}
#emccPlacesPanel .gp-contact-title{display:block;font-size:14px;font-weight:700;color:var(--gp-purple);line-height:1.3}
#emccPlacesPanel .gp-directions{display:inline-flex;align-items:center;gap:6px;justify-content:center;min-height:38px;padding:6px 9px;border:1px solid #544745;border-radius:8px;background:var(--gp-accent);color:#302909;text-decoration:none;white-space:nowrap;font-weight:700}
#emccPlacesPanel .gp-directions:hover{background:#ffdf62}
#emccPlacesPanel .gp-directions:focus-visible{outline:2px solid var(--gp-purple);outline-offset:2px}
#emccPlacesPanel gmp-place-details{--gmp-mat-font-body-medium:600 14px/1.5 Noto Sans Thai Looped,Tahoma,sans-serif}
#emccPlacesDetailStatus:empty{display:none}
#emccPlacesDetailStatus{margin:6px 0}
#emccPlacesPanel .gp-detail-note{margin:8px 0 0}
@media(max-width:359px){#emccPlacesPanel .gp-contact-bar{grid-template-columns:minmax(0,1fr)}#emccPlacesPanel .gp-directions{justify-self:start}}
#map .emcc-google-pin{display:grid;place-items:center;width:25px;height:25px;border:2px solid #fff;border-radius:50%;background:#563487;color:#fff;box-shadow:0 1px 5px #0006;font:700 14px/1 Arial,sans-serif}
#map .emcc-google-selected .emcc-google-pin{outline:2px solid #563487;outline-offset:2px}
html[data-emcc-reference-pin-palette='true'] #map .emcc-google-pin{background:#9488D1;color:#151515}
html[data-emcc-reference-pin-palette='true'] #map .emcc-google-selected .emcc-google-pin{outline-color:#898AC5}
#map .emcc-google-attribution{display:block;font-weight:600}
@media(max-width:760px){#emccPlacesPanel{top:auto;bottom:8px;left:8px;right:8px;width:auto;max-height:52dvh;border-radius:14px}#emccPlacesPanel .gp-head,#emccPlacesPanel .gp-body,#emccPlacesPanel .gp-foot{padding-left:12px;padding-right:12px}#emccPlacesPanel .gp-title strong{font-size:16px}}
@media(max-width:359px){#emccPlacesPanel .gp-form-row{grid-template-columns:minmax(0,1fr)}}
`;
  style.textContent += `
#emccPlacesPanel .gp-source-switch{display:flex;gap:6px;margin:0 0 10px}
#emccPlacesPanel .gp-source-switch button{flex:1;min-height:38px;background:#F4F7F8!important;border:1px solid #DCE4E7!important;color:#30464C!important}
#emccPlacesPanel .gp-source-switch button[aria-pressed=true]{background:#E3F2EF!important;border-color:#5D9585!important;color:#195748!important}
#emccPlacesPanel .gp-types{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin:6px 0 9px}
#emccPlacesPanel .gp-types label{display:flex!important;align-items:center;gap:6px;margin:0!important;padding:7px 8px;background:#F8FAFB;border:1px solid #DCE4E7;border-radius:8px;font-size:12px!important;cursor:pointer}
#emccPlacesPanel .gp-types input{width:17px!important;height:17px!important;min-height:17px!important;accent-color:#359E9B;padding:0!important;margin:0;flex:none}
#emccPlacesPanel .gp-types label:has(input:checked){background:#E9F5F1;border-color:#87B9AD;color:#185C4B}
#emccPlacesPanel .gp-actions{display:flex;gap:6px;flex-wrap:wrap;margin:7px 0}
#emccPlacesPanel .gp-actions button{flex:1;min-width:115px}
#emccPlacesPanel .gp-linklist{display:grid;gap:4px;margin:6px 0}
#emccPlacesPanel .gp-linklist a{font-size:12px;padding:5px 0}
#emccPlacesPanel .gp-osm-row{padding:8px 0;border-bottom:1px solid #E5E7EB;display:grid;gap:3px}
#emccPlacesPanel .gp-osm-row button{display:block;text-align:left;background:none!important;border:0!important;color:inherit!important;min-height:32px;padding:3px 0!important}
#emccPlacesPanel .gp-osm-row small{color:var(--gp-muted);font-size:12px}
#emccPlacesPanel .gp-osm-row a{font-size:12px}
#emccPlacesPanel .gp-source-note{margin:4px 0 8px;font-size:11px;line-height:1.5;color:var(--gp-muted)}
html[data-rm-theme="dark"] #emccPlacesPanel{--gp-ink:#FFF;--gp-muted:#C0C8CC;--gp-line:#383838}
html[data-rm-theme="dark"] #emccPlacesPanel .gp-types label,html[data-rm-theme="dark"] #emccPlacesPanel .gp-source-switch button{background:#171717!important;color:#FFF!important;border-color:#383838!important}
html[data-rm-theme="dark"] #emccPlacesPanel .gp-types label:has(input:checked),html[data-rm-theme="dark"] #emccPlacesPanel .gp-source-switch button[aria-pressed=true]{background:#18382C!important;color:#DAF5E9!important;border-color:#5D9585!important}
@media(max-width:359px){#emccPlacesPanel .gp-types{grid-template-columns:1fr}}
`;
document.head.append(style);
  const button = document.createElement('button');
  button.id='emccGooglePlacesBtn'; button.type='button'; button.textContent='Google Places'; button.setAttribute('aria-expanded','false'); button.setAttribute('aria-controls','emccPlacesPanel');
  header.insertBefore(button, document.getElementById('riskFullMap'));
  const panel=document.createElement('section');
  panel.id='emccPlacesPanel'; panel.hidden=true; panel.setAttribute('aria-label','ค้นหาสถานที่ใกล้เคียง');
  panel.innerHTML = `
<header class="gp-head">
  <div class="gp-title"><strong>สถานที่ใกล้เคียง</strong><button type="button" id="emccPlacesClose" aria-label="ปิด Google Places"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>
  <div id="emccPlacesScope" class="gp-scope" role="status"></div>
  <div class="gp-scope-actions"><button type="button" id="emccPlacesPick"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>เลือกจุดบนแผนที่</button><button type="button" id="emccPlacesUseAnalysis" hidden>ใช้จุดวิเคราะห์</button></div>
</header>
<div class="gp-body">
  <div class="gp-source-switch"><button type="button" id="emccPlacesOsmMode" aria-pressed="true">ไม่ใช้คีย์ · OSM</button><button type="button" id="emccPlacesGoogleMode" aria-pressed="false">Google Maps (ใช้คีย์)</button></div>
  <p id="emccPlacesSourceNote" class="gp-source-note">OpenStreetMap · ไม่ต้องใช้คีย์ · ส่งออกรายงานได้ การค้นหาจะส่งพิกัดและประเภทที่เลือกไปยังบริการ Overpass ภายนอก</p>
  <div id="emccPlacesAuth" hidden>
    <div class="gp-form-row"><div><label for="emccPlacesKey">คีย์ Google Maps</label><input id="emccPlacesKey" type="password" autocomplete="off" spellcheck="false" placeholder="วางคีย์ที่นี่"></div><button type="button" id="emccPlacesConnect">เชื่อมต่อ</button></div>
    <div class="gp-muted gp-hint">ใช้คีย์ที่หน่วยงานอนุญาต หรือเปิด <a href="https://developers.google.com/maps/demo-key" target="_blank" rel="noopener noreferrer">หน้าสร้าง Demo Key ของ Google</a> แล้วคัดลอกคีย์มาวาง ช่องนี้ไม่บันทึกคีย์ · Demo Key มีโควตาและไม่ใช่คีย์สำหรับงานจริง</div>
  </div>
  <div id="emccPlacesControls">
    <label id="emccPlacesTypeLabel">ประเภทสถานที่ (เลือกได้หลายประเภท)</label>
    <div id="emccPlacesType" class="gp-types" role="group" aria-labelledby="emccPlacesTypeLabel"><label><input type="checkbox" value="hospital" checked>โรงพยาบาล</label><label><input type="checkbox" value="school">โรงเรียน</label><label><input type="checkbox" value="buddhist_temple">วัด</label><label><input type="checkbox" value="police">สถานีตำรวจ</label><label><input type="checkbox" value="fire_station">สถานีดับเพลิง</label><label><input type="checkbox" value="store">ร้านค้า</label><label><input type="checkbox" value="tourist_attraction">สถานที่สำคัญ</label></div>
    <div class="gp-actions"><button type="button" id="emccPlacesSearchBtn">ค้นหาบนแผนที่</button><button type="button" id="emccPlacesClear">ล้างหมุด</button></div>
    <div class="gp-source-key"><span id="emccPlacesSourceDot" class="gp-source-dot" aria-hidden="true">O</span><span id="emccPlacesSourceLabel">หมุด OpenStreetMap</span></div>
    <div class="gp-actions"><button type="button" id="emccPlacesGoogleLinks">เปิด Google Maps</button><button type="button" id="emccPlacesCopy">คัดลอกลิงก์ Google Maps</button></div>
    <div id="emccPlacesLinks" class="gp-linklist" hidden></div>
  </div>
  <div id="emccPlacesStatus" role="status" aria-live="polite"></div>
  <div id="emccPlacesList"></div>
  <div id="emccPlaceDetail" hidden>
    <button type="button" id="emccPlacesBack">‹ กลับไปรายการ</button>
    <div class="gp-contact-bar"><div><strong class="gp-contact-title">ติดต่อและเดินทาง</strong><span class="gp-muted">แตะเบอร์ในรายละเอียดเพื่อโทร</span></div><a class="gp-directions" id="emccPlacesDirections" target="_blank" rel="noopener noreferrer" hidden><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 3-7.6 18-2.6-7.8L3 10.6 21 3Z"/></svg>นำทาง</a></div>
    <div id="emccPlacesDetailStatus" class="gp-muted" role="status"></div><div id="emccPlacesDetailWidget"></div>
    <p class="gp-muted gp-detail-note">ถ้าไม่มีเบอร์แสดง ให้ตรวจสอบกับหน่วยงานโดยตรง เวลาทำการไม่ใช่การยืนยันว่าพร้อมรับเหตุฉุกเฉิน</p>
    <div id="emccPlacesCoords" class="gp-muted"></div>
  </div>
</div>
<footer class="gp-foot">หมุดยังแสดงเมื่อปิดแผง · ล้างหมุดเมื่อต้องการ · แยกจากทะเบียน กนอ.</footer>`;
  document.body.append(panel); // Portal above both map and data stacking contexts.
  const $=id=>panel.querySelector('#'+id);
  const status=t=>{$('emccPlacesStatus').textContent=t;};
  let ready=false, loading=false, run=0, layer=null, activeMap=null, selectedMarker=null, timer=null,mode='osm',layerMode='',osmRecords=[],osmController=null,osmCache=new Map(),lastOsmRequest=0;
  const attribution='<span class="emcc-google-attribution">Google Maps — Places UI Kit</span>';
  const referencePins=/\/(?:dss-riskmap|emergency-analysis-v2)\.html$/i.test(location.pathname)&&new URLSearchParams(location.search).get('maponly')!=='contour';
  if(referencePins)document.documentElement.dataset.emccReferencePinPalette='true';
  const googlePinColor=referencePins?'#9488D1':'#563487';
  const paneName='googlePlacesResults',osmPane='emccOsmPlacesResults',osmColor=referencePins?'#7AC3C0':'#14786F',osmAttribution='สถานที่เพิ่มเติม © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>';
  let localPoint=null,localMarker=null,pickMap=null,pickHandler=null,pickCursor='';
  const dashboardScope=()=>window.emccRiskPlacesScope?.()||null;
  const scope=()=>{
    if(!localPoint)return dashboardScope();
    const km=Number(document.getElementById('riskSearchRadius')?.value||5);
    if(!Number.isFinite(km)||km<.1||km>50)return null;
    return {center:{lat:localPoint.lat,lng:localPoint.lng},km,label:'จุดค้นหาบนแผนที่ '+localPoint.lat.toFixed(5)+', '+localPoint.lng.toFixed(5)};
  };
  function stopPick(){
    if(pickMap&&pickHandler){pickMap.off('click',pickHandler);pickMap.getContainer().style.cursor=pickCursor;}
    pickMap=null;pickHandler=null;delete panel.dataset.picking;
    $('emccPlacesPick').innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>เลือกจุดบนแผนที่';
  }
  function clearLocalPoint(){localMarker?.remove();localMarker=null;localPoint=null;}
  function beginPick(){
    if(pickHandler){stopPick();refreshScope();return;}
    const m=window.emccRiskPlacesMap?.();
    if(!m||!window.L){status('แผนที่กำลังโหลด กรุณารอสักครู่แล้วเลือกจุดอีกครั้ง');return;}
    pickMap=m;pickCursor=m.getContainer().style.cursor;
    panel.dataset.picking='true';m.getContainer().style.cursor='crosshair';
    $('emccPlacesPick').textContent='ยกเลิกการเลือกจุด';
    status('คลิกตำแหน่งบนแผนที่ที่ต้องการค้นหาสถานที่ใกล้เคียง');
    pickHandler=e=>{
      const lat=e?.latlng?.lat,lng=e?.latlng?.lng;
      if(!Number.isFinite(lat)||!Number.isFinite(lng))return;
      stopPick();clearLocalPoint();localPoint={lat,lng};
      const pane=m.getPane(paneName)||m.createPane(paneName);pane.style.zIndex='640';
      localMarker=L.circleMarker([lat,lng],{pane:paneName,radius:8,color:referencePins?'#913008':'#A13E12',weight:2,fillColor:referencePins?'#DF5F10':'#F47D25',fillOpacity:.85,interactive:false}).addTo(m);
      refreshScope();status('เลือกประเภทสถานที่ แล้วกดค้นหา');
      $('emccPlacesType').querySelector('input')?.focus({preventScroll:true});
    };
    m.on('click',pickHandler);
    if(window.matchMedia('(max-width:760px)').matches)m.getContainer().scrollIntoView({block:'center',behavior:'smooth'});
  }
  $('emccPlacesPick').addEventListener('click',beginPick);
  $('emccPlacesUseAnalysis').addEventListener('click',()=>{stopPick();clearLocalPoint();refreshScope();});
  const scopeKey=s=>s?[Number(s.center.lat).toFixed(6),Number(s.center.lng).toFixed(6),s.km].join('|'):'';
  let visibleScope='',trigger=null;
  function refreshScope(){
    const s=scope(),key=scopeKey(s);
    if(key!==visibleScope){visibleScope=key;clearResults();status(s?'เลือกประเภทแล้วกดค้นหา':'');}
    $('emccPlacesScope').textContent=s?s.label+' · รัศมี '+s.km+' กม.':localPoint?'รัศมีต้องอยู่ระหว่าง 0.1–50 กม.':'เลือกจุดบนแผนที่ หรือใช้จุดวิเคราะห์ของ Dashboard';
    $('emccPlacesUseAnalysis').hidden=!localPoint||!dashboardScope();
    $('emccPlacesSearchBtn').setAttribute('aria-label',s?'ค้นหาในรัศมี '+s.km+' กม.':'ค้นหาในรัศมีที่เลือก');
    updateActions(s);return s;
  }
  function clearWhenScopeChanges(){queueMicrotask(()=>refreshScope());}
  window.addEventListener('risk-radius-scope',clearWhenScopeChanges);
  document.getElementById('riskSearchRadius')?.addEventListener('change',clearWhenScopeChanges);
  function clearLayer(){
    if(layer){layer.remove();layer=null;}
    if(activeMap?.attributionControl){activeMap.attributionControl.removeAttribution(attribution);activeMap.attributionControl.removeAttribution(osmAttribution);}
    activeMap=null;selectedMarker=null;layerMode='';osmRecords=[];
  }
  function clearResults(){
    ++run;clearTimeout(timer);timer=null;osmController?.abort();osmController=null;clearLayer();
    $('emccPlacesLinks').hidden=true;$('emccPlacesList').replaceChildren();$('emccPlacesList').hidden=false;$('emccPlacesDetailWidget').replaceChildren();$('emccPlaceDetail').hidden=true;
    updateActions(scope());
  }
  function toggle(open){
    panel.hidden=!open;button.setAttribute('aria-expanded',String(open));
    const tool=coverage.querySelector('[data-quick-tool="places"]');
    if(tool){tool.setAttribute('aria-expanded',String(open));tool.setAttribute('aria-controls',panel.id);}
    if(!open){stopPick();$('emccPlacesKey').value='';trigger?.focus();}
    else{trigger=tool||button;refreshScope();$('emccPlacesType').querySelector('input')?.focus({preventScroll:true});}
  }
  button.addEventListener('click',()=>toggle(panel.hidden));
  $('emccPlacesClose').addEventListener('click',()=>toggle(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.stopPropagation();if(pickHandler){stopPick();refreshScope();status('ยกเลิกการเลือกจุด');}else toggle(false);}},true);
  const coords=p=>{const l=p?.location;if(!l)return null;const lat=typeof l.lat==='function'?l.lat():l.lat,lng=typeof l.lng==='function'?l.lng():l.lng;return Number.isFinite(lat)&&Number.isFinite(lng)?[lat,lng]:null;};
  async function connect(){
    if(ready||loading)return;
    const key=$('emccPlacesKey').value.trim();
    if(!key){status('กรุณาวางคีย์ Google Maps ที่ได้รับอนุญาต หรือค้นหาแบบไม่ใช้คีย์');return;}
    loading=true;$('emccPlacesConnect').disabled=true;status('กำลังเชื่อมต่อ Google Maps...');
    try{
      if(!window.google?.maps?.importLibrary){
        await new Promise((resolve,reject)=>{
          const script=document.createElement('script');
          const cb='emccPlacesReady'+Date.now();
          let ended=false;
          const finish=err=>{if(ended)return;ended=true;clearTimeout(t);delete window[cb];if(err){script.remove();reject(err);}else resolve();};
          const t=setTimeout(()=>finish(new Error('หมดเวลารอ Google Maps')),20000);
          window[cb]=()=>finish();
          window.gm_authFailure=()=>{status('Google ไม่อนุญาตคีย์นี้ — ตรวจสอบ Demo Key และข้อจำกัดเว็บไซต์ แล้วโหลดหน้าใหม่');finish(new Error('การยืนยันคีย์ไม่สำเร็จ'));};
          const params=new URLSearchParams({key,v:'weekly',loading:'async',language:'th',region:'TH',callback:cb});
          script.src='https://maps.googleapis.com/maps/api/js?'+params.toString();script.async=true;script.onerror=()=>finish(new Error('โหลด Google Maps ไม่สำเร็จ'));
          document.head.append(script);
        });
      }
      await window.google.maps.importLibrary('places');
      ready=true;$('emccPlacesKey').value='';$('emccPlacesAuth').hidden=true;const currentScope=refreshScope();status(currentScope?'เชื่อมต่อแล้ว เลือกประเภทสถานที่แล้วกดค้นหา':'เชื่อมต่อแล้ว เลือกจุดบนแผนที่ก่อนค้นหา');
    }catch(e){status('เชื่อมต่อไม่สำเร็จ: '+(e?.message||'โปรดตรวจสอบคีย์และโหลดหน้าใหม่'));}
    finally{loading=false;$('emccPlacesConnect').disabled=false;}
  }
  $('emccPlacesConnect').addEventListener('click',connect);
  $('emccPlacesKey').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();connect();}});
  function highlight(marker){
    selectedMarker?.setZIndexOffset(0);
    selectedMarker?.getElement()?.classList.remove('emcc-google-selected');
    selectedMarker=marker||null;
    selectedMarker?.setZIndexOffset(1000);
    selectedMarker?.getElement()?.classList.add('emcc-google-selected');
  }
  $('emccPlacesBack').addEventListener('click',()=>{
    $('emccPlaceDetail').hidden=true;$('emccPlacesDetailWidget').replaceChildren();$('emccPlacesList').hidden=false;highlight(null);$('emccPlacesSearchBtn').focus();
  });
  function directionsUrl(place, point){
    if(!point||point.length!==2)return '';
    const params=new URLSearchParams({api:'1',destination:point.join(',')});
    if(typeof place?.id==='string'&&place.id.trim())params.set('destination_place_id',place.id.trim());
    return 'https://www.google.com/maps/dir/?'+params.toString();
  }
  function showDetail(place, marker){
    if(!place)return;if(panel.hidden)toggle(true);
    const xy=coords(place);
    const box=$('emccPlaceDetail');box.hidden=false;$('emccPlacesList').hidden=true;
    $('emccPlacesCoords').textContent=xy?'พิกัด Google Maps: '+xy.map(x=>x.toFixed(6)).join(', '):'ไม่พบพิกัด';
    const directions=$('emccPlacesDirections'),url=directionsUrl(place,xy);
    directions.hidden=!url;if(url)directions.href=url;else directions.removeAttribute('href');
    const widget=document.createElement('gmp-place-details'),detailStatus=$('emccPlacesDetailStatus');
    detailStatus.textContent='กำลังโหลดเบอร์และรายละเอียด…';
    const sameDetail=()=>!box.hidden&&$('emccPlacesDetailWidget').firstElementChild===widget;
    widget.addEventListener('gmp-load',()=>{if(sameDetail())detailStatus.textContent='';});
    widget.addEventListener('gmp-error',()=>{if(sameDetail())detailStatus.textContent='โหลดรายละเอียดจาก Google Maps ไม่สำเร็จ';});
    widget.innerHTML='<gmp-place-details-place-request></gmp-place-details-place-request><gmp-place-name></gmp-place-name><gmp-place-phone-number></gmp-place-phone-number><gmp-place-address></gmp-place-address><gmp-place-opening-hours></gmp-place-opening-hours><gmp-place-attribution light-scheme-color="black" dark-scheme-color="white"></gmp-place-attribution>';
    widget.querySelector('gmp-place-details-place-request').place=place;
    $('emccPlacesDetailWidget').replaceChildren(widget);
    highlight(marker);
    if(xy&&activeMap)activeMap.panTo(xy);
    $('emccPlacesBack').focus({preventScroll:true});$('emccPlacesBack').scrollIntoView({block:'nearest'});
  }
  function searchGoogle(){
    if(!ready||panel.hidden)return;
    const s=refreshScope();if(!s){status('เลือกจุดบนแผนที่ก่อนค้นหา');return;}
    clearResults();const token=run,requestedScope=scopeKey(s);
    const chosen=selectedTypes();if(!chosen.length){status('เลือกอย่างน้อย 1 ประเภท');return;}
    const searchWidget=document.createElement('gmp-place-search');searchWidget.setAttribute('selectable','');
    searchWidget.innerHTML='<gmp-place-nearby-search-request max-result-count="20"></gmp-place-nearby-search-request><template slot="details-item"><gmp-place-name></gmp-place-name><gmp-place-address></gmp-place-address></template><gmp-place-attribution light-scheme-color="black" dark-scheme-color="white"></gmp-place-attribution>';
    const request=searchWidget.querySelector('gmp-place-nearby-search-request');
    request.locationRestriction={center:s.center,radius:s.km*1000};request.includedTypes=chosen;
    const markers=new Map();
    $('emccPlacesSearchBtn').disabled=true;status('กำลังค้นหาข้อมูลจาก Google Maps...');
    const fail=()=>{if(token!==run)return;clearTimeout(timer);timer=null;updateActions(scope());status('ไม่สามารถดึงผลค้นหาได้ ตรวจสอบ Demo Key โควตา และการเปิด Places UI Kit');};
    searchWidget.addEventListener('gmp-error',fail);
    searchWidget.addEventListener('gmp-select',event=>{if(token===run)showDetail(event.place,markers.get(event.place?.id));});
    searchWidget.addEventListener('gmp-load',()=>{
      if(token!==run||requestedScope!==scopeKey(scope()))return;
      clearTimeout(timer);timer=null;clearLayer();markers.clear();
      const places=Array.from(searchWidget.places||[]);const m=window.emccRiskPlacesMap?.();
      if(m&&window.L){
        activeMap=m;layerMode='google';layer=L.layerGroup().addTo(m);m.attributionControl?.addAttribution(attribution);
        const pane=m.getPane(paneName)||m.createPane(paneName);pane.style.zIndex='640';
        for(const place of places){
          const xy=coords(place);if(!xy||!place.id||markers.has(place.id))continue;
          const icon=L.divIcon({className:'emcc-google-point',html:'<span class="emcc-google-pin" aria-hidden="true">G</span>',iconSize:[25,25],iconAnchor:[12,12]});
          const marker=L.marker(xy,{pane:paneName,icon,title:'Google Maps · ดูรายละเอียดสถานที่',alt:'Google Maps · ดูรายละเอียดสถานที่'}).addTo(layer);
          marker.bindTooltip('Google Maps · ดูรายละเอียด');
          marker.on('click',()=>showDetail(place,marker));markers.set(place.id,marker);
        }
        if(!markers.size)clearLayer();
      }
      updateActions(scope());status('พบ '+places.length+' รายการ'+(markers.size?' · หมุด Google Maps '+markers.size+' จุด':'')+(places.length===20?' · จำกัด 20 จุดรวมทุกประเภท':'')+(m?'':' · แผนที่เดิมยังไม่พร้อม'));
    });
    timer=setTimeout(fail,25000);updateActions(scope());
    $('emccPlacesList').replaceChildren(searchWidget);
  }

  const types={hospital:{label:'โรงพยาบาล',tags:['["amenity"="hospital"]','["healthcare"="hospital"]']},school:{label:'โรงเรียน',tags:['["amenity"="school"]']},buddhist_temple:{label:'วัด',tags:['["amenity"="place_of_worship"]["religion"="buddhist"]','["building"="temple"]["religion"="buddhist"]']},police:{label:'สถานีตำรวจ',tags:['["amenity"="police"]']},fire_station:{label:'สถานีดับเพลิง',tags:['["amenity"="fire_station"]']},store:{label:'ร้านค้า',tags:['["shop"]["shop"!="vacant"]']},tourist_attraction:{label:'สถานที่สำคัญ / จุดท่องเที่ยว',tags:['["tourism"~"^(attraction|museum|viewpoint|gallery)$"]','["historic"~"^(monument|memorial|castle|archaeological_site)$"]']}};
  const selectedTypes=()=>Array.from($('emccPlacesType').querySelectorAll('input:checked'),el=>el.value).filter(k=>types[k]);
  function updateActions(s){
    const n=selectedTypes().length,searchButton=$('emccPlacesSearchBtn');
    searchButton.disabled=!s||!n||(mode==='google'&&!ready)||!!osmController||!!timer;
    $('emccPlacesGoogleLinks').disabled=$('emccPlacesCopy').disabled=!s||!n;
    $('emccPlacesClear').disabled=!layer&&!osmController&&!timer;
  }
  function switchMode(value){
    if(mode===value)return;mode=value;clearResults();$('emccPlacesAuth').hidden=mode!=='google'||ready;
    $('emccPlacesOsmMode').setAttribute('aria-pressed',String(mode==='osm'));$('emccPlacesGoogleMode').setAttribute('aria-pressed',String(mode==='google'));
    $('emccPlacesSourceDot').textContent=mode==='osm'?'O':'G';$('emccPlacesSourceLabel').textContent=mode==='osm'?'หมุด OpenStreetMap':'หมุด Google Maps';
    $('emccPlacesSourceNote').textContent=mode==='osm'?'OpenStreetMap · ไม่ต้องใช้คีย์ · ส่งออกรายงานได้ การค้นหาจะส่งพิกัดและประเภทที่เลือกไปยังบริการ Overpass ภายนอก':'Google Maps · ใช้คีย์ที่ได้รับอนุญาต แสดงผลสดเท่านั้น ไม่ส่งออก PNG';
    status(mode==='google'&&!ready?'วางคีย์ หรือเปิด Google Maps โดยไม่ต้องใช้คีย์ได้ด้านล่าง':'เลือกประเภทแล้วกดค้นหา');refreshScope();
  }
  function links(){
    const s=scope();if(!s)return [];
    return selectedTypes().map(k=>({label:types[k].label,url:'https://www.google.com/maps/search/?'+new URLSearchParams({api:'1',query:types[k].label+' ใกล้ '+s.center.lat.toFixed(6)+','+s.center.lng.toFixed(6)}).toString()}));
  }
  function drawLinks(){
    const list=$('emccPlacesLinks');list.replaceChildren();
    for(const item of links()){const a=document.createElement('a');a.href=item.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='เปิด Google Maps · '+item.label;list.append(a);}
    list.hidden=false;
  }
  async function copyLinks(){
    const all=links();if(!all.length)return;const value=all.map(x=>x.label+'\n'+x.url).join('\n\n');
    try{await navigator.clipboard.writeText(value);status('คัดลอกลิงก์ '+all.length+' ประเภทแล้ว พร้อมวางใน LINE');}
    catch(e){drawLinks();const input=document.createElement('textarea');input.value=value;input.readOnly=true;input.rows=4;input.style.cssText='width:100%;font:inherit';$('emccPlacesLinks').append(input);input.select();status('เลือกและคัดลอกลิงก์จากช่องด้านล่าง');}
  }
  function matchType(t,k){
    if(k==='hospital')return t.amenity==='hospital'||t.healthcare==='hospital';
    if(k==='school')return t.amenity==='school';
    if(k==='buddhist_temple')return (t.amenity==='place_of_worship'||t.building==='temple')&&t.religion==='buddhist';
    if(k==='police')return t.amenity==='police';
    if(k==='fire_station')return t.amenity==='fire_station';
    if(k==='store')return !!t.shop&&t.shop!=='vacant';
    return /^(attraction|museum|viewpoint|gallery)$/.test(t.tourism||'')||/^(monument|memorial|castle|archaeological_site)$/.test(t.historic||'');
  }
  function buildOsmQuery(s,chosen){
    const center=s.center,r=Math.round(s.km*1000),part='(around:'+r+','+center.lat.toFixed(6)+','+center.lng.toFixed(6)+')';
    return '[out:json][timeout:20];('+chosen.flatMap(k=>types[k].tags.map(tag=>'nwr'+part+tag+';')).join('')+');out center 2000;';
  }
  async function requestOsm(s,chosen,controller){
    const query=buildOsmQuery(s,chosen),cache=osmCache.get(query);
    if(cache&&Date.now()-cache.time<180000)return cache.value;
    const gap=Date.now()-lastOsmRequest;if(gap<2000)throw Error('กรุณารอสักครู่ก่อนค้นหาใหม่');
    lastOsmRequest=Date.now();
    const response=await fetch('https://overpass.private.coffee/api/interpreter?'+new URLSearchParams({data:query}),{signal:controller.signal,cache:'no-store'});
    if(!response.ok)throw Error('OpenStreetMap ตอบกลับ '+response.status);
    const data=await response.json();if(!Array.isArray(data.elements)||data.remark)throw Error('ต้นทางส่งข้อมูลไม่สมบูรณ์ กรุณาลองใหม่');
    osmCache.set(query,{time:Date.now(),value:data});while(osmCache.size>6)osmCache.delete(osmCache.keys().next().value);return data;
  }
  function normalizeOsm(data,s,chosen,m){
    const seen=new Set(),rows=[];
    for(const element of data.elements){
      const lat=element.lat??element.center?.lat,lng=element.lon??element.center?.lon,tag=element.tags||{},id=element.type+'/'+element.id;
      if(!/^(node|way|relation)\/\d+$/.test(id)||seen.has(id)||!Number.isFinite(lat)||!Number.isFinite(lng)||Math.abs(lat)>90||Math.abs(lng)>180)continue;
      const categories=chosen.filter(k=>matchType(tag,k));if(!categories.length)continue;
      const d=m.distance([s.center.lat,s.center.lng],[lat,lng]);if(d>s.km*1000)continue;
      seen.add(id);rows.push({id,lat,lng,name:tag['name:th']||tag.name||tag['name:en']||'ไม่ระบุชื่อ',categories,distance:d,phone:tag['contact:phone']||tag.phone||'',address:[tag['addr:housenumber'],tag['addr:street'],tag['addr:subdistrict'],tag['addr:district'],tag['addr:province']].filter(Boolean).join(' ')});
    }
    rows.sort((a,b)=>a.distance-b.distance||a.id.localeCompare(b.id));
    // Prevent a dense selected type from taking all slots. Record cap is announced.
    const picked=new Map();for(const k of chosen)for(const row of rows.filter(x=>x.categories.includes(k)).slice(0,60))picked.set(row.id,row);
    return {rows:[...picked.values()].sort((a,b)=>a.distance-b.distance),total:rows.length,capped:data.elements.length>=2000||picked.size<rows.length};
  }
  const txt=(tag,value)=>{const n=document.createElement(tag);n.textContent=value;return n;};
  function osmPopup(r){
    const p=document.createElement('div');p.append(txt('strong',r.name),txt('p',r.categories.map(k=>types[k].label).join(' · ')),txt('p','ระยะ '+(r.distance/1000).toFixed(2)+' กม.'));
    if(r.address)p.append(txt('p',r.address));if(r.phone)p.append(txt('p','โทร '+r.phone));
    const a=txt('a','เปิดแหล่งข้อมูล OpenStreetMap');a.href='https://www.openstreetmap.org/'+r.id;a.target='_blank';a.rel='noopener noreferrer';p.append(a,txt('small','ข้อมูล © OpenStreetMap contributors · พิกัดอาคาร/พื้นที่อาจเป็นจุดกึ่งกลาง'));
    return p;
  }
  function paintOsm(result,m){
    activeMap=m;layerMode='osm';osmRecords=result.rows;
    const pane=m.getPane(osmPane)||m.createPane(osmPane);pane.style.zIndex='635';layer=L.layerGroup().addTo(m);
    const markers=new Map();for(const r of osmRecords){
      const icon=L.divIcon({className:'emcc-osm-place',html:'<span aria-hidden="true" style="display:block;width:13px;height:13px;border:2px solid white;background:'+osmColor+';border-radius:50%;box-shadow:0 0 0 1px '+osmColor+'"></span>',iconSize:[13,13],iconAnchor:[6.5,6.5]});
      const marker=L.marker([r.lat,r.lng],{pane:osmPane,icon,title:r.name,alt:r.name}).addTo(layer).bindPopup(()=>osmPopup(r));markers.set(r.id,marker);
    }
    if(osmRecords.length)m.attributionControl?.addAttribution(osmAttribution);
    const listing=$('emccPlacesList');listing.replaceChildren();
    for(const row of osmRecords){
      const el=txt('div','');el.className='gp-osm-row';const b=txt('button',row.name);b.type='button';b.onclick=()=>{m.setView([row.lat,row.lng],Math.max(m.getZoom(),16),{animate:false});markers.get(row.id)?.openPopup();};el.append(b,txt('small',row.categories.map(k=>types[k].label).join(' · ')+' · '+(row.distance/1000).toFixed(2)+' กม.'));if(row.address)el.append(txt('small',row.address));if(row.phone){const phone=txt('a','โทร '+row.phone);phone.href='tel:'+row.phone.replace(/[^+\d]/g,'');el.append(phone);}const link=txt('a','เปิดตำแหน่งใน Google Maps ↗');link.href='https://www.google.com/maps/search/?'+new URLSearchParams({api:'1',query:row.lat+','+row.lng});link.target='_blank';link.rel='noopener noreferrer';el.append(link);listing.append(el);
    }
    status('พบ '+osmRecords.length.toLocaleString('th-TH')+' จุด'+(result.capped?' · จำกัดผลลัพธ์สูงสุด 60 จุดต่อประเภท / 2,000 รายการต้นทาง':'')+' · OpenStreetMap');
  }
  async function searchOsm(){
    const s=refreshScope(),chosen=selectedTypes(),m=window.emccRiskPlacesMap?.();if(!s||!chosen.length||!m)return;
    if(s.km>10){status('ค้นหา OSM ได้สูงสุด 10 กม. ต่อครั้ง กรุณาลดรัศมีเพื่อให้ต้นทางตอบกลับได้เสถียร');return;}
    if(!window.confirm('ส่งพิกัดและประเภทที่เลือกไปยัง Overpass (OpenStreetMap) เพื่อค้นหาสถานที่ใกล้เคียงหรือไม่? ไม่ควรส่งพิกัดเหตุการณ์ที่เป็นความลับ'))return;
    clearResults();const token=run,requestedScope=scopeKey(s),controller=new AbortController();osmController=controller;
    status('กำลังค้นหาจาก OpenStreetMap…');updateActions(s);const deadline=setTimeout(()=>controller.abort(),26000);
    try{
      const data=await requestOsm(s,chosen,controller);if(token!==run||requestedScope!==scopeKey(scope()))return;
      const result=normalizeOsm(data,s,chosen,m);paintOsm(result,m);
    }catch(e){if(token===run)status('ค้นหาไม่สำเร็จ · '+(e.name==='AbortError'?'ต้นทางใช้เวลานาน กรุณาลองใหม่':e.message||'ลองใหม่อีกครั้ง'));}finally{clearTimeout(deadline);if(osmController===controller)osmController=null;if(token===run)updateActions(scope());}
  }
  $('emccPlacesOsmMode').onclick=()=>switchMode('osm');$('emccPlacesGoogleMode').onclick=()=>switchMode('google');
  $('emccPlacesSearchBtn').onclick=()=>mode==='osm'?searchOsm():searchGoogle();
  $('emccPlacesClear').onclick=()=>{clearResults();status('ล้างหมุดแล้ว');};
  $('emccPlacesType').addEventListener('change',()=>{updateActions(scope());$('emccPlacesLinks').hidden=true;status('เลือกประเภทแล้ว · กดค้นหาเพื่ออัปเดตหมุด');});
  $('emccPlacesGoogleLinks').onclick=drawLinks;$('emccPlacesCopy').onclick=copyLinks;
  // Exports deliberately include only OSM POIs, never Google Places content.
  
  window.emccNearbyDrawReport=(ctx,m,scale,w,h)=>{
    if(layerMode!=='osm'||m!==activeMap||!layer||!m.hasLayer(layer))return [];
    const visible=osmRecords.map(r=>m.latLngToContainerPoint([r.lat,r.lng])).filter(p=>p.x>=0&&p.y>=0&&p.x<=w&&p.y<=h);
    if(!visible.length)return [];
    ctx.save();ctx.setTransform(scale,0,0,scale,0,0);
    for(const p of visible){ctx.beginPath();ctx.arc(p.x,p.y,5.5,0,Math.PI*2);ctx.fillStyle=osmColor;ctx.fill();ctx.strokeStyle='#FFFFFF';ctx.lineWidth=1.4;ctx.stroke();}
    ctx.font='11px Sarabun, sans-serif';const label='© OpenStreetMap contributors · สถานที่เพิ่มเติม',tw=ctx.measureText(label).width;
    ctx.fillStyle='rgba(255,255,255,.95)';ctx.fillRect(w-tw-12,h-19,tw+12,19);ctx.fillStyle='#1D1918';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(label,w-tw-6,h-9);
    ctx.restore();return [{label:'สถานที่เพิ่มเติม (OpenStreetMap)',type:'village',color:osmColor,threshold:0}];
  };
  window.emccNearbyAppendLegend=panel=>{
    if(!layerMode||!layer||!activeMap?.hasLayer(layer))return;
    const row=txt('div','');row.className='risk-tool-legend-row';const dot=txt('span',layerMode==='google'?'G':'');dot.style.cssText='display:inline-grid;place-items:center;width:14px;height:14px;border-radius:50%;border:1px solid white;background:'+(layerMode==='google'?googlePinColor:osmColor)+';color:'+(referencePins?'#151515':'white')+';font-size:9px;flex:none';row.append(dot,txt('span',layerMode==='google'?'สถานที่ Google Maps (สดเท่านั้น)':'สถานที่เพิ่มเติม (OpenStreetMap)'));panel.append(row);
  };
  refreshScope();

})();