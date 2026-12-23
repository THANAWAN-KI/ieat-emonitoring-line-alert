/* Google Places UI Kit: on-demand overlay for the active Risk Map area. Never persisted or exported. */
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
#map .emcc-google-attribution{display:block;font-weight:600}
@media(max-width:760px){#emccPlacesPanel{top:auto;bottom:8px;left:8px;right:8px;width:auto;max-height:52dvh;border-radius:14px}#emccPlacesPanel .gp-head,#emccPlacesPanel .gp-body,#emccPlacesPanel .gp-foot{padding-left:12px;padding-right:12px}#emccPlacesPanel .gp-title strong{font-size:16px}}
@media(max-width:359px){#emccPlacesPanel .gp-form-row{grid-template-columns:minmax(0,1fr)}}
`;
  document.head.append(style);
  const button = document.createElement('button');
  button.id='emccGooglePlacesBtn'; button.type='button'; button.textContent='Google Places'; button.setAttribute('aria-expanded','false'); button.setAttribute('aria-controls','emccPlacesPanel');
  header.insertBefore(button, document.getElementById('riskFullMap'));
  const panel=document.createElement('section');
  panel.id='emccPlacesPanel'; panel.hidden=true; panel.setAttribute('aria-label','ค้นหาสถานที่จาก Google Maps');
  panel.innerHTML = `
<header class="gp-head">
  <div class="gp-title"><strong>สถานที่ใกล้เคียง</strong><button type="button" id="emccPlacesClose" aria-label="ปิด Google Places"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>
  <div id="emccPlacesScope" class="gp-scope" role="status"></div>
  <div class="gp-scope-actions"><button type="button" id="emccPlacesPick"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>เลือกจุดบนแผนที่</button><button type="button" id="emccPlacesUseAnalysis" hidden>ใช้จุดวิเคราะห์</button></div>
</header>
<div class="gp-body">
  <div id="emccPlacesAuth">
    <div class="gp-form-row"><div><label for="emccPlacesKey">คีย์ Google Maps</label><input id="emccPlacesKey" type="password" autocomplete="off" spellcheck="false" placeholder="วางคีย์ที่นี่"></div><button type="button" id="emccPlacesConnect">เชื่อมต่อ</button></div>
    <div class="gp-muted gp-hint">ใช้เฉพาะหน้านี้ ไม่บันทึกคีย์ · <a href="https://developers.google.com/maps/demo-key" target="_blank" rel="noopener noreferrer">ขอคีย์ทดลองจาก Google</a></div>
  </div>
  <div id="emccPlacesControls" hidden>
    <div class="gp-form-row"><div><label for="emccPlacesType">ประเภทสถานที่</label><select id="emccPlacesType"><option value="hospital">โรงพยาบาล</option><option value="school">โรงเรียน</option><option value="buddhist_temple">วัด</option><option value="police">สถานีตำรวจ</option><option value="fire_station">สถานีดับเพลิง</option><option value="store">ร้านค้า</option><option value="tourist_attraction">สถานที่สำคัญ / จุดท่องเที่ยว</option></select></div><button type="button" id="emccPlacesSearchBtn">ค้นหา</button></div>
    <div class="gp-source-key"><span class="gp-source-dot" aria-hidden="true">G</span> หมุดจาก Google Maps</div>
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
<footer class="gp-foot">ค้นหาได้สูงสุด 20 รายการต่อครั้ง · ไม่นับรวมกับข้อมูล กนอ. หรือ PNG</footer>`;
  document.body.append(panel); // Portal above both map and data stacking contexts.
  const $=id=>panel.querySelector('#'+id);
  const status=t=>{$('emccPlacesStatus').textContent=t;};
  let ready=false, loading=false, run=0, layer=null, activeMap=null, selectedMarker=null, timer=null;
  const attribution='<span class="emcc-google-attribution">Google Maps — Places UI Kit</span>';
  const paneName='googlePlacesResults';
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
      localMarker=L.circleMarker([lat,lng],{pane:paneName,radius:8,color:'#A13E12',weight:2,fillColor:'#F47D25',fillOpacity:.85,interactive:false}).addTo(m);
      refreshScope();status(ready?'เลือกประเภทสถานที่ แล้วกดค้นหา':'เลือกจุดแล้ว กรุณาเชื่อมต่อ Google Maps');
      if(ready)$('emccPlacesType').focus({preventScroll:true});
    };
    m.on('click',pickHandler);
    if(window.matchMedia('(max-width:760px)').matches)m.getContainer().scrollIntoView({block:'center',behavior:'smooth'});
  }
  $('emccPlacesPick').addEventListener('click',beginPick);
  $('emccPlacesUseAnalysis').addEventListener('click',()=>{stopPick();clearLocalPoint();refreshScope();});
  const scopeKey=s=>s?[s.center.lat,s.center.lng,s.km,s.label].join('|'):'';
  let visibleScope='',trigger=null;
  function refreshScope(){
    const s=scope(),key=scopeKey(s);
    if(key!==visibleScope){visibleScope=key;clearResults();if(ready)status(s?'เลือกประเภทแล้วกดค้นหา':'');}
    $('emccPlacesScope').textContent=s?s.label+' · รัศมี '+s.km+' กม.':localPoint?'รัศมีต้องอยู่ระหว่าง 0.1–50 กม.':'เลือกจุดบนแผนที่ หรือใช้จุดวิเคราะห์ของ Dashboard';
    $('emccPlacesUseAnalysis').hidden=!localPoint||!dashboardScope();
    $('emccPlacesSearchBtn').setAttribute('aria-label',s?'ค้นหาในรัศมี '+s.km+' กม.':'ค้นหาในรัศมีที่เลือก');
    if(!s)$('emccPlacesSearchBtn').disabled=true;
    return s;
  }
  function clearWhenScopeChanges(){if(!panel.hidden)queueMicrotask(()=>{if(!panel.hidden)refreshScope();});}
  window.addEventListener('risk-radius-scope',clearWhenScopeChanges);
  document.getElementById('riskSearchRadius')?.addEventListener('change',clearWhenScopeChanges);
  function clearLayer(){
    if(layer){layer.remove();layer=null;}
    if(activeMap?.attributionControl)activeMap.attributionControl.removeAttribution(attribution);
    activeMap=null; selectedMarker=null;
  }
  function clearResults(){
    ++run;clearTimeout(timer);timer=null;clearLayer();
    $('emccPlacesList').replaceChildren();$('emccPlacesList').hidden=false;$('emccPlacesDetailWidget').replaceChildren();$('emccPlaceDetail').hidden=true;
    $('emccPlacesSearchBtn').disabled=!scope();
  }
  function toggle(open){
    panel.hidden=!open;button.setAttribute('aria-expanded',String(open));
    const tool=coverage.querySelector('[data-quick-tool="places"]');
    if(tool){tool.setAttribute('aria-expanded',String(open));tool.setAttribute('aria-controls',panel.id);}
    if(!open){stopPick();clearLocalPoint();clearResults();$('emccPlacesKey').value='';status('');trigger?.focus();}
    else{trigger=tool||button;refreshScope();if(ready)$('emccPlacesType').focus();else $('emccPlacesKey').focus();}
  }
  button.addEventListener('click',()=>toggle(panel.hidden));
  $('emccPlacesClose').addEventListener('click',()=>toggle(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.stopPropagation();if(pickHandler){stopPick();refreshScope();status('ยกเลิกการเลือกจุด');}else toggle(false);}},true);
  const coords=p=>{const l=p?.location;if(!l)return null;const lat=typeof l.lat==='function'?l.lat():l.lat,lng=typeof l.lng==='function'?l.lng():l.lng;return Number.isFinite(lat)&&Number.isFinite(lng)?[lat,lng]:null;};
  async function connect(){
    if(ready||loading)return;
    const key=$('emccPlacesKey').value.trim();
    if(!key){status('กรุณากรอกคีย์ Google Maps ก่อน');return;}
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
      ready=true;$('emccPlacesKey').value='';$('emccPlacesAuth').hidden=true;$('emccPlacesControls').hidden=false;const currentScope=refreshScope();status(currentScope?'เชื่อมต่อแล้ว เลือกประเภทสถานที่แล้วกดค้นหา':'เชื่อมต่อแล้ว เลือกจุดบนแผนที่ก่อนค้นหา');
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
    if(panel.hidden||!place)return;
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
  function search(){
    if(!ready||panel.hidden)return;
    const s=refreshScope();if(!s){status('เลือกจุดบนแผนที่ก่อนค้นหา');return;}
    clearResults();const token=run,requestedScope=scopeKey(s);
    const chosen=$('emccPlacesType').value;
    const searchWidget=document.createElement('gmp-place-search');searchWidget.setAttribute('selectable','');
    searchWidget.innerHTML='<gmp-place-nearby-search-request max-result-count="20"></gmp-place-nearby-search-request><template slot="details-item"><gmp-place-name></gmp-place-name><gmp-place-address></gmp-place-address></template><gmp-place-attribution light-scheme-color="black" dark-scheme-color="white"></gmp-place-attribution>';
    const request=searchWidget.querySelector('gmp-place-nearby-search-request');
    request.locationRestriction={center:s.center,radius:s.km*1000};request.includedTypes=[chosen];
    const markers=new Map();
    $('emccPlacesSearchBtn').disabled=true;status('กำลังค้นหาข้อมูลจาก Google Maps...');
    const fail=()=>{if(token!==run)return;clearTimeout(timer);$('emccPlacesSearchBtn').disabled=false;status('ไม่สามารถดึงผลค้นหาได้ ตรวจสอบ Demo Key โควตา และการเปิด Places UI Kit');};
    searchWidget.addEventListener('gmp-error',fail);
    searchWidget.addEventListener('gmp-select',event=>{if(token===run)showDetail(event.place,markers.get(event.place?.id));});
    searchWidget.addEventListener('gmp-load',()=>{
      if(token!==run||panel.hidden||requestedScope!==scopeKey(scope()))return;
      clearTimeout(timer);$('emccPlacesSearchBtn').disabled=false;clearLayer();markers.clear();
      const places=Array.from(searchWidget.places||[]);const m=window.emccRiskPlacesMap?.();
      if(m&&window.L){
        activeMap=m;layer=L.layerGroup().addTo(m);m.attributionControl?.addAttribution(attribution);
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
      status('พบ '+places.length+' รายการ'+(markers.size?' · หมุด Google Maps '+markers.size+' จุด':'')+(places.length===20?' · Google จำกัดผลลัพธ์ต่อครั้ง':'')+(m?'':' · แผนที่เดิมยังไม่พร้อม'));
    });
    timer=setTimeout(fail,25000);
    $('emccPlacesList').replaceChildren(searchWidget);
  }
  $('emccPlacesSearchBtn').addEventListener('click',search);
  $('emccPlacesType').addEventListener('change',()=>{if(ready){clearResults();const currentScope=refreshScope();status(currentScope?'กดค้นหาเพื่อโหลดประเภทที่เลือก':'เลือกจุดบนแผนที่ก่อนค้นหา');}});
})();