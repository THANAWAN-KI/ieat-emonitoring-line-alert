/* Bangpoo pilot: independent OSM snapshot; never claims field verification. */
(() => {
  'use strict';
  const hooks=window.emccRiskOsmHooks;
  if(!hooks?.map||!window.L||document.getElementById('emccOsmPlacesBtn'))return;
  const map=hooks.map, coverage=document.getElementById('coverageMap'), header=coverage?.querySelector('.risk-map-header');
  if(!header)return;
  const categories={
    hospital:{label:'โรงพยาบาลและสถานพยาบาล',key:'hospital',color:'#E3433B'},
    school:{label:'สถานศึกษา',key:'school',color:'#F5D526'},
    worship:{label:'วัดและศาสนสถาน',key:'worship',color:'#F47A2A',path:'M3 21h18M5 21v-8l7-5 7 5v8M8 11V7l4-5 4 5v4M10 21v-5h4v5'},
    police:{label:'สถานีตำรวจ',key:'police',color:'#292929'},
    fire:{label:'สถานีดับเพลิง',key:'fire',color:'#F47A2A'},
    community:{label:'ชุมชน',key:'community',color:'#21BE70'},
    retail:{label:'ร้านค้าและตลาด',key:'retail',color:'#A992F2',path:'M3 10h18L19 4H5zM5 10v10h14V10M8 20v-7h8v7'},
    landmark:{label:'สถานที่สำคัญ',key:'landmark',color:'#292929',path:'M12 2c-4 0-7 3-7 7 0 5 7 12 7 12s7-7 7-12c0-4-3-7-7-7zM12 7v4m-2-2h4'}
  };
  const selected=new Set(Object.keys(categories));
  let snapshot=null, loading=false, failed=false, frame=0;
  const group=L.layerGroup(), points=L.layerGroup().addTo(group);
  const attr='© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> (POI)';
  const qs=id=>document.getElementById(id);
  const style=document.createElement('style');
  style.textContent='#emccOsmPlacesBtn{border:1px solid #292929!important;background:#FFFFFF!important;color:#292929!important;border-radius:5px!important;min-height:34px!important;padding:5px 9px!important;font-size:13px!important;white-space:nowrap}#emccOsmPanel[hidden]{display:none!important}#emccOsmPanel{position:fixed;left:74px;top:90px;width:min(330px,calc(100vw - 90px));max-height:calc(100dvh - 110px);overflow:auto;background:#FFFFFF;border:1px solid #BEBEBE;border-radius:7px;padding:13px;z-index:30006;color:#171717;font:400 14px/1.5 Sarabun,Tahoma,sans-serif;box-shadow:0 4px 12px #2A273322}#emccOsmPanel .osm-row{display:flex;align-items:center;gap:8px;margin:5px 0}#emccOsmPanel .osm-row input{width:16px;height:16px;accent-color:#292929}#emccOsmPanel .osm-count{margin-left:auto}#emccOsmPanel .osm-heading{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:16px}#emccOsmPanel button{min-height:32px!important;border:1px solid #292929!important;border-radius:4px!important;background:#FFFFFF!important;color:#292929!important;padding:4px 9px!important;font-size:13px!important}#emccOsmPanel .osm-note{font-size:12px;color:#646464;margin:7px 0}#emccOsmPanel .osm-divider{border-top:1px solid #E1E1E1;margin:8px 0}#emccOsmPanel a{color:#292929;text-decoration:underline} .emcc-osm-custom,.emcc-osm-cluster{background:none!important;border:0!important} .emcc-osm-cluster span{display:grid;place-items:center;width:28px;height:28px;border:2px solid #FFFFFF;background:#292929;color:white;border-radius:50%;font-size:12px;box-shadow:0 1px 3px #0005} @media(max-width:760px){#emccOsmPanel{left:8px;top:auto;bottom:8px;width:calc(100vw - 16px);max-height:60dvh}#emccOsmPlacesBtn{font-size:11px!important;padding:4px!important}}';
  document.head.append(style);
  const open=document.createElement('button');open.type='button';open.id='emccOsmPlacesBtn';open.textContent='สถานที่สำคัญบางปู';open.setAttribute('aria-expanded','false');
  const full=qs('riskFullMap');header.insertBefore(open,full?.parentElement===header?full:null);
  const panel=document.createElement('section');panel.id='emccOsmPanel';panel.hidden=true;panel.setAttribute('aria-label','สถานที่สำคัญรอบนิคมบางปู');
  panel.innerHTML='<div class="osm-heading"><span>สถานที่สำคัญรอบนิคมบางปู</span><button id="emccOsmClose" type="button">ปิด</button></div><div class="osm-note">OpenStreetMap · รัศมี 5 กม. จากขอบเขตนิคมฯ ตามชั้นข้อมูล กนอ.</div><button id="emccOsmZoom" type="button">ซูมไปพื้นที่บางปู</button> <button id="emccOsmReload" type="button">โหลดใหม่</button><div id="emccOsmState" role="status" class="osm-note">กำลังโหลดข้อมูล...</div><div class="osm-divider"></div><label class="osm-row"><input id="emccOsmAll" type="checkbox" checked><span>แสดงชั้นข้อมูล OSM</span></label><div id="emccOsmCats"></div><div class="osm-divider"></div><div id="emccOsmUpdated" class="osm-note"></div><div class="osm-note">ข้อมูลยังไม่ยืนยันจากเจ้าหน้าที่ · แสดงหมุดเมื่อซูมระดับ 12 ขึ้นไป · ร้านค้าจำกัดเฉพาะตลาด ร้านสะดวกซื้อ ซูเปอร์มาร์เก็ต และห้างสรรพสินค้า</div><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors (ODbL)</a>';
  coverage.append(panel);
  for(const [key,cat] of Object.entries(categories)){
    const row=document.createElement('label');row.className='osm-row';
    const cb=document.createElement('input');cb.type='checkbox';cb.checked=true;cb.addEventListener('change',()=>{if(cb.checked)selected.add(key);else selected.delete(key);schedule();});
    const name=document.createElement('span');name.textContent=cat.label;
    const count=document.createElement('span');count.className='osm-count';count.id='emccOsmCount-'+key;count.textContent='—';
    row.append(cb,name,count);qs('emccOsmCats').append(row);
  }
  const date=v=>{if(!v)return 'ไม่ระบุ';const d=new Date(v);return Number.isFinite(+d)?d.toLocaleString('th-TH',{timeZone:'Asia/Bangkok',dateStyle:'short',timeStyle:'short'}):'ไม่ระบุ';};
  const text=(tag,val)=>{const e=document.createElement(tag);e.textContent=val;return e;};
  const getName=f=>f.properties?.name||'ไม่ระบุชื่อ';
  function popup(f){
    const p=f.properties||{},root=document.createElement('div');root.style.cssText='max-width:280px;font:400 14px/1.5 Sarabun,Tahoma,sans-serif';
    root.append(text('strong',getName(f)),text('div',categories[p.category]?.label||'สถานที่'),text('div','ที่อยู่: '+(p.address||'ไม่พบในแหล่งข้อมูล')),text('div','โทรศัพท์: '+(p.phone||'ไม่พบในแหล่งข้อมูล')),
      text('div','ห่างขอบเขตนิคมฯ: '+p.distance_km+' กม.'),text('div','พิกัด: '+f.geometry.coordinates.slice().reverse().map(n=>n.toFixed(6)).join(', ')),
      text('div','ปรับแก้รายการ OSM ล่าสุด: '+date(p.osm_edited_at)),text('div','วันที่ดึงข้อมูล: '+date(p.retrieved_at)),
      text('div',p.ieat_reference_match==='name_and_location_match'?'พบชื่อและตำแหน่งใกล้เคียงในชั้นข้อมูล กนอ. (ยังไม่ยืนยัน)':p.ieat_reference_match==='no_exact_match'?'ไม่พบคู่ชื่อและตำแหน่งที่ตรงกันในชั้นข้อมูล กนอ.':'ยังไม่ได้เทียบชั้นข้อมูล กนอ.'),
      text('div','สถานะ: ยังไม่ยืนยันจากเจ้าหน้าที่'));
    if(/^https:\/\/www\.openstreetmap\.org\/(node|way|relation)\/\d+$/.test(p.source_url||'')){const a=text('a','ดูรายการต้นทาง OSM');a.href=p.source_url;a.target='_blank';a.rel='noopener';root.append(a);}
    return root;
  }
  function icon(k){
    const c=categories[k];
    if(c.key&&hooks.icon)return hooks.icon(c.key,c.color);
    return L.divIcon({className:'emcc-osm-custom',html:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 36" width="28" height="32"><path d="M16 1a14 14 0 0 0-14 14c0 8 14 20 14 20s14-12 14-20A14 14 0 0 0 16 1z" fill="'+c.color+'" stroke="white" stroke-width="1.5"/><g transform="translate(6 5) scale(.83)" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+c.path+'"/></g></svg>',iconSize:[28,32],iconAnchor:[14,32],popupAnchor:[0,-26]});
  }
  function schedule(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;render();});}
  function render(){
    points.clearLayers();
    if(!snapshot||!map.hasLayer(group)||map.getZoom()<12)return;
    const visible=map.getBounds().pad(.15),cells=new Map();
    for(const f of snapshot.features){
      if(!selected.has(f.properties?.category))continue;
      const [lon,lat]=f.geometry.coordinates;if(!visible.contains([lat,lon]))continue;
      const xy=map.latLngToLayerPoint([lat,lon]);const cellSize=map.getZoom()>=16?20:38;
      const key=Math.floor(xy.x/cellSize)+':'+Math.floor(xy.y/cellSize);
      if(!cells.has(key))cells.set(key,[]);cells.get(key).push(f);
    }
    for(const fs of cells.values()){
      if(fs.length===1){const f=fs[0],[lon,lat]=f.geometry.coordinates;const m=L.marker([lat,lon],{icon:icon(f.properties.category),title:getName(f)});m.bindPopup(()=>popup(f));m.addTo(points);}
      else{
        const b=L.latLngBounds(fs.map(f=>f.geometry.coordinates.slice().reverse()));
        const m=L.marker(b.getCenter(),{icon:L.divIcon({className:'emcc-osm-cluster',html:'<span>'+fs.length+'</span>',iconSize:[28,28],iconAnchor:[14,14]})});
        m.on('click',()=>{if(map.getZoom()<17){map.setView(b.getCenter(),Math.min(18,map.getZoom()+2));return;}
          const node=document.createElement('div');node.append(text('strong','สถานที่ใกล้เคียง '+fs.length+' แห่ง'));
          node.style.maxHeight='230px';node.style.overflow='auto';
          for(const f of fs){const btn=text('button',getName(f));btn.type='button';btn.style.cssText='display:block;margin:4px 0;text-align:left;background:white;border:1px solid #DDDDDD;font-size:13px';btn.addEventListener('click',()=>m.setPopupContent(popup(f)));node.append(btn);}
          m.bindPopup(node).openPopup();});m.addTo(points);
      }
    }
  }
  function updateMeta(){
    const m=snapshot.metadata||{},count=m.counts||{};
    for(const k of Object.keys(categories))qs('emccOsmCount-'+k).textContent=String(count[k]||0);
    const age=(Date.now()-new Date(m.osm_base))/3600000, stale=Number.isFinite(age)&&age>48;
    qs('emccOsmState').textContent='พบ '+snapshot.features.length+' รายการ'+(stale?' · ข้อมูลต้นทางเกิน 48 ชม.':'')+' · ยังไม่ยืนยัน';
    qs('emccOsmUpdated').textContent='OSM อัปเดต: '+date(m.osm_base)+' | ดึงข้อมูล: '+date(m.generated_at)+' | เทียบชั้นข้อมูล กนอ. '+Object.values(m.reference_sources||{}).filter(v=>v.status==='available').length+' ประเภท';
  }
  async function load(){
    if(loading)return;loading=true;qs('emccOsmReload').disabled=true;
    qs('emccOsmState').textContent='กำลังโหลดข้อมูล OSM ที่บันทึกไว้...';
    try{
      // Read main directly so scheduled Actions commits do not depend on a Pages rebuild.
      let d=null;
      for(const url of ['https://raw.githubusercontent.com/thanawan-ki/ieat-emonitoring-line-alert/main/docs/data/bangpoo-osm-places.geojson',new URL('./data/bangpoo-osm-places.geojson',location.href)]){
        try{const r=await fetch(url,{cache:'no-cache',signal:AbortSignal.timeout(12000)});if(!r.ok)continue;const candidate=await r.json();if(candidate.type==='FeatureCollection'&&Array.isArray(candidate.features)&&candidate.features.length&&candidate.metadata?.osm_base&&candidate.metadata.radius_m===5000){d=candidate;break;}}catch(e){}
      }
      if(!d)throw Error('No valid snapshot');
      snapshot=d;failed=false;updateMeta();schedule();
    }catch(e){failed=true;if(snapshot)qs('emccOsmState').textContent='โหลดใหม่ไม่สำเร็จ · แสดงข้อมูลชุดเดิม';else qs('emccOsmState').textContent='ยังไม่มีชุดข้อมูลที่ดึงสำเร็จ หรือระบบโหลดไม่ได้ · กรุณาลองใหม่หลัง GitHub Actions ทำงาน';}
    finally{loading=false;qs('emccOsmReload').disabled=false;}
  }
  function zoom(){
    if(snapshot?.metadata?.buffer_geometry){
       const b=L.geoJSON(snapshot.metadata.buffer_geometry).getBounds();
       if(b.isValid()){map.fitBounds(b,{padding:[20,20],maxZoom:14});if(map.getZoom()<12)map.setZoom(12);return;}
    }
    map.setView([13.551293,100.66745],13);
  }
  function toggle(opened){panel.hidden=!opened;open.setAttribute('aria-expanded',String(opened));if(opened&&!snapshot&&!loading)load();}
  open.addEventListener('click',()=>toggle(panel.hidden));qs('emccOsmClose').addEventListener('click',()=>toggle(false));
  qs('emccOsmZoom').addEventListener('click',()=>{if(!map.hasLayer(group))group.addTo(map);zoom();});
  qs('emccOsmReload').addEventListener('click',load);
  qs('emccOsmAll').addEventListener('change',e=>{if(e.target.checked)group.addTo(map);else group.remove();});
  group.on('add',()=>{qs('emccOsmAll').checked=true;map.attributionControl?.addAttribution(attr);schedule();});
  group.on('remove',()=>{qs('emccOsmAll').checked=false;map.attributionControl?.removeAttribution(attr);points.clearLayers();});
  map.on('moveend zoomend',schedule);
  hooks.control?.addOverlay(group,'สถานที่สำคัญรอบบางปู (OSM)');
  group.addTo(map);load();
})();