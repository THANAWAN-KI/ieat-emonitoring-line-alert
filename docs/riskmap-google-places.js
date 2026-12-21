/* Google Places UI Kit: on-demand overlay for the active Risk Map area. Never persisted or exported. */
(() => {
  'use strict';
  if (new URLSearchParams(location.search).get('maponly') === 'contour') return;
  const coverage = document.getElementById('coverageMap');
  const header = coverage?.querySelector('.risk-map-header');
  if (!header || document.getElementById('emccGooglePlacesBtn')) return;
  const style = document.createElement('style');
  style.textContent = '#emccGooglePlacesBtn{background:#FFFFFF!important;color:#292929!important;border:1px solid #292929!important;border-radius:5px!important;min-height:34px!important;padding:5px 10px!important;font-size:13px!important;white-space:nowrap}#emccPlacesPanel[hidden],#emccPlacesPanel [hidden]{display:none!important}#emccPlacesPanel{position:fixed;right:14px;top:90px;z-index:30005;width:min(385px,calc(100vw - 28px));max-height:calc(100dvh - 110px);overflow:auto;background:white;border:1px solid #BEBEBE;border-radius:8px;box-shadow:0 5px 18px #2A273329;padding:14px;color:#171717;font:400 14px/1.55 Sarabun,Tahoma,sans-serif;box-sizing:border-box}#emccPlacesPanel *{box-sizing:border-box}#emccPlacesPanel .gp-title{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px}#emccPlacesPanel .gp-title strong{font-size:16px;font-weight:500}#emccPlacesPanel label{display:block;margin:8px 0 3px}#emccPlacesPanel input,#emccPlacesPanel select{width:100%;height:38px;border:1px solid #B4A0F4;border-radius:5px;padding:6px 8px;background:#FFFFFF}#emccPlacesPanel button{border:1px solid #292929;background:#292929;color:#FFFFFF;border-radius:5px;min-height:36px;padding:6px 10px;margin:7px 0;font-weight:400}#emccPlacesPanel button:disabled{opacity:.55;cursor:not-allowed}#emccPlacesPanel .gp-title button{background:#FFFFFF;color:#171717;border-color:#D6D6D6;margin:0}#emccPlacesPanel .gp-muted{font-size:12px;color:#5F5F5F}#emccPlacesStatus{margin:8px 0;white-space:normal}#emccPlacesPanel gmp-place-search,#emccPlacesPanel gmp-place-details{display:block;width:100%;color-scheme:light}#emccPlaceDetail{border-top:1px solid #DEDEDE;padding-top:10px;margin-top:10px}#emccPlacesPanel a{color:#292929;text-decoration:underline}@media(max-width:760px){#emccGooglePlacesBtn{font-size:11px!important;padding:4px!important}#emccPlacesPanel{top:auto;bottom:8px;right:8px;width:calc(100vw - 16px);max-height:60dvh}}';
  style.textContent += '#map .emcc-google-pin{display:grid;place-items:center;width:25px;height:25px;border:2px solid #fff;border-radius:50%;background:#563487;color:#fff;box-shadow:0 1px 5px #0006;font:700 14px/1 Arial,sans-serif}#map .emcc-google-selected .emcc-google-pin{outline:2px solid #563487;outline-offset:2px}#map .emcc-google-attribution{display:block;font-weight:600}#emccPlacesPanel .gp-source-key{color:#563487;font-weight:600}@media(min-width:761px){#emccPlacesPanel{left:14px;right:auto}}';
  document.head.append(style);
  const button = document.createElement('button');
  button.id='emccGooglePlacesBtn'; button.type='button'; button.textContent='Google Places'; button.setAttribute('aria-expanded','false'); button.setAttribute('aria-controls','emccPlacesPanel');
  header.insertBefore(button, document.getElementById('riskFullMap'));
  const panel=document.createElement('section');
  panel.id='emccPlacesPanel'; panel.hidden=true; panel.setAttribute('aria-label','ค้นหาสถานที่จาก Google Maps');
  panel.innerHTML = '<div class="gp-title"><strong>สถานที่จาก Google Maps</strong><button type="button" id="emccPlacesClose" aria-label="ปิด">ปิด</button></div><div id="emccPlacesScope" role="status"></div><div class="gp-muted gp-source-key">หมุดสีม่วง G คือผลค้นหาจาก Google Maps</div><div id="emccPlacesAuth"><label for="emccPlacesKey">คีย์ Google Maps (ทดลองหรือของหน่วยงาน)</label><input id="emccPlacesKey" type="password" autocomplete="off" spellcheck="false" placeholder="วางคีย์ Google Maps ที่นี่"><button type="button" id="emccPlacesConnect">เชื่อมต่อ Google</button><div class="gp-muted">คีย์ใช้เฉพาะในหน้านี้ ไม่บันทึกใน GitHub หรือพื้นที่จัดเก็บของเบราว์เซอร์</div><a href="https://developers.google.com/maps/demo-key" target="_blank" rel="noopener noreferrer">ขอ Demo Key</a></div><div id="emccPlacesControls" hidden><label for="emccPlacesType">ประเภทสถานที่</label><select id="emccPlacesType"><option value="hospital">โรงพยาบาล</option><option value="school">โรงเรียน</option><option value="buddhist_temple">วัด</option><option value="police">สถานีตำรวจ</option><option value="fire_station">สถานีดับเพลิง</option><option value="store">ร้านค้า</option><option value="tourist_attraction">สถานที่สำคัญ / จุดท่องเที่ยว</option></select><button type="button" id="emccPlacesSearchBtn">ค้นหาในรัศมีที่เลือก</button><div class="gp-muted">สูงสุด 20 ผลลัพธ์ต่อครั้ง ไม่ใช่ข้อมูลทั้งหมดในพื้นที่</div></div><div id="emccPlacesStatus" role="status" aria-live="polite"></div><div id="emccPlacesList"></div><div id="emccPlaceDetail" hidden><div id="emccPlacesCoords" class="gp-muted"></div><div id="emccPlacesDetailWidget"></div></div><div class="gp-muted">ไม่รวมในยอด กนอ. หรือรายงาน PNG · ตรวจสอบกับหน่วยงานก่อนใช้ในเหตุฉุกเฉิน</div>';
  coverage.append(panel);
  const $=id=>panel.querySelector('#'+id);
  const status=t=>{$('emccPlacesStatus').textContent=t;};
  let ready=false, loading=false, run=0, layer=null, activeMap=null, selectedMarker=null, timer=null;
  const attribution='<span class="emcc-google-attribution">Google Maps — Places UI Kit</span>';
  const paneName='googlePlacesResults';
  const scope=()=>window.emccRiskPlacesScope?.()||null;
  const scopeKey=s=>s?[s.center.lat,s.center.lng,s.km,s.label].join('|'):'';
  let visibleScope='',trigger=null;
  function refreshScope(){
    const s=scope(),key=scopeKey(s);
    if(key!==visibleScope){visibleScope=key;clearResults();if(ready)status(s?'เลือกประเภทแล้วกดค้นหา':'');}
    $('emccPlacesScope').textContent=s?s.label+' · รัศมี '+s.km+' กม.':'เลือกนิคมฯ หรือกำหนดจุดวิเคราะห์บนแผนที่ก่อน';
    $('emccPlacesSearchBtn').textContent=s?'ค้นหาในรัศมี '+s.km+' กม.':'ค้นหาในรัศมีที่เลือก';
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
    $('emccPlacesList').replaceChildren();$('emccPlacesDetailWidget').replaceChildren();$('emccPlaceDetail').hidden=true;
    $('emccPlacesSearchBtn').disabled=!scope();
  }
  function toggle(open){
    panel.hidden=!open;button.setAttribute('aria-expanded',String(open));
    const tool=coverage.querySelector('[data-quick-tool="places"]');
    if(tool){tool.setAttribute('aria-expanded',String(open));tool.setAttribute('aria-controls',panel.id);}
    if(!open){clearResults();$('emccPlacesKey').value='';status('');trigger?.focus();}
    else{trigger=tool||button;refreshScope();if(ready)$('emccPlacesType').focus();else $('emccPlacesKey').focus();}
  }
  button.addEventListener('click',()=>toggle(panel.hidden));
  $('emccPlacesClose').addEventListener('click',()=>toggle(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.stopPropagation();toggle(false);}},true);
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
      ready=true;$('emccPlacesKey').value='';$('emccPlacesAuth').hidden=true;$('emccPlacesControls').hidden=false;refreshScope();status('เชื่อมต่อแล้ว เลือกประเภทสถานที่แล้วกดค้นหา');
    }catch(e){status('เชื่อมต่อไม่สำเร็จ: '+(e?.message||'โปรดตรวจสอบคีย์และโหลดหน้าใหม่'));}
    finally{loading=false;$('emccPlacesConnect').disabled=false;}
  }
  $('emccPlacesConnect').addEventListener('click',connect);
  $('emccPlacesKey').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();connect();}});
  function showDetail(place, marker){
    if(panel.hidden||!place)return;
    const xy=coords(place);
    const box=$('emccPlaceDetail');box.hidden=false;
    $('emccPlacesCoords').textContent=xy?'พิกัด Google Maps: '+xy.map(x=>x.toFixed(6)).join(', '):'ไม่พบพิกัด';
    const widget=document.createElement('gmp-place-details');
    widget.innerHTML='<gmp-place-details-place-request></gmp-place-details-place-request><gmp-place-name></gmp-place-name><gmp-place-address></gmp-place-address><gmp-place-phone-number></gmp-place-phone-number><gmp-place-website></gmp-place-website>';
    widget.querySelector('gmp-place-details-place-request').place=place;
    $('emccPlacesDetailWidget').replaceChildren(widget);
    if(selectedMarker){selectedMarker.setStyle?.({radius:7,weight:2});selectedMarker.setZIndexOffset?.(0);selectedMarker.getElement?.()?.classList.remove('emcc-google-selected');}
    if(marker){marker.setStyle?.({radius:10,weight:3});marker.setZIndexOffset?.(1000);marker.getElement?.()?.classList.add('emcc-google-selected');selectedMarker=marker;}
    if(xy&&activeMap)activeMap.panTo(xy);
    box.scrollIntoView({block:'nearest'});
  }
  function search(){
    if(!ready||panel.hidden)return;
    const s=refreshScope();if(!s)return;
    clearResults();const token=run,requestedScope=scopeKey(s);
    const chosen=$('emccPlacesType').value;
    const searchWidget=document.createElement('gmp-place-search');searchWidget.setAttribute('selectable','');
    searchWidget.innerHTML='<gmp-place-all-content></gmp-place-all-content><gmp-place-nearby-search-request max-result-count="20"></gmp-place-nearby-search-request>';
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
  $('emccPlacesType').addEventListener('change',()=>{if(ready){clearResults();refreshScope();status('กดค้นหาเพื่อโหลดประเภทที่เลือก');}});
})();