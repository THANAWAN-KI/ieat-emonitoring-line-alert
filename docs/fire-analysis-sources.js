(() => {
  const categories = [
    ['hospital','โรงพยาบาล / คลินิก','#D92D45','amenity','hospital|clinic'],
    ['fire','สถานีดับเพลิง','#EA7A2F','amenity','fire_station'],
    ['police','สถานีตำรวจ','#2878B9','amenity','police'],
    ['community','ชุมชน','#27966E','place','city|town|village|hamlet|suburb|neighbourhood'],
    ['school','สถานศึกษา','#C08A22','amenity','school|kindergarten|college|university'],
    ['hydrant','หัวจ่ายน้ำ','#1D8F9A','emergency','fire_hydrant'],
    ['cctv','กล้อง CCTV','#7452A5','man_made','surveillance'],
    ['estate','นิคมอุตสาหกรรม / ท่าเรือ','#167B87'],
    ['business','โรงงาน / ผู้ประกอบการ','#D92D45'],
    ['aqm','AQMs · คุณภาพอากาศ','#6A55A5'],
    ['wqm','WQMs · คุณภาพน้ำ','#247E9D'],
    ['cem','CEMs · มลพิษจากปล่อง','#27845A'],
    ['environment','จุดตรวจวัด / สิ่งแวดล้อม','#64748B'],
    ['waterWatch','จุดเฝ้าระวังระดับน้ำ','#1687A1'],
    ['wastewater','ระบบบำบัดน้ำเสีย','#247E9D'],
    ['airWatch','สถานีตรวจวัดคุณภาพอากาศ','#6A55A5'],
    ['waste','สถานที่รวบรวมและจัดการขยะ','#64748B']
  ].map(([id,label,color,key,pattern])=>({id,label,color,key,pattern}));
  // IBM Carbon Design icons, Apache-2.0. Source: carbon-design-system/carbon, packages/icons/src/svg/32.
  // Adapted for the map with category colors and marker backgrounds. See fire-map-carbon-license.txt.
  const glyphs = {
  "hospital": "<polygon points=\"21 10 17 10 17 6 15 6 15 10 11 10 11 12 15 12 15 16 17 16 17 12 21 12 21 10\"/><path d=\"M28,10H26V4a2.0023,2.0023,0,0,0-2-2H8A2.0023,2.0023,0,0,0,6,4v6H4a2.0023,2.0023,0,0,0-2,2V30H30V12A2.0023,2.0023,0,0,0,28,10ZM14,28V22h4v6Zm6,0V21a1,1,0,0,0-1-1H13a1,1,0,0,0-1,1v7H4V12H8V4H24v8h4V28Z\"/>",
  "fire": "<rect x=\"4\" y=\"16\" width=\"12\" height=\"2\"/><rect x=\"2\" y=\"11\" width=\"10\" height=\"2\"/><path d=\"M29.9189,16.6064l-3-7A.9985.9985,0,0,0,26,9H23V7a1,1,0,0,0-1-1H6V8H21V20.5562A3.9924,3.9924,0,0,0,19.1421,23H12.8579a4,4,0,1,0,0,2h6.2842a3.9806,3.9806,0,0,0,7.7158,0H29a1,1,0,0,0,1-1V17A.9965.9965,0,0,0,29.9189,16.6064ZM9,26a2,2,0,1,1,2-2A2.0023,2.0023,0,0,1,9,26ZM23,11h2.3408l2.1431,5H23Zm0,15a2,2,0,1,1,2-2A2.0023,2.0023,0,0,1,23,26Zm5-3H26.8579A3.9954,3.9954,0,0,0,23,20V18h5Z\"/>",
  "police": "<polygon points=\"14 16.59 11.41 14 10 15.41 14 19.41 22 11.41 20.59 10 14 16.59\"/><path d=\"M16,30,9.8242,26.7071A10.9818,10.9818,0,0,1,4,17V4A2.0021,2.0021,0,0,1,6,2H26a2.0021,2.0021,0,0,1,2,2V17a10.9818,10.9818,0,0,1-5.8242,9.7071ZM6,4V17a8.9852,8.9852,0,0,0,4.7656,7.9423L16,27.7333l5.2344-2.791A8.9852,8.9852,0,0,0,26,17V4Z\"/>",
  "community": "<path d=\"M16.6123,2.2138a1.01,1.01,0,0,0-1.2427,0L1,13.4194l1.2427,1.5717L4,13.6209V26a2.0041,2.0041,0,0,0,2,2H26a2.0037,2.0037,0,0,0,2-2V13.63L29.7573,15,31,13.4282ZM18,26H14V18h4Zm2,0V18a2.0023,2.0023,0,0,0-2-2H14a2.002,2.002,0,0,0-2,2v8H6V12.0615l10-7.79,10,7.8005V26Z\" transform=\"translate(0 0)\"/>",
  "school": "<path d=\"M26,30H24V27a5.0059,5.0059,0,0,0-5-5H13a5.0059,5.0059,0,0,0-5,5v3H6V27a7.0082,7.0082,0,0,1,7-7h6a7.0082,7.0082,0,0,1,7,7Z\"/><path d=\"M5,6A1,1,0,0,0,4,7v9H6V7A1,1,0,0,0,5,6Z\"/><path d=\"M4,2V4H9v7a7,7,0,0,0,14,0V4h5V2Zm7,2H21V7H11Zm5,12a5,5,0,0,1-5-5V9H21v2A5,5,0,0,1,16,16Z\"/>",
  "hydrant": "<path d=\"M17.5053,16l8.1591-7.2529A1,1,0,0,0,25,7H22V2H20V9h2.37L16,14.6621,9.63,9H12V2H10V7H7a1,1,0,0,0-.6646,1.7471L14.4945,16,6.3353,23.2529A1,1,0,0,0,7,25h3v5h2V23H9.63L16,17.3379,22.37,23H20v7h2V25h3a1,1,0,0,0,.6645-1.7471Z\"/>",
  "cctv": "<path d=\"M21,26H4a2,2,0,0,1-2-2V8A2,2,0,0,1,4,6H21a2,2,0,0,1,2,2v4.06l5.42-3.87A1,1,0,0,1,30,9V23a1,1,0,0,1-1.58.81L23,19.94V24A2,2,0,0,1,21,26ZM4,8V24H21V18a1,1,0,0,1,1.58-.81L28,21.06V10.94l-5.42,3.87A1,1,0,0,1,21,14V8Z\"/>",
  "estate": "<path d=\"M28,2H16a2.002,2.002,0,0,0-2,2V14H4a2.002,2.002,0,0,0-2,2V30H30V4A2.0023,2.0023,0,0,0,28,2ZM9,28V21h4v7Zm19,0H15V20a1,1,0,0,0-1-1H8a1,1,0,0,0-1,1v8H4V16H16V4H28Z\"/><rect x=\"18\" y=\"8\" width=\"2\" height=\"2\"/><rect x=\"24\" y=\"8\" width=\"2\" height=\"2\"/><rect x=\"18\" y=\"14\" width=\"2\" height=\"2\"/><rect x=\"24\" y=\"14\" width=\"2\" height=\"2\"/><rect x=\"18\" y=\"19.9996\" width=\"2\" height=\"2\"/><rect x=\"24\" y=\"19.9996\" width=\"2\" height=\"2\"/>",
  "business": "<path d=\"M29.53,6.15a1,1,0,0,0-1,0L20,10.38V7a1,1,0,0,0-1.45-.89L10,10.38V3A1,1,0,0,0,9,2H3A1,1,0,0,0,2,3V28H30V7A1,1,0,0,0,29.53,6.15ZM22,26H18V19h4Zm6,0H24V18a1,1,0,0,0-1-1H17a1,1,0,0,0-1,1v8H4V4H8v9.62l10-5v5l10-5Z\" transform=\"translate(0 0)\"/>",
  "environment": "<path d=\"M4,2H2V28a2,2,0,0,0,2,2H30V28H4V25H26V17H4V13H18V5H4ZM24,19v4H4V19ZM16,7v4H4V7Z\"/>",
  "waterWatch": "<path d=\"M23.4761,13.9932,16.8472,3.4365a1.04,1.04,0,0,0-1.6944,0L8.4941,14.0444A9.9861,9.9861,0,0,0,7,19a9,9,0,0,0,18,0A10.0632,10.0632,0,0,0,23.4761,13.9932ZM16,26.0005a7.0089,7.0089,0,0,1-7-7,7.978,7.978,0,0,1,1.2183-3.9438l.935-1.4888L21.2271,23.6411A6.9772,6.9772,0,0,1,16,26.0005Z\"/>",
  "wastewater": "<path d=\"M18,28H14a2,2,0,0,1-2-2V18.41L4.59,11A2,2,0,0,1,4,9.59V6A2,2,0,0,1,6,4H26a2,2,0,0,1,2,2V9.59A2,2,0,0,1,27.41,11L20,18.41V26A2,2,0,0,1,18,28ZM6,6V9.59l8,8V26h4V17.59l8-8V6Z\"/>",
  "airWatch": "<path d=\"M21,15H8V13H21a3,3,0,1,0-3-3H16a5,5,0,1,1,5,5Z\"/><path d=\"M23,28a5.0057,5.0057,0,0,1-5-5h2a3,3,0,1,0,3-3H4V18H23a5,5,0,0,1,0,10Z\"/>",
  "waste": "<rect x=\"12\" y=\"12\" width=\"2\" height=\"12\"/><rect x=\"18\" y=\"12\" width=\"2\" height=\"12\"/><path d=\"M4,6V8H6V28a2,2,0,0,0,2,2H24a2,2,0,0,0,2-2V8h2V6ZM8,28V8H24V28Z\"/><rect x=\"12\" y=\"2\" width=\"8\" height=\"2\"/>",
  "incident": '<path d="M18 3c1.4 4.5-1.4 6.8.8 10 1.2-1.6 2.8-3.3 3.2-5.1 4.8 5.2 5.6 11.1 1.7 15.5-3.4 3.9-10.7 4.2-14.2.1-3.7-4.4-1.9-10.2 2.6-15.1.1 2.7 1 4.1 2.8 5.2C16.1 10.8 16.8 7.1 18 3Z"/>',
};
  const incident={id:'incident',color:'#CE1126'};
  const windArrow='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 82" aria-hidden="true"><path d="M21 5 37 50 21 39 5 50Z" fill="#000000" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const pinColors = {
    hospital: ['#F27A89','#D92D45'],
    fire: ['#F6A15F','#EA7A2F'],
    police: ['#78A9D6','#2878B9'],
    community: ['#78BDA0','#27966E'],
    school: ['#E9C66B','#C08A22'],
    hydrant: ['#77C3C9','#1D8F9A'],
    cctv: ['#A795CC','#7452A5'],
    business: ['#F27A89','#D92D45'],
    environment: ['#A8B5C1','#64748B'],
    waterWatch: ['#83C0D0','#1687A1'],
    wastewater: ['#82B9C7','#247E9D'],
    airWatch: ['#A795CC','#6A55A5'],
    waste: ['#A8B5C1','#64748B'],
  };

  const supportGlyphs={
  "estate": "M5 26h22M7 26V9h10v17m0-12h8v12M10 13h4m-4 4h4m-4 4h4m6-3h2m-2 4h2",
  "hospital": "M16 8v16M8 16h16",
  "fire": "M16 28c-6 0-10-4-10-9 0-4 2-7 5-9 0 4 2 4 3 4 3-4 4-7 4-10 5 4 8 9 8 15 0 5-4 9-10 9Z M16 27c-3 0-4-2-4-4s2-4 4-6c2 2 4 4 4 6s-1 4-4 4Z",
  "police": "M16 28c-7-3-10-7-10-13V7l10-3 10 3v8c0 6-3 10-10 13Z M11 16l3 3 7-7",
  "hydrant": "M11 28V12h10v16M8 28h16M10 12h12M13 12V9a3 3 0 0 1 6 0v3M11 16H7v6h4m10-6h4v6h-4",
  "cctv": "M6 8h16v10H6zM22 11l5-3v10l-5-3M14 18v6h8",
  "community": "M4 16l7-6 7 6m-12-2v12h10v-9m1-6 5-5 7 6m-2-2v16H17m-7 0v-6h3",
  "school": "m4 12 12-6 12 6-12 6-12-6Zm5 3v7c4 4 10 4 14 0v-7m5-3v8"
};
  function badge({id,color}){
    if(id==='incident')return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><path fill=\"#efdf00\" d=\"M62 14H2v46c0 1.104.896 2 2 2h56c1.104 0 2-.896 2-2V14Z\"/><path fill=\"#84bd00\" d=\"M2 4v8h60V4c0-1.104-.896-2-2-2H4C2.896 2 2 2.896 2 4Z\"/><path fill=\"#394240\" d=\"M60 0H4C1.789 0 0 1.789 0 4v56c0 2.211 1.789 4 4 4h56c2.211 0 4-1.789 4-4V4c0-2.211-1.789-4-4-4ZM62 60c0 1.104-.896 2-2 2H4c-1.104 0-2-.896-2-2V14h60v46ZM62 12H2V4c0-1.104.896-2 2-2h56c1.104 0 2 .896 2 2v8Z\"/><path fill=\"#394240\" d=\"M7 4C5.343 4 4 5.343 4 7s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3Zm0 4C6.447 8 6 7.553 6 7s.447-1 1-1 1 .447 1 1-.447 1-1 1ZM33 4H15c-1.657 0-3 1.343-3 3s1.343 3 3 3h18c1.657 0 3-1.343 3-3s-1.343-3-3-3Zm0 4H15c-.553 0-1-.447-1-1s.447-1 1-1h18c.553 0 1 .447 1 1s-.447 1-1 1ZM11 24h18c.553 0 1-.447 1-1s-.447-1-1-1H11c-.553 0-1 .447-1 1s.447 1 1 1ZM11 30h18c.553 0 1-.447 1-1s-.447-1-1-1H11c-.553 0-1 .447-1 1s.447 1 1 1ZM11 36h18c.553 0 1-.447 1-1s-.447-1-1-1H11c-.553 0-1 .447-1 1s.447 1 1 1ZM11 42h18c.553 0 1-.447 1-1s-.447-1-1-1H11c-.553 0-1 .447-1 1s.447 1 1 1ZM11 48h42c.553 0 1-.447 1-1s-.447-1-1-1H11c-.553 0-1 .447-1 1s.447 1 1 1ZM11 54h42c.553 0 1-.447 1-1s-.447-1-1-1H11c-.553 0-1 .447-1 1s.447 1 1 1ZM35 42h18c.553 0 1-.447 1-1V23c0-.553-.447-1-1-1H35c-.553 0-1 .447-1 1v18c0 .553.447 1 1 1Zm1-18h16v16H36V24Z\"/><rect x=\"36\" y=\"24\" width=\"16\" height=\"16\" fill=\"#e4002b\"/><path fill=\"#4298b5\" d=\"M33 6H15c-.553 0-1 .447-1 1s.447 1 1 1h18c.553 0 1-.447 1-1s-.447-1-1-1Z\"/><circle cx=\"7\" cy=\"7\" r=\"1\" fill=\"#4298b5\"/></svg>";
    if(supportGlyphs[id]){
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">'+
        '<defs><linearGradient id="badge-depth" x2="0%" y2="100%"><stop stop-color="#fff" stop-opacity=".34"/><stop offset=".48" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".24"/></linearGradient></defs>'+
        '<ellipse cx="18" cy="32" rx="11" ry="2.5" fill="#17222a" opacity=".2"/>'+
        '<circle cx="18" cy="17" r="14" fill="'+color+'"/>'+
        '<circle cx="18" cy="17" r="14" fill="url(#badge-depth)" stroke="#fff" stroke-opacity=".85" stroke-width="1.5"/>'+
        '<path transform="translate(8.08 7.08) scale(.62)" d="'+supportGlyphs[id]+'" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    }
    const [top,bottom]=pinColors[id]||[color,color];
    if(['aqm','wqm','cem'].includes(id)){
      const symbol={
        aqm:'M7 12h12a3 3 0 1 0-3-3M5 17h18a3 3 0 1 1-3 3M8 22h5',
        wqm:'M16 6c-3 5-7 9-7 13a7 7 0 1 0 14 0c0-4-4-8-7-13Z',
        cem:'M6 25V15l7 3v-5l7 4V9h4v16ZM10 22h1m4 0h1m4 0h1'
      }[id];
      const highlight={aqm:'#a68aff',wqm:'#ffcf69',cem:'#72d49c'}[id];
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">'+
        '<defs><linearGradient id="station" x2="0" y2="1"><stop stop-color="'+highlight+'"/><stop offset="1" stop-color="'+color+'"/></linearGradient></defs>'+
        '<rect x="5" y="5" width="28" height="28" rx="9" fill="#253e59" opacity=".22"/>'+
        '<rect x="4" y="3" width="28" height="28" rx="8" fill="url(#station)" stroke="white" stroke-width="2"/>'+
        '<rect x="6.5" y="5.5" width="23" height="23" rx="6" fill="none" stroke="white" stroke-opacity=".62"/>'+
        '<path transform="translate(5 4) scale(.8)" d="'+symbol+'" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    }
    if(id==='business')return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><path fill=\"#efdf00\" d=\"M62 14H2v46c0 1.104.896 2 2 2h56c1.104 0 2-.896 2-2V14Z\"/><path fill=\"#84bd00\" d=\"M2 4v8h60V4c0-1.104-.896-2-2-2H4C2.896 2 2 2.896 2 4Z\"/><path fill=\"#394240\" d=\"M60 0H4C1.789 0 0 1.789 0 4v56c0 2.211 1.789 4 4 4h56c2.211 0 4-1.789 4-4V4c0-2.211-1.789-4-4-4ZM62 60c0 1.104-.896 2-2 2H4c-1.104 0-2-.896-2-2V14h60v46ZM62 12H2V4c0-1.104.896-2 2-2h56c1.104 0 2 .896 2 2v8Z\"/><path fill=\"#394240\" d=\"M7 4C5.343 4 4 5.343 4 7s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3Zm0 4C6.447 8 6 7.553 6 7s.447-1 1-1 1 .447 1 1-.447 1-1 1ZM33 4H15c-1.657 0-3 1.343-3 3s1.343 3 3 3h18c1.657 0 3-1.343 3-3s-1.343-3-3-3Zm0 4H15c-.553 0-1-.447-1-1s.447-1 1-1h18c.553 0 1 .447 1 1s-.447 1-1 1ZM11 24h18c.553 0 1-.447 1-1s-.447-1-1-1H11c-.553 0-1 .447-1 1s.447 1 1 1ZM11 30h18c.553 0 1-.447 1-1s-.447-1-1-1H11c-.553 0-1 .447-1 1s.447 1 1 1ZM11 36h18c.553 0 1-.447 1-1s-.447-1-1-1H11c-.553 0-1 .447-1 1s.447 1 1 1ZM11 42h18c.553 0 1-.447 1-1s-.447-1-1-1H11c-.553 0-1 .447-1 1s.447 1 1 1ZM11 48h42c.553 0 1-.447 1-1s-.447-1-1-1H11c-.553 0-1 .447-1 1s.447 1 1 1ZM11 54h42c.553 0 1-.447 1-1s-.447-1-1-1H11c-.553 0-1 .447-1 1s.447 1 1 1ZM35 42h18c.553 0 1-.447 1-1V23c0-.553-.447-1-1-1H35c-.553 0-1 .447-1 1v18c0 .553.447 1 1 1Zm1-18h16v16H36V24Z\"/><rect x=\"36\" y=\"24\" width=\"16\" height=\"16\" fill=\"#e4002b\"/><path fill=\"#4298b5\" d=\"M33 6H15c-.553 0-1 .447-1 1s.447 1 1 1h18c.553 0 1-.447 1-1s-.447-1-1-1Z\"/><circle cx=\"7\" cy=\"7\" r=\"1\" fill=\"#4298b5\"/></svg>";
    const glyph=id==='hospital'
      ? '<path d="M13 6h6v7h7v6h-7v7h-6v-7H6v-6h7z" stroke="#fff" stroke-width="1" stroke-linejoin="round"/>'
      : glyphs[id];
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">'+
      '<defs><linearGradient id="pin-fill" x1="0" y1="0" x2="0" y2="100%" gradientUnits="objectBoundingBox"><stop stop-color="'+top+'"/><stop offset="1" stop-color="'+bottom+'"/></linearGradient></defs>'+
      (id==='incident'||id==='estate'?'<path d="M18 30c-1.9 0-1.2-2.5-5.6-4.1a12.8 12.8 0 1 1 11.2 0C19.2 27.5 19.9 30 18 30Z" fill="#fff"/>':'<circle cx="18" cy="14" r="13" fill="#fff"/>')+
      '<circle cx="18" cy="14" r="11.8" fill="url(#pin-fill)"/>'+
      '<g transform="translate(10 6) scale(.5)" fill="#fff">'+glyph+'</g>'+
      (id==='incident'||id==='estate'?'<circle cx="18" cy="34" r="1.8" fill="'+bottom+'" stroke="#fff" stroke-width="1.25"/>':'')+'</svg>';
  }

  async function getJSON(url, signal) {
    const response = await fetch(url, { signal });
    if (!response.ok) throw Error('HTTP ' + response.status);
    return response.json();
  }

  function distanceKm(lat, lng, targetLat, targetLng) {
    const rad = Math.PI / 180;
    const a = Math.sin((targetLat - lat) * rad / 2) ** 2 +
      Math.cos(lat * rad) * Math.cos(targetLat * rad) * Math.sin((targetLng - lng) * rad / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(Math.min(1, a)));
  }

  async function nearby(lat, lng, km, signal) {
    if (![lat, lng, km].every(Number.isFinite) || km < 0.1 || km > 50) throw Error('Invalid search radius');
    const area = '(around:' + km * 1000 + ',' + lat.toFixed(6) + ',' + lng.toFixed(6) + ')';
    const query = '[out:json][timeout:20];(' + categories.filter(item=>item.key).map(({ key, pattern }) =>
      'nwr' + area + '["' + key + '"~"^(' + pattern + ')$"]'+(key==='man_made'?'["surveillance:type"="camera"]':'')+';'
    ).join('') + ');out tags center;';
    const url = new URL('https://overpass-api.de/api/interpreter');
    url.searchParams.set('data', query);
    const data = await getJSON(url, signal);
    if (data.remark || !Array.isArray(data.elements)) throw Error('Incomplete OpenStreetMap response');
    const seen = new Map();
    for (const item of data.elements) {
      const coords = item.center || item;
      if (![coords.lat, coords.lon].every(Number.isFinite)) continue;
      const category = categories.find(({ key, pattern }) => key && new RegExp('^(' + pattern + ')$').test(item.tags?.[key] || ''));
      const name = item.tags?.['name:th'] || item.tags?.name || category?.label;
      const distance = distanceKm(lat, lng, coords.lat, coords.lon);
      if (!category || !name || distance > km) continue;
      const key = JSON.stringify([category.label, name, coords.lat.toFixed(4), coords.lon.toFixed(4)]);
      seen.set(key, { category, name, distance, source:'OpenStreetMap', lat: coords.lat, lng: coords.lon, url: 'https://www.openstreetmap.org/' + item.type + '/' + item.id });
    }
    return [...seen.values()].sort((a, b) => a.distance - b.distance);
  }

  async function wind(lat, lng, signal) {
    const url = new URL('https://api.open-meteo.com/v1/forecast');
    url.search = new URLSearchParams({
      latitude: lat.toFixed(5), longitude: lng.toFixed(5),
      current: 'wind_speed_10m,wind_direction_10m,wind_gusts_10m', wind_speed_unit: 'kmh', timezone: 'Asia/Bangkok'
    });
    const { current } = await getJSON(url, signal);
    if (!Number.isFinite(current?.wind_speed_10m)) throw Error('Missing current wind');
    return {
      windSpeed: current.wind_speed_10m,
      gust:current.wind_gusts_10m??null,
      windDegrees: Number.isFinite(current.wind_direction_10m) ? current.wind_direction_10m % 360 : null,
      time: current.time?.replace('T', ' ') || '',
      source: 'Open-Meteo · แบบจำลองลมที่ระดับ 10 ม.'
    };
  }

  window.ieatFireAnalysisSources = { categories, incident, windArrow, badge, distanceKm, nearby, wind };
})();
