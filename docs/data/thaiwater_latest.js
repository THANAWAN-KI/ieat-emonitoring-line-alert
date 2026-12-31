window.IEAT_THAIWATER_DATA = {
  "schema_version": 3,
  "status": "ok",
  "generated_at": "2026-12-31T17:59:56+07:00",
  "methodology": {
    "watch_radius_km": 30.0,
    "display_radius_km": 50.0,
    "rain_threshold_mm": 35,
    "station_max_age_hours": 24,
    "note": "คัดกรองทุกนิคมฯ/ท่าเรือกับทุกสถานีในรัศมี 30 กม. ใช้ค่าฝนมากกว่า 35 มม. หรือสถานะระดับน้ำเฝ้าระวังขึ้นไป และเวลาสถานีไม่เกิน 24 ชั่วโมง ไม่ใช่การยืนยันน้ำท่วมในนิคมฯ"
  },
  "sources": [
    {
      "name": "ThaiWater ฝนสะสม 24 ชั่วโมง",
      "url": "https://api-v3.thaiwater.net/api/v1/thaiwater30/public/rain_24h"
    },
    {
      "name": "ThaiWater ระดับน้ำ",
      "url": "https://api-v3.thaiwater.net/api/v1/thaiwater30/public/waterlevel_load"
    },
    {
      "name": "ตำแหน่งนิคมอุตสาหกรรม กนอ.",
      "url": "https://services5.arcgis.com/XbJa06Lil6auloCa/arcgis/rest/services/e_PP_2025/FeatureServer/1/query"
    },
    {
      "name": "พื้นที่เสี่ยงน้ำท่วมฉับพลัน 24 ชั่วโมง",
      "url": "https://api.hii.or.th/v2/4UQaYnf0Bx4fXPYyCdDRbqHyXH9Ixvd2nVUjaN1cLBY=/warning/flashflood-24h"
    },
    {
      "name": "พื้นที่เสี่ยงน้ำท่วมฉับพลัน 48 ชั่วโมง",
      "url": "https://api.hii.or.th/v2/4UQaYnf0Bx4fXPYyCdDRbqHyXH9Ixvd2nVUjaN1cLBY=/warning/flashflood-48h"
    }
  ],
  "estates": [
    {
      "id": 1,
      "name": "นิคมอุตสาหกรรมหนองแค",
      "lat": 14.386388200000056,
      "lon": 100.90357670000009,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 2,
      "name": "นิคมอุตสาหกรรมลาดกระบัง",
      "lat": 13.758255900000053,
      "lon": 100.78931830000005,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 3,
      "name": "นิคมอุตสาหกรรมบางชัน",
      "lat": 13.803881000000045,
      "lon": 100.70475700000009,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 4,
      "name": "นิคมอุตสาหกรรมอัญธานี",
      "lat": 13.686102000000062,
      "lon": 100.70771200000007,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 5,
      "name": "นิคมอุตสาหกรรมนครหลวง",
      "lat": 14.48933930000004,
      "lon": 100.59572110000005,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 6,
      "name": "นิคมอุตสาหกรรมบางปะอิน",
      "lat": 14.207749700000022,
      "lon": 100.58967480000007,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 7,
      "name": "นิคมอุตสาหกรรมบ้านหว้า",
      "lat": 14.246309000000055,
      "lon": 100.61001200000004,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 8,
      "name": "นิคมอุตสาหกรรมสมุทรสาคร",
      "lat": 13.544000800000049,
      "lon": 100.23285600000008,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 9,
      "name": "นิคมอุตสาหกรรมสินสาคร",
      "lat": 13.546536590000073,
      "lon": 100.34361750000005,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 10,
      "name": "นิคมอุตสาหกรรมราชบุรี",
      "lat": 13.637294430000056,
      "lon": 99.85002164000008,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 11,
      "name": "นิคมอุตสาหกรรมมหาราชนคร",
      "lat": 13.542029030000036,
      "lon": 100.19885420000008,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 12,
      "name": "นิคมอุตสาหกรรมภาคเหนือ",
      "lat": 18.591755000000035,
      "lon": 99.04487700000004,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 13,
      "name": "นิคมอุตสาหกรรมพิจิตร",
      "lat": 16.575362700000024,
      "lon": 100.14894520000007,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 14,
      "name": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "lat": 7.008259800000075,
      "lon": 100.35980570000004,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 15,
      "name": "นิคมอุตสาหกรรมสงขลา",
      "lat": 6.541849830000046,
      "lon": 100.41360340000006,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 16,
      "name": "นิคมอุตสาหกรรมเวลโกรว์",
      "lat": 13.570618000000023,
      "lon": 100.92248000000006,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 17,
      "name": "นิคมอุตสาหกรรมเกตเวย์ ซิตี้",
      "lat": 13.614694000000043,
      "lon": 101.32956700000005,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 18,
      "name": "นิคมอุตสาหกรรมเอเซีย (สุวรรณภูมิ)",
      "lat": 13.65990380000005,
      "lon": 100.91148330000004,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 19,
      "name": "นิคมอุตสาหกรรมทีเอฟดี 1",
      "lat": 13.56379732000005,
      "lon": 100.99491850000004,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 20,
      "name": "นิคมอุตสาหกรรมสระแก้ว",
      "lat": 13.723897680000052,
      "lon": 102.55463240000006,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 21,
      "name": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "lat": 13.906178630000058,
      "lon": 101.65291820000004,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 22,
      "name": "นิคมอุตสาหกรรมหลักชัยเมืองยาง",
      "lat": 12.727359730000046,
      "lon": 101.45593100000008,
      "operations": "สายปฎิบัติการ3"
    },
    {
      "id": 23,
      "name": "นิคมอุตสาหกรรมบางปู",
      "lat": 13.551394000000071,
      "lon": 100.66827800000004,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 24,
      "name": "นิคมอุตสาหกรรมบางพลี",
      "lat": 13.57506305000004,
      "lon": 100.79479772200006,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 25,
      "name": "นิคมอุตสาหกรรมบางปู (เหนือ)",
      "lat": 13.551394000000071,
      "lon": 100.66827800000004,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 26,
      "name": "นิคมอุตสาหกรรมแพรกษา",
      "lat": 13.569035190000022,
      "lon": 100.65282020000006,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 27,
      "name": "นิคมอุตสาหกรรมอีสเทิร์นซีบอร์ด (ระยอง)",
      "lat": 13.004485800000053,
      "lon": 101.16260750000004,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 28,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ ชลบุรี 1",
      "lat": 13.04983377800005,
      "lon": 101.09224279000006,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 29,
      "name": "นิคมอุตสาหกรรมอมตะซิตี้ ชลบุรี",
      "lat": 13.421488500000066,
      "lon": 101.00412440000008,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 30,
      "name": "นิคมอุตสาหกรรมอมตะซิตี้ ระยอง",
      "lat": 13.02386597701363,
      "lon": 101.07115751042997,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 31,
      "name": "นิคมอุตสาหกรรมปิ่นทอง (โครงการ 2)",
      "lat": 13.118954000000032,
      "lon": 101.03339800000003,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 32,
      "name": "นิคมอุตสาหกรรมปิ่นทอง",
      "lat": 13.121345950000032,
      "lon": 100.99043060000008,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 33,
      "name": "นิคมอุตสาหกรรมปิ่นทอง (โครงการ 3)",
      "lat": 13.105671255885829,
      "lon": 101.06700106658508,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 34,
      "name": "นิคมอุตสาหกรรมแหลมฉบัง",
      "lat": 13.076561000000028,
      "lon": 100.90917500000006,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 35,
      "name": "ท่าเรืออุตสาหกรรมมาบตาพุด",
      "lat": 12.665224000000025,
      "lon": 101.13304900000009,
      "operations": "สายปฎิบัติการ3"
    },
    {
      "id": 36,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ ตะวันออก (มาบตาพุด)",
      "lat": 12.703063200000031,
      "lon": 101.12631190000008,
      "operations": "สายปฎิบัติการ3"
    },
    {
      "id": 37,
      "name": "นิคมอุตสาหกรรมผาแดง",
      "lat": 12.690742000000055,
      "lon": 101.13246900000007,
      "operations": "สายปฎิบัติการ3"
    },
    {
      "id": 38,
      "name": "นิคมอุตสาหกรรมเอเชีย",
      "lat": 12.71649400000007,
      "lon": 101.10591300000004,
      "operations": "สายปฎิบัติการ3"
    },
    {
      "id": 39,
      "name": "นิคมอุตสาหกรรมอาร์ ไอ แอล",
      "lat": 12.757945000000063,
      "lon": 101.16531900000007,
      "operations": "สายปฎิบัติการ3"
    },
    {
      "id": 40,
      "name": "นิคมอุตสาหกรรมมาบตาพุด",
      "lat": 12.67868800000002,
      "lon": 101.13180600000004,
      "operations": "สายปฎิบัติการ3"
    },
    {
      "id": 41,
      "name": "นิคมอุตสาหกรรมสมาร์ท ปาร์ค",
      "lat": 12.739841908000074,
      "lon": 101.12280906200004,
      "operations": "สายปฎิบัติการ3"
    },
    {
      "id": 44,
      "name": "นิคมอุตสาหกรรมทีเอฟดี 2",
      "lat": 13.570774892000031,
      "lon": 100.98321947200009,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 47,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ ชลบุรี 2",
      "lat": 13.094588902000057,
      "lon": 101.11351620800008,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 49,
      "name": "นิคมอุตสาหกรรมซีพีจีซี",
      "lat": 12.803765938000026,
      "lon": 101.22925269200005,
      "operations": "สายปฎิบัติการ3"
    },
    {
      "id": 50,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ อินดัสเตรียล เอสเตท ระยอง",
      "lat": 12.868719838070461,
      "lon": 101.36086376330609,
      "operations": "สายปฎิบัติการ3"
    },
    {
      "id": 51,
      "name": "นิคมอุตสาหกรรมปิ่นทอง (โครงการ 6)",
      "lat": 12.852329163000036,
      "lon": 101.21748270800003,
      "operations": "สายปฎิบัติการ3"
    },
    {
      "id": 52,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ อีสเทิร์นซีบอร์ด 4",
      "lat": 12.896058797000023,
      "lon": 101.28114772800006,
      "operations": "สายปฎิบัติการ3"
    },
    {
      "id": 53,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ ระยอง 36",
      "lat": 12.89336387800006,
      "lon": 101.12463591300008,
      "operations": "สายปฎิบัติการ3"
    },
    {
      "id": 55,
      "name": "นิคมอุตสาหกรรมโรจนะชลบุรี 2 (เขาคันทรง)",
      "lat": 13.077101327000037,
      "lon": 101.13626885900004,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 56,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ อีสเทิร์นซีบอร์ด 2",
      "lat": 13.126916941000047,
      "lon": 101.15881889900004,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 58,
      "name": "นิคมอุตสาหกรรมปิ่นทอง (โครงการ 5)",
      "lat": 13.089015443000047,
      "lon": 101.16322605000005,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 59,
      "name": "นิคมอุตสาหกรรมยามาโตะ อินดัสทรีส์",
      "lat": 13.146767481000039,
      "lon": 101.39876718000005,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 60,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ อีสเทิร์นซีบอร์ด 3",
      "lat": 13.09628960600003,
      "lon": 101.28410551700006,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 61,
      "name": "นิคมอุตสาหกรรมโรจนะหนองใหญ่ จังหวัดชลบุรี",
      "lat": 13.170794615000036,
      "lon": 101.31258289400006,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 62,
      "name": "นิคมอุตสาหกรรมบ้านบึง",
      "lat": 13.275150936000044,
      "lon": 101.24514896600004,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 63,
      "name": "นิคมอุตสาหกรรมเอเซีย คลีน ชลบุรี",
      "lat": 13.231907109000076,
      "lon": 101.31623919700007,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 64,
      "name": "นิคมอุตสาหกรรมแก่งคอย",
      "lat": 14.624646000000041,
      "lon": 101.00810700000005,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 65,
      "name": "นิคมอุตสาหกรรมปิ่นทอง (โครงการ 4)",
      "lat": 13.081752217000028,
      "lon": 101.03817299200006,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 66,
      "name": "นิคมอุตสาหกรรมโรจนะแหลมฉบัง",
      "lat": 13.036467356000058,
      "lon": 100.98974999200004,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 67,
      "name": "นิคมอุตสาหกรรมฉะเชิงเทรา บลูเทค ซิตี้",
      "lat": 13.529234736000037,
      "lon": 101.01651303800008,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 68,
      "name": "นิคมอุตสาหกรรมอุดรธานี",
      "lat": 17.301297963000025,
      "lon": 102.87405096400005,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 69,
      "name": "นิคมอุตสาหกรรมบ่อทอง 33",
      "lat": 13.960939854000058,
      "lon": 101.87508894400008,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 70,
      "name": "นิคมอุตสาหกรรมเอ็กโก ระยอง",
      "lat": 12.75583830900007,
      "lon": 101.15385591100005,
      "operations": "สายปฎิบัติการ3"
    },
    {
      "id": 71,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ อีสเทิร์นซีบอร์ด 1",
      "lat": 13.068722661000038,
      "lon": 101.18655755500004,
      "operations": "สายปฎิบัติการ2"
    },
    {
      "id": 72,
      "name": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "lat": 18.60204741100006,
      "lon": 99.03726889700005,
      "operations": "สายปฎิบัติการ1"
    },
    {
      "id": 82,
      "name": "นิคมอุตสาหกรรมอมตะ สมาร์ทซิตี้ ชลบุรี",
      "lat": 13.494940441113723,
      "lon": 101.05249754589352,
      "operations": ""
    },
    {
      "id": 83,
      "name": "นิคมอุตสาหกรรมอารยะ",
      "lat": 13.576978327774249,
      "lon": 100.89104873646208,
      "operations": ""
    },
    {
      "id": 84,
      "name": "นิคมอุตสาหกรรมเฮอร์มีส",
      "lat": 12.939503915980483,
      "lon": 101.0413767378398,
      "operations": ""
    },
    {
      "id": 85,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ อีสเทิร์นซีบอร์ด 5",
      "lat": 12.843730427800528,
      "lon": 101.23641847915039,
      "operations": ""
    },
    {
      "id": 86,
      "name": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "lat": 15.6539432754888,
      "lon": 100.5827344418788,
      "operations": ""
    }
  ],
  "estate_watch": [
    {
      "id": 1,
      "name": "นิคมอุตสาหกรรมหนองแค",
      "lat": 14.386388200000056,
      "lon": 100.90357670000009,
      "operations": "สายปฎิบัติการ1",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 9,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 9,
      "max_rainfall_mm": null,
      "nearest_alert_km": 16.217707747846468,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 5,
      "name": "นิคมอุตสาหกรรมนครหลวง",
      "lat": 14.48933930000004,
      "lon": 100.59572110000005,
      "operations": "สายปฎิบัติการ1",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 23,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 23,
      "max_rainfall_mm": null,
      "nearest_alert_km": 2.4064739406342297,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 6,
      "name": "นิคมอุตสาหกรรมบางปะอิน",
      "lat": 14.207749700000022,
      "lon": 100.58967480000007,
      "operations": "สายปฎิบัติการ1",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 15,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 15,
      "max_rainfall_mm": null,
      "nearest_alert_km": 9.25031772245073,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 7,
      "name": "นิคมอุตสาหกรรมบ้านหว้า",
      "lat": 14.246309000000055,
      "lon": 100.61001200000004,
      "operations": "สายปฎิบัติการ1",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 14,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 14,
      "max_rainfall_mm": null,
      "nearest_alert_km": 4.665867272460714,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 8,
      "name": "นิคมอุตสาหกรรมสมุทรสาคร",
      "lat": 13.544000800000049,
      "lon": 100.23285600000008,
      "operations": "สายปฎิบัติการ1",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 8,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 8,
      "max_rainfall_mm": null,
      "nearest_alert_km": 4.674934171316372,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 9,
      "name": "นิคมอุตสาหกรรมสินสาคร",
      "lat": 13.546536590000073,
      "lon": 100.34361750000005,
      "operations": "สายปฎิบัติการ1",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 10,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 10,
      "max_rainfall_mm": null,
      "nearest_alert_km": 4.60388187720373,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 10,
      "name": "นิคมอุตสาหกรรมราชบุรี",
      "lat": 13.637294430000056,
      "lon": 99.85002164000008,
      "operations": "สายปฎิบัติการ1",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 5,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 5,
      "max_rainfall_mm": null,
      "nearest_alert_km": 3.6632876362743403,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 11,
      "name": "นิคมอุตสาหกรรมมหาราชนคร",
      "lat": 13.542029030000036,
      "lon": 100.19885420000008,
      "operations": "สายปฎิบัติการ1",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 10,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 10,
      "max_rainfall_mm": null,
      "nearest_alert_km": 5.96409557705208,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 12,
      "name": "นิคมอุตสาหกรรมภาคเหนือ",
      "lat": 18.591755000000035,
      "lon": 99.04487700000004,
      "operations": "สายปฎิบัติการ1",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 9,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 9,
      "max_rainfall_mm": null,
      "nearest_alert_km": 7.15377827813516,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 14,
      "name": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "lat": 7.008259800000075,
      "lon": 100.35980570000004,
      "operations": "สายปฎิบัติการ1",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 17,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 17,
      "max_rainfall_mm": null,
      "nearest_alert_km": 3.183177745060809,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 15,
      "name": "นิคมอุตสาหกรรมสงขลา",
      "lat": 6.541849830000046,
      "lon": 100.41360340000006,
      "operations": "สายปฎิบัติการ1",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 2,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 2,
      "max_rainfall_mm": null,
      "nearest_alert_km": 18.29739283152536,
      "latest_observed_at": "2026-12-31 17:00"
    },
    {
      "id": 16,
      "name": "นิคมอุตสาหกรรมเวลโกรว์",
      "lat": 13.570618000000023,
      "lon": 100.92248000000006,
      "operations": "สายปฎิบัติการ2",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 5,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 5,
      "max_rainfall_mm": null,
      "nearest_alert_km": 8.832622883882104,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 17,
      "name": "นิคมอุตสาหกรรมเกตเวย์ ซิตี้",
      "lat": 13.614694000000043,
      "lon": 101.32956700000005,
      "operations": "สายปฎิบัติการ2",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 4,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 4,
      "max_rainfall_mm": null,
      "nearest_alert_km": 12.70008602758719,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 18,
      "name": "นิคมอุตสาหกรรมเอเซีย (สุวรรณภูมิ)",
      "lat": 13.65990380000005,
      "lon": 100.91148330000004,
      "operations": "สายปฎิบัติการ1",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 6,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 6,
      "max_rainfall_mm": null,
      "nearest_alert_km": 12.030145507083846,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 19,
      "name": "นิคมอุตสาหกรรมทีเอฟดี 1",
      "lat": 13.56379732000005,
      "lon": 100.99491850000004,
      "operations": "สายปฎิบัติการ2",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 5,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 5,
      "max_rainfall_mm": null,
      "nearest_alert_km": 1.7752687912394733,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 20,
      "name": "นิคมอุตสาหกรรมสระแก้ว",
      "lat": 13.723897680000052,
      "lon": 102.55463240000006,
      "operations": "สายปฎิบัติการ2",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 3,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 3,
      "max_rainfall_mm": null,
      "nearest_alert_km": 7.282739229159408,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 21,
      "name": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "lat": 13.906178630000058,
      "lon": 101.65291820000004,
      "operations": "สายปฎิบัติการ2",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 4,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 4,
      "max_rainfall_mm": null,
      "nearest_alert_km": 16.420246087795622,
      "latest_observed_at": "2026-12-31 17:00"
    },
    {
      "id": 24,
      "name": "นิคมอุตสาหกรรมบางพลี",
      "lat": 13.57506305000004,
      "lon": 100.79479772200006,
      "operations": "สายปฎิบัติการ1",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 7,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 7,
      "max_rainfall_mm": null,
      "nearest_alert_km": 10.518375340120038,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 29,
      "name": "นิคมอุตสาหกรรมอมตะซิตี้ ชลบุรี",
      "lat": 13.421488500000066,
      "lon": 101.00412440000008,
      "operations": "สายปฎิบัติการ2",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 2,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 2,
      "max_rainfall_mm": null,
      "nearest_alert_km": 14.183489533396038,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 44,
      "name": "นิคมอุตสาหกรรมทีเอฟดี 2",
      "lat": 13.570774892000031,
      "lon": 100.98321947200009,
      "operations": "สายปฎิบัติการ2",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 6,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 6,
      "max_rainfall_mm": null,
      "nearest_alert_km": 3.0979043867166878,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 64,
      "name": "นิคมอุตสาหกรรมแก่งคอย",
      "lat": 14.624646000000041,
      "lon": 101.00810700000005,
      "operations": "สายปฎิบัติการ1",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 9,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 9,
      "max_rainfall_mm": null,
      "nearest_alert_km": 13.394951271729203,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 67,
      "name": "นิคมอุตสาหกรรมฉะเชิงเทรา บลูเทค ซิตี้",
      "lat": 13.529234736000037,
      "lon": 101.01651303800008,
      "operations": "สายปฎิบัติการ2",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 4,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 4,
      "max_rainfall_mm": null,
      "nearest_alert_km": 2.7582426638140114,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 68,
      "name": "นิคมอุตสาหกรรมอุดรธานี",
      "lat": 17.301297963000025,
      "lon": 102.87405096400005,
      "operations": "สายปฎิบัติการ1",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 5,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 5,
      "max_rainfall_mm": null,
      "nearest_alert_km": 16.13408602290715,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 69,
      "name": "นิคมอุตสาหกรรมบ่อทอง 33",
      "lat": 13.960939854000058,
      "lon": 101.87508894400008,
      "operations": "สายปฎิบัติการ2",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 6,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 6,
      "max_rainfall_mm": null,
      "nearest_alert_km": 11.262984530747252,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 72,
      "name": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "lat": 18.60204741100006,
      "lon": 99.03726889700005,
      "operations": "สายปฎิบัติการ1",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 9,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 9,
      "max_rainfall_mm": null,
      "nearest_alert_km": 6.384441677806887,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 82,
      "name": "นิคมอุตสาหกรรมอมตะ สมาร์ทซิตี้ ชลบุรี",
      "lat": 13.494940441113723,
      "lon": 101.05249754589352,
      "operations": "",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 3,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 3,
      "max_rainfall_mm": null,
      "nearest_alert_km": 8.186112995160817,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 83,
      "name": "นิคมอุตสาหกรรมอารยะ",
      "lat": 13.576978327774249,
      "lon": 100.89104873646208,
      "operations": "",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 4,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 4,
      "max_rainfall_mm": null,
      "nearest_alert_km": 12.29672311989434,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 86,
      "name": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "lat": 15.6539432754888,
      "lon": 100.5827344418788,
      "operations": "",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "alert_station_count": 1,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 1,
      "max_rainfall_mm": null,
      "nearest_alert_km": 26.67303898721316,
      "latest_observed_at": "2026-12-31 17:00"
    },
    {
      "id": 2,
      "name": "นิคมอุตสาหกรรมลาดกระบัง",
      "lat": 13.758255900000053,
      "lon": 100.78931830000005,
      "operations": "สายปฎิบัติการ1",
      "status": "วิกฤต",
      "severity_score": 3,
      "alert_station_count": 10,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 10,
      "max_rainfall_mm": null,
      "nearest_alert_km": 2.0362140416044405,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 3,
      "name": "นิคมอุตสาหกรรมบางชัน",
      "lat": 13.803881000000045,
      "lon": 100.70475700000009,
      "operations": "สายปฎิบัติการ1",
      "status": "วิกฤต",
      "severity_score": 3,
      "alert_station_count": 16,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 16,
      "max_rainfall_mm": null,
      "nearest_alert_km": 11.986228512238855,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 4,
      "name": "นิคมอุตสาหกรรมอัญธานี",
      "lat": 13.686102000000062,
      "lon": 100.70771200000007,
      "operations": "สายปฎิบัติการ1",
      "status": "วิกฤต",
      "severity_score": 3,
      "alert_station_count": 11,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 11,
      "max_rainfall_mm": null,
      "nearest_alert_km": 10.202214564103116,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 13,
      "name": "นิคมอุตสาหกรรมพิจิตร",
      "lat": 16.575362700000024,
      "lon": 100.14894520000007,
      "operations": "สายปฎิบัติการ1",
      "status": "วิกฤต",
      "severity_score": 3,
      "alert_station_count": 6,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 6,
      "max_rainfall_mm": null,
      "nearest_alert_km": 20.60824297575545,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 22,
      "name": "นิคมอุตสาหกรรมหลักชัยเมืองยาง",
      "lat": 12.727359730000046,
      "lon": 101.45593100000008,
      "operations": "สายปฎิบัติการ3",
      "status": "วิกฤต",
      "severity_score": 3,
      "alert_station_count": 3,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 3,
      "max_rainfall_mm": null,
      "nearest_alert_km": 21.55275682743432,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 23,
      "name": "นิคมอุตสาหกรรมบางปู",
      "lat": 13.551394000000071,
      "lon": 100.66827800000004,
      "operations": "สายปฎิบัติการ1",
      "status": "วิกฤต",
      "severity_score": 3,
      "alert_station_count": 8,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 8,
      "max_rainfall_mm": null,
      "nearest_alert_km": 10.49470424209022,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 25,
      "name": "นิคมอุตสาหกรรมบางปู (เหนือ)",
      "lat": 13.551394000000071,
      "lon": 100.66827800000004,
      "operations": "สายปฎิบัติการ1",
      "status": "วิกฤต",
      "severity_score": 3,
      "alert_station_count": 8,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 8,
      "max_rainfall_mm": null,
      "nearest_alert_km": 10.49470424209022,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 26,
      "name": "นิคมอุตสาหกรรมแพรกษา",
      "lat": 13.569035190000022,
      "lon": 100.65282020000006,
      "operations": "สายปฎิบัติการ1",
      "status": "วิกฤต",
      "severity_score": 3,
      "alert_station_count": 8,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 8,
      "max_rainfall_mm": null,
      "nearest_alert_km": 8.540324535327358,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 27,
      "name": "นิคมอุตสาหกรรมอีสเทิร์นซีบอร์ด (ระยอง)",
      "lat": 13.004485800000053,
      "lon": 101.16260750000004,
      "operations": "สายปฎิบัติการ2",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 1,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 1,
      "max_rainfall_mm": null,
      "nearest_alert_km": 22.896520903983966,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 35,
      "name": "ท่าเรืออุตสาหกรรมมาบตาพุด",
      "lat": 12.665224000000025,
      "lon": 101.13304900000009,
      "operations": "สายปฎิบัติการ3",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 2,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 2,
      "max_rainfall_mm": null,
      "nearest_alert_km": 13.13054124918554,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 36,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ ตะวันออก (มาบตาพุด)",
      "lat": 12.703063200000031,
      "lon": 101.12631190000008,
      "operations": "สายปฎิบัติการ3",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 2,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 2,
      "max_rainfall_mm": null,
      "nearest_alert_km": 11.73364334398306,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 37,
      "name": "นิคมอุตสาหกรรมผาแดง",
      "lat": 12.690742000000055,
      "lon": 101.13246900000007,
      "operations": "สายปฎิบัติการ3",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 2,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 2,
      "max_rainfall_mm": null,
      "nearest_alert_km": 11.655572721313916,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 38,
      "name": "นิคมอุตสาหกรรมเอเชีย",
      "lat": 12.71649400000007,
      "lon": 101.10591300000004,
      "operations": "สายปฎิบัติการ3",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 2,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 2,
      "max_rainfall_mm": null,
      "nearest_alert_km": 13.498206811257244,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 39,
      "name": "นิคมอุตสาหกรรมอาร์ ไอ แอล",
      "lat": 12.757945000000063,
      "lon": 101.16531900000007,
      "operations": "สายปฎิบัติการ3",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 2,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 2,
      "max_rainfall_mm": null,
      "nearest_alert_km": 7.192908582449252,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 40,
      "name": "นิคมอุตสาหกรรมมาบตาพุด",
      "lat": 12.67868800000002,
      "lon": 101.13180600000004,
      "operations": "สายปฎิบัติการ3",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 2,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 2,
      "max_rainfall_mm": null,
      "nearest_alert_km": 12.37875399626464,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 41,
      "name": "นิคมอุตสาหกรรมสมาร์ท ปาร์ค",
      "lat": 12.739841908000074,
      "lon": 101.12280906200004,
      "operations": "สายปฎิบัติการ3",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 2,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 2,
      "max_rainfall_mm": null,
      "nearest_alert_km": 11.454059287411958,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 49,
      "name": "นิคมอุตสาหกรรมซีพีจีซี",
      "lat": 12.803765938000026,
      "lon": 101.22925269200005,
      "operations": "สายปฎิบัติการ3",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 2,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 2,
      "max_rainfall_mm": null,
      "nearest_alert_km": 7.316758839087152,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 50,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ อินดัสเตรียล เอสเตท ระยอง",
      "lat": 12.868719838070461,
      "lon": 101.36086376330609,
      "operations": "สายปฎิบัติการ3",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 2,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 2,
      "max_rainfall_mm": null,
      "nearest_alert_km": 6.807575134903321,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 51,
      "name": "นิคมอุตสาหกรรมปิ่นทอง (โครงการ 6)",
      "lat": 12.852329163000036,
      "lon": 101.21748270800003,
      "operations": "สายปฎิบัติการ3",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 2,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 2,
      "max_rainfall_mm": null,
      "nearest_alert_km": 9.098279075215103,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 52,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ อีสเทิร์นซีบอร์ด 4",
      "lat": 12.896058797000023,
      "lon": 101.28114772800006,
      "operations": "สายปฎิบัติการ3",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 2,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 2,
      "max_rainfall_mm": null,
      "nearest_alert_km": 5.6523093721227236,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 53,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ ระยอง 36",
      "lat": 12.89336387800006,
      "lon": 101.12463591300008,
      "operations": "สายปฎิบัติการ3",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 2,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 2,
      "max_rainfall_mm": null,
      "nearest_alert_km": 19.775135848211736,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 60,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ อีสเทิร์นซีบอร์ด 3",
      "lat": 13.09628960600003,
      "lon": 101.28410551700006,
      "operations": "สายปฎิบัติการ2",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 1,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 1,
      "max_rainfall_mm": null,
      "nearest_alert_km": 27.539102019134173,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 70,
      "name": "นิคมอุตสาหกรรมเอ็กโก ระยอง",
      "lat": 12.75583830900007,
      "lon": 101.15385591100005,
      "operations": "สายปฎิบัติการ3",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 2,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 2,
      "max_rainfall_mm": null,
      "nearest_alert_km": 8.325202663257581,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 71,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ อีสเทิร์นซีบอร์ด 1",
      "lat": 13.068722661000038,
      "lon": 101.18655755500004,
      "operations": "สายปฎิบัติการ2",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 1,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 1,
      "max_rainfall_mm": null,
      "nearest_alert_km": 27.39688878611207,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 84,
      "name": "นิคมอุตสาหกรรมเฮอร์มีส",
      "lat": 12.939503915980483,
      "lon": 101.0413767378398,
      "operations": "",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 1,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 1,
      "max_rainfall_mm": null,
      "nearest_alert_km": 29.914156745530203,
      "latest_observed_at": "2026-12-31 17:40"
    },
    {
      "id": 85,
      "name": "นิคมอุตสาหกรรมดับบลิวเอชเอ อีสเทิร์นซีบอร์ด 5",
      "lat": 12.843730427800528,
      "lon": 101.23641847915039,
      "operations": "",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "alert_station_count": 2,
      "rain_alert_count": 0,
      "heavy_rain_alert_count": 0,
      "water_alert_count": 2,
      "max_rainfall_mm": null,
      "nearest_alert_km": 7.06507776964934,
      "latest_observed_at": "2026-12-31 17:40"
    }
  ],
  "stations": [
    {
      "kind": "waterlevel",
      "station": "วัดบางไผ่นารถ",
      "station_code": "T.15",
      "province": "นครปฐม",
      "district": "บางเลน",
      "lat": 14.0518,
      "lon": 100.17534,
      "waterlevel_msl": 1.82,
      "storage_percent": 100.27,
      "bankfull_msl": null,
      "value_text": "1.82 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 47.92524049208975,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "วัดท่ากระบือ",
      "station_code": "TTC09",
      "province": "สมุทรสาคร",
      "district": "กระทุ่มแบน",
      "lat": 13.662052,
      "lon": 100.223332,
      "waterlevel_msl": 0.36,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "0.36 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 13.166988830996637,
      "nearest_estate": "นิคมอุตสาหกรรมสมุทรสาคร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "วัดสง่างาม",
      "station_code": "TKgt52",
      "province": "ปราจีนบุรี",
      "district": "เมืองปราจีนบุรี",
      "lat": 14.031635,
      "lon": 101.42646,
      "waterlevel_msl": 0.83,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "0.83 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 28.137859157261943,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สมบูรณ์",
      "station_code": "TNy9",
      "province": "นครนายก",
      "district": "องครักษ์",
      "lat": 13.970389,
      "lon": 101.138699,
      "waterlevel_msl": 0.83,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "0.83 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 42.3540411127709,
      "nearest_estate": "นิคมอุตสาหกรรมเอเซีย (สุวรรณภูมิ)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "หอทอง",
      "station_code": "TKgt61",
      "province": "ปราจีนบุรี",
      "district": "บ้านสร้าง",
      "lat": 13.960857,
      "lon": 101.216475,
      "waterlevel_msl": 2.2,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "2.2 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 40.38261214685205,
      "nearest_estate": "นิคมอุตสาหกรรมเกตเวย์ ซิตี้",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "อ.บางคนที",
      "station_code": "TK.57",
      "province": "สมุทรสงคราม",
      "district": "บางคนที",
      "lat": 13.4689,
      "lon": 99.9401,
      "waterlevel_msl": 1.58,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "1.58 ม.รทก.",
      "observed_at": "2026-12-31 12:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 21.105129795715424,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สถานีคลองส่งน้ำแม่แตง",
      "station_code": "TUP.19",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.804512,
      "lon": 98.959762,
      "waterlevel_msl": 321.45,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "321.45 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 23.94734582105726,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "เขื่อนแม่กวงอุดมธารา",
      "station_code": "TUP.12",
      "province": "เชียงใหม่",
      "district": "ดอยสะเก็ด",
      "lat": 18.929542,
      "lon": 99.127708,
      "waterlevel_msl": 377.79,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "377.79 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 37.64000523472821,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านตะเภาลาย",
      "station_code": "TKgt53",
      "province": "ปราจีนบุรี",
      "district": "บ้านสร้าง",
      "lat": 14.012733,
      "lon": 101.265193,
      "waterlevel_msl": 1.01,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "1.01 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 43.48505998336849,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ฝายคลองสุคต",
      "station_code": "TS.22",
      "province": "สระบุรี",
      "district": "วังม่วง",
      "lat": 14.863621,
      "lon": 101.119957,
      "waterlevel_msl": 47.58,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "47.58 ม.รทก.",
      "observed_at": "2026-12-31 15:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 29.16809110290915,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สถานี ชป.คลองวาด",
      "station_code": "STN01",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.990953,
      "lon": 100.38278,
      "waterlevel_msl": 12.64,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "12.64 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 3.183177745060809,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สถานี X.181",
      "station_code": "STN02",
      "province": "สงขลา",
      "district": "บางกล่ำ",
      "lat": 7.060311,
      "lon": 100.454271,
      "waterlevel_msl": 0.49,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "0.49 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 11.923906869186597,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองห้วยเผยอ",
      "station_code": "TSL36",
      "province": "พัทลุง",
      "district": "ปากพะยูน",
      "lat": 7.277592,
      "lon": 100.33808,
      "waterlevel_msl": 2.2,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "2.2 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 30.0441492242339,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานเขาโค้ง",
      "station_code": "TY.56",
      "province": "สุโขทัย",
      "district": "กงไกรลาศ",
      "lat": 16.925978,
      "lon": 99.890301,
      "waterlevel_msl": 41.26,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "41.26 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 47.7324180155879,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "เขื่อนทดน้ำบางปะกง",
      "station_code": "TKgt58",
      "province": "ฉะเชิงเทรา",
      "district": "เมืองฉะเชิงเทรา",
      "lat": 13.706797,
      "lon": 101.136945,
      "waterlevel_msl": 0.97,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "0.97 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 22.09939112273897,
      "nearest_estate": "นิคมอุตสาหกรรมทีเอฟดี 1",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ประจันตคาม",
      "station_code": "TKgt51",
      "province": "ปราจีนบุรี",
      "district": "ประจันตคาม",
      "lat": 14.069966,
      "lon": 101.518579,
      "waterlevel_msl": 0.67,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "0.67 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 23.27638078151886,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานห้วยลม",
      "station_code": "TKH.119",
      "province": "อุดรธานี",
      "district": "หนองวัวซอ",
      "lat": 17.323277,
      "lon": 102.543788,
      "waterlevel_msl": 133.53,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "133.53 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 35.144952484662454,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองตงตอนบน",
      "station_code": "TSL37",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.817693,
      "lon": 100.553952,
      "waterlevel_msl": 39.34,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "39.34 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 30.138215549802513,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ฝายท่าเชียด",
      "station_code": "TX21A",
      "province": "พัทลุง",
      "district": "บางแก้ว",
      "lat": 7.361018,
      "lon": 100.1085,
      "waterlevel_msl": 22.22,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "22.22 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 48.03374283041742,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองตงตอนล่าง",
      "station_code": "TSL38",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.848806,
      "lon": 100.471146,
      "waterlevel_msl": 10.27,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "10.27 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 21.57347033053051,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "วัดบางคนฑีใน",
      "station_code": "TK.72",
      "province": "สมุทรสงคราม",
      "district": "บางคนที",
      "lat": 13.4913,
      "lon": 99.9445,
      "waterlevel_msl": 1.02,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "1.02 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 19.178957036570175,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ปตร.ท่าช้าง-บางกล่ำ",
      "station_code": "TSL28",
      "province": "สงขลา",
      "district": "บางกล่ำ",
      "lat": 7.127928,
      "lon": 100.433274,
      "waterlevel_msl": 0.71,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "0.71 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 15.581715399865779,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "เขื่อนนายก",
      "station_code": "TNy11",
      "province": "นครนายก",
      "district": "เมืองนครนายก",
      "lat": 14.18205,
      "lon": 101.162164,
      "waterlevel_msl": 3.66,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "3.66 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 35.95410833234516,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองแม่น้ำใน(โพธิ์แทน)",
      "station_code": "TNy10",
      "province": "นครนายก",
      "district": "องครักษ์",
      "lat": 14.212921,
      "lon": 100.942453,
      "waterlevel_msl": 1.15,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "1.15 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 19.73828437653031,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ศรีมหาโพธิ์",
      "station_code": "TKgt62",
      "province": "ปราจีนบุรี",
      "district": "ศรีมหาโพธิ",
      "lat": 13.973075,
      "lon": 101.512525,
      "waterlevel_msl": 1.82,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "1.82 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 16.878766058468745,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองหวะตอนบน",
      "station_code": "TSL39",
      "province": "สงขลา",
      "district": "นาหม่อม",
      "lat": 6.969362,
      "lon": 100.558293,
      "waterlevel_msl": 19.84,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "19.84 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 22.329694424387654,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "อ่างเก็บน้ำห้วยยาง",
      "station_code": "TTL.01",
      "province": "สระแก้ว",
      "district": "ตาพระยา",
      "lat": 14.013375,
      "lon": 102.644844,
      "waterlevel_msl": 101.72,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "101.72 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 33.629371981357586,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านฟากห้วย",
      "station_code": "TTL.04",
      "province": "สระแก้ว",
      "district": "อรัญประเทศ",
      "lat": 13.684085,
      "lon": 102.501103,
      "waterlevel_msl": 38.61,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "38.61 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 7.282739229159408,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สถานีแม่น้ำปิงที่ฝายหนองสลีก",
      "station_code": "TUP.10",
      "province": "ลำพูน",
      "district": "ป่าซาง",
      "lat": 18.525197,
      "lon": 98.902161,
      "waterlevel_msl": 285.41,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "285.41 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 16.60868138155647,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านโพธิ์",
      "station_code": "TKgt56",
      "province": "ฉะเชิงเทรา",
      "district": "บ้านโพธิ์",
      "lat": 13.58335,
      "lon": 101.070917,
      "waterlevel_msl": 0.6,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "0.6 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 8.413886475651438,
      "nearest_estate": "นิคมอุตสาหกรรมฉะเชิงเทรา บลูเทค ซิตี้",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ปตร.อู่ตะเภา",
      "station_code": "TSL24",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.987824,
      "lon": 100.462205,
      "waterlevel_msl": 2.63,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "2.63 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 11.527643673342766,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านเนินหินกอง",
      "station_code": "TKgt48",
      "province": "ปราจีนบุรี",
      "district": "กบินทร์บุรี",
      "lat": 13.782015,
      "lon": 101.900566,
      "waterlevel_msl": 22.82,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "22.82 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 20.084732908100303,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สถานีฝายวังปาน",
      "station_code": "TUP.22",
      "province": "เชียงใหม่",
      "district": "จอมทอง",
      "lat": 18.405082,
      "lon": 98.702804,
      "waterlevel_msl": 272.82,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "272.82 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 41.51530649466649,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานข้ามลำภาชี",
      "station_code": "TK.68",
      "province": "ราชบุรี",
      "district": "จอมบึง",
      "lat": 13.7521,
      "lon": 99.4374,
      "waterlevel_msl": 53.67,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "53.67 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 46.3689507943451,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานห้วยน้ำขุ่น",
      "station_code": "TKH.124",
      "province": "อุดรธานี",
      "district": "เพ็ญ",
      "lat": 17.550091,
      "lon": 102.958432,
      "waterlevel_msl": 169.39,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "169.39 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 29.07690450503529,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ฝายท่าลาด",
      "station_code": "TKgt59",
      "province": "ฉะเชิงเทรา",
      "district": "พนมสารคาม",
      "lat": 13.707719,
      "lon": 101.401415,
      "waterlevel_msl": 2.53,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "2.53 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 12.932995220382105,
      "nearest_estate": "นิคมอุตสาหกรรมเกตเวย์ ซิตี้",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านผังปาล์ม 1",
      "station_code": "LA07 (TX.336)",
      "province": "สตูล",
      "district": "มะนัง",
      "lat": 6.998849,
      "lon": 99.911013,
      "waterlevel_msl": 14.26,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "14.26 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 49.54217177724728,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ศูนย์การเรียนรู้ อบต.เตาไห",
      "station_code": "TKH.121",
      "province": "อุดรธานี",
      "district": "เพ็ญ",
      "lat": 17.638449,
      "lon": 103.098806,
      "waterlevel_msl": 158.71,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "158.71 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 44.42692268951202,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "TC.60",
      "station_code": "TC.60",
      "province": "นครสวรรค์",
      "district": "ท่าตะโก",
      "lat": 15.67,
      "lon": 100.334167,
      "waterlevel_msl": 24.5,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "24.5 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 26.67303898721316,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "เหนือเขื่อนป่าสัก",
      "station_code": "TS.10",
      "province": "ลพบุรี",
      "district": "พัฒนานิคม",
      "lat": 14.848254,
      "lon": 101.090205,
      "waterlevel_msl": 41.12,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "41.12 ม.รทก.",
      "observed_at": "2026-12-31 16:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 26.384962279972882,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านพรุพร้อ",
      "station_code": "TX69",
      "province": "สงขลา",
      "district": "รัตภูมิ",
      "lat": 7.19253,
      "lon": 100.221,
      "waterlevel_msl": 25.96,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "25.96 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 25.581632172415926,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สถานีบ่อยาง",
      "station_code": "TSL09",
      "province": "สงขลา",
      "district": "เมืองสงขลา",
      "lat": 7.200311,
      "lon": 100.587907,
      "waterlevel_msl": 0.66,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "0.66 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 33.007849785401035,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านหนองน้ำใส",
      "station_code": "TTL.02",
      "province": "สระแก้ว",
      "district": "วัฒนานคร",
      "lat": 13.85454,
      "lon": 102.377483,
      "waterlevel_msl": 65.55,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "65.55 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 24.020798806607928,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองหวะตอนล่าง",
      "station_code": "TSL40",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.987312,
      "lon": 100.474043,
      "waterlevel_msl": 1.16,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "1.16 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 12.82134403938696,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สถานีคลองรำใหญ่",
      "station_code": "STN10",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.761329,
      "lon": 100.399158,
      "waterlevel_msl": 20.56,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "20.56 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 24.457064560132796,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านอุใดใต้",
      "station_code": "LA04 (TX.334)",
      "province": "สตูล",
      "district": "ควนกาหลง",
      "lat": 6.928031,
      "lon": 99.935987,
      "waterlevel_msl": 23.88,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "23.88 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 47.62145726325911,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บางขนาก",
      "station_code": "TKgt60",
      "province": "ฉะเชิงเทรา",
      "district": "บางน้ำเปรี้ยว",
      "lat": 13.874795,
      "lon": 101.141647,
      "waterlevel_msl": 0.81,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "0.81 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 34.479976734366765,
      "nearest_estate": "นิคมอุตสาหกรรมเอเซีย (สุวรรณภูมิ)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สถานีโครงการชลประทานแม่ปิงเก่า",
      "station_code": "TUP.18",
      "province": "เชียงใหม่",
      "district": "สารภี",
      "lat": 18.690973,
      "lon": 98.987948,
      "waterlevel_msl": 295.9,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "295.9 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 11.170325905245045,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สถานีฝายกุมภวาปี",
      "station_code": "LP-02",
      "province": "อุดรธานี",
      "district": "กุมภวาปี",
      "lat": 17.0762,
      "lon": 103.0233,
      "waterlevel_msl": 166.44,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "166.44 ม.รทก.",
      "observed_at": "2026-12-31 16:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 29.628593181156308,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สถานีแม่น้ำปิง (P.1) สะพานนวรัฐ",
      "station_code": "TP.1",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.787005,
      "lon": 99.005066,
      "waterlevel_msl": 301.78,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "301.78 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 20.84416942539745,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "TW.30",
      "station_code": "TW.30",
      "province": "ลำปาง",
      "district": "เกาะคา",
      "lat": 18.241214,
      "lon": 99.316761,
      "waterlevel_msl": 240.91,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "240.91 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 48.39494078518871,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "TW.29",
      "station_code": "TW.29",
      "province": "ลำปาง",
      "district": "ห้างฉัตร",
      "lat": 18.368642,
      "lon": 99.326625,
      "waterlevel_msl": 304.49,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "304.49 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 38.708831039853074,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองเหมืองตะกั่ว",
      "station_code": "TSL35",
      "province": "พัทลุง",
      "district": "ตะโหมด",
      "lat": 7.26871,
      "lon": 100.094388,
      "waterlevel_msl": 37.24,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "37.24 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 41.18610578740122,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สถานี X.112",
      "station_code": "STN11",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.705239,
      "lon": 100.433266,
      "waterlevel_msl": 20.74,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "20.74 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 18.29739283152536,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สถานีคลองหวะ",
      "station_code": "STN07",
      "province": "สงขลา",
      "district": "นาหม่อม",
      "lat": 6.970027,
      "lon": 100.515863,
      "waterlevel_msl": 14.06,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "14.06 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 17.740743742646153,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สถานีคลองต่ำ",
      "station_code": "STN05",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.975436,
      "lon": 100.36767,
      "waterlevel_msl": 16.16,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "16.16 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 3.7516262325205503,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "วัดจอมเกษ",
      "station_code": "TS.25",
      "province": "พระนครศรีอยุธยา",
      "district": "บางปะหัน",
      "lat": 14.414349,
      "lon": 100.55782,
      "waterlevel_msl": 1.24,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "1.24 ม.รทก.",
      "observed_at": "2026-12-31 16:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 9.283656836824175,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "อ่างเก็บน้ำห้วยหลวง",
      "station_code": "TKH.130",
      "province": "อุดรธานี",
      "district": "หนองวัวซอ",
      "lat": 17.375118,
      "lon": 102.599133,
      "waterlevel_msl": 200.85,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "200.85 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 30.312998761667174,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "โรงเรียนบ้านลาดใหญ่สามัคคี",
      "station_code": "TK.74",
      "province": "สมุทรสงคราม",
      "district": "เมืองสมุทรสงคราม",
      "lat": 13.482,
      "lon": 100.044,
      "waterlevel_msl": 1.08,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "1.08 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 18.023939117114256,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "โรงเรียนวัดบางปลา",
      "station_code": "TTC07",
      "province": "นครปฐม",
      "district": "บางเลน",
      "lat": 13.983198,
      "lon": 100.179057,
      "waterlevel_msl": 1.68,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "1.68 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 49.10232557437147,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "อบต. บ้านแมด",
      "station_code": "TKH.128",
      "province": "อุดรธานี",
      "district": "เมืองอุดรธานี",
      "lat": 17.445194,
      "lon": 102.854528,
      "waterlevel_msl": 167.89,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "167.89 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 16.13408602290715,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองส้ม",
      "station_code": "TS.23",
      "province": "ลพบุรี",
      "district": "พัฒนานิคม",
      "lat": 14.822028,
      "lon": 101.014594,
      "waterlevel_msl": 33.91,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "33.91 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 21.958961752754117,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองเพรียว",
      "station_code": "TS.24",
      "province": "สระบุรี",
      "district": "เมืองสระบุรี",
      "lat": 14.529712,
      "lon": 100.931485,
      "waterlevel_msl": 14.45,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "14.45 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 13.394951271729203,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "TW.28",
      "station_code": "TW.28",
      "province": "ลำปาง",
      "district": "เมืองปาน",
      "lat": 18.559259,
      "lon": 99.466838,
      "waterlevel_msl": 289.75,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "289.75 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 44.62214506278063,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "อำเภอโพธิ์ประทับช้าง จ.พิจิตร",
      "station_code": "TY.42",
      "province": "พิจิตร",
      "district": "โพธิ์ประทับช้าง",
      "lat": 16.310319,
      "lon": 100.271461,
      "waterlevel_msl": 27.96,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "27.96 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 32.23801708576194,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "วัดท่าไม้",
      "station_code": "TY.58",
      "province": "นครสวรรค์",
      "district": "ชุมแสง",
      "lat": 15.915063,
      "lon": 100.247163,
      "waterlevel_msl": 19.93,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "19.93 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 46.1772366654261,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ปตร.บ้านวังสะตือ",
      "station_code": "TY.57",
      "province": "พิษณุโลก",
      "district": "บางระกำ",
      "lat": 16.87341,
      "lon": 100.02551,
      "waterlevel_msl": 39.76,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "39.76 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 35.6529638557236,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "แม่น้ำยม ปากคลองเข้า ปตร.บางพระ",
      "station_code": "TY.55",
      "province": "สุโขทัย",
      "district": "เมืองสุโขทัย",
      "lat": 16.9145,
      "lon": 99.8438,
      "waterlevel_msl": 41.77,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "41.77 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 49.77735864308142,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "T.ปตร.ผักไห่",
      "station_code": "T.PhakhaiRegulator",
      "province": "พระนครศรีอยุธยา",
      "district": "ผักไห่",
      "lat": 14.43626,
      "lon": 100.375495,
      "waterlevel_msl": 2.66,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "2.66 ม.รทก.",
      "observed_at": "2026-12-31 16:00",
      "status": "ล้นตลิ่ง",
      "severity_score": 4,
      "distance_km": 24.435510867872697,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ปตร. คลองลัดบางยอ 2",
      "station_code": "BKC004",
      "province": "สมุทรปราการ",
      "district": "พระประแดง",
      "lat": 13.661021,
      "lon": 100.56727,
      "waterlevel_msl": 0.9,
      "storage_percent": 99.8,
      "bankfull_msl": null,
      "value_text": "0.9 ม.รทก.",
      "observed_at": "2026-12-29 18:50",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 13.787576568422011,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "หน้าที่ว่าการอำเภอ",
      "station_code": "T.1",
      "province": "นครปฐม",
      "district": "นครชัยศรี",
      "lat": 13.80171,
      "lon": 100.18788,
      "waterlevel_msl": 1.33,
      "storage_percent": 98.44,
      "bankfull_msl": null,
      "value_text": "1.33 ม.รทก.",
      "observed_at": "2026-12-29 23:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 28.899540221319374,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "การประปายโสธร",
      "station_code": "E.2A",
      "province": "ยโสธร",
      "district": "เมืองยโสธร",
      "lat": 14.55523,
      "lon": 100.76251,
      "waterlevel_msl": 123.96,
      "storage_percent": 98.36,
      "bankfull_msl": null,
      "value_text": "123.96 ม.รทก.",
      "observed_at": "2026-12-31 16:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 19.39097956545262,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ปากรอ",
      "station_code": "SLA005",
      "province": "สงขลา",
      "district": "สิงหนคร",
      "lat": 7.261514,
      "lon": 100.42447,
      "waterlevel_msl": 0.84,
      "storage_percent": 98.16,
      "bankfull_msl": null,
      "value_text": "0.84 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 29.050330940229774,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานข้ามคลองอู่ตะเภา",
      "station_code": "ONE037",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 7.134997,
      "lon": 100.45321,
      "waterlevel_msl": 0.66,
      "storage_percent": 96.71,
      "bankfull_msl": null,
      "value_text": "0.66 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 17.45953341454558,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านค่าย",
      "station_code": "E.23",
      "province": "ชัยภูมิ",
      "district": "เนินสง่า",
      "lat": 14.77645,
      "lon": 101.06576,
      "waterlevel_msl": 179.35,
      "storage_percent": 96.6,
      "bankfull_msl": null,
      "value_text": "179.35 ม.รทก.",
      "observed_at": "2026-12-31 16:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 17.982757218602618,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "รร.บ้านสามพราน",
      "station_code": "T.14",
      "province": "นครปฐม",
      "district": "สามพราน",
      "lat": 13.72357,
      "lon": 100.21601,
      "waterlevel_msl": 1.06,
      "storage_percent": 95.79,
      "bankfull_msl": null,
      "value_text": "1.06 ม.รทก.",
      "observed_at": "2026-12-29 23:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 20.04999544602598,
      "nearest_estate": "นิคมอุตสาหกรรมสมุทรสาคร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านหนองม่วง",
      "station_code": "E.75",
      "province": "กาฬสินธุ์",
      "district": "ยางตลาด",
      "lat": 14.64862,
      "lon": 100.57396,
      "waterlevel_msl": 137.83,
      "storage_percent": 95.42,
      "bankfull_msl": null,
      "value_text": "137.83 ม.รทก.",
      "observed_at": "2026-12-31 16:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 17.865368429464525,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านวังหิน",
      "station_code": "E.87",
      "province": "กาฬสินธุ์",
      "district": "กมลาไสย",
      "lat": 14.47341,
      "lon": 100.54744,
      "waterlevel_msl": 130.26,
      "storage_percent": 94.88,
      "bankfull_msl": null,
      "value_text": "130.26 ม.รทก.",
      "observed_at": "2026-12-31 16:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 5.491543086665102,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านท่านางเลื่อน",
      "station_code": "E.9",
      "province": "ขอนแก่น",
      "district": "ชนบท",
      "lat": 14.47382,
      "lon": 100.6113,
      "waterlevel_msl": 153.35,
      "storage_percent": 94.71,
      "bankfull_msl": null,
      "value_text": "153.35 ม.รทก.",
      "observed_at": "2026-12-31 16:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 2.4064739406342297,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านท่าเม่า",
      "station_code": "E.22B",
      "province": "ขอนแก่น",
      "district": "น้ำพอง",
      "lat": 14.65077,
      "lon": 100.74268,
      "waterlevel_msl": 151.58,
      "storage_percent": 94.04,
      "bankfull_msl": null,
      "value_text": "151.58 ม.รทก.",
      "observed_at": "2026-12-31 16:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 23.923719149811532,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านม่วงลาด",
      "station_code": "E.66A",
      "province": "ร้อยเอ็ด",
      "district": "จังหาร",
      "lat": 14.50672,
      "lon": 100.64465,
      "waterlevel_msl": 129.79,
      "storage_percent": 93.94,
      "bankfull_msl": null,
      "value_text": "129.79 ม.รทก.",
      "observed_at": "2026-12-31 06:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 5.610754660266437,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "กรมชลประทานสามเสน",
      "station_code": "C.12",
      "province": "กรุงเทพมหานคร",
      "district": "ดุสิต",
      "lat": 13.78815,
      "lon": 100.50915,
      "waterlevel_msl": 0.89,
      "storage_percent": 91.79,
      "bankfull_msl": null,
      "value_text": "0.89 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 21.195324687632464,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บางน้ำเปรี้ยว",
      "station_code": "BPK003",
      "province": "ฉะเชิงเทรา",
      "district": "บางน้ำเปรี้ยว",
      "lat": 13.87032,
      "lon": 101.14574,
      "waterlevel_msl": 0.33,
      "storage_percent": 90.85,
      "bankfull_msl": null,
      "value_text": "0.33 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 34.46042027634919,
      "nearest_estate": "นิคมอุตสาหกรรมเอเซีย (สุวรรณภูมิ)",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานนครชัยศรี",
      "station_code": "THA008",
      "province": "นครปฐม",
      "district": "นครชัยศรี",
      "lat": 13.79217,
      "lon": 100.19817,
      "waterlevel_msl": 0.92,
      "storage_percent": 89.69,
      "bankfull_msl": null,
      "value_text": "0.92 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 27.81450504933709,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานข้ามคลองบางม่วง",
      "station_code": "ONE024",
      "province": "พัทลุง",
      "district": "ปากพะยูน",
      "lat": 7.365284,
      "lon": 100.27959,
      "waterlevel_msl": 0.7,
      "storage_percent": 88.87,
      "bankfull_msl": null,
      "value_text": "0.7 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 40.67365550525883,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "กรมชลประทานปากเกร็ด",
      "station_code": "C.22A",
      "province": "นนทบุรี",
      "district": "ปากเกร็ด",
      "lat": 13.89474,
      "lon": 100.49199,
      "waterlevel_msl": 0.84,
      "storage_percent": 88.85,
      "bankfull_msl": null,
      "value_text": "0.84 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 25.09442867413258,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บางเลน",
      "station_code": "THA007",
      "province": "นครปฐม",
      "district": "บางเลน",
      "lat": 14.01636,
      "lon": 100.17979,
      "waterlevel_msl": 1.12,
      "storage_percent": 88.83,
      "bankfull_msl": null,
      "value_text": "1.12 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 49.05798711025778,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานนวลฉวี",
      "station_code": "CPY014",
      "province": "นนทบุรี",
      "district": "ปากเกร็ด",
      "lat": 13.94749,
      "lon": 100.53507,
      "waterlevel_msl": 0.69,
      "storage_percent": 88.55,
      "bankfull_msl": null,
      "value_text": "0.69 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 24.300920472922257,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "โรงเรียนคณะราษฎร์บำรุง",
      "station_code": "C.38",
      "province": "ปทุมธานี",
      "district": "เมืองปทุมธานี",
      "lat": 14.01987,
      "lon": 100.53738,
      "waterlevel_msl": 0.97,
      "storage_percent": 87.81,
      "bankfull_msl": null,
      "value_text": "0.97 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 21.63903296621185,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานกรุงเทพ",
      "station_code": "CPY015",
      "province": "กรุงเทพมหานคร",
      "district": "ธนบุรี",
      "lat": 13.700301,
      "lon": 100.49277,
      "waterlevel_msl": -0.11,
      "storage_percent": 87.28,
      "bankfull_msl": null,
      "value_text": "-0.11 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 22.631190161803122,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "เมืองแกลง",
      "station_code": "RAY001",
      "province": "ระยอง",
      "district": "แกลง",
      "lat": 12.802991,
      "lon": 101.65024,
      "waterlevel_msl": 3.05,
      "storage_percent": 85.71,
      "bankfull_msl": null,
      "value_text": "3.05 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 22.688334160220514,
      "nearest_estate": "นิคมอุตสาหกรรมหลักชัยเมืองยาง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "พระรามสอง",
      "station_code": "MKG006",
      "province": "สมุทรสงคราม",
      "district": "เมืองสมุทรสงคราม",
      "lat": 13.38362,
      "lon": 99.9836,
      "waterlevel_msl": -0.2,
      "storage_percent": 84.22,
      "bankfull_msl": null,
      "value_text": "-0.2 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 29.19079991757201,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "หัวเวียง",
      "station_code": "C.67",
      "province": "พระนครศรีอยุธยา",
      "district": "เสนา",
      "lat": 14.36851,
      "lon": 100.41439,
      "waterlevel_msl": 1.21,
      "storage_percent": 84.16,
      "bankfull_msl": null,
      "value_text": "1.21 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 23.702807302226116,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านดุสน",
      "station_code": "X.281",
      "province": "สตูล",
      "district": "ควนโดน",
      "lat": 6.8035,
      "lon": 100.0966,
      "waterlevel_msl": 28.39,
      "storage_percent": 83.4,
      "bankfull_msl": null,
      "value_text": "28.39 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 36.91306032283034,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บางปะกง",
      "station_code": "BPK001",
      "province": "ฉะเชิงเทรา",
      "district": "บางปะกง",
      "lat": 13.54901,
      "lon": 101.00111,
      "waterlevel_msl": -0.56,
      "storage_percent": 83.33,
      "bankfull_msl": null,
      "value_text": "-0.56 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 1.7752687912394733,
      "nearest_estate": "นิคมอุตสาหกรรมทีเอฟดี 1",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บางปะอิน",
      "station_code": "CPY012",
      "province": "พระนครศรีอยุธยา",
      "district": "บางปะอิน",
      "lat": 14.30455,
      "lon": 100.56645,
      "waterlevel_msl": 0.63,
      "storage_percent": 82.26,
      "bankfull_msl": null,
      "value_text": "0.63 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 7.998524231584936,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านหว้า",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "อโศก",
      "station_code": "AIT001",
      "province": "กรุงเทพมหานคร",
      "district": "วัฒนา",
      "lat": 13.74325,
      "lon": 100.562164,
      "waterlevel_msl": 2.05,
      "storage_percent": 82.01,
      "bankfull_msl": null,
      "value_text": "2.05 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 16.810791452117027,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานสวนเฉลิมพระเกียรติ 72 พรรษามหาราชินี",
      "station_code": "ONE038",
      "province": "สงขลา",
      "district": "สิงหนคร",
      "lat": 7.182746,
      "lon": 100.59448,
      "waterlevel_msl": 0.59,
      "storage_percent": 81.71,
      "bankfull_msl": null,
      "value_text": "0.59 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 32.35698288447142,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองเปรมประชากร หลักหก",
      "station_code": "BKK002",
      "province": "ปทุมธานี",
      "district": "เมืองปทุมธานี",
      "lat": 13.96562,
      "lon": 100.60262,
      "waterlevel_msl": 0.79,
      "storage_percent": 81.19,
      "bankfull_msl": null,
      "value_text": "0.79 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 21.095038483394372,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานค่ายบางระจัน",
      "station_code": "HDA007",
      "province": "สิงห์บุรี",
      "district": "ค่ายบางระจัน",
      "lat": 14.815288,
      "lon": 100.36448,
      "waterlevel_msl": 8.2,
      "storage_percent": 79.59,
      "bankfull_msl": null,
      "value_text": "8.2 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 43.95975694360689,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านแพ้ว",
      "station_code": "MKG005",
      "province": "สมุทรสาคร",
      "district": "บ้านแพ้ว",
      "lat": 13.57563,
      "lon": 100.07884,
      "waterlevel_msl": 0.26,
      "storage_percent": 78.59,
      "bankfull_msl": null,
      "value_text": "0.26 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 13.50034924008027,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านป้อม",
      "station_code": "C.35",
      "province": "พระนครศรีอยุธยา",
      "district": "พระนครศรีอยุธยา",
      "lat": 14.3691,
      "lon": 100.52874,
      "waterlevel_msl": 0.76,
      "storage_percent": 78.55,
      "bankfull_msl": null,
      "value_text": "0.76 ม.รทก.",
      "observed_at": "2026-12-29 12:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 15.191595107798571,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านท่านางงาม",
      "station_code": "Y.50",
      "province": "พิษณุโลก",
      "district": "บางระกำ",
      "lat": 16.78548,
      "lon": 100.0885,
      "waterlevel_msl": 38.76,
      "storage_percent": 78.43,
      "bankfull_msl": null,
      "value_text": "38.76 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 24.23485258692797,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองมหาสวัสดิ บางกรวย-สวนผัก",
      "station_code": "BKK003",
      "province": "กรุงเทพมหานคร",
      "district": "ตลิ่งชัน",
      "lat": 13.79965,
      "lon": 100.43863,
      "waterlevel_msl": 0.94,
      "storage_percent": 78.12,
      "bankfull_msl": null,
      "value_text": "0.94 ม.รทก.",
      "observed_at": "2026-12-31 17:30",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 28.741410424380156,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "ชุมแสงสงคราม",
      "station_code": "VLGE13",
      "province": "พิษณุโลก",
      "district": "บางระกำ",
      "lat": 16.8586,
      "lon": 100.05965,
      "waterlevel_msl": 38.54,
      "storage_percent": 75.6,
      "bankfull_msl": null,
      "value_text": "38.54 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 32.89890323153971,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "เมืองสมุทรสาคร",
      "station_code": "THA009",
      "province": "สมุทรสาคร",
      "district": "เมืองสมุทรสาคร",
      "lat": 13.58598,
      "lon": 100.23048,
      "waterlevel_msl": -0.29,
      "storage_percent": 75.02,
      "bankfull_msl": null,
      "value_text": "-0.29 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 4.674934171316372,
      "nearest_estate": "นิคมอุตสาหกรรมสมุทรสาคร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บางตะบูนและบางตะบูนออก",
      "station_code": "GLF003",
      "province": "เพชรบุรี",
      "district": "บ้านแหลม",
      "lat": 13.26553,
      "lon": 99.9418,
      "waterlevel_msl": 0.09,
      "storage_percent": 74.42,
      "bankfull_msl": null,
      "value_text": "0.09 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 41.45314445360332,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองอ้อมนนท์ บางใหญ่ (ถนนบางกรวย-ไทรน้อย)",
      "station_code": "BKK007",
      "province": "นนทบุรี",
      "district": "บางใหญ่",
      "lat": 13.87089,
      "lon": 100.43626,
      "waterlevel_msl": 0.68,
      "storage_percent": 74.37,
      "bankfull_msl": null,
      "value_text": "0.68 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 29.93130739016791,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานหน้าจวนผู้ว่าฯ",
      "station_code": "Ny.7",
      "province": "นครนายก",
      "district": "เมืองนครนายก",
      "lat": 14.20048,
      "lon": 101.21932,
      "waterlevel_msl": 5.51,
      "storage_percent": 73.73,
      "bankfull_msl": null,
      "value_text": "5.51 ม.รทก.",
      "observed_at": "2026-12-29 19:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 39.810093468133225,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บางปะหัน",
      "station_code": "LBI001",
      "province": "พระนครศรีอยุธยา",
      "district": "บางปะหัน",
      "lat": 14.42731,
      "lon": 100.55605,
      "waterlevel_msl": 2.27,
      "storage_percent": 73.37,
      "bankfull_msl": null,
      "value_text": "2.27 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 8.11290468175869,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองจระเข้ใหญ่ บางเสาธง (วัดศรีวารีน้อย)",
      "station_code": "BKK017",
      "province": "สมุทรปราการ",
      "district": "บางเสาธง",
      "lat": 13.66949,
      "lon": 100.80058,
      "waterlevel_msl": -0.29,
      "storage_percent": 72.52,
      "bankfull_msl": null,
      "value_text": "-0.29 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 9.945006421763477,
      "nearest_estate": "นิคมอุตสาหกรรมลาดกระบัง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองลำปลาทิว ลาดกระบัง",
      "station_code": "BKK009",
      "province": "กรุงเทพมหานคร",
      "district": "ลาดกระบัง",
      "lat": 13.7407,
      "lon": 100.79468,
      "waterlevel_msl": -0.45,
      "storage_percent": 71.8,
      "bankfull_msl": null,
      "value_text": "-0.45 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 2.0362140416044405,
      "nearest_estate": "นิคมอุตสาหกรรมลาดกระบัง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "อุทยานเฉลิมพระเกียรติพระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร",
      "station_code": "KRP901",
      "province": "กรุงเทพมหานคร",
      "district": "ดุสิต",
      "lat": 13.76138,
      "lon": 100.52066,
      "waterlevel_msl": 29.14,
      "storage_percent": 71.43,
      "bankfull_msl": null,
      "value_text": "29.14 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 20.435200528780566,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บางระกำ",
      "station_code": "Y.16",
      "province": "พิษณุโลก",
      "district": "บางระกำ",
      "lat": 16.75792,
      "lon": 100.11558,
      "waterlevel_msl": 36.53,
      "storage_percent": 70.94,
      "bankfull_msl": null,
      "value_text": "36.53 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 20.60824297575545,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บางกล่ำ",
      "station_code": "SLA007",
      "province": "สงขลา",
      "district": "บางกล่ำ",
      "lat": 7.079418,
      "lon": 100.42788,
      "waterlevel_msl": 0.62,
      "storage_percent": 70.82,
      "bankfull_msl": null,
      "value_text": "0.62 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "วิกฤต",
      "severity_score": 3,
      "distance_km": 10.910660310627168,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "ทรบ. ปากคลองห้าวา (ทุ่งท่าวุ้ง)",
      "station_code": "TCP010",
      "province": "ลพบุรี",
      "district": "เมืองลพบุรี",
      "lat": 14.818599,
      "lon": 100.576515,
      "waterlevel_msl": 5.6,
      "storage_percent": 70.0,
      "bankfull_msl": null,
      "value_text": "5.6 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 36.67026197358812,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานปรีดี-ธำรง",
      "station_code": "S.5",
      "province": "พระนครศรีอยุธยา",
      "district": "พระนครศรีอยุธยา",
      "lat": 14.35211,
      "lon": 100.58092,
      "waterlevel_msl": 0.17,
      "storage_percent": 69.98,
      "bankfull_msl": null,
      "value_text": "0.17 ม.รทก.",
      "observed_at": "2026-12-29 09:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 12.174989996977299,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านหว้า",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองมหาชัย วัดพันท้ายนรสิงห์",
      "station_code": "BKK006",
      "province": "สมุทรสาคร",
      "district": "เมืองสมุทรสาคร",
      "lat": 13.58184,
      "lon": 100.36587,
      "waterlevel_msl": 0.07,
      "storage_percent": 68.96,
      "bankfull_msl": null,
      "value_text": "0.07 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 4.60388187720373,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองระพีพัฒน์แยกใต้ หนองเสือ",
      "station_code": "BKK013",
      "province": "ปทุมธานี",
      "district": "หนองเสือ",
      "lat": 14.2206,
      "lon": 100.89168,
      "waterlevel_msl": 2.54,
      "storage_percent": 68.81,
      "bankfull_msl": null,
      "value_text": "2.54 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 18.479318846322684,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บางระกำ",
      "station_code": "Y.64",
      "province": "พิษณุโลก",
      "district": "บางระกำ",
      "lat": 16.76212,
      "lon": 100.1212,
      "waterlevel_msl": 36.43,
      "storage_percent": 67.96,
      "bankfull_msl": null,
      "value_text": "36.43 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 20.975722275758176,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองลาดพร้าว วัดบางบัว",
      "station_code": "BKK021",
      "province": "กรุงเทพมหานคร",
      "district": "บางเขน",
      "lat": 13.85402,
      "lon": 100.58746,
      "waterlevel_msl": 1.38,
      "storage_percent": 67.39,
      "bankfull_msl": null,
      "value_text": "1.38 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 13.837600556856398,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "เมืองลพบุรี",
      "station_code": "LBI002",
      "province": "ลพบุรี",
      "district": "เมืองลพบุรี",
      "lat": 14.76049,
      "lon": 100.5996,
      "waterlevel_msl": 4.1,
      "storage_percent": 67.09,
      "bankfull_msl": null,
      "value_text": "4.1 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 30.153470420161305,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "วัดขนอนใต้",
      "station_code": "HDA005",
      "province": "พระนครศรีอยุธยา",
      "district": "บางปะอิน",
      "lat": 14.288251,
      "lon": 100.61132,
      "waterlevel_msl": 1.04,
      "storage_percent": 66.76,
      "bankfull_msl": null,
      "value_text": "1.04 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 4.665867272460714,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านหว้า",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "องครักษ์",
      "station_code": "NYK000",
      "province": "นครนายก",
      "district": "องครักษ์",
      "lat": 14.113633,
      "lon": 101.01952,
      "waterlevel_msl": 0.64,
      "storage_percent": 66.31,
      "bankfull_msl": null,
      "value_text": "0.64 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 32.80225767760791,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "เสนา",
      "station_code": "CPY017",
      "province": "พระนครศรีอยุธยา",
      "district": "เสนา",
      "lat": 14.31976,
      "lon": 100.37952,
      "waterlevel_msl": 1.78,
      "storage_percent": 65.46,
      "bankfull_msl": null,
      "value_text": "1.78 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 25.846600860267063,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "นครหลวง",
      "station_code": "PAS009",
      "province": "พระนครศรีอยุธยา",
      "district": "นครหลวง",
      "lat": 14.40269,
      "lon": 100.5864,
      "waterlevel_msl": 0.68,
      "storage_percent": 65.28,
      "bankfull_msl": null,
      "value_text": "0.68 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 9.687099448793155,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านท่าแห",
      "station_code": "Y.51",
      "province": "พิษณุโลก",
      "district": "บางระกำ",
      "lat": 16.65577,
      "lon": 100.19103,
      "waterlevel_msl": 36.87,
      "storage_percent": 64.84,
      "bankfull_msl": null,
      "value_text": "36.87 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 10.002380464001067,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานณรงค์ดำริ",
      "station_code": "Kgt.1",
      "province": "ปราจีนบุรี",
      "district": "เมืองปราจีนบุรี",
      "lat": 14.05149,
      "lon": 101.36758,
      "waterlevel_msl": 0.56,
      "storage_percent": 64.76,
      "bankfull_msl": null,
      "value_text": "0.56 ม.รทก.",
      "observed_at": "2026-12-29 19:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 34.770825147776065,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองบางบาล",
      "station_code": "CPY010",
      "province": "พระนครศรีอยุธยา",
      "district": "บางบาล",
      "lat": 14.42303,
      "lon": 100.48186,
      "waterlevel_msl": 3.35,
      "storage_percent": 64.57,
      "bankfull_msl": null,
      "value_text": "3.35 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 14.306312776039722,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านบางหลวงโดด",
      "station_code": "C.36",
      "province": "พระนครศรีอยุธยา",
      "district": "บางบาล",
      "lat": 14.41588,
      "lon": 100.4408,
      "waterlevel_msl": 0.55,
      "storage_percent": 62.94,
      "bankfull_msl": null,
      "value_text": "0.55 ม.รทก.",
      "observed_at": "2026-12-29 12:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 18.573821390123907,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองบางหลวง",
      "station_code": "CPY009",
      "province": "พระนครศรีอยุธยา",
      "district": "บางบาล",
      "lat": 14.4158,
      "lon": 100.44071,
      "waterlevel_msl": 1.0,
      "storage_percent": 61.97,
      "bankfull_msl": null,
      "value_text": "1 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 18.586439945291232,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านซำฆ้อ",
      "station_code": "Z.18",
      "province": "ระยอง",
      "district": "เขาชะเมา",
      "lat": 12.95677,
      "lon": 101.672096,
      "waterlevel_msl": 31.02,
      "storage_percent": 60.46,
      "bankfull_msl": null,
      "value_text": "31.02 ม.รทก.",
      "observed_at": "2026-12-31 06:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 34.640014831393714,
      "nearest_estate": "นิคมอุตสาหกรรมหลักชัยเมืองยาง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "แม่น้ำลี้ บ้านโฮ่ง",
      "station_code": "PIN009",
      "province": "ลำพูน",
      "district": "บ้านโฮ่ง",
      "lat": 18.310793,
      "lon": 98.82355,
      "waterlevel_msl": 309.03,
      "storage_percent": 60.14,
      "bankfull_msl": null,
      "value_text": "309.03 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 39.00045685599943,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านป่าขะ",
      "station_code": "Ny.3",
      "province": "นครนายก",
      "district": "บ้านนา",
      "lat": 14.2864,
      "lon": 101.07051,
      "waterlevel_msl": 9.1,
      "storage_percent": 59.93,
      "bankfull_msl": null,
      "value_text": "9.1 ม.รทก.",
      "observed_at": "2026-12-31 06:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 21.143348221452957,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ศาลาดิน",
      "station_code": "VLGE20",
      "province": "นครปฐม",
      "district": "พุทธมณฑล",
      "lat": 13.80777,
      "lon": 100.27417,
      "waterlevel_msl": 0.56,
      "storage_percent": 59.61,
      "bankfull_msl": null,
      "value_text": "0.56 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 29.667511489847108,
      "nearest_estate": "นิคมอุตสาหกรรมสมุทรสาคร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "พระนครศรีอยุธยา",
      "station_code": "CPY011",
      "province": "พระนครศรีอยุธยา",
      "district": "พระนครศรีอยุธยา",
      "lat": 14.36913,
      "lon": 100.52861,
      "waterlevel_msl": 0.78,
      "storage_percent": 59.48,
      "bankfull_msl": null,
      "value_text": "0.78 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 15.195312328999318,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "ปตร.วัดบางกระเจ้านอก",
      "station_code": "BKC002",
      "province": "สมุทรปราการ",
      "district": "พระประแดง",
      "lat": 13.689612,
      "lon": 100.554886,
      "waterlevel_msl": 0.15,
      "storage_percent": 58.43,
      "bankfull_msl": null,
      "value_text": "0.15 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 16.515461215669056,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานแม่น้ำทา",
      "station_code": "PIN007",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.546852,
      "lon": 99.25007,
      "waterlevel_msl": 439.97,
      "storage_percent": 58.26,
      "bankfull_msl": null,
      "value_text": "439.97 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 22.197415007222318,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "ลำน้ำกวงสะพานศรีดอนชัย",
      "station_code": "FOP015",
      "province": "ลำพูน",
      "district": "บ้านธิ",
      "lat": 18.653353,
      "lon": 99.06447,
      "waterlevel_msl": 291.51,
      "storage_percent": 56.58,
      "bankfull_msl": null,
      "value_text": "291.51 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 6.384441677806887,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "waterlevel",
      "station": "สะพานนวรัฐ",
      "station_code": "P.1",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.78693,
      "lon": 99.00473,
      "waterlevel_msl": 301.83,
      "storage_percent": 56.03,
      "bankfull_msl": null,
      "value_text": "301.83 ม.รทก.",
      "observed_at": "2026-12-31 12:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 20.841731561503046,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สามง่าม",
      "station_code": "Y.17",
      "province": "พิจิตร",
      "district": "สามง่าม",
      "lat": 16.50744,
      "lon": 100.20408,
      "waterlevel_msl": 34.46,
      "storage_percent": 55.57,
      "bankfull_msl": null,
      "value_text": "34.46 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 9.569829020610511,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านกง",
      "station_code": "Y.15",
      "province": "สุโขทัย",
      "district": "กงไกรลาศ",
      "lat": 16.92744,
      "lon": 99.95944,
      "waterlevel_msl": 40.07,
      "storage_percent": 55.55,
      "bankfull_msl": null,
      "value_text": "40.07 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 44.043194887243445,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองพระพิมล (ไทรน้อย)",
      "station_code": "BKK018",
      "province": "นนทบุรี",
      "district": "ไทรน้อย",
      "lat": 13.97396,
      "lon": 100.31901,
      "waterlevel_msl": 1.34,
      "storage_percent": 55.52,
      "bankfull_msl": null,
      "value_text": "1.34 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 39.08855794765454,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานนครป่าหมากร่วมใจ",
      "station_code": "VLGE12",
      "province": "พิษณุโลก",
      "district": "บางกระทุ่ม",
      "lat": 16.60887,
      "lon": 100.36977,
      "waterlevel_msl": 33.99,
      "storage_percent": 55.5,
      "bankfull_msl": null,
      "value_text": "33.99 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 23.82531823296878,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "กงไกรลาศ",
      "station_code": "YOM007",
      "province": "สุโขทัย",
      "district": "กงไกรลาศ",
      "lat": 16.92732,
      "lon": 99.95933,
      "waterlevel_msl": 39.75,
      "storage_percent": 55.48,
      "bankfull_msl": null,
      "value_text": "39.75 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 44.0367060718405,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "ท่าเรือ",
      "station_code": "PAS008",
      "province": "พระนครศรีอยุธยา",
      "district": "ท่าเรือ",
      "lat": 14.56014,
      "lon": 100.71987,
      "waterlevel_msl": 0.95,
      "storage_percent": 55.3,
      "bankfull_msl": null,
      "value_text": "0.95 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 15.510084795335397,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "ฝ่ายส่งน้ำและบำรุงรักษาที่ 2",
      "station_code": "TBW008",
      "province": "เชียงใหม่",
      "district": "สันทราย",
      "lat": 18.88353,
      "lon": 99.08182,
      "waterlevel_msl": 320.63,
      "storage_percent": 54.01,
      "bankfull_msl": null,
      "value_text": "320.63 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 31.649037474678174,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองนราภิรมย์ (บางเลน)",
      "station_code": "BKK019",
      "province": "นครปฐม",
      "district": "บางเลน",
      "lat": 13.88207,
      "lon": 100.29086,
      "waterlevel_msl": 1.4,
      "storage_percent": 53.95,
      "bankfull_msl": null,
      "value_text": "1.4 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 37.742377106873434,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านทาม",
      "station_code": "Kgt.6",
      "province": "ปราจีนบุรี",
      "district": "ศรีมหาโพธิ",
      "lat": 13.97341,
      "lon": 101.51745,
      "waterlevel_msl": 0.78,
      "storage_percent": 53.73,
      "bankfull_msl": null,
      "value_text": "0.78 ม.รทก.",
      "observed_at": "2026-12-31 06:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 16.420246087795622,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองระพีพัฒน์แยกตก",
      "station_code": "CAN001",
      "province": "ปทุมธานี",
      "district": "คลองหลวง",
      "lat": 14.20612,
      "lon": 100.74476,
      "waterlevel_msl": 2.14,
      "storage_percent": 53.53,
      "bankfull_msl": null,
      "value_text": "2.14 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 15.195758700698022,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านหว้า",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองผันน้ำยม-น่าน2",
      "station_code": "DIV002",
      "province": "พิษณุโลก",
      "district": "พรหมพิราม",
      "lat": 16.95387,
      "lon": 100.12127,
      "waterlevel_msl": 40.73,
      "storage_percent": 53.46,
      "bankfull_msl": null,
      "value_text": "40.73 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 42.19110745038412,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองลาดพร้าว ปากคลอง2สายใต้",
      "station_code": "BKK020",
      "province": "กรุงเทพมหานคร",
      "district": "ลาดพร้าว",
      "lat": 13.93183,
      "lon": 100.63952,
      "waterlevel_msl": 0.58,
      "storage_percent": 53.39,
      "bankfull_msl": null,
      "value_text": "0.58 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 15.87492828233833,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "นาทวี",
      "station_code": "JNA002",
      "province": "สงขลา",
      "district": "นาทวี",
      "lat": 6.738124,
      "lon": 100.69319,
      "waterlevel_msl": 20.39,
      "storage_percent": 53.24,
      "bankfull_msl": null,
      "value_text": "20.39 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 37.8139582811628,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานโยธาอำนวยพัฒนา",
      "station_code": "TB0006",
      "province": "เชียงใหม่",
      "district": "สันป่าตอง",
      "lat": 18.57391,
      "lon": 98.86222,
      "waterlevel_msl": 290.76,
      "storage_percent": 53.2,
      "bankfull_msl": null,
      "value_text": "290.76 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 18.71260178716996,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "เมืองสตูล",
      "station_code": "STU001",
      "province": "สตูล",
      "district": "เมืองสตูล",
      "lat": 6.726527,
      "lon": 100.06259,
      "waterlevel_msl": 13.49,
      "storage_percent": 52.34,
      "bankfull_msl": null,
      "value_text": "13.49 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 43.87220334815228,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองภาษีเจริญ เพชรเกษม69",
      "station_code": "BKK005",
      "province": "กรุงเทพมหานคร",
      "district": "บางแค",
      "lat": 13.69158,
      "lon": 100.38127,
      "waterlevel_msl": -2.46,
      "storage_percent": 51.75,
      "bankfull_msl": null,
      "value_text": "-2.46 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 16.633474059900415,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานเดชาติวงศ์",
      "station_code": "CPY001",
      "province": "นครสวรรค์",
      "district": "เมืองนครสวรรค์",
      "lat": 15.68849,
      "lon": 100.12381,
      "waterlevel_msl": 17.24,
      "storage_percent": 51.51,
      "bankfull_msl": null,
      "value_text": "17.24 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 49.28308700895721,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองพระยาบรรลือ",
      "station_code": "CPY016",
      "province": "พระนครศรีอยุธยา",
      "district": "ลาดบัวหลวง",
      "lat": 14.16476,
      "lon": 100.30725,
      "waterlevel_msl": 1.08,
      "storage_percent": 51.32,
      "bankfull_msl": null,
      "value_text": "1.08 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 30.819479632166193,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านบางบาล",
      "station_code": "C.37",
      "province": "พระนครศรีอยุธยา",
      "district": "บางบาล",
      "lat": 14.36319,
      "lon": 100.48482,
      "waterlevel_msl": 0.6,
      "storage_percent": 50.56,
      "bankfull_msl": null,
      "value_text": "0.6 ม.รทก.",
      "observed_at": "2026-12-29 12:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 18.42259352870926,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านวังขนาย",
      "station_code": "K.11A",
      "province": "กาญจนบุรี",
      "district": "ท่าม่วง",
      "lat": 13.95024,
      "lon": 99.64516,
      "waterlevel_msl": 12.14,
      "storage_percent": 49.93,
      "bankfull_msl": null,
      "value_text": "12.14 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 41.23477564798779,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "หนองบัว",
      "station_code": "RAY002",
      "province": "ระยอง",
      "district": "บ้านค่าย",
      "lat": 12.849195,
      "lon": 101.301346,
      "waterlevel_msl": 12.17,
      "storage_percent": 48.67,
      "bankfull_msl": null,
      "value_text": "12.17 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 5.6523093721227236,
      "nearest_estate": "นิคมอุตสาหกรรมดับบลิวเอชเอ อีสเทิร์นซีบอร์ด 4",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านเนินผาสุก",
      "station_code": "Kgt.10",
      "province": "สระแก้ว",
      "district": "เมืองสระแก้ว",
      "lat": 13.8096,
      "lon": 102.05439,
      "waterlevel_msl": 29.7,
      "storage_percent": 48.64,
      "bankfull_msl": null,
      "value_text": "29.7 ม.รทก.",
      "observed_at": "2026-12-31 06:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 25.64752747427514,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ปตร.ลาดชะโด (ทุ่งผักไห่)",
      "station_code": "TCP003",
      "province": "พระนครศรีอยุธยา",
      "district": "ผักไห่",
      "lat": 14.464386,
      "lon": 100.366005,
      "waterlevel_msl": 2.01,
      "storage_percent": 48.45,
      "bankfull_msl": null,
      "value_text": "2.01 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 24.887388401638866,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองหกวา ลำลูกกา คลอง8",
      "station_code": "BKK015",
      "province": "ปทุมธานี",
      "district": "ลำลูกกา",
      "lat": 13.9416,
      "lon": 100.77499,
      "waterlevel_msl": 0.03,
      "storage_percent": 48.38,
      "bankfull_msl": null,
      "value_text": "0.03 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 17.087742962577927,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สถานีแพดับเพลิง",
      "station_code": "S.32",
      "province": "สระบุรี",
      "district": "เมืองสระบุรี",
      "lat": 14.53065,
      "lon": 100.91317,
      "waterlevel_msl": 6.82,
      "storage_percent": 48.23,
      "bankfull_msl": null,
      "value_text": "6.82 ม.รทก.",
      "observed_at": "2026-12-29 12:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 14.6158170333227,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานคลองส่งน้ำชลประทาน บ้านตลาดใหม่",
      "station_code": "HDA008",
      "province": "อ่างทอง",
      "district": "วิเศษชัยชาญ",
      "lat": 14.553573,
      "lon": 100.316765,
      "waterlevel_msl": 2.77,
      "storage_percent": 47.86,
      "bankfull_msl": null,
      "value_text": "2.77 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 30.86535432381292,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานแมน้ำปาสัก บ้านนาโฉง",
      "station_code": "HDA012",
      "province": "สระบุรี",
      "district": "เมืองสระบุรี",
      "lat": 14.546983,
      "lon": 100.88976,
      "waterlevel_msl": 6.6,
      "storage_percent": 47.8,
      "bankfull_msl": null,
      "value_text": "6.6 ม.รทก.",
      "observed_at": "2026-12-31 13:50",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 15.387270610268398,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "วัดเกยไชยเหนือ",
      "station_code": "N.67",
      "province": "นครสวรรค์",
      "district": "ชุมแสง",
      "lat": 15.86878,
      "lon": 100.26439,
      "waterlevel_msl": 19.85,
      "storage_percent": 47.09,
      "bankfull_msl": null,
      "value_text": "19.85 ม.รทก.",
      "observed_at": "2026-12-31 15:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 41.608361031125156,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานวัดมงคลร่วมใจ (บ้านวังสาร)",
      "station_code": "FOP022",
      "province": "พิษณุโลก",
      "district": "บางกระทุ่ม",
      "lat": 16.670555,
      "lon": 100.32789,
      "waterlevel_msl": 34.96,
      "storage_percent": 47.03,
      "bankfull_msl": null,
      "value_text": "34.96 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 21.807326663586515,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "พพภ"
    },
    {
      "kind": "waterlevel",
      "station": "ท้ายปตร.บางหยี",
      "station_code": "HDY009",
      "province": "สงขลา",
      "district": "ควนเนียง",
      "lat": 7.133623,
      "lon": 100.43394,
      "waterlevel_msl": 0.58,
      "storage_percent": 46.72,
      "bankfull_msl": null,
      "value_text": "0.58 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 16.162917520878327,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านบางแก้ว",
      "station_code": "C.7A",
      "province": "อ่างทอง",
      "district": "เมืองอ่างทอง",
      "lat": 14.59044,
      "lon": 100.45329,
      "waterlevel_msl": 0.67,
      "storage_percent": 45.87,
      "bankfull_msl": null,
      "value_text": "0.67 ม.รทก.",
      "observed_at": "2026-12-29 12:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 19.0105398403439,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "เหนือปตร.บางหยี",
      "station_code": "HDY008",
      "province": "สงขลา",
      "district": "บางกล่ำ",
      "lat": 7.123166,
      "lon": 100.43369,
      "waterlevel_msl": 0.9,
      "storage_percent": 45.31,
      "bankfull_msl": null,
      "value_text": "0.9 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 15.156698529524544,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "โพธาราม",
      "station_code": "RAJ001",
      "province": "ราชบุรี",
      "district": "โพธาราม",
      "lat": 13.63308,
      "lon": 99.8164,
      "waterlevel_msl": 0.96,
      "storage_percent": 44.98,
      "bankfull_msl": null,
      "value_text": "0.96 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 3.6632876362743403,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองช่องสะเดา",
      "station_code": "HDA004",
      "province": "พระนครศรีอยุธยา",
      "district": "อุทัย",
      "lat": 14.344762,
      "lon": 100.670105,
      "waterlevel_msl": 1.48,
      "storage_percent": 44.75,
      "bankfull_msl": null,
      "value_text": "1.48 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 12.71905854693515,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านหว้า",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บางมูลนาก",
      "station_code": "N.8B",
      "province": "พิจิตร",
      "district": "บางมูลนาก",
      "lat": 16.00941,
      "lon": 100.3692,
      "waterlevel_msl": 22.51,
      "storage_percent": 44.47,
      "bankfull_msl": null,
      "value_text": "22.51 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 45.65222206392954,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานคลองลำพญาธาร",
      "station_code": "MOU460",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.26568,
      "lon": 101.89133,
      "waterlevel_msl": 81.0,
      "storage_percent": 43.9,
      "bankfull_msl": null,
      "value_text": "81 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 33.930789681787886,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "พพภ"
    },
    {
      "kind": "waterlevel",
      "station": "ท้ายเขื่อนพระรามหก",
      "station_code": "S.26",
      "province": "พระนครศรีอยุธยา",
      "district": "ท่าเรือ",
      "lat": 14.56012,
      "lon": 100.71994,
      "waterlevel_msl": 0.32,
      "storage_percent": 42.95,
      "bankfull_msl": null,
      "value_text": "0.32 ม.รทก.",
      "observed_at": "2026-12-29 12:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 15.515449625154027,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ปตร. คลองลัดบางยอ 1",
      "station_code": "BKC003",
      "province": "สมุทรปราการ",
      "district": "พระประแดง",
      "lat": 13.676188,
      "lon": 100.553116,
      "waterlevel_msl": 0.11,
      "storage_percent": 42.02,
      "bankfull_msl": null,
      "value_text": "0.11 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 16.064185347452725,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานคลองส่งน้ำชลประทาน บ้านสร่างโศก",
      "station_code": "HDA011",
      "province": "สระบุรี",
      "district": "บ้านหมอ",
      "lat": 14.650794,
      "lon": 100.742775,
      "waterlevel_msl": 6.98,
      "storage_percent": 41.95,
      "bankfull_msl": null,
      "value_text": "6.98 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 23.932480429893243,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "ลำพะเนียง อ.เมือง",
      "station_code": "URTU03",
      "province": "หนองบัวลำภู",
      "district": "เมืองหนองบัวลำภู",
      "lat": 17.182448,
      "lon": 102.431941,
      "waterlevel_msl": 206.1,
      "storage_percent": 41.77,
      "bankfull_msl": null,
      "value_text": "206.1 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 48.77565416025865,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "กฟผ."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านแก่งดินสอ",
      "station_code": "Kgt.15B",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.06495,
      "lon": 101.9236,
      "waterlevel_msl": 15.63,
      "storage_percent": 41.66,
      "bankfull_msl": null,
      "value_text": "15.63 ม.รทก.",
      "observed_at": "2026-12-31 06:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 12.694473503498356,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "พนมสารคาม",
      "station_code": "BPK004",
      "province": "ฉะเชิงเทรา",
      "district": "พนมสารคาม",
      "lat": 13.72662,
      "lon": 101.35298,
      "waterlevel_msl": 1.24,
      "storage_percent": 41.03,
      "bankfull_msl": null,
      "value_text": "1.24 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 12.70008602758719,
      "nearest_estate": "นิคมอุตสาหกรรมเกตเวย์ ซิตี้",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านหล่ายแก้ว",
      "station_code": "P.85",
      "province": "ลำพูน",
      "district": "บ้านโฮ่ง",
      "lat": 18.36645,
      "lon": 98.77206,
      "waterlevel_msl": 289.96,
      "storage_percent": 41.03,
      "bankfull_msl": null,
      "value_text": "289.96 ม.รทก.",
      "observed_at": "2026-12-31 12:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 38.15038940050914,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านหม้อ",
      "station_code": "K.56A",
      "province": "สระแก้ว",
      "district": "วัฒนานคร",
      "lat": 13.74118,
      "lon": 99.84294,
      "waterlevel_msl": 2.16,
      "storage_percent": 41.02,
      "bankfull_msl": null,
      "value_text": "2.16 ม.รทก.",
      "observed_at": "2026-12-29 14:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 11.576856526279853,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ปตร.ลาดชิด (ทุ่งผักไห่)",
      "station_code": "TCP004",
      "province": "พระนครศรีอยุธยา",
      "district": "ผักไห่",
      "lat": 14.44056,
      "lon": 100.35738,
      "waterlevel_msl": 2.04,
      "storage_percent": 40.8,
      "bankfull_msl": null,
      "value_text": "2.04 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 26.22916357558414,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "ปากคลองพระองค์เจ้าฯ (บางน้ำเปรี้ยว)",
      "station_code": "BKK016",
      "province": "ฉะเชิงเทรา",
      "district": "บางน้ำเปรี้ยว",
      "lat": 13.83819,
      "lon": 100.9666,
      "waterlevel_msl": -0.94,
      "storage_percent": 40.66,
      "bankfull_msl": null,
      "value_text": "-0.94 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 20.69905378335247,
      "nearest_estate": "นิคมอุตสาหกรรมเอเซีย (สุวรรณภูมิ)",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "เมืองอ่างทอง",
      "station_code": "CPY008",
      "province": "อ่างทอง",
      "district": "เมืองอ่างทอง",
      "lat": 14.5765,
      "lon": 100.44852,
      "waterlevel_msl": 0.92,
      "storage_percent": 40.38,
      "bankfull_msl": null,
      "value_text": "0.92 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 18.573455402215103,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองห้วยยาง",
      "station_code": "KIZ003",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.136408,
      "lon": 101.857475,
      "waterlevel_msl": 31.44,
      "storage_percent": 40.31,
      "bankfull_msl": null,
      "value_text": "31.44 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 19.603460352265568,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "เมืองพิษณุโลก",
      "station_code": "NAN012",
      "province": "พิษณุโลก",
      "district": "เมืองพิษณุโลก",
      "lat": 16.86469,
      "lon": 100.24476,
      "waterlevel_msl": 37.58,
      "storage_percent": 39.33,
      "bankfull_msl": null,
      "value_text": "37.58 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 33.75107369201308,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านทุ่งแฝก",
      "station_code": "Kgt.14A",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.16131,
      "lon": 101.88306,
      "waterlevel_msl": 35.69,
      "storage_percent": 39.22,
      "bankfull_msl": null,
      "value_text": "35.69 ม.รทก.",
      "observed_at": "2026-12-31 06:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 22.29672688240712,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ตะพานหิน",
      "station_code": "NAN007",
      "province": "พิจิตร",
      "district": "ตะพานหิน",
      "lat": 16.27034,
      "lon": 100.41396,
      "waterlevel_msl": 26.48,
      "storage_percent": 38.42,
      "bankfull_msl": null,
      "value_text": "26.48 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 44.15118819719544,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านเขาโบสถ์",
      "station_code": "Z.38",
      "province": "ระยอง",
      "district": "เมืองระยอง",
      "lat": 12.73797,
      "lon": 101.2284,
      "waterlevel_msl": 8.74,
      "storage_percent": 38.41,
      "bankfull_msl": null,
      "value_text": "8.74 ม.รทก.",
      "observed_at": "2026-12-31 06:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 7.192908582449252,
      "nearest_estate": "นิคมอุตสาหกรรมอาร์ ไอ แอล",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านเขาฉกรรจ์",
      "station_code": "Kgt.9",
      "province": "สระแก้ว",
      "district": "เขาฉกรรจ์",
      "lat": 13.66951,
      "lon": 102.07475,
      "waterlevel_msl": 43.34,
      "storage_percent": 38.19,
      "bankfull_msl": null,
      "value_text": "43.34 ม.รทก.",
      "observed_at": "2026-12-29 19:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 38.92182499163512,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ป้อมพระจุลจอมเกล้า",
      "station_code": "GLF001",
      "province": "สมุทรปราการ",
      "district": "พระสมุทรเจดีย์",
      "lat": 13.57378,
      "lon": 100.57396,
      "waterlevel_msl": -0.29,
      "storage_percent": 37.39,
      "bankfull_msl": null,
      "value_text": "-0.29 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 8.540324535327358,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านวังจิก",
      "station_code": "Y.52",
      "province": "พิจิตร",
      "district": "โพธิ์ประทับช้าง",
      "lat": 16.35742,
      "lon": 100.26379,
      "waterlevel_msl": 28.96,
      "storage_percent": 37.31,
      "bankfull_msl": null,
      "value_text": "28.96 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 27.15265957006712,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านราชช้างขวัญ",
      "station_code": "N.7A",
      "province": "พิจิตร",
      "district": "เมืองพิจิตร",
      "lat": 16.4695,
      "lon": 100.33088,
      "waterlevel_msl": 28.97,
      "storage_percent": 36.87,
      "bankfull_msl": null,
      "value_text": "28.97 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 22.687603002407986,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": " สะพานข้ามคลองโคน",
      "station_code": "PTTEP1",
      "province": "สมุทรสงคราม",
      "district": "เมืองสมุทรสงคราม",
      "lat": 13.3319,
      "lon": 99.96896,
      "waterlevel_msl": -0.41,
      "storage_percent": 36.73,
      "bankfull_msl": null,
      "value_text": "-0.41 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 34.11919849605185,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองดาน",
      "station_code": "UDN001",
      "province": "อุดรธานี",
      "district": "หนองหาน",
      "lat": 17.38925,
      "lon": 103.08734,
      "waterlevel_msl": 164.04,
      "storage_percent": 36.26,
      "bankfull_msl": null,
      "value_text": "164.04 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 24.660308412072265,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านค่าย",
      "station_code": "Z.62",
      "province": "ระยอง",
      "district": "บ้านค่าย",
      "lat": 12.78358,
      "lon": 101.29595,
      "waterlevel_msl": 5.52,
      "storage_percent": 36.14,
      "bankfull_msl": null,
      "value_text": "5.52 ม.รทก.",
      "observed_at": "2026-12-29 19:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 7.572582361746496,
      "nearest_estate": "นิคมอุตสาหกรรมซีพีจีซี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "หน้าวัดห้วยหลาด",
      "station_code": "X.292",
      "province": "สงขลา",
      "district": "รัตภูมิ",
      "lat": 7.14343,
      "lon": 100.27817,
      "waterlevel_msl": 20.0,
      "storage_percent": 36.01,
      "bankfull_msl": null,
      "value_text": "20 ม.รทก.",
      "observed_at": "2026-12-29 14:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 17.523079096089166,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านชะอม",
      "station_code": "Kgt.34",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.10461,
      "lon": 101.74414,
      "waterlevel_msl": 5.01,
      "storage_percent": 35.89,
      "bankfull_msl": null,
      "value_text": "5.01 ม.รทก.",
      "observed_at": "2026-12-29 19:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 21.325242061978503,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านริมใต้",
      "station_code": "P.21",
      "province": "เชียงใหม่",
      "district": "แม่ริม",
      "lat": 18.92746,
      "lon": 98.939774,
      "waterlevel_msl": 320.51,
      "storage_percent": 35.42,
      "bankfull_msl": null,
      "value_text": "320.51 ม.รทก.",
      "observed_at": "2026-12-31 10:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 37.611997774933826,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "เมืองอุดรธานี",
      "station_code": "KON004",
      "province": "อุดรธานี",
      "district": "เมืองอุดรธานี",
      "lat": 17.482368,
      "lon": 102.79713,
      "waterlevel_msl": 167.29,
      "storage_percent": 34.67,
      "bankfull_msl": null,
      "value_text": "167.29 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 21.725608707789945,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านท่าบุญมี",
      "station_code": "Kgt.19A",
      "province": "ชลบุรี",
      "district": "เกาะจันทร์",
      "lat": 13.40475,
      "lon": 101.28172,
      "waterlevel_msl": 15.17,
      "storage_percent": 34.56,
      "bankfull_msl": null,
      "value_text": "15.17 ม.รทก.",
      "observed_at": "2026-12-29 19:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 14.944100873443508,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านบึง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองอู่ตะเภา สะพานบางศาลา",
      "station_code": "SLA002",
      "province": "สงขลา",
      "district": "คลองหอยโข่ง",
      "lat": 6.931234,
      "lon": 100.43985,
      "waterlevel_msl": 2.56,
      "storage_percent": 34.52,
      "bankfull_msl": null,
      "value_text": "2.56 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 12.304873258948597,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "แม่น้ำทา",
      "station_code": "PIN008",
      "province": "ลำพูน",
      "district": "เมืองลำพูน",
      "lat": 18.471687,
      "lon": 98.95513,
      "waterlevel_msl": 303.69,
      "storage_percent": 34.48,
      "bankfull_msl": null,
      "value_text": "303.69 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 16.36387841872487,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานค่ายหลวง",
      "station_code": "K.55A",
      "province": "ราชบุรี",
      "district": "บ้านโป่ง",
      "lat": 13.81867,
      "lon": 99.86474,
      "waterlevel_msl": 2.94,
      "storage_percent": 34.42,
      "bankfull_msl": null,
      "value_text": "2.94 ม.รทก.",
      "observed_at": "2026-12-29 14:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 20.230610509867915,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านบางศาลา",
      "station_code": "X.90",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.93125,
      "lon": 100.43986,
      "waterlevel_msl": 2.72,
      "storage_percent": 34.33,
      "bankfull_msl": null,
      "value_text": "2.72 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 12.304427421155822,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ในเมือง",
      "station_code": "N.5A",
      "province": "พิษณุโลก",
      "district": "เมืองพิษณุโลก",
      "lat": 16.80608,
      "lon": 100.24583,
      "waterlevel_msl": 36.92,
      "storage_percent": 33.53,
      "bankfull_msl": null,
      "value_text": "36.92 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 27.65220081641508,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านด่านทับตะโก",
      "station_code": "K.61",
      "province": "ราชบุรี",
      "district": "จอมบึง",
      "lat": 13.69253,
      "lon": 99.44971,
      "waterlevel_msl": 65.84,
      "storage_percent": 33.52,
      "bankfull_msl": null,
      "value_text": "65.84 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 43.68654362330402,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านสบวิน",
      "station_code": "P.82",
      "province": "เชียงใหม่",
      "district": "แม่วาง",
      "lat": 18.65423,
      "lon": 98.68566,
      "waterlevel_msl": 401.28,
      "storage_percent": 33.5,
      "bankfull_msl": null,
      "value_text": "401.28 ม.รทก.",
      "observed_at": "2026-12-31 12:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 37.50050806464692,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านหาดใหญ่ใน",
      "station_code": "X.44",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 7.00218,
      "lon": 100.45606,
      "waterlevel_msl": 0.79,
      "storage_percent": 33.05,
      "bankfull_msl": null,
      "value_text": "0.79 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 10.644582072717473,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ซอยทรายทอง",
      "station_code": "X.280",
      "province": "สตูล",
      "district": "เมืองสตูล",
      "lat": 6.64514,
      "lon": 100.06741,
      "waterlevel_msl": -0.68,
      "storage_percent": 32.97,
      "bankfull_msl": null,
      "value_text": "-0.68 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 39.92788480965564,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานข้ามคลองบ้านท่าวัง",
      "station_code": "PLG001",
      "province": "พัทลุง",
      "district": "บางแก้ว",
      "lat": 7.37654,
      "lon": 100.10043,
      "waterlevel_msl": 16.5,
      "storage_percent": 32.41,
      "bankfull_msl": null,
      "value_text": "16.5 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 49.95749858969102,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองพรหมโหด",
      "station_code": "SKE003",
      "province": "สระแก้ว",
      "district": "อรัญประเทศ",
      "lat": 13.705864,
      "lon": 102.48168,
      "waterlevel_msl": 41.86,
      "storage_percent": 32.28,
      "bankfull_msl": null,
      "value_text": "41.86 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 8.131766068445735,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านแก้ง",
      "station_code": "Kgt.12A",
      "province": "สระแก้ว",
      "district": "เมืองสระแก้ว",
      "lat": 13.93887,
      "lon": 101.97695,
      "waterlevel_msl": 15.18,
      "storage_percent": 30.3,
      "bankfull_msl": null,
      "value_text": "15.18 ม.รทก.",
      "observed_at": "2026-12-31 06:00",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 11.262984530747252,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ปตร.บางแก้ว (ทุ่งผักไห่)",
      "station_code": "TCP005",
      "province": "พระนครศรีอยุธยา",
      "district": "ผักไห่",
      "lat": 14.436604,
      "lon": 100.37149,
      "waterlevel_msl": 1.51,
      "storage_percent": 30.2,
      "bankfull_msl": null,
      "value_text": "1.51 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 24.845110037519646,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานน้ำแม่กลาง",
      "station_code": "MOU294",
      "province": "เชียงใหม่",
      "district": "จอมทอง",
      "lat": 18.507551,
      "lon": 98.66203,
      "waterlevel_msl": 429.52,
      "storage_percent": 30.17,
      "bankfull_msl": null,
      "value_text": "429.52 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "เฝ้าระวัง",
      "severity_score": 2,
      "distance_km": 40.927600919337834,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "บ้านเขานา",
      "station_code": "STN0708",
      "province": "สงขลา",
      "district": "นาทวี",
      "lat": 6.788918,
      "lon": 100.625724,
      "rainfall_mm": 7.0,
      "value_text": "7 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.10524516319903,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคูนายสังข์",
      "station_code": "STN0220",
      "province": "สงขลา",
      "district": "จะนะ",
      "lat": 6.833787,
      "lon": 100.617833,
      "rainfall_mm": 5.5,
      "value_text": "5.5 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.46182522235307,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านปากช่อง",
      "station_code": "STN0709",
      "province": "สงขลา",
      "district": "จะนะ",
      "lat": 6.985409,
      "lon": 100.644548,
      "rainfall_mm": 4.5,
      "value_text": "4.5 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 31.5286606078379,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "สถานีวิจัยประมงศรีราชา",
      "station_code": "GOT001",
      "province": "ชลบุรี",
      "district": "ศรีราชา",
      "lat": 13.185876,
      "lon": 100.916916,
      "rainfall_mm": 3.8,
      "value_text": "3.8 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.716709510122786,
      "nearest_estate": "นิคมอุตสาหกรรมปิ่นทอง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์ป่าอ่าวท่ายาง",
      "station_code": "MOU135",
      "province": "พัทลุง",
      "district": "ปากพะยูน",
      "lat": 7.42019,
      "lon": 100.33263,
      "rainfall_mm": 2.6,
      "value_text": "2.6 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.90254768279872,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "สะพานห้วยแม่ตาช้าง",
      "station_code": "MOU010",
      "province": "เชียงใหม่",
      "district": "หางดง",
      "lat": 18.771976,
      "lon": 98.862595,
      "rainfall_mm": 2.0,
      "value_text": "2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.3732617114831,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "คลองตงตอนบน",
      "station_code": "TSL37",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.817693,
      "lon": 100.553952,
      "rainfall_mm": 2.0,
      "value_text": "2 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.138215549802513,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "คลองหลา",
      "station_code": "TSL30",
      "province": "สงขลา",
      "district": "คลองหอยโข่ง",
      "lat": 6.864742,
      "lon": 100.327591,
      "rainfall_mm": 2.0,
      "value_text": "2 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.34981741073019,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์ป่าอ่างช้างน้ำ",
      "station_code": "MOU468",
      "province": "ชลบุรี",
      "district": "บ้านบึง",
      "lat": 13.2743,
      "lon": 101.082,
      "rainfall_mm": 1.8,
      "value_text": "1.8 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.65685867509546,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านบึง",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "บ้านควนเนียง",
      "station_code": "STN1799",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.835284,
      "lon": 100.498648,
      "rainfall_mm": 1.5,
      "value_text": "1.5 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.593397363992267,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทุ่งปรือ",
      "station_code": "STN1621",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.815911,
      "lon": 100.554191,
      "rainfall_mm": 1.5,
      "value_text": "1.5 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.296569538044483,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านท่าโต้",
      "station_code": "STN1024",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.756746,
      "lon": 100.533575,
      "rainfall_mm": 1.5,
      "value_text": "1.5 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 27.323322558783495,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.ศีรษะจรเข้น้อย",
      "station_code": "BST1",
      "province": "สมุทรปราการ",
      "district": "บางเสาธง",
      "lat": 13.67777,
      "lon": 100.7945,
      "rainfall_mm": 1.2,
      "value_text": "1.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 8.967110872590503,
      "nearest_estate": "นิคมอุตสาหกรรมลาดกระบัง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานข้ามคลองอู่ตะเภา",
      "station_code": "ONE037",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 7.134997,
      "lon": 100.45321,
      "rainfall_mm": 1.2,
      "value_text": "1.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.45953341454558,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเหล้า",
      "station_code": "STN0707",
      "province": "สงขลา",
      "district": "เมืองสงขลา",
      "lat": 7.129909,
      "lon": 100.625486,
      "rainfall_mm": 1.0,
      "value_text": "1 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 32.287812728862335,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "คลองตงตอนล่าง",
      "station_code": "TSL38",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.848806,
      "lon": 100.471146,
      "rainfall_mm": 1.0,
      "value_text": "1 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.57347033053051,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านสองพี่น้อง",
      "station_code": "STN1800",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.77487,
      "lon": 100.422722,
      "rainfall_mm": 1.0,
      "value_text": "1 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.930225487273518,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "อ.เมือง จ.พิษณุโลก",
      "station_code": "TN.5A",
      "province": "พิษณุโลก",
      "district": "เมืองพิษณุโลก",
      "lat": 16.814667,
      "lon": 100.260028,
      "rainfall_mm": 1.0,
      "value_text": "1 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.12109322046796,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สะพานสวนเฉลิมพระเกียรติ 72 พรรษามหาราชินี",
      "station_code": "ONE038",
      "province": "สงขลา",
      "district": "สิงหนคร",
      "lat": 7.182746,
      "lon": 100.59448,
      "rainfall_mm": 1.0,
      "value_text": "1 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 32.35698288447142,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สงขลา",
      "station_code": "48568",
      "province": "สงขลา",
      "district": "เมืองสงขลา",
      "lat": 7.18211,
      "lon": 100.60769,
      "rainfall_mm": 0.8,
      "value_text": "0.8 มม.",
      "observed_at": "2026-12-31 10:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 33.49404463391094,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "คลองพระปรง",
      "station_code": "SKE001",
      "province": "สระแก้ว",
      "district": "เมืองสระแก้ว",
      "lat": 13.937348,
      "lon": 101.92199,
      "rainfall_mm": 0.6,
      "value_text": "0.6 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 5.700797070919295,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ควนกาหลง",
      "station_code": "STU004",
      "province": "สตูล",
      "district": "ควนกาหลง",
      "lat": 6.928349,
      "lon": 99.936035,
      "rainfall_mm": 0.6,
      "value_text": "0.6 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.6096254577221,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บางกล่ำ",
      "station_code": "SLA007",
      "province": "สงขลา",
      "district": "บางกล่ำ",
      "lat": 7.079418,
      "lon": 100.42788,
      "rainfall_mm": 0.6,
      "value_text": "0.6 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.910660310627168,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เหนือปตร.บางหยี",
      "station_code": "HDY008",
      "province": "สงขลา",
      "district": "บางกล่ำ",
      "lat": 7.123166,
      "lon": 100.43369,
      "rainfall_mm": 0.6,
      "value_text": "0.6 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.156698529524544,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านป่าเห่ว",
      "station_code": "STN0647",
      "province": "ลำปาง",
      "district": "เมืองปาน",
      "lat": 18.685728,
      "lon": 99.471365,
      "rainfall_mm": 0.5,
      "value_text": "0.5 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.134987561246035,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านไร่",
      "station_code": "STN0211",
      "province": "สงขลา",
      "district": "เมืองสงขลา",
      "lat": 7.047374,
      "lon": 100.629514,
      "rainfall_mm": 0.5,
      "value_text": "0.5 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.08095907800218,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านควนไม้ไผ่",
      "station_code": "STN0212",
      "province": "สงขลา",
      "district": "จะนะ",
      "lat": 6.919856,
      "lon": 100.643306,
      "rainfall_mm": 0.5,
      "value_text": "0.5 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 32.798940702128306,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.ท่าช้าง-บางกล่ำ",
      "station_code": "TSL28",
      "province": "สงขลา",
      "district": "บางกล่ำ",
      "lat": 7.127928,
      "lon": 100.433274,
      "rainfall_mm": 0.5,
      "value_text": "0.5 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.581715399865779,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านท่าจีน",
      "station_code": "STN0710",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 7.097187,
      "lon": 100.537102,
      "rainfall_mm": 0.5,
      "value_text": "0.5 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.922082679996798,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านโคกทัง",
      "station_code": "STN0134",
      "province": "สงขลา",
      "district": "นาหม่อม",
      "lat": 6.981245,
      "lon": 100.592958,
      "rainfall_mm": 0.5,
      "value_text": "0.5 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.90713751571804,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านต้นปริง",
      "station_code": "STN0015",
      "province": "สงขลา",
      "district": "นาหม่อม",
      "lat": 6.902962,
      "lon": 100.574471,
      "rainfall_mm": 0.5,
      "value_text": "0.5 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.429097174626868,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "ชุมชนย่านยาวออก",
      "station_code": "STN2211",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.868006,
      "lon": 100.456304,
      "rainfall_mm": 0.5,
      "value_text": "0.5 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.885850429897452,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเลขที่ 29/2 หมู่ 1",
      "station_code": "TE92",
      "province": "สุโขทัย",
      "district": "กงไกรลาศ",
      "lat": 16.907274,
      "lon": 99.880561,
      "rainfall_mm": 0.5,
      "value_text": "0.5 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.67781827632225,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ที่ทำการเขตรักษาพันธุ์สัตว์ป่าโตนงาช้าง",
      "station_code": "MOU502",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.943634,
      "lon": 100.250435,
      "rainfall_mm": 0.4,
      "value_text": "0.4 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.04845477137316,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "เขตห้ามล่าสัตว์ป่าเขาชีโอน",
      "station_code": "MOU121",
      "province": "ชลบุรี",
      "district": "สัตหีบ",
      "lat": 12.768159,
      "lon": 100.97308,
      "rainfall_mm": 0.4,
      "value_text": "0.4 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.509787632138606,
      "nearest_estate": "นิคมอุตสาหกรรมเอเชีย",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "อบต. งื้วราย",
      "station_code": "FT02",
      "province": "พิจิตร",
      "district": "ตะพานหิน",
      "lat": 16.245528,
      "lon": 100.412673,
      "rainfall_mm": 0.3,
      "value_text": "0.3 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.221752281247326,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "อบต.หนองหล่ม",
      "station_code": "HCTT",
      "province": "ลำปาง",
      "district": "ห้างฉัตร",
      "lat": 18.33624,
      "lon": 99.39992,
      "rainfall_mm": 0.2,
      "value_text": "0.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.005244861689754,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "หน่วยป้องกันรักษาป่าที่ ชม. ๑๓ (สันป่าตอง)",
      "station_code": "MOU006",
      "province": "เชียงใหม่",
      "district": "แม่วาง",
      "lat": 18.632383,
      "lon": 98.70691,
      "rainfall_mm": 0.2,
      "value_text": "0.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.97506055308093,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "คลองอู่ตะเภา",
      "station_code": "SLA003",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.796667,
      "lon": 100.442406,
      "rainfall_mm": 0.2,
      "value_text": "0.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.23310872749929,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ชุมแสงสงคราม",
      "station_code": "VLGE13",
      "province": "พิษณุโลก",
      "district": "บางระกำ",
      "lat": 16.8586,
      "lon": 100.05965,
      "rainfall_mm": 0.2,
      "value_text": "0.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 32.89890323153971,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.หนองไม้กอง",
      "station_code": "NMKO",
      "province": "กำแพงเพชร",
      "district": "ไทรงาม",
      "lat": 16.43571,
      "lon": 99.94509,
      "rainfall_mm": 0.2,
      "value_text": "0.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.711193739908897,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "โพธิ์ประทับช้าง",
      "station_code": "YOM009",
      "province": "พิจิตร",
      "district": "โพธิ์ประทับช้าง",
      "lat": 16.31077,
      "lon": 100.27173,
      "rainfall_mm": 0.2,
      "value_text": "0.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 32.2038263788759,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองผันน้ำยม-น่าน2",
      "station_code": "DIV002",
      "province": "พิษณุโลก",
      "district": "พรหมพิราม",
      "lat": 16.95387,
      "lon": 100.12127,
      "rainfall_mm": 0.2,
      "value_text": "0.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 42.19110745038412,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "กงไกรลาศ",
      "station_code": "YOM007",
      "province": "สุโขทัย",
      "district": "กงไกรลาศ",
      "lat": 16.92732,
      "lon": 99.95933,
      "rainfall_mm": 0.2,
      "value_text": "0.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.0367060718405,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อ่างเก็บน้ำห้วยไคร้",
      "station_code": "RES012",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.50746,
      "lon": 99.22739,
      "rainfall_mm": 0.2,
      "value_text": "0.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.40189804493517,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ปากรอ",
      "station_code": "SLA005",
      "province": "สงขลา",
      "district": "สิงหนคร",
      "lat": 7.261514,
      "lon": 100.42447,
      "rainfall_mm": 0.2,
      "value_text": "0.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.050330940229774,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.หนองโสน",
      "station_code": "NSNO",
      "province": "พิจิตร",
      "district": "สามง่าม",
      "lat": 16.39612,
      "lon": 100.05419,
      "rainfall_mm": 0.2,
      "value_text": "0.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.34532511144996,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองผันน้ำยม-น่าน4",
      "station_code": "DIV004",
      "province": "พิษณุโลก",
      "district": "เมืองพิษณุโลก",
      "lat": 16.67167,
      "lon": 100.24581,
      "rainfall_mm": 0.2,
      "value_text": "0.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.872698547385934,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "หน่วยจัดการต้นน้ำและพัฒนาชุมชนในพื้นที่ป่าอนุรักษ์คลองบางแก้ว",
      "station_code": "MOU503",
      "province": "พัทลุง",
      "district": "ตะโหมด",
      "lat": 7.23011,
      "lon": 100.05002,
      "rainfall_mm": 0.2,
      "value_text": "0.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 42.15307849419893,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "แม่น้ำสงคราม",
      "station_code": "UDN003",
      "province": "สกลนคร",
      "district": "สว่างแดนดิน",
      "lat": 17.39577,
      "lon": 103.30043,
      "rainfall_mm": 0.2,
      "value_text": "0.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.45760158424925,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานผูกประดู่",
      "station_code": "HDY002",
      "province": "สงขลา",
      "district": "นาทวี",
      "lat": 6.684695,
      "lon": 100.68691,
      "rainfall_mm": 0.2,
      "value_text": "0.2 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.1117440926558,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านประธานสภา หมู่ 5",
      "station_code": "TD60",
      "province": "เพชรบุรี",
      "district": "บ้านแหลม",
      "lat": 13.1272,
      "lon": 100.04932,
      "rainfall_mm": 0.1,
      "value_text": "0.1 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.88203537235225,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ศูนย์เยาวชน-ประชาชน(สนามกีฬาเทศบาลนครเชียงใหม่)",
      "station_code": "TH74",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.80056,
      "lon": 98.98863,
      "rainfall_mm": 0.1,
      "value_text": "0.1 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.660253033333774,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเลขที่ 221 หมู่ 8 ประปาหมู่บ้าน",
      "station_code": "TE93",
      "province": "สุโขทัย",
      "district": "กงไกรลาศ",
      "lat": 16.87701,
      "lon": 99.86265,
      "rainfall_mm": 0.1,
      "value_text": "0.1 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.327016176383665,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ที่ทำการชุมชนเกาะล้าน",
      "station_code": "TJ09",
      "province": "ชลบุรี",
      "district": "บางละมุง",
      "lat": 12.92127,
      "lon": 100.78802,
      "rainfall_mm": 0.1,
      "value_text": "0.1 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.690468831113463,
      "nearest_estate": "นิคมอุตสาหกรรมแหลมฉบัง",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "TJ14 - ศูนย์ประสานงานการช่วยเหลือผู้ประสบภัย ทางทะเล หมู่ 1 ต.นาเกลือ อ.บางละมุง จ.ชลบุรี",
      "station_code": "TJ14",
      "province": "ชลบุรี",
      "district": "บางละมุง",
      "lat": 12.99171,
      "lon": 100.92182,
      "rainfall_mm": 0.1,
      "value_text": "0.1 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 8.884259043741018,
      "nearest_estate": "นิคมอุตสาหกรรมโรจนะแหลมฉบัง",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "อบต.นครชัยศรี",
      "station_code": "TANA",
      "province": "นครปฐม",
      "district": "นครชัยศรี",
      "lat": 13.79036,
      "lon": 100.19051,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 27.627858011376595,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บางเลน",
      "station_code": "THA007",
      "province": "นครปฐม",
      "district": "บางเลน",
      "lat": 14.01636,
      "lon": 100.17979,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.05798711025778,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองนราภิรมย์ (บางเลน)",
      "station_code": "BKK019",
      "province": "นครปฐม",
      "district": "บางเลน",
      "lat": 13.88207,
      "lon": 100.29086,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 37.742377106873434,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานนครชัยศรี",
      "station_code": "THA008",
      "province": "นครปฐม",
      "district": "นครชัยศรี",
      "lat": 13.79217,
      "lon": 100.19817,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 27.81450504933709,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ศาลาดิน",
      "station_code": "VLGE20",
      "province": "นครปฐม",
      "district": "พุทธมณฑล",
      "lat": 13.80777,
      "lon": 100.27417,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.667511489847108,
      "nearest_estate": "นิคมอุตสาหกรรมสมุทรสาคร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เมืองสมุทรสาคร",
      "station_code": "THA009",
      "province": "สมุทรสาคร",
      "district": "เมืองสมุทรสาคร",
      "lat": 13.58598,
      "lon": 100.23048,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 4.674934171316372,
      "nearest_estate": "นิคมอุตสาหกรรมสมุทรสาคร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองมหาชัย วัดพันท้ายนรสิงห์",
      "station_code": "BKK006",
      "province": "สมุทรสาคร",
      "district": "เมืองสมุทรสาคร",
      "lat": 13.58184,
      "lon": 100.36587,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 4.60388187720373,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.บางกระเจ้า",
      "station_code": "BKJO",
      "province": "สมุทรสาคร",
      "district": "เมืองสมุทรสาคร",
      "lat": 13.52146,
      "lon": 100.19283,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 2.3780877670010234,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ปากแม่น้ำท่าจีน",
      "station_code": "GLF002",
      "province": "สมุทรสาคร",
      "district": "เมืองสมุทรสาคร",
      "lat": 13.5178,
      "lon": 100.27499,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 5.407063059099814,
      "nearest_estate": "นิคมอุตสาหกรรมสมุทรสาคร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแพ้ว",
      "station_code": "MKG005",
      "province": "สมุทรสาคร",
      "district": "บ้านแพ้ว",
      "lat": 13.57563,
      "lon": 100.07884,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.50034924008027,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "พระรามสอง",
      "station_code": "MKG006",
      "province": "สมุทรสงคราม",
      "district": "เมืองสมุทรสงคราม",
      "lat": 13.38362,
      "lon": 99.9836,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.19079991757201,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.บางครก",
      "station_code": "BNPK",
      "province": "เพชรบุรี",
      "district": "บ้านแหลม",
      "lat": 13.19867,
      "lon": 99.95052,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.68430691375189,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บางตะบูนและบางตะบูนออก",
      "station_code": "GLF003",
      "province": "เพชรบุรี",
      "district": "บ้านแหลม",
      "lat": 13.26553,
      "lon": 99.9418,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 41.45314445360332,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "จะนะ",
      "station_code": "JNA001",
      "province": "สงขลา",
      "district": "จะนะ",
      "lat": 6.916742,
      "lon": 100.72962,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 42.06762398773943,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "นาทวี",
      "station_code": "JNA002",
      "province": "สงขลา",
      "district": "นาทวี",
      "lat": 6.738124,
      "lon": 100.69319,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 37.8139582811628,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.เขาพระ",
      "station_code": "KAOP",
      "province": "สงขลา",
      "district": "รัตภูมิ",
      "lat": 7.07915,
      "lon": 100.19008,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.321326804014046,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ทม.สะเดา",
      "station_code": "TSDO",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.63837,
      "lon": 100.42479,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.803452650452002,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองอู่ตะเภา (รร.อัลฟาฮัจย์)",
      "station_code": "SLA001",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.98013,
      "lon": 100.46322,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.834415195032278,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.พิจิตร",
      "station_code": "NPCT",
      "province": "สงขลา",
      "district": "นาหม่อม",
      "lat": 6.98768,
      "lon": 100.57162,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.488954741504234,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองอู่ตะเภา สะพานบางศาลา",
      "station_code": "SLA002",
      "province": "สงขลา",
      "district": "คลองหอยโข่ง",
      "lat": 6.931234,
      "lon": 100.43985,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.304873258948597,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เมืองสตูล",
      "station_code": "STU001",
      "province": "สตูล",
      "district": "เมืองสตูล",
      "lat": 6.726527,
      "lon": 100.06259,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.87220334815228,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ชุมชนเขาสามยอด (บ้านน้ำจั้น หมู่ 2)",
      "station_code": "STN0674",
      "province": "ลพบุรี",
      "district": "เมืองลพบุรี",
      "lat": 14.825584,
      "lon": 100.69195,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 38.79532822696729,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านโคกแสมสาร",
      "station_code": "STN0675",
      "province": "ลพบุรี",
      "district": "โคกเจริญ",
      "lat": 15.336768,
      "lon": 100.831599,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.21491903883384,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหนองคล้า",
      "station_code": "STN0274",
      "province": "สระบุรี",
      "district": "แก่งคอย",
      "lat": 14.490439,
      "lon": 101.040808,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.332532128777713,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านโป่งก้อนเส้า",
      "station_code": "STN0275",
      "province": "สระบุรี",
      "district": "แก่งคอย",
      "lat": 14.491639,
      "lon": 101.135569,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.17227616803731,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านถ้ำมงกุฎ",
      "station_code": "STN0449",
      "province": "สระบุรี",
      "district": "พระพุทธบาท",
      "lat": 14.678451,
      "lon": 100.846683,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.367553202960405,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเจ้าพ่อเขาตก",
      "station_code": "STN0677",
      "province": "สระบุรี",
      "district": "พระพุทธบาท",
      "lat": 14.693386,
      "lon": 100.784861,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.202805151690335,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหินลับ",
      "station_code": "STN0678",
      "province": "สระบุรี",
      "district": "มวกเหล็ก",
      "lat": 14.672587,
      "lon": 101.126529,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.810230158371521,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหนองเอี่ยวใน",
      "station_code": "STN0947",
      "province": "สระบุรี",
      "district": "มวกเหล็ก",
      "lat": 14.900096,
      "lon": 101.321716,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.55428562754781,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคลองกระท้อน",
      "station_code": "STN0786",
      "province": "ระยอง",
      "district": "บ้านค่าย",
      "lat": 12.823198,
      "lon": 101.381608,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 5.538902464418241,
      "nearest_estate": "นิคมอุตสาหกรรมดับบลิวเอชเอ อินดัสเตรียล เอสเตท ระยอง",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคลองขนุน",
      "station_code": "STN0138",
      "province": "ระยอง",
      "district": "บ้านค่าย",
      "lat": 12.894996,
      "lon": 101.370717,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 3.110870573297016,
      "nearest_estate": "นิคมอุตสาหกรรมดับบลิวเอชเอ อินดัสเตรียล เอสเตท ระยอง",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเจ็ดลูกเนิน",
      "station_code": "STN0277",
      "province": "ระยอง",
      "district": "บ้านค่าย",
      "lat": 12.777539,
      "lon": 101.3988,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 8.338041526084151,
      "nearest_estate": "นิคมอุตสาหกรรมหลักชัยเมืองยาง",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคลองป่าหวาย",
      "station_code": "STN0139",
      "province": "ระยอง",
      "district": "ปลวกแดง",
      "lat": 12.978503,
      "lon": 101.399368,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.900892575962452,
      "nearest_estate": "นิคมอุตสาหกรรมดับบลิวเอชเอ อินดัสเตรียล เอสเตท ระยอง",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านใหม่สามัคคี",
      "station_code": "STN0996",
      "province": "ระยอง",
      "district": "นิคมพัฒนา",
      "lat": 12.822681,
      "lon": 101.147927,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.44126425633825,
      "nearest_estate": "นิคมอุตสาหกรรมอาร์ ไอ แอล",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านวังหิน",
      "station_code": "STN0178",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.263495,
      "lon": 101.891589,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 33.68961903666013,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "ที่ทำการน้ำตกนางรอง",
      "station_code": "STN0553",
      "province": "นครนายก",
      "district": "เมืองนครนายก",
      "lat": 14.333356,
      "lon": 101.320856,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.33483835701839,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเขาเลื่อมใต้",
      "station_code": "STN0998",
      "province": "สระแก้ว",
      "district": "คลองหาด",
      "lat": 13.406297,
      "lon": 102.304654,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.467051064439985,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหนองแวง",
      "station_code": "STN0999",
      "province": "สระแก้ว",
      "district": "คลองหาด",
      "lat": 13.591549,
      "lon": 102.257092,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 35.357636704948185,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านซับแม็ก",
      "station_code": "STN1001",
      "province": "สระแก้ว",
      "district": "วัฒนานคร",
      "lat": 13.874664,
      "lon": 102.42264,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.004598414131543,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านบีกริม",
      "station_code": "STN1004",
      "province": "สระแก้ว",
      "district": "อรัญประเทศ",
      "lat": 13.638481,
      "lon": 102.393412,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.83949113726908,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านด่าน",
      "station_code": "STN1003",
      "province": "สระแก้ว",
      "district": "อรัญประเทศ",
      "lat": 13.721552,
      "lon": 102.465027,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 9.682767693819189,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านนาคันหัก",
      "station_code": "STN0997",
      "province": "สระแก้ว",
      "district": "เขาฉกรรจ์",
      "lat": 13.608058,
      "lon": 102.049221,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.51203972700152,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านซับสมบูรณ์",
      "station_code": "STN1002",
      "province": "สระแก้ว",
      "district": "วัฒนานคร",
      "lat": 13.950064,
      "lon": 102.556857,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.149694302703274,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคลองเพล",
      "station_code": "STN0551",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.516402,
      "lon": 101.377397,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 41.52514315465291,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านโคกสง่า",
      "station_code": "STN0987",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.712083,
      "lon": 101.454595,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.00326202136592,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านขนงพระใต้",
      "station_code": "STN0985",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.618429,
      "lon": 101.443977,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.90200011806768,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคลองทราย",
      "station_code": "STN0777",
      "province": "นครราชสีมา",
      "district": "วังน้ำเขียว",
      "lat": 14.364402,
      "lon": 101.757113,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.631223481902786,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคลองสอง",
      "station_code": "STN0216",
      "province": "นครราชสีมา",
      "district": "วังน้ำเขียว",
      "lat": 14.37957,
      "lon": 101.849891,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.62875175543822,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านโนนหัวช้าง",
      "station_code": "STN0303",
      "province": "ขอนแก่น",
      "district": "เขาสวนกวาง",
      "lat": 17.034119,
      "lon": 102.734217,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 33.21630688212356,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่ปอน",
      "station_code": "STN0014",
      "province": "เชียงใหม่",
      "district": "จอมทอง",
      "lat": 18.467068,
      "lon": 98.609275,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.553046178242994,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านป่าแขม",
      "station_code": "STN0419",
      "province": "เชียงใหม่",
      "district": "จอมทอง",
      "lat": 18.509967,
      "lon": 98.585779,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.68234331946828,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านสะลวงนอก",
      "station_code": "STN0838",
      "province": "เชียงใหม่",
      "district": "แม่ริม",
      "lat": 19.01637,
      "lon": 98.880501,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.936440902782635,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่แมะ",
      "station_code": "STN0254",
      "province": "เชียงใหม่",
      "district": "แม่ริม",
      "lat": 18.900115,
      "lon": 98.882083,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.95258634488175,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านกองแหะ",
      "station_code": "STN0182",
      "province": "เชียงใหม่",
      "district": "แม่ริม",
      "lat": 18.859268,
      "lon": 98.809246,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 37.344812903403486,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านกองขากหลวง",
      "station_code": "STN0923",
      "province": "เชียงใหม่",
      "district": "สะเมิง",
      "lat": 18.915366,
      "lon": 98.721861,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.13113552273412,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านปางยาง",
      "station_code": "STN0045",
      "province": "เชียงใหม่",
      "district": "หางดง",
      "lat": 18.815946,
      "lon": 98.830684,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 32.234807897344204,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่ขนิลเหนือ",
      "station_code": "STN0115",
      "province": "เชียงใหม่",
      "district": "หางดง",
      "lat": 18.800055,
      "lon": 98.792621,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 33.89283428146734,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทุ่งโป่งใต้",
      "station_code": "STN0589",
      "province": "เชียงใหม่",
      "district": "หางดง",
      "lat": 18.764184,
      "lon": 98.873346,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.963610408910807,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่สะป๊อก",
      "station_code": "STN0593",
      "province": "เชียงใหม่",
      "district": "แม่วาง",
      "lat": 18.665041,
      "lon": 98.639008,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 42.54383835472897,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่ลานคำ",
      "station_code": "STN0596",
      "province": "เชียงใหม่",
      "district": "สะเมิง",
      "lat": 18.75731,
      "lon": 98.713952,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 38.18333738835385,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านขุนป๋วย",
      "station_code": "STN0520",
      "province": "เชียงใหม่",
      "district": "แม่วาง",
      "lat": 18.603013,
      "lon": 98.607522,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.2891962640767,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านห้วยโท้ง",
      "station_code": "STN0075",
      "province": "เชียงใหม่",
      "district": "สันป่าตอง",
      "lat": 18.697396,
      "lon": 98.815361,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.671061081165224,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่กำปอง",
      "station_code": "STN0203",
      "province": "เชียงใหม่",
      "district": "แม่ออน",
      "lat": 18.865894,
      "lon": 99.352648,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.31348022005833,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่เตาดิน",
      "station_code": "STN0608",
      "province": "เชียงใหม่",
      "district": "แม่ออน",
      "lat": 18.881827,
      "lon": 99.264784,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 39.265462842626405,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านท่าข้าม",
      "station_code": "STN0230",
      "province": "เชียงใหม่",
      "district": "แม่ออน",
      "lat": 18.602301,
      "lon": 99.274436,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.22136732051762,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านดอนชัย",
      "station_code": "STN0025",
      "province": "เชียงใหม่",
      "district": "แม่ออน",
      "lat": 18.582748,
      "lon": 99.259631,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.656128530441595,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านห้วยยาบ",
      "station_code": "STN0018",
      "province": "เชียงใหม่",
      "district": "แม่ออน",
      "lat": 18.654016,
      "lon": 99.300301,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 27.790887330336005,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านใหม่ดอนแก้ว",
      "station_code": "STN0590",
      "province": "เชียงใหม่",
      "district": "แม่ออน",
      "lat": 18.717189,
      "lon": 99.301806,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.450437870816923,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านขุนตาน",
      "station_code": "STN0146",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.50066,
      "lon": 99.265204,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.339556195558867,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่สะป้วด",
      "station_code": "STN0874",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.414779,
      "lon": 99.080985,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.043784776286916,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่เหล็ก",
      "station_code": "STN0145",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.321308,
      "lon": 98.979967,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 13:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.841831729588574,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านต้นผึ้ง",
      "station_code": "STN0433",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.244817,
      "lon": 98.960082,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 39.601379042586075,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเกาะทุ่งม่าน",
      "station_code": "STN0938",
      "province": "ลำพูน",
      "district": "บ้านโฮ่ง",
      "lat": 18.276021,
      "lon": 98.822322,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 42.234463351624534,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่หาด",
      "station_code": "STN0841",
      "province": "ลำพูน",
      "district": "บ้านโฮ่ง",
      "lat": 18.166337,
      "lon": 98.891556,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.99454036398915,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านห้วยกองเลาะ",
      "station_code": "STN0434",
      "province": "ลำพูน",
      "district": "บ้านโฮ่ง",
      "lat": 18.250809,
      "lon": 98.91515,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.30608381966317,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านใหม่รุ่งเจริญ",
      "station_code": "STN0840",
      "province": "ลำปาง",
      "district": "เมืองลำปาง",
      "lat": 18.474299,
      "lon": 99.466456,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.32557009291526,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทุ่งกล้วย",
      "station_code": "STN0646",
      "province": "ลำปาง",
      "district": "เมืองลำปาง",
      "lat": 18.438207,
      "lon": 99.387656,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 39.972358863302844,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านต้นฮ่างพัฒนา",
      "station_code": "STN0652",
      "province": "ลำปาง",
      "district": "เมืองลำปาง",
      "lat": 18.509606,
      "lon": 99.418201,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.401074024916895,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่เลียงพัฒนา",
      "station_code": "STN0144",
      "province": "ลำปาง",
      "district": "เสริมงาม",
      "lat": 18.18034,
      "lon": 99.165629,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.48851735893484,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทุ่งหลวง",
      "station_code": "STN0653",
      "province": "ลำปาง",
      "district": "ห้างฉัตร",
      "lat": 18.254,
      "lon": 99.216639,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 41.69943626602246,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านปางปง-ปางทราย",
      "station_code": "STN0246",
      "province": "ลำปาง",
      "district": "ห้างฉัตร",
      "lat": 18.427697,
      "lon": 99.266721,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.664184881715943,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทุ่งเกวียน",
      "station_code": "STN0533",
      "province": "ลำปาง",
      "district": "ห้างฉัตร",
      "lat": 18.332701,
      "lon": 99.249899,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.01883074973619,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านปางอ่าย",
      "station_code": "STN0143",
      "province": "ลำปาง",
      "district": "เมืองปาน",
      "lat": 18.770061,
      "lon": 99.459417,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.956700247083184,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่กองปิน",
      "station_code": "STN0881",
      "province": "ลำปาง",
      "district": "เมืองปาน",
      "lat": 18.618016,
      "lon": 99.475075,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.42992494503993,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านป่าเวียง",
      "station_code": "STN0648",
      "province": "ลำปาง",
      "district": "เมืองปาน",
      "lat": 18.563746,
      "lon": 99.459658,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.82903602115875,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านป่าเหมี้ยง",
      "station_code": "STN0436",
      "province": "ลำปาง",
      "district": "เมืองปาน",
      "lat": 18.822242,
      "lon": 99.384523,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.00521210240413,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหินสี",
      "station_code": "STN0479",
      "province": "ราชบุรี",
      "district": "ปากท่อ",
      "lat": 13.324017,
      "lon": 99.558695,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.96607177882031,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหนองโก",
      "station_code": "STN0693",
      "province": "ราชบุรี",
      "district": "บ้านคา",
      "lat": 13.427751,
      "lon": 99.49674,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.738842906492124,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านพุบอนบน",
      "station_code": "STN0791",
      "province": "ราชบุรี",
      "district": "บ้านคา",
      "lat": 13.390971,
      "lon": 99.499611,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.74914784453526,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหนองธง",
      "station_code": "STN0223",
      "province": "ราชบุรี",
      "district": "บ้านคา",
      "lat": 13.45973,
      "lon": 99.439887,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.533455547425596,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหินแด้น",
      "station_code": "STN0053",
      "province": "กาญจนบุรี",
      "district": "ด่านมะขามเตี้ย",
      "lat": 13.780584,
      "lon": 99.420933,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.01515188945304,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านตลาดนาทวี",
      "station_code": "STN0845",
      "province": "สงขลา",
      "district": "นาทวี",
      "lat": 6.741373,
      "lon": 100.694815,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 38.16943500258247,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคลองทุเรียน",
      "station_code": "STN0505",
      "province": "สงขลา",
      "district": "นาทวี",
      "lat": 6.732478,
      "lon": 100.800317,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.6828614219267,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคอก-วังไทร",
      "station_code": "STN0507",
      "province": "สงขลา",
      "district": "นาทวี",
      "lat": 6.585939,
      "lon": 100.672797,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.048769895702318,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านวัด",
      "station_code": "STN0292",
      "province": "สงขลา",
      "district": "นาทวี",
      "lat": 6.487867,
      "lon": 100.672471,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.22203897485744,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคลองกอย",
      "station_code": "STN0506",
      "province": "สงขลา",
      "district": "รัตภูมิ",
      "lat": 7.09937,
      "lon": 100.12981,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 27.328031337886078,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคลองกั่ว",
      "station_code": "STN0227",
      "province": "สงขลา",
      "district": "รัตภูมิ",
      "lat": 6.94136,
      "lon": 100.133067,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.10782949240627,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคลองหิน",
      "station_code": "STN1027",
      "province": "สงขลา",
      "district": "รัตภูมิ",
      "lat": 7.008708,
      "lon": 100.134958,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.81516132713832,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านบาโรย",
      "station_code": "STN0152",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.774554,
      "lon": 100.230542,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.64693605816949,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านปาดังเบซาร์",
      "station_code": "STN0581",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.665852,
      "lon": 100.318786,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 15:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.31500625009662,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านปาล์มทองพัฒนา",
      "station_code": "STN1032",
      "province": "สตูล",
      "district": "มะนัง",
      "lat": 7.00413,
      "lon": 99.938736,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.47346921003749,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคลองต่อ",
      "station_code": "STN0063",
      "province": "สงขลา",
      "district": "รัตภูมิ",
      "lat": 7.018751,
      "lon": 100.260772,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.991726336523053,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านพรุเตาะนอก",
      "station_code": "STN0580",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 7.040102,
      "lon": 100.536696,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.84017165230821,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านวังพา",
      "station_code": "STN0155",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.898464,
      "lon": 100.262261,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.27805357743103,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหูแร่",
      "station_code": "STN1025",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.982842,
      "lon": 100.328587,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 4.456427249901711,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านโฮ๊ะ",
      "station_code": "STN1026",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.961809,
      "lon": 100.317857,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 6.9364122713410525,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านบูเก็ตยามู",
      "station_code": "STN1029",
      "province": "สตูล",
      "district": "ควนโดน",
      "lat": 6.799783,
      "lon": 100.112546,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 35.810369515188974,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านวังประจัน",
      "station_code": "STN0293",
      "province": "สตูล",
      "district": "ควนโดน",
      "lat": 6.754096,
      "lon": 100.149164,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.598535167828565,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านโตนปาหนัน",
      "station_code": "STN1028",
      "province": "สตูล",
      "district": "ควนกาหลง",
      "lat": 6.856984,
      "lon": 100.148929,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 28.718757600649756,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านน้ำหรา",
      "station_code": "STN0156",
      "province": "สตูล",
      "district": "ควนกาหลง",
      "lat": 6.899784,
      "lon": 100.093935,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 31.728187231816047,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านผัง 44,117,118",
      "station_code": "STN0711",
      "province": "สตูล",
      "district": "มะนัง",
      "lat": 6.944319,
      "lon": 99.95586,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.14752031785187,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านนาส้อง",
      "station_code": "STN0705",
      "province": "พัทลุง",
      "district": "ตะโหมด",
      "lat": 7.277879,
      "lon": 100.053089,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.210666100402584,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเขาจันทร์",
      "station_code": "STN0512",
      "province": "พัทลุง",
      "district": "ป่าบอน",
      "lat": 7.201698,
      "lon": 100.091954,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.553411121017405,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "สถานีแม่น้ำปิง (P.1) สะพานนวรัฐ",
      "station_code": "TP.1",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.787005,
      "lon": 99.005066,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.84416942539745,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ลำพะเนียง อ.เมือง",
      "station_code": "URTU03",
      "province": "หนองบัวลำภู",
      "district": "เมืองหนองบัวลำภู",
      "lat": 17.182448,
      "lon": 102.431941,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.77565416025865,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "กฟผ."
    },
    {
      "kind": "rainfall",
      "station": "เชียงใหม่",
      "station_code": "48327",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.79,
      "lon": 98.97694,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.84401032739771,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "ลำพูน",
      "station_code": "48329",
      "province": "ลำพูน",
      "district": "เมืองลำพูน",
      "lat": 18.56722,
      "lon": 99.03389,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 2.963768572718923,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "ลำปาง สกษ.",
      "station_code": "48334",
      "province": "ลำปาง",
      "district": "ห้างฉัตร",
      "lat": 18.31667,
      "lon": 99.28333,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 13:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 39.600694785677696,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "อุดรธานี",
      "station_code": "48354",
      "province": "อุดรธานี",
      "district": "เมืองอุดรธานี",
      "lat": 17.38333,
      "lon": 102.8,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.040709798417693,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "หนองบัวลำภู",
      "station_code": "48360",
      "province": "หนองบัวลำภู",
      "district": "เมืองหนองบัวลำภู",
      "lat": 17.2325,
      "lon": 102.42944,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 10:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.82618430363889,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "พิษณุโลก",
      "station_code": "48378",
      "province": "พิษณุโลก",
      "district": "เมืองพิษณุโลก",
      "lat": 16.79481,
      "lon": 100.2793,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 13:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 28.07506465402116,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "พิจิตร สกษ.",
      "station_code": "48386",
      "province": "พิจิตร",
      "district": "เมืองพิจิตร",
      "lat": 16.43806,
      "lon": 100.2925,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.617720214020938,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "นครสวรรค์",
      "station_code": "48400",
      "province": "นครสวรรค์",
      "district": "เมืองนครสวรรค์",
      "lat": 15.67183,
      "lon": 100.13236,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 13:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.260739188317785,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "ตากฟ้า สกษ.",
      "station_code": "48401",
      "province": "นครสวรรค์",
      "district": "ตากฟ้า",
      "lat": 15.34944,
      "lon": 100.53028,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.322537154648934,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "พระนครศรีอยุธยา",
      "station_code": "48415",
      "province": "พระนครศรีอยุธยา",
      "district": "ท่าเรือ",
      "lat": 14.53472,
      "lon": 100.725,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.80312968515648,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "ปทุมธานี สกษ.",
      "station_code": "48419",
      "province": "ปทุมธานี",
      "district": "คลองหลวง",
      "lat": 14.1,
      "lon": 100.61667,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.329689656172745,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "สมุทรปราการ สกษ.",
      "station_code": "48420",
      "province": "สมุทรปราการ",
      "district": "เมืองสมุทรปราการ",
      "lat": 13.51667,
      "lon": 100.76167,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.415115576731975,
      "nearest_estate": "นิคมอุตสาหกรรมบางพลี",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "สุพรรณบุรี",
      "station_code": "48425",
      "province": "สุพรรณบุรี",
      "district": "เมืองสุพรรณบุรี",
      "lat": 14.47444,
      "lon": 100.13889,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 13:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.2111914571275,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "ลพบุรี",
      "station_code": "48426",
      "province": "ลพบุรี",
      "district": "เมืองลพบุรี",
      "lat": 14.79972,
      "lon": 100.645,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.91757270504817,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "สนามบินสุวรรณภูมิ",
      "station_code": "48429",
      "province": "สมุทรปราการ",
      "district": "บางพลี",
      "lat": 13.68639,
      "lon": 100.7675,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 6.459434496401541,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "ปราจีนบุรี",
      "station_code": "48430",
      "province": "ปราจีนบุรี",
      "district": "เมืองปราจีนบุรี",
      "lat": 14.05842,
      "lon": 101.3693,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 13:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.97261818444056,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "ปากช่อง สกษ.",
      "station_code": "48435",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.64389,
      "lon": 101.33194,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 13:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.90605207349294,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "กบินทร์บุรี",
      "station_code": "48439",
      "province": "ปราจีนบุรี",
      "district": "กบินทร์บุรี",
      "lat": 13.98333,
      "lon": 101.70722,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.389305560510971,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "สระแก้ว",
      "station_code": "48440",
      "province": "สระแก้ว",
      "district": "เมืองสระแก้ว",
      "lat": 13.78889,
      "lon": 102.03472,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 13:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.74777170386582,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "นครปฐม",
      "station_code": "48451",
      "province": "นครปฐม",
      "district": "กำแพงแสน",
      "lat": 14.01167,
      "lon": 99.97,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.5977605723089,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "กรุงเทพฯ บางนา สกษ.",
      "station_code": "48453",
      "province": "กรุงเทพมหานคร",
      "district": "บางนา",
      "lat": 13.66639,
      "lon": 100.60611,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.193998319993636,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "กรุงเทพฯ ท่าเรือคลองเตย",
      "station_code": "48454",
      "province": "กรุงเทพมหานคร",
      "district": "คลองเตย",
      "lat": 13.70694,
      "lon": 100.56805,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 13:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.264975308798602,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "กรุงเทพมหานคร",
      "station_code": "48455",
      "province": "กรุงเทพมหานคร",
      "district": "คลองเตย",
      "lat": 13.72639,
      "lon": 100.56,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.574010437654685,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "สนามบินดอนเมือง",
      "station_code": "48456",
      "province": "กรุงเทพมหานคร",
      "district": "ดอนเมือง",
      "lat": 13.91917,
      "lon": 100.605,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.74280568227024,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "นำร่อง",
      "station_code": "48457",
      "province": "สมุทรปราการ",
      "district": "พระสมุทรเจดีย์",
      "lat": 13.37722,
      "lon": 100.59944,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.7486112751969,
      "nearest_estate": "นิคมอุตสาหกรรมบางปู",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "ฉะเชิงเทรา",
      "station_code": "48458",
      "province": "ฉะเชิงเทรา",
      "district": "สนามชัยเขต",
      "lat": 13.51556,
      "lon": 101.45833,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.754779544208294,
      "nearest_estate": "นิคมอุตสาหกรรมเกตเวย์ ซิตี้",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "ชลบุรี",
      "station_code": "48459",
      "province": "ชลบุรี",
      "district": "เมืองชลบุรี",
      "lat": 13.36667,
      "lon": 100.98333,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 10:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 6.497316424856503,
      "nearest_estate": "นิคมอุตสาหกรรมอมตะซิตี้ ชลบุรี",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "เกาะสีชัง",
      "station_code": "48460",
      "province": "ชลบุรี",
      "district": "เกาะสีชัง",
      "lat": 13.16167,
      "lon": 100.80194,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.980585146406192,
      "nearest_estate": "นิคมอุตสาหกรรมแหลมฉบัง",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "พัทยา",
      "station_code": "48461",
      "province": "ชลบุรี",
      "district": "บางละมุง",
      "lat": 12.92,
      "lon": 100.86944,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.933208442922655,
      "nearest_estate": "นิคมอุตสาหกรรมแหลมฉบัง",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "อรัญประเทศ",
      "station_code": "48462",
      "province": "สระแก้ว",
      "district": "อรัญประเทศ",
      "lat": 13.68869,
      "lon": 102.50417,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 13:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 6.711485933246703,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "แหลมฉบัง",
      "station_code": "48463",
      "province": "ชลบุรี",
      "district": "ศรีราชา",
      "lat": 13.07803,
      "lon": 100.87389,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 10:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 3.8252486111632202,
      "nearest_estate": "นิคมอุตสาหกรรมแหลมฉบัง",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "ราชบุรี",
      "station_code": "48464",
      "province": "ราชบุรี",
      "district": "เมืองราชบุรี",
      "lat": 13.48931,
      "lon": 99.79239,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 10:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.594860632472948,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "สัตหีบ",
      "station_code": "48477",
      "province": "ชลบุรี",
      "district": "สัตหีบ",
      "lat": 12.68333,
      "lon": 100.98333,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 13:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.799008781419568,
      "nearest_estate": "นิคมอุตสาหกรรมเอเชีย",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "ระยอง",
      "station_code": "48478",
      "province": "ระยอง",
      "district": "เมืองระยอง",
      "lat": 12.63369,
      "lon": 101.34075,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.26694804483545,
      "nearest_estate": "นิคมอุตสาหกรรมหลักชัยเมืองยาง",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "ห้วยโป่ง สกษ.",
      "station_code": "48479",
      "province": "ระยอง",
      "district": "เมืองระยอง",
      "lat": 12.735,
      "lon": 101.135,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 10:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 1.4276244076373317,
      "nearest_estate": "นิคมอุตสาหกรรมสมาร์ท ปาร์ค",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "หาดใหญ่",
      "station_code": "48569",
      "province": "สงขลา",
      "district": "คลองหอยโข่ง",
      "lat": 6.91667,
      "lon": 100.43333,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.022193259139728,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "สตูล",
      "station_code": "48570",
      "province": "สตูล",
      "district": "เมืองสตูล",
      "lat": 6.65,
      "lon": 100.08333,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 38.41260863393544,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "คอหงษ์ สกษ.",
      "station_code": "48571",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 7.0,
      "lon": 100.5,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 13:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.499796057973093,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "สะเดา",
      "station_code": "48574",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.79806,
      "lon": 100.39056,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.618419732349793,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "สนามทับทุ่ม บ้านวังนาใน หมู่ที่ 10",
      "station_code": "SWR035",
      "province": "สตูล",
      "district": "ละงู",
      "lat": 7.13571,
      "lon": 99.93736,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.7230236681225,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "รร.ผังปาล์ม 4",
      "station_code": "SWR037",
      "province": "สตูล",
      "district": "มะนัง",
      "lat": 7.02235,
      "lon": 99.93085,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.3665291807886,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "มูศ๊อลลา(มัสยิด)ชูฮาดา",
      "station_code": "SWR038",
      "province": "สตูล",
      "district": "ควนกาหลง",
      "lat": 6.96422,
      "lon": 100.02687,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 37.07076184699975,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ฝ่ายส่งน้ำและบำรุงรักษาที่ 2",
      "station_code": "TBW008",
      "province": "เชียงใหม่",
      "district": "สันทราย",
      "lat": 18.88353,
      "lon": 99.08182,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 31.649037474678174,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานข้ามคลองเกรียงไกร",
      "station_code": "TBW014",
      "province": "นครสวรรค์",
      "district": "ชุมแสง",
      "lat": 15.84312,
      "lon": 100.21149,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.95593032816644,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.เวียงตาล",
      "station_code": "TBR011",
      "province": "ลำปาง",
      "district": "ห้างฉัตร",
      "lat": 18.31132,
      "lon": 99.3252,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 42.97260499143264,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "วัดบางแตน",
      "station_code": "VLGE47",
      "province": "ปราจีนบุรี",
      "district": "บ้านสร้าง",
      "lat": 13.902437,
      "lon": 101.168,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.44469256455542,
      "nearest_estate": "นิคมอุตสาหกรรมเกตเวย์ ซิตี้",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สมุทรสงคราม",
      "station_code": "48438",
      "province": "สมุทรสงคราม",
      "district": "เมืองสมุทรสงคราม",
      "lat": 13.40778,
      "lon": 100.03222,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 10:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.39908310017906,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "อต."
    },
    {
      "kind": "rainfall",
      "station": "บ้านโกรกอีดก",
      "station_code": "ONWR01",
      "province": "สระบุรี",
      "district": "แก่งคอย",
      "lat": 14.4417,
      "lon": 101.17281,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.983521249057052,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ป่าต้นน้ำคลองมะเดื่อ อช.เขาใหญ่ (นางรอง)",
      "station_code": "ONWR02",
      "province": "นครนายก",
      "district": "เมืองนครนายก",
      "lat": 14.3693,
      "lon": 101.2712,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 39.64308020943391,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ตำบลซับสมบูรณ์",
      "station_code": "VLGE49",
      "province": "เพชรบูรณ์",
      "district": "วิเชียรบุรี",
      "lat": 15.61598,
      "lon": 101.02351,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.38686527973776,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.นาแขม",
      "station_code": "VLGE50",
      "province": "ปราจีนบุรี",
      "district": "กบินทร์บุรี",
      "lat": 14.04255,
      "lon": 101.72051,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.82661524391665,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองช่องสะเดา",
      "station_code": "HDA004",
      "province": "พระนครศรีอยุธยา",
      "district": "อุทัย",
      "lat": 14.344762,
      "lon": 100.670105,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.71905854693515,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านหว้า",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "วัดขนอนใต้",
      "station_code": "HDA005",
      "province": "พระนครศรีอยุธยา",
      "district": "บางปะอิน",
      "lat": 14.288251,
      "lon": 100.61132,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 4.665867272460714,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านหว้า",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อ่างเก็บน้ำห้วยซับเหล็ก",
      "station_code": "TBW034",
      "province": "ลพบุรี",
      "district": "เมืองลพบุรี",
      "lat": 14.814826,
      "lon": 100.77581,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 32.73106564587656,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อ่างเก็บน้ำห้วยส้ม",
      "station_code": "TBW035",
      "province": "ลพบุรี",
      "district": "เมืองลพบุรี",
      "lat": 14.865248,
      "lon": 100.861244,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 31.067160264056348,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.จุฬาลงกรณ์",
      "station_code": "ATG101",
      "province": "ปทุมธานี",
      "district": "ธัญบุรี",
      "lat": 13.98135,
      "lon": 100.6057,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.444263793568823,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.หันตรา",
      "station_code": "HDA001",
      "province": "พระนครศรีอยุธยา",
      "district": "พระนครศรีอยุธยา",
      "lat": 14.37456,
      "lon": 100.58441,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.820867390641911,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.กระมัง (ปากคลองข้าวเม่า)",
      "station_code": "HDA002",
      "province": "พระนครศรีอยุธยา",
      "district": "พระนครศรีอยุธยา",
      "lat": 14.355055,
      "lon": 100.58354,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.423863607482492,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านหว้า",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.กลางคลองข้าวเม่า (วัดกระสังข์)",
      "station_code": "HDA003",
      "province": "พระนครศรีอยุธยา",
      "district": "พระนครศรีอยุธยา",
      "lat": 14.357306,
      "lon": 100.60569,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.351085674133945,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านหว้า",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เหนือปตร.พระนารายน์",
      "station_code": "ATG051",
      "province": "พระนครศรีอยุธยา",
      "district": "ท่าเรือ",
      "lat": 14.5583,
      "lon": 100.76205,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.47688068231695,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ท้ายปตร.พระนารายน์",
      "station_code": "ATG052",
      "province": "พระนครศรีอยุธยา",
      "district": "ท่าเรือ",
      "lat": 14.55667,
      "lon": 100.76201,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.402327011407195,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ท้ายปตร.พระศรีศิลป์",
      "station_code": "ATG072",
      "province": "สระบุรี",
      "district": "หนองแค",
      "lat": 14.32729,
      "lon": 100.87117,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.441110103352378,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เหนือปตร.พระธรรมราชา",
      "station_code": "ATG081",
      "province": "ปทุมธานี",
      "district": "ธัญบุรี",
      "lat": 14.07771,
      "lon": 100.89208,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.345810037612154,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ท้ายปตร.พระธรรมราชา",
      "station_code": "ATG082",
      "province": "ปทุมธานี",
      "district": "ธัญบุรี",
      "lat": 14.07636,
      "lon": 100.89392,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.48927154769707,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เหนือปตร.พระอินทราชา",
      "station_code": "ATG091",
      "province": "พระนครศรีอยุธยา",
      "district": "วังน้อย",
      "lat": 14.14407,
      "lon": 100.62136,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.861758952956861,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ท้ายปตร.พระอินทราชา",
      "station_code": "ATG092",
      "province": "พระนครศรีอยุธยา",
      "district": "วังน้อย",
      "lat": 14.14378,
      "lon": 100.62075,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.862570238737058,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เหนือปตร.ยางมณี",
      "station_code": "ATG161",
      "province": "สิงห์บุรี",
      "district": "ท่าช้าง",
      "lat": 14.751,
      "lon": 100.41463,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 35.016853910614486,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ท้ายปตร.ยางมณี",
      "station_code": "ATG162",
      "province": "สิงห์บุรี",
      "district": "ท่าช้าง",
      "lat": 14.75033,
      "lon": 100.41498,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.934015748296225,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เหนือปตร.ผักไห่-เจ้าเจ็ด",
      "station_code": "ATG171",
      "province": "พระนครศรีอยุธยา",
      "district": "ผักไห่",
      "lat": 14.43643,
      "lon": 100.37562,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.417880489980817,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านห้วยน้ำลาด",
      "station_code": "STN1242",
      "province": "นครสวรรค์",
      "district": "ไพศาลี",
      "lat": 15.604631,
      "lon": 100.675121,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.311022604383211,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหมาก",
      "station_code": "STN1374",
      "province": "สระบุรี",
      "district": "มวกเหล็ก",
      "lat": 14.689007,
      "lon": 101.198163,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.661901207133553,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหนองกะโตวา",
      "station_code": "STN1475",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.718076,
      "lon": 101.364047,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 39.67264192258456,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านห้วยเดื่อ",
      "station_code": "STN1067",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.376158,
      "lon": 98.96111,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.549117341880127,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแจ้ซ้อน",
      "station_code": "STN1073",
      "province": "ลำพูน",
      "district": "บ้านธิ",
      "lat": 18.660141,
      "lon": 99.157814,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.122328135077066,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านปางป่าคา",
      "station_code": "STN1099",
      "province": "เชียงใหม่",
      "district": "แม่ริม",
      "lat": 18.957106,
      "lon": 98.862353,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.563895350759694,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่ดอกแดง",
      "station_code": "STN1108",
      "province": "เชียงใหม่",
      "district": "ดอยสะเก็ด",
      "lat": 18.898664,
      "lon": 99.20137,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 37.23419610209725,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่หวาน",
      "station_code": "STN1110",
      "province": "เชียงใหม่",
      "district": "ดอยสะเก็ด",
      "lat": 18.957837,
      "lon": 99.233553,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.63343831896001,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทาป่าเปา",
      "station_code": "STN1119",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.477644,
      "lon": 99.190144,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.888501123471872,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่ปะ",
      "station_code": "STN1127",
      "province": "เชียงใหม่",
      "district": "สะเมิง",
      "lat": 18.955123,
      "lon": 98.746881,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.75880191684221,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านกองขากน้อย",
      "station_code": "STN1155",
      "province": "เชียงใหม่",
      "district": "สะเมิง",
      "lat": 18.88874,
      "lon": 98.68158,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.18300787538574,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านผาเงิบ",
      "station_code": "STN1170",
      "province": "ลำพูน",
      "district": "ป่าซาง",
      "lat": 18.315978,
      "lon": 98.918348,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 33.44331786385233,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเขาขุยพัฒนา",
      "station_code": "STN1185",
      "province": "ลพบุรี",
      "district": "โคกเจริญ",
      "lat": 15.528146,
      "lon": 100.843028,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 31.190801822103584,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคลองบน",
      "station_code": "STN1187",
      "province": "เพชรบูรณ์",
      "district": "ชนแดน",
      "lat": 15.931117,
      "lon": 100.829141,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.55859634773667,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านนกเขาเปล้า",
      "station_code": "STN1202",
      "province": "ลพบุรี",
      "district": "โคกสำโรง",
      "lat": 15.017018,
      "lon": 100.793065,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.37516196567731,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านพญาวัง",
      "station_code": "STN1216",
      "province": "เพชรบูรณ์",
      "district": "บึงสามพัน",
      "lat": 15.864996,
      "lon": 100.848355,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.86122806015871,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านลาดแคใต้",
      "station_code": "STN1227",
      "province": "เพชรบูรณ์",
      "district": "ชนแดน",
      "lat": 16.035818,
      "lon": 100.826486,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.828931996174894,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหนองหล่ม",
      "station_code": "STN1240",
      "province": "ลำปาง",
      "district": "ห้างฉัตร",
      "lat": 18.336259,
      "lon": 99.399912,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.00329403647779,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหัวพุ",
      "station_code": "STN1249",
      "province": "นครสวรรค์",
      "district": "ไพศาลี",
      "lat": 15.564188,
      "lon": 100.705829,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.53452242216833,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทุ่งขาม",
      "station_code": "STN1257",
      "province": "ลำปาง",
      "district": "เกาะคา",
      "lat": 18.243647,
      "lon": 99.316658,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.170721745745965,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหล่ายทุ่ง",
      "station_code": "STN1268",
      "province": "ลำปาง",
      "district": "ห้างฉัตร",
      "lat": 18.396999,
      "lon": 99.352307,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 38.98690670650098,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่เตี๊ยะใต้",
      "station_code": "STN1291",
      "province": "เชียงใหม่",
      "district": "จอมทอง",
      "lat": 18.393421,
      "lon": 98.651069,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.868608430478346,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่หอย",
      "station_code": "STN1292",
      "province": "เชียงใหม่",
      "district": "จอมทอง",
      "lat": 18.485818,
      "lon": 98.668225,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.995717215663674,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหนองสองห้อง",
      "station_code": "STN1301",
      "province": "สระบุรี",
      "district": "แก่งคอย",
      "lat": 14.45968,
      "lon": 101.037522,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.567648024216368,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทาทุ่งหลวง",
      "station_code": "STN1430",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.421024,
      "lon": 99.009942,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.338510512529137,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านซับใต้",
      "station_code": "STN1479",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.542774,
      "lon": 101.243758,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.94354132561136,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคลองเดื่อ",
      "station_code": "STN1481",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.514054,
      "lon": 101.442372,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.32608351092006,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเหวปลากั้ง",
      "station_code": "STN1482",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.55014,
      "lon": 101.313189,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 33.85921844276008,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านดอนทราย",
      "station_code": "STN1498",
      "province": "เชียงใหม่",
      "district": "แม่ออน",
      "lat": 18.783243,
      "lon": 99.259893,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.91590554305922,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านพุม่วง",
      "station_code": "STN1524",
      "province": "ลพบุรี",
      "district": "โคกสำโรง",
      "lat": 15.015938,
      "lon": 100.863294,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.210566343383235,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทาทุ่งไผ่",
      "station_code": "STN1535",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.528099,
      "lon": 99.234264,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.18130339852194,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านสามพวง 1",
      "station_code": "STN1536",
      "province": "สุโขทัย",
      "district": "คีรีมาศ",
      "lat": 16.79757,
      "lon": 99.787305,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.76274395790002,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านใหม่ปางเติม",
      "station_code": "STN1557",
      "province": "เชียงใหม่",
      "district": "แม่วาง",
      "lat": 18.614812,
      "lon": 98.767551,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 28.458776686692346,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านศรีบัวบาน",
      "station_code": "STN1130",
      "province": "ลำพูน",
      "district": "เมืองลำพูน",
      "lat": 18.526176,
      "lon": 99.097646,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 9.171450800629287,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "สนข.พระนคร",
      "station_code": "RF.PNK.01",
      "province": "กรุงเทพมหานคร",
      "district": "พระนคร",
      "lat": 13.7649,
      "lon": 100.49872,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.668692824141836,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.ป้อมปราบฯ",
      "station_code": "RF.PPS.01",
      "province": "กรุงเทพมหานคร",
      "district": "ป้อมปราบศัตรูพ่าย",
      "lat": 13.75826,
      "lon": 100.51304,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.316675083071967,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ท่าน้ำสวัสดี",
      "station_code": "RF.SPW.01",
      "province": "กรุงเทพมหานคร",
      "district": "สัมพันธวงศ์",
      "lat": 13.73664,
      "lon": 100.5096,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.126765528434046,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.บางรัก",
      "station_code": "RF.BRK.01",
      "province": "กรุงเทพมหานคร",
      "district": "บางรัก",
      "lat": 13.73067,
      "lon": 100.52382,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.474201996035994,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.สาทร",
      "station_code": "RF.STN.01",
      "province": "กรุงเทพมหานคร",
      "district": "สาทร",
      "lat": 13.70821,
      "lon": 100.52641,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.740200263506118,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.บางคอแหลม",
      "station_code": "RF.BKL.01",
      "province": "กรุงเทพมหานคร",
      "district": "บางคอแหลม",
      "lat": 13.69311,
      "lon": 100.50229,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.329549254086555,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.ยานนาวา",
      "station_code": "RF.YNW.01",
      "province": "กรุงเทพมหานคร",
      "district": "ยานนาวา",
      "lat": 13.69627,
      "lon": 100.54222,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.914704910664362,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.ปทุมวัน",
      "station_code": "RF.PTW.01",
      "province": "กรุงเทพมหานคร",
      "district": "ปทุมวัน",
      "lat": 13.74493,
      "lon": 100.5222,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.776769904148274,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.ดุสิต",
      "station_code": "RF.DST.01",
      "province": "กรุงเทพมหานคร",
      "district": "ดุสิต",
      "lat": 13.77693,
      "lon": 100.52032,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.14147852004877,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.บางซื่อ",
      "station_code": "RF.BSU.01",
      "province": "กรุงเทพมหานคร",
      "district": "บางซื่อ",
      "lat": 13.80973,
      "lon": 100.53723,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.1015967847225,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.พญาไท",
      "station_code": "RF.PYT.01",
      "province": "กรุงเทพมหานคร",
      "district": "พญาไท",
      "lat": 13.78003,
      "lon": 100.54287,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.682028190294115,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "บ่อสูบศาลอาญารัชดา",
      "station_code": "RF.CTC.01",
      "province": "กรุงเทพมหานคร",
      "district": "จตุจักร",
      "lat": 13.80967,
      "lon": 100.57498,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.028365027734315,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.หลักสี่",
      "station_code": "RF.LSI.01",
      "province": "กรุงเทพมหานคร",
      "district": "หลักสี่",
      "lat": 13.88748,
      "lon": 100.57893,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.460804009718917,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.ดอนเมือง",
      "station_code": "RF.DMG.01",
      "province": "กรุงเทพมหานคร",
      "district": "ดอนเมือง",
      "lat": 13.91053,
      "lon": 100.59492,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.770226656005836,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.สายไหม",
      "station_code": "RF.SMI.01",
      "province": "กรุงเทพมหานคร",
      "district": "สายไหม",
      "lat": 13.89531,
      "lon": 100.6609,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.214980123523015,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.บางเขน",
      "station_code": "RF.BKA.01",
      "province": "กรุงเทพมหานคร",
      "district": "บางเขน",
      "lat": 13.87349,
      "lon": 100.59643,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.025021367475839,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.ห้วยขวาง",
      "station_code": "RF.HKG.01",
      "province": "กรุงเทพมหานคร",
      "district": "ห้วยขวาง",
      "lat": 13.77678,
      "lon": 100.57906,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.904461005023975,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.วังทองหลาง",
      "station_code": "RF.WTL.01",
      "province": "กรุงเทพมหานคร",
      "district": "วังทองหลาง",
      "lat": 13.76435,
      "lon": 100.60553,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.582296099373886,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.ราชเทวี",
      "station_code": "RF.RTW.01",
      "province": "กรุงเทพมหานคร",
      "district": "ราชเทวี",
      "lat": 13.75917,
      "lon": 100.53405,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.093900280563854,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.ลาดพร้าว",
      "station_code": "RF.LPW.01",
      "province": "กรุงเทพมหานคร",
      "district": "ลาดพร้าว",
      "lat": 13.80353,
      "lon": 100.60746,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.506541991010472,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.คลองสามวา",
      "station_code": "RF.KSW.01",
      "province": "กรุงเทพมหานคร",
      "district": "คลองสามวา",
      "lat": 13.8599,
      "lon": 100.70424,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 6.2292787060274035,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.มีนบุรี",
      "station_code": "RF.MBR.01",
      "province": "กรุงเทพมหานคร",
      "district": "มีนบุรี",
      "lat": 13.8136,
      "lon": 100.73122,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 3.0550379636610883,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.หนองจอก",
      "station_code": "RF.NJK.01",
      "province": "กรุงเทพมหานคร",
      "district": "หนองจอก",
      "lat": 13.85584,
      "lon": 100.86259,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.429115496726427,
      "nearest_estate": "นิคมอุตสาหกรรมลาดกระบัง",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "หมู่บ้านเศรษฐกิจ ซอย 26",
      "station_code": "RF.BKE.04",
      "province": "กรุงเทพมหานคร",
      "district": "บางแค",
      "lat": 13.72167,
      "lon": 100.37676,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.80053604740169,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.สะพานสูง",
      "station_code": "RF.SPS.01",
      "province": "กรุงเทพมหานคร",
      "district": "สะพานสูง",
      "lat": 13.76881,
      "lon": 100.68545,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 4.422102178247681,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.ประเวศ",
      "station_code": "RF.PWT.01",
      "province": "กรุงเทพมหานคร",
      "district": "ประเวศ",
      "lat": 13.71701,
      "lon": 100.69472,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 3.712356287955699,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.สวนหลวง",
      "station_code": "RF.SLG.01",
      "province": "กรุงเทพมหานคร",
      "district": "สวนหลวง",
      "lat": 13.73043,
      "lon": 100.65154,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.817776556908689,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.บึงกุ่ม",
      "station_code": "RF.BKM.01",
      "province": "กรุงเทพมหานคร",
      "district": "บึงกุ่ม",
      "lat": 13.7855,
      "lon": 100.66949,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 4.322191329718471,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.คลองเตย",
      "station_code": "RF.KTY.01",
      "province": "กรุงเทพมหานคร",
      "district": "คลองเตย",
      "lat": 13.70791,
      "lon": 100.58363,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.622483558110797,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.พระโขนง",
      "station_code": "RF.PKN.01",
      "province": "กรุงเทพมหานคร",
      "district": "พระโขนง",
      "lat": 13.70233,
      "lon": 100.60197,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.565367575644187,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.ธนบุรี",
      "station_code": "RF.TBR.01",
      "province": "กรุงเทพมหานคร",
      "district": "ธนบุรี",
      "lat": 13.72497,
      "lon": 100.48558,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.38274413372547,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.คลองสาน",
      "station_code": "RF.KSN.01",
      "province": "กรุงเทพมหานคร",
      "district": "คลองสาน",
      "lat": 13.73044,
      "lon": 100.50947,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.97576127908981,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.บางกอกน้อย",
      "station_code": "RF.BKN.01",
      "province": "กรุงเทพมหานคร",
      "district": "บางกอกน้อย",
      "lat": 13.77078,
      "lon": 100.46806,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.824798053927566,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.บางกอกใหญ่",
      "station_code": "RF.BKY.01",
      "province": "กรุงเทพมหานคร",
      "district": "บางกอกใหญ่",
      "lat": 13.72332,
      "lon": 100.47622,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.32569309955743,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.บางพลัด",
      "station_code": "RF.BPD.01",
      "province": "กรุงเทพมหานคร",
      "district": "บางพลัด",
      "lat": 13.79429,
      "lon": 100.50479,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.619881065140373,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.ตลิ่งชัน",
      "station_code": "RF.TLC.01",
      "province": "กรุงเทพมหานคร",
      "district": "ตลิ่งชัน",
      "lat": 13.77663,
      "lon": 100.45653,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.976684605760305,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.ภาษีเจริญ",
      "station_code": "RF.PSC.01",
      "province": "กรุงเทพมหานคร",
      "district": "ภาษีเจริญ",
      "lat": 13.71441,
      "lon": 100.43696,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.21767878315778,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.จอมทอง",
      "station_code": "RF.JTG.01",
      "province": "กรุงเทพมหานคร",
      "district": "จอมทอง",
      "lat": 13.67744,
      "lon": 100.48427,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.04584842732186,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.ราษฎร์บูรณะ",
      "station_code": "RF.RBN.01",
      "province": "กรุงเทพมหานคร",
      "district": "ราษฎร์บูรณะ",
      "lat": 13.68207,
      "lon": 100.50586,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.253233254850603,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.ทุ่งครุ",
      "station_code": "RF.TKU.01",
      "province": "กรุงเทพมหานคร",
      "district": "ทุ่งครุ",
      "lat": 13.61135,
      "lon": 100.50878,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.26359221528617,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.ทวีวัฒนา",
      "station_code": "RF.TWW.01",
      "province": "กรุงเทพมหานคร",
      "district": "ทวีวัฒนา",
      "lat": 13.77281,
      "lon": 100.35324,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.181928075803206,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.บางแค",
      "station_code": "RF.BKE.01",
      "province": "กรุงเทพมหานคร",
      "district": "บางแค",
      "lat": 13.69622,
      "lon": 100.40919,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.089742890003475,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.บางบอน",
      "station_code": "RF.BBN.01",
      "province": "กรุงเทพมหานคร",
      "district": "บางบอน",
      "lat": 13.63392,
      "lon": 100.36884,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.091764514096486,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.บางขุนเทียน",
      "station_code": "RF.BKT.01",
      "province": "กรุงเทพมหานคร",
      "district": "บางขุนเทียน",
      "lat": 13.66083,
      "lon": 100.43531,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.115740127451417,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "สนข.หนองแขม",
      "station_code": "RF.NKM.01",
      "province": "กรุงเทพมหานคร",
      "district": "หนองแขม",
      "lat": 13.70574,
      "lon": 100.34931,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.713296607390966,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัดศูนย์ราชการ-ถ.แจ้งวัฒนะ",
      "station_code": "RF.LSI.03",
      "province": "กรุงเทพมหานคร",
      "district": "หลักสี่",
      "lat": 13.8921,
      "lon": 100.56383,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.103020636979398,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ซ.แอนเน็กซ์",
      "station_code": "RF.SMI.04",
      "province": "กรุงเทพมหานคร",
      "district": "สายไหม",
      "lat": 13.93786,
      "lon": 100.62661,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.120530952585955,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ถ.เทศบาลสงเคราะห์",
      "station_code": "RF.CTC.03",
      "province": "กรุงเทพมหานคร",
      "district": "จตุจักร",
      "lat": 13.83978,
      "lon": 100.54175,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.04768201609291,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัดบึงมักกะสัน",
      "station_code": "RF.RTW.03",
      "province": "กรุงเทพมหานคร",
      "district": "ราชเทวี",
      "lat": 13.75665,
      "lon": 100.54839,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.684575241934393,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองบางจาก",
      "station_code": "RF.BKE.03",
      "province": "กรุงเทพมหานคร",
      "district": "บางแค",
      "lat": 13.71471,
      "lon": 100.39555,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.523972872579073,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ศูนย์ฯ (ดินแดง)",
      "station_code": "RF.DDG.02",
      "province": "กรุงเทพมหานคร",
      "district": "ดินแดง",
      "lat": 13.76902,
      "lon": 100.55452,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.680965189215065,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลองสองสายใต้",
      "station_code": "RF.SMI.02",
      "province": "กรุงเทพมหานคร",
      "district": "สายไหม",
      "lat": 13.92314,
      "lon": 100.63447,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.27841554590092,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.พระยาสุเรนทร์",
      "station_code": "RF.SMI.03",
      "province": "กรุงเทพมหานคร",
      "district": "สายไหม",
      "lat": 13.92126,
      "lon": 100.68741,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.185615013754301,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลองสามวา",
      "station_code": "RF.KSW.02",
      "province": "กรุงเทพมหานคร",
      "district": "คลองสามวา",
      "lat": 13.85954,
      "lon": 100.72909,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 6.7235499868940956,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.บางบัว",
      "station_code": "RF.BKA.02",
      "province": "กรุงเทพมหานคร",
      "district": "จตุจักร",
      "lat": 13.85796,
      "lon": 100.58682,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.082207122972079,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองตาอูฐ",
      "station_code": "RF.LSI.02",
      "province": "กรุงเทพมหานคร",
      "district": "หลักสี่",
      "lat": 13.89981,
      "lon": 100.58666,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.623496427628847,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.ลำชะล่า-ถ.นวมินทร์",
      "station_code": "RF.KNY.02",
      "province": "กรุงเทพมหานคร",
      "district": "คันนายาว",
      "lat": 13.83637,
      "lon": 100.66131,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 5.921029125495858,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.ประชาร่วมใจ",
      "station_code": "RF.MBR.02",
      "province": "กรุงเทพมหานคร",
      "district": "มีนบุรี",
      "lat": 13.8212,
      "lon": 100.74717,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 4.968156176661787,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองบางเขนใหม่",
      "station_code": "RF.BSU.02",
      "province": "กรุงเทพมหานคร",
      "district": "บางซื่อ",
      "lat": 13.81729,
      "lon": 100.5105,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.028854444462862,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.บึงขวาง",
      "station_code": "RF.MBR.03",
      "province": "กรุงเทพมหานคร",
      "district": "มีนบุรี",
      "lat": 13.79988,
      "lon": 100.74482,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 4.348991839506814,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองบางซื่อ",
      "station_code": "RF.BSU.03",
      "province": "กรุงเทพมหานคร",
      "district": "ดุสิต",
      "lat": 13.80023,
      "lon": 100.51848,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.119078638181172,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลองแสนแสบ-บางชัน",
      "station_code": "RF.SPS.02",
      "province": "กรุงเทพมหานคร",
      "district": "สะพานสูง",
      "lat": 13.79734,
      "lon": 100.70451,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 0.7278149096202271,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลองลาดพร้าว",
      "station_code": "RF.WTL.02",
      "province": "กรุงเทพมหานคร",
      "district": "วังทองหลาง",
      "lat": 13.79432,
      "lon": 100.58933,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.50971316072592,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.สามเสน",
      "station_code": "RF.DST.02",
      "province": "กรุงเทพมหานคร",
      "district": "ดุสิต",
      "lat": 13.78483,
      "lon": 100.50825,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.325835182555814,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองเจ้าคุณสิงห์",
      "station_code": "RF.WTL.03",
      "province": "กรุงเทพมหานคร",
      "district": "วังทองหลาง",
      "lat": 13.7616,
      "lon": 100.61525,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.74885345531913,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.เทเวศร์",
      "station_code": "RF.PNK.02",
      "province": "กรุงเทพมหานคร",
      "district": "พระนคร",
      "lat": 13.77191,
      "lon": 100.5011,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.278550217368796,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.แสนแสบ-เขตบางกะปิ",
      "station_code": "RF.BKP.02",
      "province": "กรุงเทพมหานคร",
      "district": "บางกะปิ",
      "lat": 13.76528,
      "lon": 100.64773,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.506673544552091,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.สามเสน-ค.แสนแสบ",
      "station_code": "RF.HKG.02",
      "province": "กรุงเทพมหานคร",
      "district": "ห้วยขวาง",
      "lat": 13.74842,
      "lon": 100.5992,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.960947085424944,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.แสนแสบ-คลองตัน",
      "station_code": "RF.WTN.02",
      "province": "กรุงเทพมหานคร",
      "district": "วัฒนา",
      "lat": 13.7411,
      "lon": 100.5964,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.490278275317493,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.กรุงเกษม",
      "station_code": "RF.BRK.02",
      "province": "กรุงเทพมหานคร",
      "district": "บางรัก",
      "lat": 13.73042,
      "lon": 100.51397,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.501796537656197,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลองประเวศฯ-ลาดกระบัง",
      "station_code": "RF.LKB.02",
      "province": "กรุงเทพมหานคร",
      "district": "ลาดกระบัง",
      "lat": 13.72386,
      "lon": 100.74979,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 5.732101082784837,
      "nearest_estate": "นิคมอุตสาหกรรมลาดกระบัง",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.วัดกระทุ่มฯ",
      "station_code": "RF.PWT.02",
      "province": "กรุงเทพมหานคร",
      "district": "ประเวศ",
      "lat": 13.7241,
      "lon": 100.68957,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 4.657600808675983,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองสาทร",
      "station_code": "RF.STN.02",
      "province": "กรุงเทพมหานคร",
      "district": "สาทร",
      "lat": 13.71839,
      "lon": 100.51496,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.130301137391854,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.ประเวศฯ-วัดขจรศิริ",
      "station_code": "RF.SLG.02",
      "province": "กรุงเทพมหานคร",
      "district": "สวนหลวง",
      "lat": 13.71545,
      "lon": 100.6415,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.862193975373652,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.พระราม 4",
      "station_code": "RF.KTY.02",
      "province": "กรุงเทพมหานคร",
      "district": "คลองเตย",
      "lat": 13.7087,
      "lon": 100.55457,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.734052145688665,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.พระโขนง",
      "station_code": "RF.KTY.03",
      "province": "กรุงเทพมหานคร",
      "district": "คลองเตย",
      "lat": 13.70857,
      "lon": 100.59542,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.385776277527482,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองเตย",
      "station_code": "RF.KTY.04",
      "province": "กรุงเทพมหานคร",
      "district": "คลองเตย",
      "lat": 13.70628,
      "lon": 100.58752,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.177135525245067,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองเจ็ก",
      "station_code": "RF.PKN.02",
      "province": "กรุงเทพมหานคร",
      "district": "พระโขนง",
      "lat": 13.69223,
      "lon": 100.58991,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.745121578932682,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.วัดไทร",
      "station_code": "RF.BKL.02",
      "province": "กรุงเทพมหานคร",
      "district": "บางคอแหลม",
      "lat": 13.68653,
      "lon": 100.51643,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.695829061187716,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.บางอ้อ",
      "station_code": "RF.PKN.03",
      "province": "กรุงเทพมหานคร",
      "district": "พระโขนง",
      "lat": 13.68212,
      "lon": 100.59254,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.450900736461199,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.บางนา",
      "station_code": "RF.BNA.02",
      "province": "กรุงเทพมหานคร",
      "district": "บางนา",
      "lat": 13.67493,
      "lon": 100.58757,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.039485760093317,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.บางนา-ถ.ศรีนครินทร์",
      "station_code": "RF.BNA.03",
      "province": "กรุงเทพมหานคร",
      "district": "บางนา",
      "lat": 13.66106,
      "lon": 100.63942,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.886444442756885,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองสำโรง",
      "station_code": "RF.SPK.01",
      "province": "สมุทรปราการ",
      "district": "เมืองสมุทรปราการ",
      "lat": 13.64819,
      "lon": 100.59514,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.785508942064483,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลองแสนแสบ",
      "station_code": "RF.NJK.02",
      "province": "กรุงเทพมหานคร",
      "district": "หนองจอก",
      "lat": 13.85516,
      "lon": 100.87292,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.05707608696276,
      "nearest_estate": "นิคมอุตสาหกรรมลาดกระบัง",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองช่องนนทรี",
      "station_code": "RF.YNW.02",
      "province": "กรุงเทพมหานคร",
      "district": "ยานนาวา",
      "lat": 13.69493,
      "lon": 100.54874,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.20267947425334,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.บางจาก",
      "station_code": "RF.PKN.04",
      "province": "กรุงเทพมหานคร",
      "district": "พระโขนง",
      "lat": 13.6891,
      "lon": 100.59068,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.648183429747382,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลองวัดด่าน",
      "station_code": "RF.YNW.03",
      "province": "สมุทรปราการ",
      "district": "พระประแดง",
      "lat": 13.67071,
      "lon": 100.54018,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.613144451758917,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.รัชดา-วิภาวดี",
      "station_code": "RF.CTC.02",
      "province": "กรุงเทพมหานคร",
      "district": "จตุจักร",
      "lat": 13.83022,
      "lon": 100.55723,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.196567014649045,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลองอรชร",
      "station_code": "RF.PTW.02",
      "province": "กรุงเทพมหานคร",
      "district": "ปทุมวัน",
      "lat": 13.74807,
      "lon": 100.53618,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.234356935135327,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัดสวนเบญจสิริ",
      "station_code": "RF.KTY.05",
      "province": "กรุงเทพมหานคร",
      "district": "คลองเตย",
      "lat": 13.73159,
      "lon": 100.56745,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.974055444038342,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.เก้า-วัดศรีสุขฯ",
      "station_code": "RF.KSW.03",
      "province": "กรุงเทพมหานคร",
      "district": "คลองสามวา",
      "lat": 13.92046,
      "lon": 100.79228,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.04108543228314,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.สิบสอง-ถ.ประชาสำราญ",
      "station_code": "RF.NJK.03",
      "province": "กรุงเทพมหานคร",
      "district": "หนองจอก",
      "lat": 13.91368,
      "lon": 100.86244,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.00023306955477,
      "nearest_estate": "นิคมอุตสาหกรรมลาดกระบัง",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลองสิบสาม",
      "station_code": "RF.NJK.04",
      "province": "กรุงเทพมหานคร",
      "district": "หนองจอก",
      "lat": 13.85859,
      "lon": 100.86754,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.99334496666958,
      "nearest_estate": "นิคมอุตสาหกรรมลาดกระบัง",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลองหลวงแพ่ง",
      "station_code": "RF.NJK.05",
      "province": "ฉะเชิงเทรา",
      "district": "บางน้ำเปรี้ยว",
      "lat": 13.81321,
      "lon": 100.93742,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.12134025455313,
      "nearest_estate": "นิคมอุตสาหกรรมลาดกระบัง",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.บึงใหญ่-วัดทองสัมฤทธิ์",
      "station_code": "RF.MBR.05",
      "province": "กรุงเทพมหานคร",
      "district": "มีนบุรี",
      "lat": 13.80045,
      "lon": 100.78827,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 4.693135526894494,
      "nearest_estate": "นิคมอุตสาหกรรมลาดกระบัง",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.ลำผักชี-รร.ลำผักชี",
      "station_code": "RF.NJK.06",
      "province": "กรุงเทพมหานคร",
      "district": "หนองจอก",
      "lat": 13.79205,
      "lon": 100.83524,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 6.222227954794016,
      "nearest_estate": "นิคมอุตสาหกรรมลาดกระบัง",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ค.ประเวศฯ-รพ.ลาดกระบัง",
      "station_code": "RF.LKB.03",
      "province": "กรุงเทพมหานคร",
      "district": "ลาดกระบัง",
      "lat": 13.72398,
      "lon": 100.78407,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 3.8532336394917612,
      "nearest_estate": "นิคมอุตสาหกรรมลาดกระบัง",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.ประเวศฯ-ถ.ร่วมพัฒนา",
      "station_code": "RF.LKB.04",
      "province": "กรุงเทพมหานคร",
      "district": "ลาดกระบัง",
      "lat": 13.70097,
      "lon": 100.85106,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.966702861644162,
      "nearest_estate": "นิคมอุตสาหกรรมเอเซีย (สุวรรณภูมิ)",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัดบึงหนองบอน",
      "station_code": "RF.PWT.03",
      "province": "กรุงเทพมหานคร",
      "district": "ประเวศ",
      "lat": 13.69529,
      "lon": 100.65375,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 5.918661909086296,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลองทวีวัฒนา",
      "station_code": "RF.TWW.02",
      "province": "นครปฐม",
      "district": "พุทธมณฑล",
      "lat": 13.80042,
      "lon": 100.32959,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 28.27120039664175,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลองบัว-ทางรถไฟ",
      "station_code": "RF.TLC.02",
      "province": "กรุงเทพมหานคร",
      "district": "ตลิ่งชัน",
      "lat": 13.79974,
      "lon": 100.41609,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.223486680660308,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองชักพระ",
      "station_code": "RF.TLC.03",
      "province": "กรุงเทพมหานคร",
      "district": "ตลิ่งชัน",
      "lat": 13.77892,
      "lon": 100.465,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.03950565470488,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.บางเชือกหนัง-ถ.พุทธมณฑลสาย 1",
      "station_code": "RF.PSC.03",
      "province": "กรุงเทพมหานคร",
      "district": "ภาษีเจริญ",
      "lat": 13.74223,
      "lon": 100.42765,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.57867876124564,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองบางกอกใหญ่",
      "station_code": "RF.BKY.02",
      "province": "กรุงเทพมหานคร",
      "district": "บางกอกใหญ่",
      "lat": 13.74022,
      "lon": 100.49012,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.237155999352623,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองภาษีเจริญ",
      "station_code": "RF.PSC.04",
      "province": "กรุงเทพมหานคร",
      "district": "ภาษีเจริญ",
      "lat": 13.72204,
      "lon": 100.46863,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.734626972974844,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ค.ราชมนตรี-ภาษีเจริญ",
      "station_code": "RF.BKE.02",
      "province": "กรุงเทพมหานคร",
      "district": "บางแค",
      "lat": 13.70754,
      "lon": 100.42622,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.004745225039777,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองสำเหร่",
      "station_code": "RF.TBR.02",
      "province": "กรุงเทพมหานคร",
      "district": "ธนบุรี",
      "lat": 13.7067,
      "lon": 100.49646,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.79927179304116,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.สนามชัย-ค.บางขุนเทียน",
      "station_code": "RF.JTG.02",
      "province": "กรุงเทพมหานคร",
      "district": "จอมทอง",
      "lat": 13.70123,
      "lon": 100.46491,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.626101148854588,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.ดาวคะนอง",
      "station_code": "RF.TBR.03",
      "province": "กรุงเทพมหานคร",
      "district": "ราษฎร์บูรณะ",
      "lat": 13.6949,
      "lon": 100.48758,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.676003881917396,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.ทวีฯ-ค.ภาษีฯ",
      "station_code": "RF.NKM.02",
      "province": "กรุงเทพมหานคร",
      "district": "หนองแขม",
      "lat": 13.69168,
      "lon": 100.38097,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.636359529784876,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองสี่บาท",
      "station_code": "RF.JTG.03",
      "province": "กรุงเทพมหานคร",
      "district": "บางขุนเทียน",
      "lat": 13.67325,
      "lon": 100.44615,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.92519084481581,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองแจงร้อน",
      "station_code": "RF.RBN.02",
      "province": "สมุทรปราการ",
      "district": "พระประแดง",
      "lat": 13.67627,
      "lon": 100.52097,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.57967418574798,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลองรางจาก-ถ.ประชาอุทิศ",
      "station_code": "RF.TKU.02",
      "province": "กรุงเทพมหานคร",
      "district": "ทุ่งครุ",
      "lat": 13.63494,
      "lon": 100.50218,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.853917651412083,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองเลนเปน",
      "station_code": "RF.BKT.02",
      "province": "กรุงเทพมหานคร",
      "district": "บางขุนเทียน",
      "lat": 13.607,
      "lon": 100.41311,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.08073217020337,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองระหาญ",
      "station_code": "RF.BKT.03",
      "province": "กรุงเทพมหานคร",
      "district": "บางขุนเทียน",
      "lat": 13.60381,
      "lon": 100.39465,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 8.425228166177376,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองราชมนตรี",
      "station_code": "RF.BKT.04",
      "province": "กรุงเทพมหานคร",
      "district": "บางขุนเทียน",
      "lat": 13.62782,
      "lon": 100.4394,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.742790242658376,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองบางไส้ไก่",
      "station_code": "RF.KSN.02",
      "province": "กรุงเทพมหานคร",
      "district": "ธนบุรี",
      "lat": 13.70692,
      "lon": 100.49737,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.742971895994785,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลองขุนศรีฯ-ค.มหาสวัสดิ์",
      "station_code": "RF.TWW.03",
      "province": "กรุงเทพมหานคร",
      "district": "ทวีวัฒนา",
      "lat": 13.80244,
      "lon": 100.3707,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 28.605210804939905,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.บางเชือกหนัง-วัดปากน้ำฝั่งใต้",
      "station_code": "RF.PSC.05",
      "province": "กรุงเทพมหานคร",
      "district": "ภาษีเจริญ",
      "lat": 13.74357,
      "lon": 100.45954,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.237164047087536,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.ทวีฯ-ค.บางเชือกหนัง",
      "station_code": "RF.TWW.04",
      "province": "กรุงเทพมหานคร",
      "district": "บางแค",
      "lat": 13.75037,
      "lon": 100.35351,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.69043347246569,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.บางบอน-ค.สะแกงาม",
      "station_code": "RF.BBN.02",
      "province": "กรุงเทพมหานคร",
      "district": "บางบอน",
      "lat": 13.64255,
      "lon": 100.37952,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.359501733895145,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองสนามชัย",
      "station_code": "RF.BKT.05",
      "province": "กรุงเทพมหานคร",
      "district": "บางขุนเทียน",
      "lat": 13.63802,
      "lon": 100.44763,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.161010502361608,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "หน่วยศึกษาการพัฒนาการอนุรักษ์ต้นน้ำปิงส่วนที่ 2 จังหวัดเชียงใหม่",
      "station_code": "MOU001",
      "province": "เชียงใหม่",
      "district": "แม่ริม",
      "lat": 18.875978,
      "lon": 98.79428,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 39.78040063937346,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยจัดการต้นน้ำและพัฒนาชุมชนในพื้นที่ป่าอนุรักษ์แม่สา",
      "station_code": "MOU002",
      "province": "เชียงใหม่",
      "district": "แม่ริม",
      "lat": 18.900038,
      "lon": 98.84829,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 38.6505840052055,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยจัดการต้นน้ำและพัฒนาชุมชนในพื้นที่ป่าอนุรักษ์ห้วยป่าเลา",
      "station_code": "MOU003",
      "province": "เชียงใหม่",
      "district": "หางดง",
      "lat": 18.836586,
      "lon": 98.78661,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 37.107596883298854,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "ปตร.วัดบางกระเจ้านอก",
      "station_code": "BKC002",
      "province": "สมุทรปราการ",
      "district": "พระประแดง",
      "lat": 13.689612,
      "lon": 100.554886,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.515461215669056,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ปตร. คลองลัดบางยอ 1",
      "station_code": "BKC003",
      "province": "สมุทรปราการ",
      "district": "พระประแดง",
      "lat": 13.676188,
      "lon": 100.553116,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.064185347452725,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ปตร. คลองบางน้ำผึ้ง",
      "station_code": "BKC006",
      "province": "สมุทรปราการ",
      "district": "พระประแดง",
      "lat": 13.676648,
      "lon": 100.58207,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.614992020981914,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ปตร. คลองแพ",
      "station_code": "BKC007",
      "province": "สมุทรปราการ",
      "district": "พระประแดง",
      "lat": 13.694974,
      "lon": 100.58231,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.583760714839544,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ที่ทำการอุทยานแห่งชาติออบขาน",
      "station_code": "MOU004",
      "province": "เชียงใหม่",
      "district": "หางดง",
      "lat": 18.72412,
      "lon": 98.82089,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.53044041204005,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยจัดการต้นน้ำและพัฒนาชุมชนในพื้นที่ป่าอนุรักษ์แม่ลาน",
      "station_code": "MOU005",
      "province": "เชียงใหม่",
      "district": "สะเมิง",
      "lat": 18.773909,
      "lon": 98.69296,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.99370365700199,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยจัดการต้นน้ำและพัฒนาชุมชนในพื้นที่ป่าอนุรักษ์แม่นาไทร",
      "station_code": "MOU007",
      "province": "เชียงใหม่",
      "district": "หางดง",
      "lat": 18.794664,
      "lon": 98.832344,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.407156077101288,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "สะพานน้ำแม่สา",
      "station_code": "MOU009",
      "province": "เชียงใหม่",
      "district": "แม่ริม",
      "lat": 18.885838,
      "lon": 98.826904,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 38.55447608245622,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "ส.คลองมอญ",
      "station_code": "RF.BKN.02",
      "province": "กรุงเทพมหานคร",
      "district": "บางกอกใหญ่",
      "lat": 13.74714,
      "lon": 100.48531,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.524973504841466,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ที่ทำการอุทยานแห่งชาติดอยขุนตาล",
      "station_code": "MOU052",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.495703,
      "lon": 99.27011,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.035988870280494,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "ลำน้ำกวงสะพานศรีดอนชัย",
      "station_code": "FOP015",
      "province": "ลำพูน",
      "district": "บ้านธิ",
      "lat": 18.653353,
      "lon": 99.06447,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 6.384441677806887,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "ลำน้ำสานบ้านทุ่งยาวเหนือ",
      "station_code": "FOP016",
      "province": "ลำพูน",
      "district": "เมืองลำพูน",
      "lat": 18.511826,
      "lon": 99.07731,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 9.52263887180247,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "เขื่อนแม่กลอง",
      "station_code": "MKSND04",
      "province": "กาญจนบุรี",
      "district": "ท่าม่วง",
      "lat": 13.95678,
      "lon": 99.61505,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.656212216313946,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "กฟผ."
    },
    {
      "kind": "rainfall",
      "station": "วัดหินแท่น (K.62)",
      "station_code": "MKVKD09",
      "province": "กาญจนบุรี",
      "district": "ด่านมะขามเตี้ย",
      "lat": 13.78093,
      "lon": 99.42085,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.03611661451666,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "กฟผ."
    },
    {
      "kind": "rainfall",
      "station": "สะพานวัดมงคลร่วมใจ (บ้านวังสาร)",
      "station_code": "FOP022",
      "province": "พิษณุโลก",
      "district": "บางกระทุ่ม",
      "lat": 16.670555,
      "lon": 100.32789,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.807326663586515,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "อโศก",
      "station_code": "AIT001",
      "province": "กรุงเทพมหานคร",
      "district": "วัฒนา",
      "lat": 13.74325,
      "lon": 100.562164,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.810791452117027,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เขตห้ามล่าสัตว์ป่าหนองหานกุมภวาปี",
      "station_code": "MOU089",
      "province": "อุดรธานี",
      "district": "ประจักษ์ศิลปาคม",
      "lat": 17.210785,
      "lon": 103.00368,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.05224532059065,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "สถานีควบคุมไฟป่าภูฝอยลม",
      "station_code": "MOU091",
      "province": "อุดรธานี",
      "district": "หนองแสง",
      "lat": 17.15843,
      "lon": 102.69399,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.86109395066772,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยจัดการต้นน้ำและพัฒนาชุมชนในพื้นที่ป่าอนุรักษ์ห้วยหลวง",
      "station_code": "MOU092",
      "province": "อุดรธานี",
      "district": "หนองวัวซอ",
      "lat": 17.078602,
      "lon": 102.56056,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 41.49910624458178,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "ศูนย์ศึกษาการพัฒนาการอนุรักษ์ต้นน้ำลุ่มน้ำชี",
      "station_code": "MOU093",
      "province": "ขอนแก่น",
      "district": "อุบลรัตน์",
      "lat": 16.931898,
      "lon": 102.70161,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.97780435600504,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์อุทยานแห่งชาติที่ ขญ.๑๗ (กลางดง)",
      "station_code": "MOU106",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.549575,
      "lon": 101.26519,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 28.89681274800726,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์อุทยานแห่งชาติที่ ขญ.๔ (คลองปลากั้ง)",
      "station_code": "MOU111",
      "province": "นครราชสีมา",
      "district": "วังน้ำเขียว",
      "lat": 14.356375,
      "lon": 101.72591,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.819754870491224,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์อุทยานแห่งชาติที่ ทล.๑๑ (ไทยสามัคคี)",
      "station_code": "MOU112",
      "province": "นครราชสีมา",
      "district": "วังน้ำเขียว",
      "lat": 14.322821,
      "lon": 101.93274,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.71665998706693,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "อุทยานแห่งชาติเขาใหญ่",
      "station_code": "MOU114",
      "province": "นครนายก",
      "district": "เมืองนครนายก",
      "lat": 14.434425,
      "lon": 101.372604,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.57235873708247,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยจัดการต้นน้ำและพัฒนาชุมชนในพื้นที่ป่าอนุรักษ์เนินหอม",
      "station_code": "MOU116",
      "province": "ปราจีนบุรี",
      "district": "เมืองปราจีนบุรี",
      "lat": 14.174927,
      "lon": 101.43875,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 37.772552410745256,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์ป่ามาบลำบิด",
      "station_code": "MOU119",
      "province": "ชลบุรี",
      "district": "บ้านบึง",
      "lat": 13.164513,
      "lon": 101.15418,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 4.210559976461311,
      "nearest_estate": "นิคมอุตสาหกรรมดับบลิวเอชเอ อีสเทิร์นซีบอร์ด 2",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์ป่าเขาช่องลม",
      "station_code": "MOU120",
      "province": "ชลบุรี",
      "district": "ศรีราชา",
      "lat": 13.157225,
      "lon": 101.11463,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 5.8525868457705155,
      "nearest_estate": "นิคมอุตสาหกรรมดับบลิวเอชเอ อีสเทิร์นซีบอร์ด 2",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยจัดการต้นน้ำและพัฒนาชุมชนในพื้นที่ป่าอนุรักษ์คลองป่าพรุพ้อ",
      "station_code": "MOU136",
      "province": "พัทลุง",
      "district": "ป่าบอน",
      "lat": 7.162198,
      "lon": 100.08452,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.867398487093766,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "ที่ทำการอุทยานแห่งชาติทะเลบัน",
      "station_code": "MOU137",
      "province": "สตูล",
      "district": "ควนโดน",
      "lat": 6.709046,
      "lon": 100.16905,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 32.79114215034916,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "ที่ทำการอุทยานแห่งชาติเขาน้ำค้าง",
      "station_code": "MOU138",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.600056,
      "lon": 100.58906,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.43381666900714,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "บ้านใหม่ไทยถาวร",
      "station_code": "STN1579",
      "province": "สระแก้ว",
      "district": "ตาพระยา",
      "lat": 14.094721,
      "lon": 102.694658,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.91622759029636,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเขาหัวนา",
      "station_code": "STN1580",
      "province": "นครนายก",
      "district": "บ้านนา",
      "lat": 14.344969,
      "lon": 101.11381,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.10951219609385,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหนองขาหยั่ง",
      "station_code": "STN1581",
      "province": "ฉะเชิงเทรา",
      "district": "ท่าตะเกียบ",
      "lat": 13.323691,
      "lon": 101.675214,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 35.810771135849365,
      "nearest_estate": "นิคมอุตสาหกรรมยามาโตะ อินดัสทรีส์",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหัวบุ่ง",
      "station_code": "STN1582",
      "province": "ปราจีนบุรี",
      "district": "เมืองปราจีนบุรี",
      "lat": 14.199403,
      "lon": 101.402909,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 42.3125162204715,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านท่ามะปราง",
      "station_code": "STN1584",
      "province": "นครนายก",
      "district": "ปากพลี",
      "lat": 14.222935,
      "lon": 101.356088,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.59859365427491,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านกระบกเตี้ย",
      "station_code": "STN1585",
      "province": "ฉะเชิงเทรา",
      "district": "สนามชัยเขต",
      "lat": 13.682595,
      "lon": 101.528919,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.825842039437443,
      "nearest_estate": "นิคมอุตสาหกรรมเกตเวย์ ซิตี้",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคลองมะนาว",
      "station_code": "STN1586",
      "province": "สระแก้ว",
      "district": "วัฒนานคร",
      "lat": 13.635338,
      "lon": 102.280666,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 31.194588131796827,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านใหม่ศรีจำปา",
      "station_code": "STN1588",
      "province": "สระแก้ว",
      "district": "วัฒนานคร",
      "lat": 13.907834,
      "lon": 102.377541,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 27.99937521772513,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหนองผักแว่น",
      "station_code": "STN1589",
      "province": "สระแก้ว",
      "district": "ตาพระยา",
      "lat": 14.040789,
      "lon": 102.577395,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 35.322275019675324,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านบึงไม้",
      "station_code": "STN1590",
      "province": "สระบุรี",
      "district": "แก่งคอย",
      "lat": 14.417774,
      "lon": 101.146889,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.436234161755984,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแผ่นดินเย็น",
      "station_code": "STN1591",
      "province": "สระแก้ว",
      "district": "วัฒนานคร",
      "lat": 13.960406,
      "lon": 102.505896,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.819760116104607,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้าน กม.80",
      "station_code": "STN1592",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.317818,
      "lon": 101.837874,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 39.88540679282871,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านวังรี",
      "station_code": "STN1593",
      "province": "นครนายก",
      "district": "เมืองนครนายก",
      "lat": 14.333768,
      "lon": 101.195938,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 32.032304015443806,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านควนโต๊ะเหลง",
      "station_code": "STN1594",
      "province": "สตูล",
      "district": "ควนโดน",
      "lat": 6.800666,
      "lon": 100.07791,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 38.74499309017716,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านควนเสม็ด",
      "station_code": "STN1595",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.695564,
      "lon": 100.521218,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.819030100615226,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านควนดินดำ",
      "station_code": "STN1597",
      "province": "พัทลุง",
      "district": "ป่าบอน",
      "lat": 7.132483,
      "lon": 100.007778,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 41.22878128002875,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหัวควน",
      "station_code": "STN1605",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.526957,
      "lon": 100.512131,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.009850932620274,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทุ่งลัง",
      "station_code": "STN1607",
      "province": "สงขลา",
      "district": "นาทวี",
      "lat": 6.547067,
      "lon": 100.734004,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 35.3995193108718,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านซอย 8",
      "station_code": "STN1620",
      "province": "สตูล",
      "district": "ควนกาหลง",
      "lat": 6.881952,
      "lon": 99.997221,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 42.41456729138937,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเขาคันทรง",
      "station_code": "STN1653",
      "province": "ชลบุรี",
      "district": "ศรีราชา",
      "lat": 13.11583,
      "lon": 101.167548,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 1.5535112929361043,
      "nearest_estate": "นิคมอุตสาหกรรมดับบลิวเอชเอ อีสเทิร์นซีบอร์ด 2",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหนองผักกูด",
      "station_code": "STN1655",
      "province": "ชลบุรี",
      "district": "บางละมุง",
      "lat": 12.818632,
      "lon": 101.038965,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.462268614614038,
      "nearest_estate": "นิคมอุตสาหกรรมดับบลิวเอชเอ ระยอง 36",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านมาบตอง",
      "station_code": "STN1657",
      "province": "ระยอง",
      "district": "บ้านค่าย",
      "lat": 12.805375,
      "lon": 101.23584,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 0.7363282289368601,
      "nearest_estate": "นิคมอุตสาหกรรมซีพีจีซี",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านธรรมสถิตย์",
      "station_code": "STN1659",
      "province": "ระยอง",
      "district": "เมืองระยอง",
      "lat": 12.702964,
      "lon": 101.444685,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 2.9743283114886534,
      "nearest_estate": "นิคมอุตสาหกรรมหลักชัยเมืองยาง",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านยุบตาเหน่ง",
      "station_code": "STN1664",
      "province": "ระยอง",
      "district": "วังจันทร์",
      "lat": 12.967637,
      "lon": 101.466628,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 14:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.886330492754643,
      "nearest_estate": "นิคมอุตสาหกรรมดับบลิวเอชเอ อินดัสเตรียล เอสเตท ระยอง",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านวังใหญ่",
      "station_code": "STN1684",
      "province": "สงขลา",
      "district": "นาทวี",
      "lat": 6.705379,
      "lon": 100.742996,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.67327840570694,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านน้ำเชี่ยว",
      "station_code": "STN1687",
      "province": "สงขลา",
      "district": "สะบ้าย้อย",
      "lat": 6.466831,
      "lon": 100.833499,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.13375242742401,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหว้าหลัง",
      "station_code": "STN1691",
      "province": "สงขลา",
      "district": "นาทวี",
      "lat": 6.644711,
      "lon": 100.734254,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 37.219863971960265,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านปลายคลอง",
      "station_code": "STN1692",
      "province": "สงขลา",
      "district": "นาทวี",
      "lat": 6.696497,
      "lon": 100.586443,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.69356603018849,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านสำนักเอาะ",
      "station_code": "STN1693",
      "province": "สงขลา",
      "district": "สะบ้าย้อย",
      "lat": 6.485849,
      "lon": 100.779058,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.85174212688185,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทับยาง",
      "station_code": "STN1713",
      "province": "สงขลา",
      "district": "สะบ้าย้อย",
      "lat": 6.589842,
      "lon": 100.813667,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.51430061148113,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคลองไข่มุก",
      "station_code": "STN1714",
      "province": "สงขลา",
      "district": "นาทวี",
      "lat": 6.640181,
      "lon": 100.619208,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.206033075933966,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหนองน้ำเย็น",
      "station_code": "STN1789",
      "province": "ระยอง",
      "district": "แกลง",
      "lat": 12.786534,
      "lon": 101.726321,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.05298427696326,
      "nearest_estate": "นิคมอุตสาหกรรมหลักชัยเมืองยาง",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านดง",
      "station_code": "STN1790",
      "province": "นครนายก",
      "district": "เมืองนครนายก",
      "lat": 14.321565,
      "lon": 101.306075,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.95365547083031,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแก้มอ้น",
      "station_code": "STN1791",
      "province": "ราชบุรี",
      "district": "จอมบึง",
      "lat": 13.745911,
      "lon": 99.464418,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.37418896744573,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "จุดวัด ค.แสนแสบ-วัดทรัพย์ฯ",
      "station_code": "RF.NJK.07",
      "province": "กรุงเทพมหานคร",
      "district": "มีนบุรี",
      "lat": 13.8515,
      "lon": 100.80361,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.482494504707358,
      "nearest_estate": "นิคมอุตสาหกรรมลาดกระบัง",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ปากคลองตลาด",
      "station_code": "RF.PNK.03",
      "province": "กรุงเทพมหานคร",
      "district": "พระนคร",
      "lat": 13.74228,
      "lon": 100.49454,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.71375499022601,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สนน กทม."
    },
    {
      "kind": "rainfall",
      "station": "ศูนย์ป้องกันและบรรเทาสาธารณภัยเกาะล้าน",
      "station_code": "TJ11",
      "province": "ชลบุรี",
      "district": "บางละมุง",
      "lat": 12.91415,
      "lon": 100.76807,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.661566990988423,
      "nearest_estate": "นิคมอุตสาหกรรมแหลมฉบัง",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "TJ05 - อาคารเอนกประสงค์เกาะขามใหญ่ ต.ท่าเทววงษ์ อ.เกาะสีชัง จ.ชลบุรี",
      "station_code": "TJ05",
      "province": "ชลบุรี",
      "district": "เกาะสีชัง",
      "lat": 13.16563,
      "lon": 100.8214,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 12:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.727372111208721,
      "nearest_estate": "นิคมอุตสาหกรรมแหลมฉบัง",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "หาดถ้ำพัง หมู่ 3",
      "station_code": "TJ07",
      "province": "ชลบุรี",
      "district": "เกาะสีชัง",
      "lat": 13.14628,
      "lon": 100.80699,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.511528792919691,
      "nearest_estate": "นิคมอุตสาหกรรมแหลมฉบัง",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "สนามฟุตบอล ม.1",
      "station_code": "TJ04",
      "province": "ชลบุรี",
      "district": "เกาะสีชัง",
      "lat": 13.16044,
      "lon": 100.80563,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.5851746337789,
      "nearest_estate": "นิคมอุตสาหกรรมแหลมฉบัง",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ประปาหมู่บ้าน หมู่ 8",
      "station_code": "TB81",
      "province": "นครนายก",
      "district": "บ้านนา",
      "lat": 14.32514,
      "lon": 101.07687,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.871180193723266,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "บ้านท่ามะปราง",
      "station_code": "NF01",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.51634,
      "lon": 101.3774,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 41.527456272396115,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "บ้านคลองเพล ม.17",
      "station_code": "TC11",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.51906,
      "lon": 101.37222,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.90620485120995,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "บ้านกุดคล้า หมู่ 5",
      "station_code": "TC12",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.53333,
      "lon": 101.37094,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.34477948813859,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "บ้านวังโต่งโต้น หมู่ 11",
      "station_code": "TC14",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.51005,
      "lon": 101.4128,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.378957321579485,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "อู่ซ่อมรถ บ้านสุขสมบูรณ์ หมู่ 2",
      "station_code": "TB92",
      "province": "นครราชสีมา",
      "district": "วังน้ำเขียว",
      "lat": 14.347167,
      "lon": 101.94108,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.5318997064484,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "บ้านผู้ใหญ่บ้าน บ้านบุไทร หมู่ 4",
      "station_code": "TB93",
      "province": "นครราชสีมา",
      "district": "วังน้ำเขียว",
      "lat": 14.37899,
      "lon": 101.90262,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 11:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.57972039805713,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "รพ. ส่งเสริมสุขภาพ บ้าน น้ำปาด",
      "station_code": "TD53",
      "province": "พิษณุโลก",
      "district": "เนินมะปราง",
      "lat": 16.70876,
      "lon": 100.57362,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.613132823947964,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "เทศบาลเมืองมาบตาพุด",
      "station_code": "TJ23",
      "province": "ระยอง",
      "district": "เมืองระยอง",
      "lat": 12.72456,
      "lon": 101.12732,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 11:20",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 1.7683030605670476,
      "nearest_estate": "นิคมอุตสาหกรรมสมาร์ท ปาร์ค",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ศาลาเอนกประสงค์ หมู่ 5 บ้านหนองจอก",
      "station_code": "TD97",
      "province": "ราชบุรี",
      "district": "บ้านคา",
      "lat": 13.42534,
      "lon": 99.44951,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.297411549262385,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ศาลาเอนกประสงค์ หมู่ 7",
      "station_code": "TD99",
      "province": "ราชบุรี",
      "district": "บ้านคา",
      "lat": 13.45788,
      "lon": 99.44012,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.59469414361081,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ศาลาเอนกประสงค์บ้านขอใต้ หมู่ 4",
      "station_code": "TE23",
      "province": "ลำปาง",
      "district": "เมืองปาน",
      "lat": 18.64634,
      "lon": 99.47241,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.45840553015746,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ศาลาเอนกประสงค์ หมู่ 2 (ติดกับโรงเรียนบ้านทุ่งสะแกง)",
      "station_code": "TE24",
      "province": "ลำปาง",
      "district": "เมืองปาน",
      "lat": 18.70853,
      "lon": 99.48497,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.150260325485704,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทาชมภู (วัด) หมู่ 4",
      "station_code": "TE41",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.51201,
      "lon": 99.21359,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.873111363604046,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทาสองท่า หมู่ 7",
      "station_code": "TE42",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.53423,
      "lon": 99.24249,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.79034979844632,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ประปาหมู่บ้าน หมู่ 13",
      "station_code": "TE43",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.53599,
      "lon": 99.25123,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.61811695343895,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทาทุ่งหลวง หมู่ 1",
      "station_code": "TE45",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.42175,
      "lon": 99.01306,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.19909326804081,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ศาลาเอนกประสงค์ หมู่ 10 บ้านปึก",
      "station_code": "TH28",
      "province": "สงขลา",
      "district": "จะนะ",
      "lat": 7.08826,
      "lon": 100.68253,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.70827731395123,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "องค์การบริหารส่วนตำบลสะกอม",
      "station_code": "TF52",
      "province": "สงขลา",
      "district": "จะนะ",
      "lat": 6.94193,
      "lon": 100.80005,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 08:30",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.14720510943621,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "มัสยิดบาฮาอุดดิน(บ้าลุ่ม) หมู่ 1",
      "station_code": "TF43",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.63612,
      "lon": 100.43751,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.809877143401716,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "มัสยิดนูรุสซอละ (บ้านม่วง)  หมู่ 3",
      "station_code": "TF45",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.624953,
      "lon": 100.47444,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 12:20",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.425828817146817,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "โรงเรียนวัดบ่อทรัพย์  หมู่ 2",
      "station_code": "TH26",
      "province": "สงขลา",
      "district": "สิงหนคร",
      "lat": 7.19208,
      "lon": 100.57474,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 31.308980998149355,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "อาคารเวทีกลางสระบัว",
      "station_code": "TH27",
      "province": "สงขลา",
      "district": "เมืองสงขลา",
      "lat": 7.21373,
      "lon": 100.58728,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 33.94079121983301,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ที่ทำการกองทุนบ้านหนองผักแว่น หมู่ 9",
      "station_code": "TE65",
      "province": "สระแก้ว",
      "district": "ตาพระยา",
      "lat": 14.04115,
      "lon": 102.57745,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 35.362732155627924,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "บ้านใหม่พัฒนา หมู่ 10",
      "station_code": "TE79",
      "province": "สระแก้ว",
      "district": "เขาฉกรรจ์",
      "lat": 13.541551,
      "lon": 101.95172,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.362706902722444,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "เทศบาลนครเชียงใหม่",
      "station_code": "TH72",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.79495,
      "lon": 98.99888,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 12:30",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.82755324608657,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ศูนย์สื่อสารจราจร",
      "station_code": "TH73",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.7887,
      "lon": 99.00316,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.063463003458864,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "งานรักษาความสงบเรียบร้อยและความมั่นคง",
      "station_code": "TH75",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.79991,
      "lon": 99.00098,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.330839147941596,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ซุ้มเทศบาลหน้าวัดพระสิงห์วรมหาวิหาร",
      "station_code": "TH71",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.78805,
      "lon": 98.9824,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.474802589147924,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "สำนักงานปภ.เทศบาลนครเชียงใหม่ (หน่วยช้างเผือก)",
      "station_code": "TH68",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.801082,
      "lon": 98.981712,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.89211755848204,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "สำนักงานตำรวจภาค 5",
      "station_code": "TH66",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.76043,
      "lon": 98.99815,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.08698645876541,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ศูนย์ อปพร นครเชียงใหม่",
      "station_code": "TH69",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.77386,
      "lon": 98.9799,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.037579683999095,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "งานรักษาความสะอาดแขวงศรีวิชัย",
      "station_code": "TH70",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.77458,
      "lon": 98.98772,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.881989836942026,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ปตร กุฎิ (ทุ่งป่าโมก)",
      "station_code": "TCP006",
      "province": "พระนครศรีอยุธยา",
      "district": "ผักไห่",
      "lat": 14.412405,
      "lon": 100.40116,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.629065557313126,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.ปลายคลองบางซอ (ทุ่งเจ้าเจ็ด)",
      "station_code": "TCP002",
      "province": "สุพรรณบุรี",
      "district": "สองพี่น้อง",
      "lat": 14.194874,
      "lon": 100.13267,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.28443791048643,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.ลาดชะโด (ทุ่งผักไห่)",
      "station_code": "TCP003",
      "province": "พระนครศรีอยุธยา",
      "district": "ผักไห่",
      "lat": 14.464386,
      "lon": 100.366005,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.887388401638866,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.ลาดชิด (ทุ่งผักไห่)",
      "station_code": "TCP004",
      "province": "พระนครศรีอยุธยา",
      "district": "ผักไห่",
      "lat": 14.44056,
      "lon": 100.35738,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.22916357558414,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.บางแก้ว (ทุ่งผักไห่)",
      "station_code": "TCP005",
      "province": "พระนครศรีอยุธยา",
      "district": "ผักไห่",
      "lat": 14.436604,
      "lon": 100.37149,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.845110037519646,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ทรบ. ปากคลองห้าวา (ทุ่งท่าวุ้ง)",
      "station_code": "TCP010",
      "province": "ลพบุรี",
      "district": "เมืองลพบุรี",
      "lat": 14.818599,
      "lon": 100.576515,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.67026197358812,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เสนา (ทุ่งบางบาล-บ้านแพน)",
      "station_code": "TCP012",
      "province": "พระนครศรีอยุธยา",
      "district": "เสนา",
      "lat": 14.327773,
      "lon": 100.405464,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.830034274183255,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านหว้า",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานข้ามแม่น้ำน้อย (ทุ่งผักไห่)",
      "station_code": "TCP013",
      "province": "พระนครศรีอยุธยา",
      "district": "ผักไห่",
      "lat": 14.498449,
      "lon": 100.36825,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.509585135609612,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานข้ามคลองบางม่วง",
      "station_code": "ONE024",
      "province": "พัทลุง",
      "district": "ปากพะยูน",
      "lat": 7.365284,
      "lon": 100.27959,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.67365550525883,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "โรงเรียนบ้านตลาดเนินหิน",
      "station_code": "ONE061",
      "province": "ชลบุรี",
      "district": "บ่อทอง",
      "lat": 13.298696,
      "lon": 101.36016,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 10:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 8.817571825599366,
      "nearest_estate": "นิคมอุตสาหกรรมเอเซีย คลีน ชลบุรี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "โรงเรียนวัดบ้านโป่ง",
      "station_code": "ONE062",
      "province": "ชลบุรี",
      "district": "บางละมุง",
      "lat": 12.934848,
      "lon": 100.99091,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 5.493648713330077,
      "nearest_estate": "นิคมอุตสาหกรรมเฮอร์มีส",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "โรงเรียนวัดหนองน้ำเขียว",
      "station_code": "ONE063",
      "province": "ชลบุรี",
      "district": "บ้านบึง",
      "lat": 13.234701,
      "lon": 101.11684,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.817839662436686,
      "nearest_estate": "นิคมอุตสาหกรรมดับบลิวเอชเอ อีสเทิร์นซีบอร์ด 2",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สำนักสงฆ์โสธรรมนิมิตร",
      "station_code": "ONE064",
      "province": "ชลบุรี",
      "district": "ศรีราชา",
      "lat": 13.168441,
      "lon": 101.03034,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 5.512657119107435,
      "nearest_estate": "นิคมอุตสาหกรรมปิ่นทอง (โครงการ 2)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "โรงเรียนบ้านหินเทิน",
      "station_code": "ONE071",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.064819,
      "lon": 102.01052,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.625413383813196,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "วัดห้วยเกษียร",
      "station_code": "ONE076",
      "province": "ปราจีนบุรี",
      "district": "เมืองปราจีนบุรี",
      "lat": 14.181127,
      "lon": 101.413635,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.01185573221601,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "วัดบ้านห้วยชัน",
      "station_code": "ONE077",
      "province": "สระแก้ว",
      "district": "วัฒนานคร",
      "lat": 13.98736,
      "lon": 102.43794,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 31.889603296860976,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "วัดวังปลาช่อน",
      "station_code": "ONE078",
      "province": "ราชบุรี",
      "district": "ปากท่อ",
      "lat": 13.242124,
      "lon": 99.65333,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.81915636894548,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "โรงเรียนบ้านเหมืองแร่",
      "station_code": "ONE088",
      "province": "ระยอง",
      "district": "เขาชะเมา",
      "lat": 12.880652,
      "lon": 101.784584,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 39.50258179986661,
      "nearest_estate": "นิคมอุตสาหกรรมหลักชัยเมืองยาง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "โรงเรียนบ้านสีระมัน",
      "station_code": "ONE089",
      "province": "ระยอง",
      "district": "เขาชะเมา",
      "lat": 13.038727,
      "lon": 101.66171,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.90814625497235,
      "nearest_estate": "นิคมอุตสาหกรรมยามาโตะ อินดัสทรีส์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "รพ.สต.บ้านชากหมาก",
      "station_code": "ONE090",
      "province": "ระยอง",
      "district": "บ้านฉาง",
      "lat": 12.796795,
      "lon": 101.027664,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.106499164490682,
      "nearest_estate": "นิคมอุตสาหกรรมสมาร์ท ปาร์ค",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.ปลวกแดง",
      "station_code": "ONE091",
      "province": "ระยอง",
      "district": "ปลวกแดง",
      "lat": 12.970066,
      "lon": 101.20457,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 5.943096814769784,
      "nearest_estate": "นิคมอุตสาหกรรมอีสเทิร์นซีบอร์ด (ระยอง)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "วัดคลองคันโท",
      "station_code": "ONE100",
      "province": "สระแก้ว",
      "district": "วัฒนานคร",
      "lat": 13.94595,
      "lon": 102.28505,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 38.16856990409531,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "โรงเรียนบ้านหนองอ้อน้อย",
      "station_code": "ONE105",
      "province": "อุดรธานี",
      "district": "หนองวัวซอ",
      "lat": 17.356909,
      "lon": 102.60082,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.65472762753163,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "โรงเรียนหนองแวงจุมพล",
      "station_code": "ONE106",
      "province": "อุดรธานี",
      "district": "หนองวัวซอ",
      "lat": 17.041039,
      "lon": 102.62484,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 39.223225531528975,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "โรงเรียน ตชด.บ้านส้านักเอาะ",
      "station_code": "FOP069",
      "province": "สงขลา",
      "district": "สะบ้าย้อย",
      "lat": 6.483326,
      "lon": 100.779366,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.92913921048899,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "รพ.สต.น้ำเชี่ยว",
      "station_code": "FOP070",
      "province": "สงขลา",
      "district": "สะบ้าย้อย",
      "lat": 6.48154,
      "lon": 100.82659,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.11596259561385,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "ศูนย์กู้ภัยทางทะเลและชายฝั่งวงศ์อมาตย์ หมู่ 5",
      "station_code": "TJ13",
      "province": "ชลบุรี",
      "district": "บางละมุง",
      "lat": 12.9578,
      "lon": 100.88441,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.475414165455161,
      "nearest_estate": "นิคมอุตสาหกรรมแหลมฉบัง",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "โรงเรียนวัดปลวกง่าม",
      "station_code": "FH06",
      "province": "พิษณุโลก",
      "district": "เนินมะปราง",
      "lat": 16.68676,
      "lon": 100.60045,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 13:10",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.674009630615416,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ชุมชนตากวน-อ่าวประดู่ เขตเทศบาลเมืองมาบตาพุต",
      "station_code": "EB03",
      "province": "ระยอง",
      "district": "เมืองระยอง",
      "lat": 12.67415,
      "lon": 101.17208,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 4.349139542633666,
      "nearest_estate": "ท่าเรืออุตสาหกรรมมาบตาพุด",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "บริเวณศาลาร่วมใจพัฒนาเฉลิมพระเกียรติ ชุมชนสองพี่น้อง",
      "station_code": "TJ18",
      "province": "ระยอง",
      "district": "เมืองระยอง",
      "lat": 12.667611,
      "lon": 101.290426,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.529741882433985,
      "nearest_estate": "นิคมอุตสาหกรรมซีพีจีซี",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ศาลาโขดปอสามัคคี ชุมชนเนินพระ",
      "station_code": "TJ17",
      "province": "ระยอง",
      "district": "เมืองระยอง",
      "lat": 12.674546,
      "lon": 101.244718,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.15893541405464,
      "nearest_estate": "ท่าเรืออุตสาหกรรมมาบตาพุด",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ที่ว่าการอำเภอเมือง",
      "station_code": "CC01",
      "province": "ลพบุรี",
      "district": "เมืองลพบุรี",
      "lat": 14.79858,
      "lon": 100.65299,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.933600402440476,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ศูนย์สาธารณสุขมูลฐาน หมู่ 9",
      "station_code": "TE33",
      "province": "ลำปาง",
      "district": "ห้างฉัตร",
      "lat": 18.42593,
      "lon": 99.26722,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.82685133752198,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "บ้านท้องฝาย หมู่ 3",
      "station_code": "TE47",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.42159,
      "lon": 99.02984,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.987801807227864,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "องค์การบริหารส่วนตาบลบุพราหมณ์",
      "station_code": "CP02",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.281191,
      "lon": 101.897031,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 35.68882401014099,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ทต.บางปะหัน",
      "station_code": "CJ04",
      "province": "พระนครศรีอยุธยา",
      "district": "บางปะหัน",
      "lat": 14.46164,
      "lon": 100.54531,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 6.240545830645339,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "ป้ายทางเข้าอุทยาน ฯ ปางสีดา",
      "station_code": "ET02",
      "province": "สระแก้ว",
      "district": "เมืองสระแก้ว",
      "lat": 13.97827,
      "lon": 102.20292,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 35.42745390227255,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์อุทยานแห่งชาติที่ ทล. ๓ (ลำแปรง)",
      "station_code": "MOU256",
      "province": "นครราชสีมา",
      "district": "ครบุรี",
      "lat": 14.2047,
      "lon": 102.211,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.246140847874884,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "ที่ทำการเขตห้ามล่าสัตว์ป่าดอยพระบาท",
      "station_code": "MOU320",
      "province": "ลำปาง",
      "district": "เมืองปาน",
      "lat": 18.616037,
      "lon": 99.49938,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.973657272477844,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "ที่ทำการอุทยานแห่งชาติเขาชะเมา-เขาวง",
      "station_code": "MOU479",
      "province": "ระยอง",
      "district": "เขาชะเมา",
      "lat": 12.912333,
      "lon": 101.72454,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 35.65416268665123,
      "nearest_estate": "นิคมอุตสาหกรรมหลักชัยเมืองยาง",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยจัดการต้นน้ำและพัฒนาชุมชนในพื้นที่ป่าอนุรักษ์คลองครก",
      "station_code": "MOU480",
      "province": "จันทบุรี",
      "district": "แก่งหางแมว",
      "lat": 13.1851,
      "lon": 101.801,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 15:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.75867825012914,
      "nearest_estate": "นิคมอุตสาหกรรมยามาโตะ อินดัสทรีส์",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "บ้านน้ำลัด",
      "station_code": "STN1810",
      "province": "เชียงใหม่",
      "district": "จอมทอง",
      "lat": 18.430578,
      "lon": 98.66912,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.24698576206503,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหนองห่าย",
      "station_code": "STN1811",
      "province": "เชียงใหม่",
      "district": "จอมทอง",
      "lat": 18.453694,
      "lon": 98.729318,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.41808696338698,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านบ่อต้นแซะ",
      "station_code": "STN2058",
      "province": "สงขลา",
      "district": "จะนะ",
      "lat": 6.897362,
      "lon": 100.77132,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.06590911252587,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทับไฮ",
      "station_code": "STN1899",
      "province": "อุดรธานี",
      "district": "หนองแสง",
      "lat": 17.108731,
      "lon": 102.771099,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.043260588859773,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านโคกล่าม",
      "station_code": "STN1900",
      "province": "อุดรธานี",
      "district": "หนองวัวซอ",
      "lat": 17.06926,
      "lon": 102.631423,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.4696895239987,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านผาสิงห์",
      "station_code": "STN1901",
      "province": "อุดรธานี",
      "district": "หนองวัวซอ",
      "lat": 17.192038,
      "lon": 102.655523,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.194461805100175,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านท่าช้างเหนือ",
      "station_code": "STN1912",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.547743,
      "lon": 101.420603,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.2052987960418,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านห้วยน้ำดำ",
      "station_code": "STN1915",
      "province": "สตูล",
      "district": "ควนกาหลง",
      "lat": 6.858916,
      "lon": 100.031146,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 39.89815350010758,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านปาล์มไทย (บ้านส้านแดง)",
      "station_code": "STN1916",
      "province": "สตูล",
      "district": "ควนกาหลง",
      "lat": 7.046194,
      "lon": 100.030196,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.619354672165436,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเหนือคลอง",
      "station_code": "STN1917",
      "province": "สตูล",
      "district": "ควนกาหลง",
      "lat": 6.982381,
      "lon": 100.019556,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 37.66249817066509,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านผัง 120",
      "station_code": "STN1918",
      "province": "สตูล",
      "district": "ควนกาหลง",
      "lat": 6.929001,
      "lon": 99.980648,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 42.766895211963295,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านปลักหว้า",
      "station_code": "STN1923",
      "province": "สตูล",
      "district": "ท่าแพ",
      "lat": 6.80296,
      "lon": 99.963794,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.31667259650628,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "ชุมชนมิตรสัมพันธ์",
      "station_code": "STN1974",
      "province": "ชลบุรี",
      "district": "บางละมุง",
      "lat": 12.952748,
      "lon": 100.91541,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.310005487503117,
      "nearest_estate": "นิคมอุตสาหกรรมโรจนะแหลมฉบัง",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านโคกเขื่อน",
      "station_code": "STN1976",
      "province": "ปราจีนบุรี",
      "district": "ประจันตคาม",
      "lat": 14.159991,
      "lon": 101.521952,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 31.561407857762894,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเหมืองฟู",
      "station_code": "STN1995",
      "province": "เชียงใหม่",
      "district": "สันป่าตอง",
      "lat": 18.663346,
      "lon": 98.82618,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.262733753883648,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านท่าต้นกวาว",
      "station_code": "STN1996",
      "province": "เชียงใหม่",
      "district": "สารภี",
      "lat": 18.719945,
      "lon": 99.071511,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.596880131666625,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านขอใต้",
      "station_code": "STN2009",
      "province": "ลำปาง",
      "district": "เมืองปาน",
      "lat": 18.65129,
      "lon": 99.47465,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.76805679540487,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทุ่งสะแกง",
      "station_code": "STN2010",
      "province": "ลำปาง",
      "district": "เมืองปาน",
      "lat": 18.699913,
      "lon": 99.483582,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.76035745632954,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านป่าเลา",
      "station_code": "STN2016",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.379484,
      "lon": 99.012032,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.856253458853825,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านท่าโปร่ง",
      "station_code": "STN2036",
      "province": "พิษณุโลก",
      "district": "วังทอง",
      "lat": 16.835209,
      "lon": 100.460953,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.0344717749169,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "ชุมชนบ้านท่าหรั่ง",
      "station_code": "STN2059",
      "province": "สงขลา",
      "district": "รัตภูมิ",
      "lat": 7.107131,
      "lon": 100.198006,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.96825900252832,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านน้ำลัด",
      "station_code": "STN2060",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.62954,
      "lon": 100.442957,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.275678327210088,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านกะดุ",
      "station_code": "STN2063",
      "province": "สตูล",
      "district": "เมืองสตูล",
      "lat": 6.632195,
      "lon": 100.06077,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.248179796434606,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านวังสายทอง",
      "station_code": "STN2064",
      "province": "สตูล",
      "district": "มะนัง",
      "lat": 7.098653,
      "lon": 99.917802,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.801458400015285,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "วัดศรีหมากหญ้า",
      "station_code": "NWSO",
      "province": "อุดรธานี",
      "district": "หนองวัวซอ",
      "lat": 17.250784,
      "lon": 102.60559,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.05288345425053,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานข้ามคลองบ้านท่าวัง",
      "station_code": "PLG001",
      "province": "พัทลุง",
      "district": "บางแก้ว",
      "lat": 7.37654,
      "lon": 100.10043,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.95749858969102,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อาคารเลขที่ ๙๐๑",
      "station_code": "HII001",
      "province": "กรุงเทพมหานคร",
      "district": "จตุจักร",
      "lat": 13.85604,
      "lon": 100.5756,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.103241274278119,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "โรงพยาบาลส่งเสริมสุขภาพตำบล บ้านเชิงเขาคีรี  หมู่ 7",
      "station_code": "TC52",
      "province": "นครสวรรค์",
      "district": "โกรกพระ",
      "lat": 15.57988,
      "lon": 100.1237,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:20",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.843038269716814,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทาปลาดุก ม.5",
      "station_code": "FL01",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.49536,
      "lon": 99.20316,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 12:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.83250537963344,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "เขตอุตสาหกรรมกบินทร์บุรี",
      "station_code": "KIZ001",
      "province": "ปราจีนบุรี",
      "district": "กบินทร์บุรี",
      "lat": 14.072372,
      "lon": 101.837494,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.03761805796871,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองห้วยยาง",
      "station_code": "KIZ003",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.136408,
      "lon": 101.857475,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.603460352265568,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานแม่น้ำทา",
      "station_code": "PIN007",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.546852,
      "lon": 99.25007,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.197415007222318,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "แม่น้ำทา",
      "station_code": "PIN008",
      "province": "ลำพูน",
      "district": "เมืองลำพูน",
      "lat": 18.471687,
      "lon": 98.95513,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.36387841872487,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "แม่น้ำลี้ บ้านโฮ่ง",
      "station_code": "PIN009",
      "province": "ลำพูน",
      "district": "บ้านโฮ่ง",
      "lat": 18.310793,
      "lon": 98.82355,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 39.00045685599943,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บริเวณวัดศรีโพธิ์ทอง (วัดบ้านกระเดียง)",
      "station_code": "CP03",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.123532,
      "lon": 101.841568,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 12:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.43748229741365,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "TC.54",
      "station_code": "TC.54",
      "province": "สมุทรปราการ",
      "district": "พระสมุทรเจดีย์",
      "lat": 13.553806,
      "lon": 100.576556,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 8.415887264136062,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "TC.53",
      "station_code": "TC.53",
      "province": "กรุงเทพมหานคร",
      "district": "คลองเตย",
      "lat": 13.701861,
      "lon": 100.579778,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.931875067749854,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "TC.29",
      "station_code": "TC.29",
      "province": "พระนครศรีอยุธยา",
      "district": "บางไทร",
      "lat": 14.194611,
      "lon": 100.502528,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 9.507073433779725,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "TC.55",
      "station_code": "TC.55",
      "province": "ปทุมธานี",
      "district": "เมืองปทุมธานี",
      "lat": 14.035556,
      "lon": 100.549365,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.634273799694,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "TC.4",
      "station_code": "TC.4",
      "province": "กรุงเทพมหานคร",
      "district": "ธนบุรี",
      "lat": 13.739099,
      "lon": 100.494938,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.728437832155343,
      "nearest_estate": "นิคมอุตสาหกรรมอัญธานี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "TC.7A",
      "station_code": "TC.7A",
      "province": "อ่างทอง",
      "district": "เมืองอ่างทอง",
      "lat": 14.590528,
      "lon": 100.455139,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.85625363859412,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "T.ปตร.เริงราง",
      "station_code": "T.RoengrangRegulator",
      "province": "สระบุรี",
      "district": "บ้านหมอ",
      "lat": 14.653581,
      "lon": 100.741418,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.070370866432956,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "TC.60",
      "station_code": "TC.60",
      "province": "นครสวรรค์",
      "district": "ท่าตะโก",
      "lat": 15.67,
      "lon": 100.334167,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.67303898721316,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "T.ปตร.โคกกะเทียม",
      "station_code": "T.KhokkatiemRegulator",
      "province": "ลพบุรี",
      "district": "เมืองลพบุรี",
      "lat": 14.900254,
      "lon": 100.596256,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.69166614464557,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "T.ปตร.ลพบุรี",
      "station_code": "T.LopburiRegulator",
      "province": "สิงห์บุรี",
      "district": "เมืองสิงห์บุรี",
      "lat": 14.862979,
      "lon": 100.417662,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.74916932957479,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "TL.2B",
      "station_code": "TL.2B",
      "province": "ลพบุรี",
      "district": "เมืองลพบุรี",
      "lat": 14.7605,
      "lon": 100.598946,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.15369049501573,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "T.ปตร.ผักไห่",
      "station_code": "T.PhakhaiRegulator",
      "province": "พระนครศรีอยุธยา",
      "district": "ผักไห่",
      "lat": 14.43626,
      "lon": 100.375495,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.435510867872697,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "TC.12",
      "station_code": "TC.12",
      "province": "กรุงเทพมหานคร",
      "district": "ดุสิต",
      "lat": 13.788165,
      "lon": 100.509162,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.193894993834533,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "เหนือเขื่อนป่าสัก",
      "station_code": "TS.10",
      "province": "ลพบุรี",
      "district": "พัฒนานิคม",
      "lat": 14.848254,
      "lon": 101.090205,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.384962279972882,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ท้ายเขื่อนป่าสัก",
      "station_code": "TS.11",
      "province": "ลพบุรี",
      "district": "พัฒนานิคม",
      "lat": 14.833816,
      "lon": 101.085013,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.68534297875967,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ฝายคลองสุคต",
      "station_code": "TS.22",
      "province": "สระบุรี",
      "district": "วังม่วง",
      "lat": 14.863621,
      "lon": 101.119957,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.16809110290915,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "คลองส้ม",
      "station_code": "TS.23",
      "province": "ลพบุรี",
      "district": "พัฒนานิคม",
      "lat": 14.822028,
      "lon": 101.014594,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.958961752754117,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "คลองเพรียว",
      "station_code": "TS.24",
      "province": "สระบุรี",
      "district": "เมืองสระบุรี",
      "lat": 14.529712,
      "lon": 100.931485,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.394951271729203,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "วัดจอมเกษ",
      "station_code": "TS.25",
      "province": "พระนครศรีอยุธยา",
      "district": "บางปะหัน",
      "lat": 14.414349,
      "lon": 100.55782,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 9.283656836824175,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "อ.แก่งคอย จ.สระบุรี",
      "station_code": "TS.9",
      "province": "สระบุรี",
      "district": "แก่งคอย",
      "lat": 14.628168,
      "lon": 101.014474,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 0.7890787511913663,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "T.ปตร.พระศรีเสาวภาค",
      "station_code": "T.PhrasrisaowaphakRegulator",
      "province": "สระบุรี",
      "district": "หนองแค",
      "lat": 14.331174,
      "lon": 100.875548,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 6.841787350148198,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีน้ำแม่ริม (P.21) บ้านริมใต้",
      "station_code": "TP.21",
      "province": "เชียงใหม่",
      "district": "แม่ริม",
      "lat": 18.927775,
      "lon": 98.93992,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 37.64150477147685,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีน้ำแม่กวง (P.81) บ้านโป่ง",
      "station_code": "TP.81",
      "province": "เชียงใหม่",
      "district": "สารภี",
      "lat": 18.695305,
      "lon": 99.078566,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.245566345127584,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีน้ำแม่ออน (P.86) บ้านโฮ้ง",
      "station_code": "TP.86",
      "province": "เชียงใหม่",
      "district": "สันกำแพง",
      "lat": 18.739453,
      "lon": 99.21865,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.464851328237682,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีน้ำแม่กวง (P.5)",
      "station_code": "TP.5",
      "province": "ลำพูน",
      "district": "เมืองลำพูน",
      "lat": 18.580545,
      "lon": 99.00995,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 3.7425265814109285,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีแม่น้ำปิงที่ฝายหนองสลีก",
      "station_code": "TUP.10",
      "province": "ลำพูน",
      "district": "ป่าซาง",
      "lat": 18.525197,
      "lon": 98.902161,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.60868138155647,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "เขื่อนแม่กวงอุดมธารา",
      "station_code": "TUP.12",
      "province": "เชียงใหม่",
      "district": "ดอยสะเก็ด",
      "lat": 18.929542,
      "lon": 99.127708,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 37.64000523472821,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีโครงการชลประทานแม่ปิงเก่า",
      "station_code": "TUP.18",
      "province": "เชียงใหม่",
      "district": "สารภี",
      "lat": 18.690973,
      "lon": 98.987948,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.170325905245045,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีคลองส่งน้ำแม่แตง",
      "station_code": "TUP.19",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.804512,
      "lon": 98.959762,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.94734582105726,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีฝายวังปาน",
      "station_code": "TUP.22",
      "province": "เชียงใหม่",
      "district": "จอมทอง",
      "lat": 18.405082,
      "lon": 98.702804,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 41.51530649466649,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีน้ำแม่ทา (P.77) บ้านสบสะป๊วด",
      "station_code": "TP.77",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.42957,
      "lon": 99.083816,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.495627383523832,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีน้ำแม่กวง (P.79) บ้านแม่หวาน",
      "station_code": "TP.79",
      "province": "เชียงใหม่",
      "district": "ดอยสะเก็ด",
      "lat": 18.96465,
      "lon": 99.237049,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.475130715993295,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีน้ำแม่ลาย (P.80) บ้านโป่งดิน",
      "station_code": "TP.80",
      "province": "เชียงใหม่",
      "district": "ดอยสะเก็ด",
      "lat": 18.916133,
      "lon": 99.235938,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.70966429560386,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีน้ำแม่ริม (P.93) บ้านสลวงนอก",
      "station_code": "TP.93",
      "province": "เชียงใหม่",
      "district": "แม่ริม",
      "lat": 19.015092,
      "lon": 98.880613,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.798716145828315,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "TW.28",
      "station_code": "TW.28",
      "province": "ลำปาง",
      "district": "เมืองปาน",
      "lat": 18.559259,
      "lon": 99.466838,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.62214506278063,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "TW.29",
      "station_code": "TW.29",
      "province": "ลำปาง",
      "district": "ห้างฉัตร",
      "lat": 18.368642,
      "lon": 99.326625,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 38.708831039853074,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "TW.30",
      "station_code": "TW.30",
      "province": "ลำปาง",
      "district": "เกาะคา",
      "lat": 18.241214,
      "lon": 99.316761,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.39494078518871,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "อำเภอโพธิ์ประทับช้าง จ.พิจิตร",
      "station_code": "TY.42",
      "province": "พิจิตร",
      "district": "โพธิ์ประทับช้าง",
      "lat": 16.310319,
      "lon": 100.271461,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 32.23801708576194,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแก้วสุวรรณ จ.กำแพงเพชร",
      "station_code": "12237",
      "province": "กำแพงเพชร",
      "district": "ไทรงาม",
      "lat": 16.495525,
      "lon": 99.843679,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 33.72949434307963,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "วัดท่าไม้",
      "station_code": "TY.58",
      "province": "นครสวรรค์",
      "district": "ชุมแสง",
      "lat": 15.915063,
      "lon": 100.247163,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.1772366654261,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.บ้านวังสะตือ",
      "station_code": "TY.57",
      "province": "พิษณุโลก",
      "district": "บางระกำ",
      "lat": 16.87341,
      "lon": 100.02551,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 35.6529638557236,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สะพานเขาโค้ง",
      "station_code": "TY.56",
      "province": "สุโขทัย",
      "district": "กงไกรลาศ",
      "lat": 16.925978,
      "lon": 99.890301,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.7324180155879,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "แม่น้ำยม ปากคลองเข้า ปตร.บางพระ",
      "station_code": "TY.55",
      "province": "สุโขทัย",
      "district": "เมืองสุโขทัย",
      "lat": 16.9145,
      "lon": 99.8438,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.77735864308142,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "อ.สามง่าม จ.พิจิตร",
      "station_code": "TY.17",
      "province": "พิจิตร",
      "district": "สามง่าม",
      "lat": 16.508553,
      "lon": 100.203704,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 9.447636378630097,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเกยไชย",
      "station_code": "TN.67",
      "province": "นครสวรรค์",
      "district": "ชุมแสง",
      "lat": 15.868667,
      "lon": 100.264222,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 41.61587991533639,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "วัดนกแอ่น",
      "station_code": "TN.24",
      "province": "พิษณุโลก",
      "district": "วังทอง",
      "lat": 16.84789,
      "lon": 100.51197,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.12257022484412,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "อ.เมือง จ.พิจิตร",
      "station_code": "TN.7A",
      "province": "พิจิตร",
      "district": "เมืองพิจิตร",
      "lat": 16.469355,
      "lon": 100.330766,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.68559458565156,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "อำเภอวังทอง",
      "station_code": "TNwt.22",
      "province": "พิษณุโลก",
      "district": "วังทอง",
      "lat": 16.822756,
      "lon": 100.432851,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.87841900127066,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ปากแม่น้ำบางปะกง",
      "station_code": "TKgt54",
      "province": "ฉะเชิงเทรา",
      "district": "บางปะกง",
      "lat": 13.474833,
      "lon": 100.98196,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 6.39764781236248,
      "nearest_estate": "นิคมอุตสาหกรรมอมตะซิตี้ ชลบุรี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านโพธิ์",
      "station_code": "TKgt56",
      "province": "ฉะเชิงเทรา",
      "district": "บ้านโพธิ์",
      "lat": 13.58335,
      "lon": 101.070917,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 8.413886475651438,
      "nearest_estate": "นิคมอุตสาหกรรมฉะเชิงเทรา บลูเทค ซิตี้",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สะพานฉะเชิงเทรา",
      "station_code": "TKgt57",
      "province": "ฉะเชิงเทรา",
      "district": "เมืองฉะเชิงเทรา",
      "lat": 13.686212,
      "lon": 101.080098,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.432141192408956,
      "nearest_estate": "นิคมอุตสาหกรรมทีเอฟดี 1",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "เขื่อนทดน้ำบางปะกง",
      "station_code": "TKgt58",
      "province": "ฉะเชิงเทรา",
      "district": "เมืองฉะเชิงเทรา",
      "lat": 13.706797,
      "lon": 101.136945,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.09939112273897,
      "nearest_estate": "นิคมอุตสาหกรรมทีเอฟดี 1",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ฝายท่าลาด",
      "station_code": "TKgt59",
      "province": "ฉะเชิงเทรา",
      "district": "พนมสารคาม",
      "lat": 13.707719,
      "lon": 101.401415,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.932995220382105,
      "nearest_estate": "นิคมอุตสาหกรรมเกตเวย์ ซิตี้",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สียัด",
      "station_code": "TKgt18",
      "province": "ฉะเชิงเทรา",
      "district": "ท่าตะเกียบ",
      "lat": 13.476218,
      "lon": 101.623779,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 35.33615660013522,
      "nearest_estate": "นิคมอุตสาหกรรมเกตเวย์ ซิตี้",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บางขนาก",
      "station_code": "TKgt60",
      "province": "ฉะเชิงเทรา",
      "district": "บางน้ำเปรี้ยว",
      "lat": 13.874795,
      "lon": 101.141647,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.479976734366765,
      "nearest_estate": "นิคมอุตสาหกรรมเอเซีย (สุวรรณภูมิ)",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "หอทอง",
      "station_code": "TKgt61",
      "province": "ปราจีนบุรี",
      "district": "บ้านสร้าง",
      "lat": 13.960857,
      "lon": 101.216475,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.38261214685205,
      "nearest_estate": "นิคมอุตสาหกรรมเกตเวย์ ซิตี้",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ศรีมหาโพธิ์",
      "station_code": "TKgt62",
      "province": "ปราจีนบุรี",
      "district": "ศรีมหาโพธิ",
      "lat": 13.973075,
      "lon": 101.512525,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.878766058468745,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "กบินทร์บุรี",
      "station_code": "TKgt3",
      "province": "ปราจีนบุรี",
      "district": "กบินทร์บุรี",
      "lat": 13.986164,
      "lon": 101.704769,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.50777352084145,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สมบูรณ์",
      "station_code": "TNy9",
      "province": "นครนายก",
      "district": "องครักษ์",
      "lat": 13.970389,
      "lon": 101.138699,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 42.3540411127709,
      "nearest_estate": "นิคมอุตสาหกรรมเอเซีย (สุวรรณภูมิ)",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "คลองแม่น้ำใน(โพธิ์แทน)",
      "station_code": "TNy10",
      "province": "นครนายก",
      "district": "องครักษ์",
      "lat": 14.212921,
      "lon": 100.942453,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.73828437653031,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "เขื่อนนายก",
      "station_code": "TNy11",
      "province": "นครนายก",
      "district": "เมืองนครนายก",
      "lat": 14.18205,
      "lon": 101.162164,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 35.95410833234516,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "เขานางบวช",
      "station_code": "TNy1",
      "province": "นครนายก",
      "district": "เมืองนครนายก",
      "lat": 14.245138,
      "lon": 101.27419,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 42.90854411708874,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "คลองบ้านนา(ชะอม)",
      "station_code": "TNy13",
      "province": "สระบุรี",
      "district": "แก่งคอย",
      "lat": 14.403987,
      "lon": 101.110443,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.36607016195545,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "วัดใหม่บางคล้า",
      "station_code": "TKgt63",
      "province": "ฉะเชิงเทรา",
      "district": "บางคล้า",
      "lat": 13.690656,
      "lon": 101.164453,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.739519127295512,
      "nearest_estate": "นิคมอุตสาหกรรมเกตเวย์ ซิตี้",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "เขื่อนทำนบดินเดิม",
      "station_code": "TKgt64",
      "province": "ฉะเชิงเทรา",
      "district": "เมืองฉะเชิงเทรา",
      "lat": 13.691906,
      "lon": 101.131988,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.550575954707586,
      "nearest_estate": "นิคมอุตสาหกรรมทีเอฟดี 1",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านตะเภาลาย",
      "station_code": "TKgt53",
      "province": "ปราจีนบุรี",
      "district": "บ้านสร้าง",
      "lat": 14.012733,
      "lon": 101.265193,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.48505998336849,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "วัดสง่างาม",
      "station_code": "TKgt52",
      "province": "ปราจีนบุรี",
      "district": "เมืองปราจีนบุรี",
      "lat": 14.031635,
      "lon": 101.42646,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 28.137859157261943,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ประจันตคาม",
      "station_code": "TKgt51",
      "province": "ปราจีนบุรี",
      "district": "ประจันตคาม",
      "lat": 14.069966,
      "lon": 101.518579,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.27638078151886,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านตะคร้อเหนือ",
      "station_code": "TKgt50",
      "province": "ปราจีนบุรี",
      "district": "ประจันตคาม",
      "lat": 14.183695,
      "lon": 101.592297,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 31.543674924810684,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "วัดชะอม",
      "station_code": "TKgt49",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.102239,
      "lon": 101.747066,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.918786058419883,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทุ่งแฝก",
      "station_code": "TKgt14",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.160683,
      "lon": 101.880776,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.21889386727592,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแก่งดินสอ",
      "station_code": "TKgt15A",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.065977,
      "lon": 101.922737,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.760805488699319,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านกุดบอน",
      "station_code": "TKgt13A",
      "province": "ปราจีนบุรี",
      "district": "กบินทร์บุรี",
      "lat": 13.909681,
      "lon": 101.838288,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 6.946998801387259,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเนินหินกอง",
      "station_code": "TKgt48",
      "province": "ปราจีนบุรี",
      "district": "กบินทร์บุรี",
      "lat": 13.782015,
      "lon": 101.900566,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.084732908100303,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแก่งไทร",
      "station_code": "TKgt44",
      "province": "สระแก้ว",
      "district": "เมืองสระแก้ว",
      "lat": 13.855838,
      "lon": 102.141425,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 31.031713455246976,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านท่าพระจันทร์",
      "station_code": "TKgt43",
      "province": "สระแก้ว",
      "district": "วัฒนานคร",
      "lat": 13.876059,
      "lon": 102.313423,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 31.059941584459803,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านเนินผาสุก",
      "station_code": "TKgt10",
      "province": "สระแก้ว",
      "district": "เมืองสระแก้ว",
      "lat": 13.809517,
      "lon": 102.053887,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.612646442096676,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านด่านชัยพัฒนา",
      "station_code": "TKgt47",
      "province": "สระแก้ว",
      "district": "วังน้ำเย็น",
      "lat": 13.554336,
      "lon": 102.044993,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.79434555575572,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "คลองยาง",
      "station_code": "TKgt67",
      "province": "สระแก้ว",
      "district": "เมืองสระแก้ว",
      "lat": 13.824059,
      "lon": 102.177858,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.05199931078047,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านยางคู่",
      "station_code": "TPB09",
      "province": "ราชบุรี",
      "district": "ปากท่อ",
      "lat": 13.2756,
      "lon": 99.6415,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.10895337786582,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแหลม",
      "station_code": "TPB15",
      "province": "เพชรบุรี",
      "district": "บ้านแหลม",
      "lat": 13.212777,
      "lon": 99.982754,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.438133353034026,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "โรงเรียนวัดบางปลา",
      "station_code": "TTC07",
      "province": "นครปฐม",
      "district": "บางเลน",
      "lat": 13.983198,
      "lon": 100.179057,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.10232557437147,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "วัดท่ากระบือ",
      "station_code": "TTC09",
      "province": "สมุทรสาคร",
      "district": "กระทุ่มแบน",
      "lat": 13.662052,
      "lon": 100.223332,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.166988830996637,
      "nearest_estate": "นิคมอุตสาหกรรมสมุทรสาคร",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.กำแพงแสน",
      "station_code": "TTC19",
      "province": "นครปฐม",
      "district": "กำแพงแสน",
      "lat": 13.997056,
      "lon": 100.002321,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.251884144189916,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "วัดท่าโขลง",
      "station_code": "TK.2B",
      "province": "ราชบุรี",
      "district": "เมืองราชบุรี",
      "lat": 13.5598,
      "lon": 99.8173,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 9.314460828297127,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหัวเกาะ",
      "station_code": "TK.55A",
      "province": "ราชบุรี",
      "district": "บ้านโป่ง",
      "lat": 13.830933,
      "lon": 99.86531,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.59486055953551,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "อ.บางคนที",
      "station_code": "TK.57",
      "province": "สมุทรสงคราม",
      "district": "บางคนที",
      "lat": 13.4689,
      "lon": 99.9401,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.105129795715424,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "วัดศรัทธาธรรม",
      "station_code": "TMK01",
      "province": "สมุทรสงคราม",
      "district": "เมืองสมุทรสงคราม",
      "lat": 13.3773,
      "lon": 99.993,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 28.82839589804128,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.บางนกแขวก",
      "station_code": "TMK03",
      "province": "สมุทรสงคราม",
      "district": "บางคนที",
      "lat": 13.500218,
      "lon": 99.927311,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.381578695174895,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สะพานข้ามลำภาชี",
      "station_code": "TK.68",
      "province": "ราชบุรี",
      "district": "จอมบึง",
      "lat": 13.7521,
      "lon": 99.4374,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.3689507943451,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "วัดบางคนฑีใน",
      "station_code": "TK.72",
      "province": "สมุทรสงคราม",
      "district": "บางคนที",
      "lat": 13.4913,
      "lon": 99.9445,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.178957036570175,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "วัดไทร",
      "station_code": "TK.73",
      "province": "สมุทรสงคราม",
      "district": "บางคนที",
      "lat": 13.46648,
      "lon": 99.94658,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.672783286378568,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "โรงเรียนบ้านลาดใหญ่สามัคคี",
      "station_code": "TK.74",
      "province": "สมุทรสงคราม",
      "district": "เมืองสมุทรสงคราม",
      "lat": 13.482,
      "lon": 100.044,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.023939117114256,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.ปากคลองบางป่า",
      "station_code": "TK.75",
      "province": "ราชบุรี",
      "district": "เมืองราชบุรี",
      "lat": 13.533404,
      "lon": 99.861115,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.614145910437777,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.กลางคลองบางป่า",
      "station_code": "TK.76",
      "province": "ราชบุรี",
      "district": "เมืองราชบุรี",
      "lat": 13.576265,
      "lon": 99.864137,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 6.955513653555207,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.ปากคลองท่าสาร - บางปลา",
      "station_code": "TK.79",
      "province": "กาญจนบุรี",
      "district": "ท่ามะกา",
      "lat": 13.9703,
      "lon": 99.7221,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 15:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 39.52115827659869,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สะพานโรงโม่หิน",
      "station_code": "TK.78",
      "province": "ราชบุรี",
      "district": "เมืองราชบุรี",
      "lat": 13.48286,
      "lon": 99.706074,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.173352177117728,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "อบต.บ้านยา",
      "station_code": "TKS-R3",
      "province": "อุดรธานี",
      "district": "หนองหาน",
      "lat": 17.386782,
      "lon": 103.290848,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.24812830480604,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สะพานข้ามห้วยหลวง",
      "station_code": "TKH.103",
      "province": "อุดรธานี",
      "district": "เมืองอุดรธานี",
      "lat": 17.482461,
      "lon": 102.797111,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.735949038125625,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สะพานห้วยลม",
      "station_code": "TKH.119",
      "province": "อุดรธานี",
      "district": "หนองวัวซอ",
      "lat": 17.323277,
      "lon": 102.543788,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 35.144952484662454,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ศูนย์การเรียนรู้ อบต.เตาไห",
      "station_code": "TKH.121",
      "province": "อุดรธานี",
      "district": "เพ็ญ",
      "lat": 17.638449,
      "lon": 103.098806,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.42692268951202,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สะพานห้วยน้ำขุ่น",
      "station_code": "TKH.124",
      "province": "อุดรธานี",
      "district": "เพ็ญ",
      "lat": 17.550091,
      "lon": 102.958432,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.07690450503529,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "อบต. บ้านแมด",
      "station_code": "TKH.128",
      "province": "อุดรธานี",
      "district": "เมืองอุดรธานี",
      "lat": 17.445194,
      "lon": 102.854528,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.13408602290715,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "โรงเรียนบ้านหนองฆ้องสีนวล",
      "station_code": "TKH-R1",
      "province": "อุดรธานี",
      "district": "กุดจับ",
      "lat": 17.421688,
      "lon": 102.469746,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.94821302651197,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "อ่างเก็บน้ำห้วยหลวง",
      "station_code": "TKH.130",
      "province": "อุดรธานี",
      "district": "หนองวัวซอ",
      "lat": 17.375118,
      "lon": 102.599133,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.312998761667174,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สะพานหนองวัวซอ",
      "station_code": "TKH.53A",
      "province": "อุดรธานี",
      "district": "หนองวัวซอ",
      "lat": 17.282764,
      "lon": 102.598086,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.37135598629465,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "กศน.หนองอ้อ",
      "station_code": "TKH-R5",
      "province": "อุดรธานี",
      "district": "หนองวัวซอ",
      "lat": 17.174752,
      "lon": 102.569536,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 35.26822323207563,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "อบต.บ้านตาด",
      "station_code": "TKH-R7",
      "province": "อุดรธานี",
      "district": "เมืองอุดรธานี",
      "lat": 17.279501,
      "lon": 102.80179,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 8.045697442693662,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีฝายกุมภวาปี",
      "station_code": "LP-02",
      "province": "อุดรธานี",
      "district": "กุมภวาปี",
      "lat": 17.0762,
      "lon": 103.0233,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.628593181156308,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานี E.65",
      "station_code": "LP-03",
      "province": "กาฬสินธุ์",
      "district": "ท่าคันโท",
      "lat": 16.95186,
      "lon": 103.16807,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.859115521629,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "T ขนงพระ",
      "station_code": "TM-R1",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.60594,
      "lon": 101.45677,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.319514137571055,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านอุใดใต้",
      "station_code": "LA04 (TX.334)",
      "province": "สตูล",
      "district": "ควนกาหลง",
      "lat": 6.928031,
      "lon": 99.935987,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.62145726325911,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านผังปาล์ม 1",
      "station_code": "LA07 (TX.336)",
      "province": "สตูล",
      "district": "มะนัง",
      "lat": 6.998849,
      "lon": 99.911013,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.54217177724728,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านทับทุ่ง",
      "station_code": "LA09 (TLA-R2)",
      "province": "สตูล",
      "district": "ทุ่งหว้า",
      "lat": 7.135542,
      "lon": 99.937038,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.75160249035965,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานี ชป.คลองวาด",
      "station_code": "STN01",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.990953,
      "lon": 100.38278,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 3.183177745060809,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานี X.181",
      "station_code": "STN02",
      "province": "สงขลา",
      "district": "บางกล่ำ",
      "lat": 7.060311,
      "lon": 100.454271,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.923906869186597,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานี X.194",
      "station_code": "STN03",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 7.1558,
      "lon": 100.467,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.225271780295483,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานี X.44",
      "station_code": "STN04",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 7.000695,
      "lon": 100.456236,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.675724071578168,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีคลองต่ำ",
      "station_code": "STN05",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.975436,
      "lon": 100.36767,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 3.7516262325205503,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานี X.90",
      "station_code": "STN06",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.931008,
      "lon": 100.439582,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.30118926386854,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีคลองหวะ",
      "station_code": "STN07",
      "province": "สงขลา",
      "district": "นาหม่อม",
      "lat": 6.970027,
      "lon": 100.515863,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.740743742646153,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานี X.173A",
      "station_code": "STN09",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.823388,
      "lon": 100.438339,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.309935439438394,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีคลองรำใหญ่",
      "station_code": "STN10",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.761329,
      "lon": 100.399158,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.457064560132796,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานี X.112",
      "station_code": "STN11",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.705239,
      "lon": 100.433266,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.29739283152536,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานี X.113",
      "station_code": "STN12",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.635309,
      "lon": 100.393967,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.616133350813561,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีบ้านปากพะยูน",
      "station_code": "TSL07",
      "province": "พัทลุง",
      "district": "ปากพะยูน",
      "lat": 7.353622,
      "lon": 100.324252,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 38.60231753811278,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีบ้านปากรอ",
      "station_code": "TSL08",
      "province": "สงขลา",
      "district": "สิงหนคร",
      "lat": 7.26253,
      "lon": 100.425,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.17421892887078,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สถานีบ่อยาง",
      "station_code": "TSL09",
      "province": "สงขลา",
      "district": "เมืองสงขลา",
      "lat": 7.200311,
      "lon": 100.587907,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 33.007849785401035,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "วัดตะโหมด",
      "station_code": "TSL16",
      "province": "พัทลุง",
      "district": "ตะโหมด",
      "lat": 7.2881,
      "lon": 100.05234,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.03277749359007,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "โรงเรียนบ้านเขาพระ",
      "station_code": "TSL21",
      "province": "สงขลา",
      "district": "รัตภูมิ",
      "lat": 7.052742,
      "lon": 100.166455,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.903733239153052,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ฝายชะมวง",
      "station_code": "TSL22",
      "province": "สงขลา",
      "district": "รัตภูมิ",
      "lat": 7.122886,
      "lon": 100.225213,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.571654754896397,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "วัดควนเนียง",
      "station_code": "TSL23",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.833256,
      "lon": 100.498853,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.78418570006038,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.อู่ตะเภา",
      "station_code": "TSL24",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.987824,
      "lon": 100.462205,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.527643673342766,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.หน้าควน",
      "station_code": "TSL25",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.98573,
      "lon": 100.459,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.230736010416173,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลอง ร6",
      "station_code": "TSL26",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.994865,
      "lon": 100.501117,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.666884388114095,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลอง 1ซ-ร1",
      "station_code": "TSL27",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 7.008409,
      "lon": 100.442098,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 9.082132755141009,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "คลองเหมืองตะกั่ว",
      "station_code": "TSL35",
      "province": "พัทลุง",
      "district": "ตะโหมด",
      "lat": 7.26871,
      "lon": 100.094388,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 41.18610578740122,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "คลองหวะตอนบน",
      "station_code": "TSL39",
      "province": "สงขลา",
      "district": "นาหม่อม",
      "lat": 6.969362,
      "lon": 100.558293,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.329694424387654,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "คลองหวะตอนล่าง",
      "station_code": "TSL40",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.987312,
      "lon": 100.474043,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.82134403938696,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "ฝายท่าเชียด",
      "station_code": "TX21A",
      "province": "พัทลุง",
      "district": "บางแก้ว",
      "lat": 7.361018,
      "lon": 100.1085,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.03374283041742,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านพรุพร้อ",
      "station_code": "TX69",
      "province": "สงขลา",
      "district": "รัตภูมิ",
      "lat": 7.19253,
      "lon": 100.221,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.581632172415926,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหนองน้ำใส",
      "station_code": "TTL.02",
      "province": "สระแก้ว",
      "district": "วัฒนานคร",
      "lat": 13.85454,
      "lon": 102.377483,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.020798806607928,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหนองหมู",
      "station_code": "TTL.03",
      "province": "สระแก้ว",
      "district": "วัฒนานคร",
      "lat": 13.773183,
      "lon": 102.393748,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.22065215737866,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านฟากห้วย",
      "station_code": "TTL.04",
      "province": "สระแก้ว",
      "district": "อรัญประเทศ",
      "lat": 13.684085,
      "lon": 102.501103,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.282739229159408,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "บ้านท่าข้าม",
      "station_code": "TTL.05",
      "province": "สระแก้ว",
      "district": "อรัญประเทศ",
      "lat": 13.660485,
      "lon": 102.543605,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.151103093682016,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "อ่างเก็บน้ำห้วยยาง",
      "station_code": "TTL.01",
      "province": "สระแก้ว",
      "district": "ตาพระยา",
      "lat": 14.013375,
      "lon": 102.644844,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 33.629371981357586,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "สะพานอนุสรณ์ 100 ปีสิงห์บุรี (สะพานหลวงพ่อแพ 89)",
      "station_code": "HDA006",
      "province": "สิงห์บุรี",
      "district": "เมืองสิงห์บุรี",
      "lat": 14.870205,
      "lon": 100.408585,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.8907144661931,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานค่ายบางระจัน",
      "station_code": "HDA007",
      "province": "สิงห์บุรี",
      "district": "ค่ายบางระจัน",
      "lat": 14.815288,
      "lon": 100.36448,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.95975694360689,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานคลองส่งน้ำชลประทาน บ้านตลาดใหม่",
      "station_code": "HDA008",
      "province": "อ่างทอง",
      "district": "วิเศษชัยชาญ",
      "lat": 14.553573,
      "lon": 100.316765,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.86535432381292,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานป่าโมก",
      "station_code": "HDA009",
      "province": "อ่างทอง",
      "district": "ป่าโมก",
      "lat": 14.498074,
      "lon": 100.44962,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.758642782654789,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานน้ำลพบุรี บ้านโพธิ์เก้าต้น",
      "station_code": "HDA010",
      "province": "ลพบุรี",
      "district": "เมืองลพบุรี",
      "lat": 14.794374,
      "lon": 100.60633,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 33.9375086711988,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานคลองส่งน้ำชลประทาน บ้านสร่างโศก",
      "station_code": "HDA011",
      "province": "สระบุรี",
      "district": "บ้านหมอ",
      "lat": 14.650794,
      "lon": 100.742775,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.932480429893243,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานแมน้ำปาสัก บ้านนาโฉง",
      "station_code": "HDA012",
      "province": "สระบุรี",
      "district": "เมืองสระบุรี",
      "lat": 14.546983,
      "lon": 100.88976,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.387270610268398,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": " สะพานข้ามคลองโคน",
      "station_code": "PTTEP1",
      "province": "สมุทรสงคราม",
      "district": "เมืองสมุทรสงคราม",
      "lat": 13.3319,
      "lon": 99.96896,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.11919849605185,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ที่ทำการเขตห้ามล่าสัตว์ป่าแก่งคอย",
      "station_code": "MOU427",
      "province": "สระบุรี",
      "district": "แก่งคอย",
      "lat": 14.5439,
      "lon": 101.0983,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.221869640809718,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "สะพานน้ำลำตะคอง",
      "station_code": "MOU246",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.550208,
      "lon": 101.459465,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.271067024949225,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "สถานีวิจัยต้นน้ำชายฝั่งทะเลตะวันออก",
      "station_code": "MOU375",
      "province": "ระยอง",
      "district": "เมืองระยอง",
      "lat": 12.697516,
      "lon": 101.404884,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 6.455301106484008,
      "nearest_estate": "นิคมอุตสาหกรรมหลักชัยเมืองยาง",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์อุทยานแห่งชาติที่ นสล. 1 (ซับปลากั้ง)",
      "station_code": "MOU411",
      "province": "สระบุรี",
      "district": "วิหารแดง",
      "lat": 14.412701,
      "lon": 100.97773,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 8.505517398800027,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "สะพานเจริญราษฎร์รังสรรค์",
      "station_code": "MOU463",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.067594,
      "lon": 101.75532,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.53868284110217,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยจัดการต้นน้ำและพัฒนาชุมชนในพื้นที่ป่าอนุรักษ์คลองยาง",
      "station_code": "MOU465",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.324904,
      "lon": 101.84176,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.6302054783819,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "สถานีวิจัยต้นน้ำมูล",
      "station_code": "MOU258",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.527594,
      "lon": 101.33372,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.66529735667747,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยจัดการต้นน้ำและพัฒนาชุมชนในพื้นที่ป่าอนุรักษ์ลำตะคอง",
      "station_code": "MOU263",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.735245,
      "lon": 101.3785,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 41.696235786638894,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "สะพานคลองลำพญาธาร",
      "station_code": "MOU460",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.26568,
      "lon": 101.89133,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 33.930789681787886,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "สะพานคลองวังตะไคร้",
      "station_code": "MOU462",
      "province": "นครนายก",
      "district": "เมืองนครนายก",
      "lat": 14.321305,
      "lon": 101.30604,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.95471174698642,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "ที่ทำการเขตรักษาพันธุ์สัตว์ป่าเขาเขียว-เขาชมภู่",
      "station_code": "MOU482",
      "province": "ชลบุรี",
      "district": "ศรีราชา",
      "lat": 13.240835,
      "lon": 101.04208,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.585106331078295,
      "nearest_estate": "นิคมอุตสาหกรรมปิ่นทอง (โครงการ 2)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "แม่น้ำปิงที่ อ.จอมทอง",
      "station_code": "BBU01",
      "province": "เชียงใหม่",
      "district": "ดอยหล่อ",
      "lat": 18.435266,
      "lon": 98.740107,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.409006009977226,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "กฟผ."
    },
    {
      "kind": "rainfall",
      "station": "บ้านต้นแหนน้อย",
      "station_code": "STN2170",
      "province": "เชียงใหม่",
      "district": "สันป่าตอง",
      "lat": 18.547291,
      "lon": 98.862174,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 10:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.433888566535728,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านห้วยโป่ง",
      "station_code": "STN2171",
      "province": "เชียงใหม่",
      "district": "แม่วาง",
      "lat": 18.658259,
      "lon": 98.661228,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.11277293382128,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหัวเสือ",
      "station_code": "STN2172",
      "province": "เชียงใหม่",
      "district": "จอมทอง",
      "lat": 18.453265,
      "lon": 98.640097,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.02413326233396,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านอ่างกาน้อย (สบหาด)",
      "station_code": "STN2175",
      "province": "เชียงใหม่",
      "district": "จอมทอง",
      "lat": 18.541897,
      "lon": 98.593349,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.26669642873633,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านแม่ลอบ",
      "station_code": "STN2177",
      "province": "ลำพูน",
      "district": "บ้านโฮ่ง",
      "lat": 18.241493,
      "lon": 98.864337,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.355302450614886,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านถนนโค้ง",
      "station_code": "STN2196",
      "province": "สระบุรี",
      "district": "แก่งคอย",
      "lat": 14.743917,
      "lon": 101.039334,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.68105996458992,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "ชุมชนหนองสาหร่าย (สะพานขาว)",
      "station_code": "STN2201",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.717627,
      "lon": 101.430923,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.64241403638004,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหาดใหญ่",
      "station_code": "STN2204",
      "province": "ระยอง",
      "district": "เมืองระยอง",
      "lat": 12.797868,
      "lon": 101.4683,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.954084799469323,
      "nearest_estate": "นิคมอุตสาหกรรมหลักชัยเมืองยาง",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "ชุมชนวังปาตอง",
      "station_code": "STN2205",
      "province": "สระแก้ว",
      "district": "อรัญประเทศ",
      "lat": 13.682056,
      "lon": 102.504417,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.146651614165659,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านท่าเชียด",
      "station_code": "STN2210",
      "province": "พัทลุง",
      "district": "ตะโหมด",
      "lat": 7.263168,
      "lon": 100.08232,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 41.72229243790302,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "ชุมชนวัดเกาะ",
      "station_code": "STN2212",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.974349,
      "lon": 100.397919,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 5.649145159681108,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านควนจง",
      "station_code": "STN2213",
      "province": "สงขลา",
      "district": "นาหม่อม",
      "lat": 6.968613,
      "lon": 100.51886,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.099733015190356,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านยางงาม (บ้านทุ่งปราบ)",
      "station_code": "STN2214",
      "province": "สงขลา",
      "district": "ควนเนียง",
      "lat": 7.160262,
      "lon": 100.376721,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.00462535610129,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ทน."
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์ป่าหัวทุ่ง",
      "station_code": "MOU259",
      "province": "ลำปาง",
      "district": "ห้างฉัตร",
      "lat": 18.30243,
      "lon": 99.229454,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 37.604002556626014,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์ป่าแม่ทา",
      "station_code": "MOU260",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.43999,
      "lon": 99.14778,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.062517576185186,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยจัดการต้นน้ำและพัฒนาชุมชนในพื้นที่ป่าอนุรักษ์แม่ลาย – แม่ออน",
      "station_code": "MOU274",
      "province": "เชียงใหม่",
      "district": "แม่ออน",
      "lat": 18.867105,
      "lon": 99.31434,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 41.47203362888489,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยจัดการต้นน้ำและพัฒนาชุมชนในพื้นที่ป่าอนุรักษ์แม่ทา",
      "station_code": "MOU276",
      "province": "เชียงใหม่",
      "district": "แม่ออน",
      "lat": 18.6771,
      "lon": 99.2937,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 27.882094431002088,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "สะพานน้ำแม่ขาน",
      "station_code": "MOU293",
      "province": "เชียงใหม่",
      "district": "สะเมิง",
      "lat": 18.7955,
      "lon": 98.7307,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 38.79867579046488,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "สะพานน้ำแม่กลาง",
      "station_code": "MOU294",
      "province": "เชียงใหม่",
      "district": "จอมทอง",
      "lat": 18.507551,
      "lon": 98.66203,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.927600919337834,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยงานวิจัยการจัดการลุ่มน้ำศูนย์ศึกษาการพัฒนาห้วยฮ่องไคร้ อันเนื่องมาจากพระราชดำริ",
      "station_code": "MOU314",
      "province": "เชียงใหม่",
      "district": "ดอยสะเก็ด",
      "lat": 18.883398,
      "lon": 99.22465,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.987083635646336,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "สะพานพัฒนามิตรภาพแม่น้ำตุ๋ย",
      "station_code": "MOU325",
      "province": "ลำปาง",
      "district": "เมืองลำปาง",
      "lat": 18.474373,
      "lon": 99.46628,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.30543843174566,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์ป่าแม่เหล็ก",
      "station_code": "MOU333",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.312527,
      "lon": 98.978264,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 31.833813912894552,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์ป่าดอยอีหุ้ย",
      "station_code": "MOU334",
      "province": "ลำพูน",
      "district": "ทุ่งหัวช้าง",
      "lat": 18.153486,
      "lon": 98.9833,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.16459754740818,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยจัดการต้นน้ำและพัฒนาชุมชนในพื้นที่ป่าอนุรักษ์แม่นึง",
      "station_code": "MOU363",
      "province": "ลำปาง",
      "district": "เมืองปาน",
      "lat": 18.571398,
      "lon": 99.43958,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 41.6626087034943,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยจัดการต้นน้ำและพัฒนาชุมชนในพื้นที่ป่าอนุรักษ์แม่เลียง ",
      "station_code": "MOU308",
      "province": "ลำปาง",
      "district": "เสริมงาม",
      "lat": 18.169743,
      "lon": 99.18275,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.129143527401745,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "ที่ทำการเขตรักษาพันธุ์สัตว์ป่าดอยผาเมือง",
      "station_code": "MOU313",
      "province": "ลำปาง",
      "district": "ห้างฉัตร",
      "lat": 18.36925,
      "lon": 99.23496,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 31.84323641894764,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "อ่างเก็บน้ำโฮ่งฮ่างอันเนื่องมาจากพระราขดำริ",
      "station_code": "RES010",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.56854,
      "lon": 99.24858,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.6247820990615,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อ่างเก็บน้ำห้วยแม่ป่าข่า",
      "station_code": "RES011",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.5359,
      "lon": 99.28488,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.049791706867936,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อ่างเก็บน้ำห้วยลากไม้ตอนบน",
      "station_code": "RES013",
      "province": "ลำพูน",
      "district": "ป่าซาง",
      "lat": 18.39674,
      "lon": 98.8642,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 28.865798450815927,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อ่างเก็บน้ำห้วยโป่ง",
      "station_code": "RES015",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.34001,
      "lon": 98.93681,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.224238503714474,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อ่างเก็บน้ำห้วยยางเงาะ",
      "station_code": "RES060",
      "province": "หนองบัวลำภู",
      "district": "เมืองหนองบัวลำภู",
      "lat": 17.22575,
      "lon": 102.51817,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 38.71187816567904,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์อุทยานแห่งชาติที่ ทจ.1 (ห้วยต้นห้าง)",
      "station_code": "MOU453",
      "province": "ราชบุรี",
      "district": "ปากท่อ",
      "lat": 13.4169,
      "lon": 99.555,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.22265938238649,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์อุทยานแห่งชาติที่ ปด.8 (พระปรง)",
      "station_code": "MOU466",
      "province": "สระแก้ว",
      "district": "วัฒนานคร",
      "lat": 14.00969,
      "lon": 102.4258,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.68883060174405,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "ที่ทำการอุทยานแห่งชาติตาพระยา",
      "station_code": "MOU470",
      "province": "สระแก้ว",
      "district": "ตาพระยา",
      "lat": 14.13271,
      "lon": 102.66787,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.07201240323685,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "องค์การบริหารส่วนตำบลบางลาย หมู่ที่ 3",
      "station_code": "FT03",
      "province": "พิจิตร",
      "district": "บึงนาราง",
      "lat": 16.19118,
      "lon": 100.23879,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:50",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.781185552109186,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ปภ."
    },
    {
      "kind": "rainfall",
      "station": "คลองลาดพร้าว วัดบางบัว",
      "station_code": "BKK021",
      "province": "กรุงเทพมหานคร",
      "district": "บางเขน",
      "lat": 13.85402,
      "lon": 100.58746,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.837600556856398,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองแสนแสบ บางกะปิ",
      "station_code": "BKK008",
      "province": "กรุงเทพมหานคร",
      "district": "บางกะปิ",
      "lat": 13.76131,
      "lon": 100.61601,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.689352461252378,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองลำปลาทิว ลาดกระบัง",
      "station_code": "BKK009",
      "province": "กรุงเทพมหานคร",
      "district": "ลาดกระบัง",
      "lat": 13.7407,
      "lon": 100.79468,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 2.0362140416044405,
      "nearest_estate": "นิคมอุตสาหกรรมลาดกระบัง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานกรุงเทพ",
      "station_code": "CPY015",
      "province": "กรุงเทพมหานคร",
      "district": "ธนบุรี",
      "lat": 13.700301,
      "lon": 100.49277,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.631190161803122,
      "nearest_estate": "นิคมอุตสาหกรรมแพรกษา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองมหาสวัสดิ บางกรวย-สวนผัก",
      "station_code": "BKK003",
      "province": "กรุงเทพมหานคร",
      "district": "ตลิ่งชัน",
      "lat": 13.79965,
      "lon": 100.43863,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 28.741410424380156,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองลาดพร้าว ปากคลอง2สายใต้",
      "station_code": "BKK020",
      "province": "กรุงเทพมหานคร",
      "district": "ลาดพร้าว",
      "lat": 13.93183,
      "lon": 100.63952,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.87492828233833,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองภาษีเจริญ เพชรเกษม69",
      "station_code": "BKK005",
      "province": "กรุงเทพมหานคร",
      "district": "บางแค",
      "lat": 13.69158,
      "lon": 100.38127,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.633474059900415,
      "nearest_estate": "นิคมอุตสาหกรรมสินสาคร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองจระเข้ใหญ่ บางเสาธง (วัดศรีวารีน้อย)",
      "station_code": "BKK017",
      "province": "สมุทรปราการ",
      "district": "บางเสาธง",
      "lat": 13.66949,
      "lon": 100.80058,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 9.945006421763477,
      "nearest_estate": "นิคมอุตสาหกรรมลาดกระบัง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองอ้อมนนท์ บางใหญ่ (ถนนบางกรวย-ไทรน้อย)",
      "station_code": "BKK007",
      "province": "นนทบุรี",
      "district": "บางใหญ่",
      "lat": 13.87089,
      "lon": 100.43626,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.93130739016791,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองพระพิมล (ไทรน้อย)",
      "station_code": "BKK018",
      "province": "นนทบุรี",
      "district": "ไทรน้อย",
      "lat": 13.97396,
      "lon": 100.31901,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 39.08855794765454,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.ราษฎร์นิยม",
      "station_code": "BKNH",
      "province": "นนทบุรี",
      "district": "ไทรน้อย",
      "lat": 14.10388,
      "lon": 100.32209,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 31.076556482399493,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานนวลฉวี",
      "station_code": "CPY014",
      "province": "นนทบุรี",
      "district": "ปากเกร็ด",
      "lat": 13.94749,
      "lon": 100.53507,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.300920472922257,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองเปรมประชากร หลักหก",
      "station_code": "BKK002",
      "province": "ปทุมธานี",
      "district": "เมืองปทุมธานี",
      "lat": 13.96562,
      "lon": 100.60262,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.095038483394372,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "รร.วัดอู่ข้าว",
      "station_code": "RSK7",
      "province": "ปทุมธานี",
      "district": "คลองหลวง",
      "lat": 14.19111,
      "lon": 100.75421,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.710907497810883,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านหว้า",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองระพีพัฒน์แยกตก",
      "station_code": "CAN001",
      "province": "ปทุมธานี",
      "district": "คลองหลวง",
      "lat": 14.20612,
      "lon": 100.74476,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.195758700698022,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านหว้า",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ท้ายไซฟอน ปตร.พระธรรมราชา",
      "station_code": "FROC02",
      "province": "ปทุมธานี",
      "district": "ธัญบุรี",
      "lat": 14.076805,
      "lon": 100.89407,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.43932753559925,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านน้อยสว่าง",
      "station_code": "LK13",
      "province": "ปทุมธานี",
      "district": "หนองเสือ",
      "lat": 14.1652,
      "lon": 100.77855,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.28296324638516,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านหว้า",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองระพีพัฒน์แยกใต้ หนองเสือ",
      "station_code": "BKK013",
      "province": "ปทุมธานี",
      "district": "หนองเสือ",
      "lat": 14.2206,
      "lon": 100.89168,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.479318846322684,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองหกวา ลำลูกกา คลอง8",
      "station_code": "BKK015",
      "province": "ปทุมธานี",
      "district": "ลำลูกกา",
      "lat": 13.9416,
      "lon": 100.77499,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 17.087742962577927,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "พระนครศรีอยุธยา",
      "station_code": "CPY011",
      "province": "พระนครศรีอยุธยา",
      "district": "พระนครศรีอยุธยา",
      "lat": 14.36913,
      "lon": 100.52861,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.195312328999318,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ท่าเรือ",
      "station_code": "PAS008",
      "province": "พระนครศรีอยุธยา",
      "district": "ท่าเรือ",
      "lat": 14.56014,
      "lon": 100.71987,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.510084795335397,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "นครหลวง",
      "station_code": "PAS009",
      "province": "พระนครศรีอยุธยา",
      "district": "นครหลวง",
      "lat": 14.40269,
      "lon": 100.5864,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 9.687099448793155,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองบางบาล",
      "station_code": "CPY010",
      "province": "พระนครศรีอยุธยา",
      "district": "บางบาล",
      "lat": 14.42303,
      "lon": 100.48186,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.306312776039722,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองบางหลวง",
      "station_code": "CPY009",
      "province": "พระนครศรีอยุธยา",
      "district": "บางบาล",
      "lat": 14.4158,
      "lon": 100.44071,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.586439945291232,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บางปะอิน",
      "station_code": "CPY012",
      "province": "พระนครศรีอยุธยา",
      "district": "บางปะอิน",
      "lat": 14.30455,
      "lon": 100.56645,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.998524231584936,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านหว้า",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บางปะหัน",
      "station_code": "LBI001",
      "province": "พระนครศรีอยุธยา",
      "district": "บางปะหัน",
      "lat": 14.42731,
      "lon": 100.55605,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 8.11290468175869,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ที่ทำการกำนันตำบลลาดชิด",
      "station_code": "PKH1",
      "province": "พระนครศรีอยุธยา",
      "district": "ผักไห่",
      "lat": 14.44142,
      "lon": 100.35564,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.392967489256403,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองพระยาบรรลือ",
      "station_code": "CPY016",
      "province": "พระนครศรีอยุธยา",
      "district": "ลาดบัวหลวง",
      "lat": 14.16476,
      "lon": 100.30725,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.819479632166193,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เสนา",
      "station_code": "CPY017",
      "province": "พระนครศรีอยุธยา",
      "district": "เสนา",
      "lat": 14.31976,
      "lon": 100.37952,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.846600860267063,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เมืองอ่างทอง",
      "station_code": "CPY008",
      "province": "อ่างทอง",
      "district": "เมืองอ่างทอง",
      "lat": 14.5765,
      "lon": 100.44852,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.573455402215103,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.บ้านพราน",
      "station_code": "SWH1",
      "province": "อ่างทอง",
      "district": "แสวงหา",
      "lat": 14.70217,
      "lon": 100.29819,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 39.81336861580222,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เมืองลพบุรี",
      "station_code": "LBI002",
      "province": "ลพบุรี",
      "district": "เมืองลพบุรี",
      "lat": 14.76049,
      "lon": 100.5996,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.153470420161305,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.หนองมะค่า",
      "station_code": "NMKH",
      "province": "ลพบุรี",
      "district": "โคกเจริญ",
      "lat": 15.4321,
      "lon": 100.9245,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.147470169810376,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "พรหมบุรี",
      "station_code": "CPY007",
      "province": "สิงห์บุรี",
      "district": "พรหมบุรี",
      "lat": 14.79091,
      "lon": 100.45184,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.93348365136987,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ทม.ทับกวาง",
      "station_code": "CMKK",
      "province": "สระบุรี",
      "district": "แก่งคอย",
      "lat": 14.60885,
      "lon": 101.07645,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.560304216545661,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองแม่น้ำใน",
      "station_code": "TB0004",
      "province": "สระบุรี",
      "district": "วิหารแดง",
      "lat": 14.30168,
      "lon": 100.94521,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.432445197289608,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.วังม่วง",
      "station_code": "WGYG",
      "province": "สระบุรี",
      "district": "วังม่วง",
      "lat": 14.84867,
      "lon": 101.14549,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 28.961853274234922,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "รพสต.บ่อวิน",
      "station_code": "SWNG",
      "province": "ชลบุรี",
      "district": "ศรีราชา",
      "lat": 13.05505,
      "lon": 101.09782,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 0.8374957992377094,
      "nearest_estate": "นิคมอุตสาหกรรมดับบลิวเอชเอ ชลบุรี 1",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.พลูตาหลวง",
      "station_code": "PLTL",
      "province": "ชลบุรี",
      "district": "สัตหีบ",
      "lat": 12.69861,
      "lon": 100.9762,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.209969273856109,
      "nearest_estate": "นิคมอุตสาหกรรมเอเชีย",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เมืองแกลง",
      "station_code": "RAY001",
      "province": "ระยอง",
      "district": "แกลง",
      "lat": 12.802991,
      "lon": 101.65024,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.688334160220514,
      "nearest_estate": "นิคมอุตสาหกรรมหลักชัยเมืองยาง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านค่าย",
      "station_code": "RAY004",
      "province": "ระยอง",
      "district": "บ้านค่าย",
      "lat": 12.706861,
      "lon": 101.300354,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.250183047104377,
      "nearest_estate": "นิคมอุตสาหกรรมซีพีจีซี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "หนองบัว",
      "station_code": "RAY002",
      "province": "ระยอง",
      "district": "บ้านค่าย",
      "lat": 12.849195,
      "lon": 101.301346,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 5.6523093721227236,
      "nearest_estate": "นิคมอุตสาหกรรมดับบลิวเอชเอ อีสเทิร์นซีบอร์ด 4",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.นายายอาม",
      "station_code": "MMNY",
      "province": "จันทบุรี",
      "district": "นายายอาม",
      "lat": 12.77083,
      "lon": 101.85303,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.337182080568624,
      "nearest_estate": "นิคมอุตสาหกรรมหลักชัยเมืองยาง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.บางขวัญ",
      "station_code": "BKWN",
      "province": "ฉะเชิงเทรา",
      "district": "เมืองฉะเชิงเทรา",
      "lat": 13.74984,
      "lon": 101.07751,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.535304371354172,
      "nearest_estate": "นิคมอุตสาหกรรมเอเซีย (สุวรรณภูมิ)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ปากคลองพระองค์เจ้าฯ (บางน้ำเปรี้ยว)",
      "station_code": "BKK016",
      "province": "ฉะเชิงเทรา",
      "district": "บางน้ำเปรี้ยว",
      "lat": 13.83819,
      "lon": 100.9666,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.69905378335247,
      "nearest_estate": "นิคมอุตสาหกรรมเอเซีย (สุวรรณภูมิ)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บางน้ำเปรี้ยว",
      "station_code": "BPK003",
      "province": "ฉะเชิงเทรา",
      "district": "บางน้ำเปรี้ยว",
      "lat": 13.87032,
      "lon": 101.14574,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.46042027634919,
      "nearest_estate": "นิคมอุตสาหกรรมเอเซีย (สุวรรณภูมิ)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.ดอนฉิมพลี",
      "station_code": "DKLG",
      "province": "ฉะเชิงเทรา",
      "district": "บางน้ำเปรี้ยว",
      "lat": 13.90535,
      "lon": 100.97028,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.480895715006135,
      "nearest_estate": "นิคมอุตสาหกรรมลาดกระบัง",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บางปะกง",
      "station_code": "BPK001",
      "province": "ฉะเชิงเทรา",
      "district": "บางปะกง",
      "lat": 13.54901,
      "lon": 101.00111,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 1.7752687912394733,
      "nearest_estate": "นิคมอุตสาหกรรมทีเอฟดี 1",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "พนมสารคาม",
      "station_code": "BPK004",
      "province": "ฉะเชิงเทรา",
      "district": "พนมสารคาม",
      "lat": 13.72662,
      "lon": 101.35298,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 12.70008602758719,
      "nearest_estate": "นิคมอุตสาหกรรมเกตเวย์ ซิตี้",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.หนองแหน",
      "station_code": "NGNG",
      "province": "ฉะเชิงเทรา",
      "district": "พนมสารคาม",
      "lat": 13.68338,
      "lon": 101.32512,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 7.652635856761577,
      "nearest_estate": "นิคมอุตสาหกรรมเกตเวย์ ซิตี้",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "รพสต.บ้านโคกอุดม",
      "station_code": "MKKB",
      "province": "ปราจีนบุรี",
      "district": "กบินทร์บุรี",
      "lat": 14.06948,
      "lon": 101.80991,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.968176524129444,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.วังท่าช้าง",
      "station_code": "WTCH",
      "province": "ปราจีนบุรี",
      "district": "กบินทร์บุรี",
      "lat": 13.75941,
      "lon": 101.88693,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.445528831027715,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "นาดี",
      "station_code": "PRC003",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.133605,
      "lon": 101.72767,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.92980239014854,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.บุพราหมณ์",
      "station_code": "TLAN",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.20791,
      "lon": 101.90556,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 27.657768692287558,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานโยธกา",
      "station_code": "NYK014",
      "province": "ปราจีนบุรี",
      "district": "บ้านสร้าง",
      "lat": 13.974951,
      "lon": 101.14307,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.04088797676839,
      "nearest_estate": "นิคมอุตสาหกรรมเอเซีย (สุวรรณภูมิ)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ประจันตคาม (KGT7A)",
      "station_code": "PRC004",
      "province": "ปราจีนบุรี",
      "district": "ประจันตคาม",
      "lat": 14.070941,
      "lon": 101.51893,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.337808011616087,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ทต.กรอกสมบูรณ์",
      "station_code": "RBPI",
      "province": "ปราจีนบุรี",
      "district": "ศรีมหาโพธิ",
      "lat": 13.77716,
      "lon": 101.65875,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.360027355574916,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.ศรีจุฬา",
      "station_code": "BSCL",
      "province": "นครนายก",
      "district": "เมืองนครนายก",
      "lat": 14.07064,
      "lon": 101.13746,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.22230027714344,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานเขานางบวช",
      "station_code": "NYK008",
      "province": "นครนายก",
      "district": "เมืองนครนายก",
      "lat": 14.245718,
      "lon": 101.27481,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 42.94713605347155,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.ศรีกะอาง",
      "station_code": "WRRS",
      "province": "นครนายก",
      "district": "บ้านนา",
      "lat": 14.27798,
      "lon": 101.12879,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 27.092634302063587,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.นาหินลาด",
      "station_code": "BHUN",
      "province": "นครนายก",
      "district": "ปากพลี",
      "lat": 14.20724,
      "lon": 101.35025,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.76029248076602,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานวังแก่ง",
      "station_code": "NYK001",
      "province": "นครนายก",
      "district": "บ้านนา",
      "lat": 14.364806,
      "lon": 101.09028,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.253111123603006,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "องครักษ์",
      "station_code": "NYK000",
      "province": "นครนายก",
      "district": "องครักษ์",
      "lat": 14.113633,
      "lon": 101.01952,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 32.80225767760791,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.โคคลาน",
      "station_code": "KOKN",
      "province": "สระแก้ว",
      "district": "ตาพระยา",
      "lat": 13.99106,
      "lon": 102.65064,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 31.46333033604034,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ทม.วังน้ำเย็น",
      "station_code": "TTWY",
      "province": "สระแก้ว",
      "district": "วังน้ำเย็น",
      "lat": 13.50019,
      "lon": 102.18437,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.11645205473142,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.ท่าเกวียน",
      "station_code": "TON004",
      "province": "สระแก้ว",
      "district": "วัฒนานคร",
      "lat": 13.68734,
      "lon": 102.28413,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.503418956657505,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "รพสต.ท่าข้าม",
      "station_code": "KOSB",
      "province": "สระแก้ว",
      "district": "อรัญประเทศ",
      "lat": 13.62763,
      "lon": 102.57487,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.925507314908446,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองพรหมโหด",
      "station_code": "SKE003",
      "province": "สระแก้ว",
      "district": "อรัญประเทศ",
      "lat": 13.705864,
      "lon": 102.48168,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 8.131766068445735,
      "nearest_estate": "นิคมอุตสาหกรรมสระแก้ว",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.ขนงพระ",
      "station_code": "TLPC",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.60689,
      "lon": 101.45632,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.26659989385583,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.วังน้ำเขียว",
      "station_code": "WNKH",
      "province": "นครราชสีมา",
      "district": "วังน้ำเขียว",
      "lat": 14.37476,
      "lon": 101.86537,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.02662947022679,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.ปางกู่",
      "station_code": "SOKL",
      "province": "หนองบัวลำภู",
      "district": "โนนสัง",
      "lat": 17.01999,
      "lon": 102.59124,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.37359449364129,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เทศบาลนครอุดรธานี",
      "station_code": "KUDN",
      "province": "อุดรธานี",
      "district": "เมืองอุดรธานี",
      "lat": 17.41293,
      "lon": 102.78866,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.369207077956524,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เมืองอุดรธานี",
      "station_code": "KON004",
      "province": "อุดรธานี",
      "district": "เมืองอุดรธานี",
      "lat": 17.482368,
      "lon": 102.79713,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.725608707789945,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.กุมภวาปี",
      "station_code": "BDMG",
      "province": "อุดรธานี",
      "district": "กุมภวาปี",
      "lat": 17.07686,
      "lon": 103.02154,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.466774895498872,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ทต.ช้างเผือก",
      "station_code": "TAPE",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.8101,
      "lon": 98.96992,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.197406162559915,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "แม่หาด",
      "station_code": "VLGE25",
      "province": "เชียงใหม่",
      "district": "จอมทอง",
      "lat": 18.46006,
      "lon": 98.65094,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.68344096468531,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ทต.ดอยสะเก็ด",
      "station_code": "DSKT",
      "province": "เชียงใหม่",
      "district": "ดอยสะเก็ด",
      "lat": 18.86477,
      "lon": 99.13227,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.878858104936317,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ป่าสักงาม",
      "station_code": "VLGE04",
      "province": "เชียงใหม่",
      "district": "ดอยสะเก็ด",
      "lat": 18.9926,
      "lon": 99.12811,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.46776780508681,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานโยธาอำนวยพัฒนา",
      "station_code": "TB0006",
      "province": "เชียงใหม่",
      "district": "สันป่าตอง",
      "lat": 18.57391,
      "lon": 98.86222,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.71260178716996,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "รร.อนุบาล ทต.สันกำแพง",
      "station_code": "SKPG",
      "province": "เชียงใหม่",
      "district": "สันกำแพง",
      "lat": 18.75289,
      "lon": 99.12771,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.28974776627312,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ทต.สันนาเม็ง",
      "station_code": "SNSI",
      "province": "เชียงใหม่",
      "district": "สันทราย",
      "lat": 18.83802,
      "lon": 99.05691,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.320357859744572,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สันทราย",
      "station_code": "CHM001",
      "province": "เชียงใหม่",
      "district": "สันทราย",
      "lat": 19.00979,
      "lon": 98.95975,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.06728169191569,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ที่ว่าการอำเภอแม่วาง",
      "station_code": "TB0007",
      "province": "เชียงใหม่",
      "district": "แม่วาง",
      "lat": 18.61261,
      "lon": 98.77524,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 27.638225132016643,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สวนสาธารณะกู่ช้าง ทต.ลำพูน",
      "station_code": "LMPN",
      "province": "ลำพูน",
      "district": "เมืองลำพูน",
      "lat": 18.58646,
      "lon": 99.01955,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 2.547808122729683,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ทต.ป่าซาง",
      "station_code": "PASG",
      "province": "ลำพูน",
      "district": "ป่าซาง",
      "lat": 18.51816,
      "lon": 98.93948,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.798881544360018,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ชุมชนแม่ตาลน้อย",
      "station_code": "VLGE28",
      "province": "ลำปาง",
      "district": "ห้างฉัตร",
      "lat": 18.41521,
      "lon": 99.26469,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.374606073549067,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานเดชาติวงศ์",
      "station_code": "CPY001",
      "province": "นครสวรรค์",
      "district": "เมืองนครสวรรค์",
      "lat": 15.68849,
      "lon": 100.12381,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.28308700895721,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ชุมแสง",
      "station_code": "NAN008",
      "province": "นครสวรรค์",
      "district": "ชุมแสง",
      "lat": 15.86923,
      "lon": 100.26481,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 41.6003120453232,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ทต.หนองบัว",
      "station_code": "NGBA",
      "province": "นครสวรรค์",
      "district": "หนองบัว",
      "lat": 15.87077,
      "lon": 100.59734,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.160641045515042,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.ตาคลี",
      "station_code": "TAKI",
      "province": "นครสวรรค์",
      "district": "ตาคลี",
      "lat": 15.29119,
      "lon": 100.38288,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.6697105917741,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ทต.ท่าตะโก",
      "station_code": "TTKO",
      "province": "นครสวรรค์",
      "district": "ท่าตะโก",
      "lat": 15.63248,
      "lon": 100.47483,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.797913859926771,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ทต.ไพศาลี",
      "station_code": "PSLI",
      "province": "นครสวรรค์",
      "district": "ไพศาลี",
      "lat": 15.60012,
      "lon": 100.6572,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 9.970221220850517,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.เขาทอง",
      "station_code": "BKDN",
      "province": "นครสวรรค์",
      "district": "พยุหะคีรี",
      "lat": 15.5707,
      "lon": 100.18319,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.77788461109181,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.ตากฟ้า",
      "station_code": "TKFA",
      "province": "นครสวรรค์",
      "district": "ตากฟ้า",
      "lat": 15.2965,
      "lon": 100.50282,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.65802972934656,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ทต.ทุ่งทราย",
      "station_code": "STWN",
      "province": "กำแพงเพชร",
      "district": "ทรายทองวัฒนา",
      "lat": 16.29505,
      "lon": 99.80898,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.81373867868995,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ทต.บ้านโตนด",
      "station_code": "KRMT",
      "province": "สุโขทัย",
      "district": "คีรีมาศ",
      "lat": 16.83377,
      "lon": 99.80269,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.74965940394183,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "โครงการชลประทานพิษณุโลก",
      "station_code": "WCTK",
      "province": "พิษณุโลก",
      "district": "เมืองพิษณุโลก",
      "lat": 16.81502,
      "lon": 100.25992,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.152293848641293,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เมืองพิษณุโลก",
      "station_code": "NAN012",
      "province": "พิษณุโลก",
      "district": "เมืองพิษณุโลก",
      "lat": 16.86469,
      "lon": 100.24476,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 33.75107369201308,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บางระกำ",
      "station_code": "YOM008",
      "province": "พิษณุโลก",
      "district": "บางระกำ",
      "lat": 16.70818,
      "lon": 100.17179,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.967810300867315,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บางกระทุ่ม",
      "station_code": "NAN006",
      "province": "พิษณุโลก",
      "district": "บางกระทุ่ม",
      "lat": 16.58046,
      "lon": 100.23858,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 9.569436005387221,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "สะพานนครป่าหมากร่วมใจ",
      "station_code": "VLGE12",
      "province": "พิษณุโลก",
      "district": "บางกระทุ่ม",
      "lat": 16.60887,
      "lon": 100.36977,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.82531823296878,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.พรหมพิราม",
      "station_code": "PPRM",
      "province": "พิษณุโลก",
      "district": "พรหมพิราม",
      "lat": 17.02166,
      "lon": 100.19216,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.83875240754259,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.วัดโบสถ์",
      "station_code": "WTBT",
      "province": "พิษณุโลก",
      "district": "วัดโบสถ์",
      "lat": 16.95813,
      "lon": 100.33734,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.05130379751956,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "วังทอง",
      "station_code": "NAN013",
      "province": "พิษณุโลก",
      "district": "วังทอง",
      "lat": 16.8222,
      "lon": 100.43159,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.73752831943657,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บ่อบำบัด ทม.พิจิตร",
      "station_code": "WTLG",
      "province": "พิจิตร",
      "district": "เมืองพิจิตร",
      "lat": 16.43317,
      "lon": 100.33195,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.112979181278362,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.วังทรายพูน",
      "station_code": "WSPN",
      "province": "พิจิตร",
      "district": "วังทรายพูน",
      "lat": 16.40616,
      "lon": 100.53869,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.61576896150359,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ตะพานหิน",
      "station_code": "NAN007",
      "province": "พิจิตร",
      "district": "ตะพานหิน",
      "lat": 16.27034,
      "lon": 100.41396,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.15118819719544,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เทศบาลตำบลหอไกร",
      "station_code": "BMNK",
      "province": "พิจิตร",
      "district": "บางมูลนาก",
      "lat": 16.04947,
      "lon": 100.37354,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.34579668119612,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.วังงิ้ว",
      "station_code": "SYTL",
      "province": "พิจิตร",
      "district": "ดงเจริญ",
      "lat": 16.01561,
      "lon": 100.73281,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.30160634817812,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.บึงสามพัน",
      "station_code": "BSMP",
      "province": "เพชรบูรณ์",
      "district": "บึงสามพัน",
      "lat": 15.77805,
      "lon": 101.02094,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.89260098235917,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านโป่ง",
      "station_code": "RAJ002",
      "province": "ราชบุรี",
      "district": "บ้านโป่ง",
      "lat": 13.81866,
      "lon": 99.86508,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.232421477602117,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "โพธาราม",
      "station_code": "RAJ001",
      "province": "ราชบุรี",
      "district": "โพธาราม",
      "lat": 13.63308,
      "lon": 99.8164,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 3.6632876362743403,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "บ้านหนองตาจอน",
      "station_code": "VLGE30",
      "province": "ราชบุรี",
      "district": "ปากท่อ",
      "lat": 13.43388,
      "lon": 99.67017,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.82680048251451,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "อบต.ดอนชะเอม",
      "station_code": "DNCM",
      "province": "กาญจนบุรี",
      "district": "ท่ามะกา",
      "lat": 13.96196,
      "lon": 99.80394,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.4425024286866,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ที่ทำการอุทยานแห่งชาติแม่ตะไคร้ ",
      "station_code": "DNP077",
      "province": "เชียงใหม่",
      "district": "ดอยสะเก็ด",
      "lat": 18.96566,
      "lon": 99.2407,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.75334189255487,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์อุทยานแห่งชาติที่ มค.3 (แม่กวง)",
      "station_code": "DNP078",
      "province": "เชียงใหม่",
      "district": "ดอยสะเก็ด",
      "lat": 18.95247,
      "lon": 99.13795,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.381114432933025,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "ลานกางเต็นท์ดอยปุย อุทยานแห่งชาติดอยสุเทพ-ปุย",
      "station_code": "DNP079",
      "province": "เชียงใหม่",
      "district": "เมืองเชียงใหม่",
      "lat": 18.82574,
      "lon": 98.89448,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 29.065979758135356,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "หน่วยพิทักษ์อุทยานแห่งชาติที่ ขต.5 (แม่ไพร)",
      "station_code": "DNP081",
      "province": "ลำปาง",
      "district": "ห้างฉัตร",
      "lat": 18.42716,
      "lon": 99.35545,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 37.515074180699685,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "พพภ"
    },
    {
      "kind": "rainfall",
      "station": "สะพานบ้านคันแม่น้ำบน",
      "station_code": "SKT004",
      "province": "สุโขทัย",
      "district": "คีรีมาศ",
      "lat": 16.81476,
      "lon": 99.80374,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.3918896494035,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองดาน",
      "station_code": "UDN001",
      "province": "อุดรธานี",
      "district": "หนองหาน",
      "lat": 17.38925,
      "lon": 103.08734,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.660308412072265,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "เขื่อนพระรามหก",
      "station_code": "T.RamaVIDam",
      "province": "พระนครศรีอยุธยา",
      "district": "ท่าเรือ",
      "lat": 14.557742,
      "lon": 100.761168,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 16:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.365211116977594,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "ชป."
    },
    {
      "kind": "rainfall",
      "station": "อุทยานเฉลิมพระเกียรติพระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร",
      "station_code": "KRP901",
      "province": "กรุงเทพมหานคร",
      "district": "ดุสิต",
      "lat": 13.76138,
      "lon": 100.52066,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.435200528780566,
      "nearest_estate": "นิคมอุตสาหกรรมบางชัน",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองหวะ วัดนาหม่อม",
      "station_code": "HDY001",
      "province": "สงขลา",
      "district": "นาหม่อม",
      "lat": 6.96051,
      "lon": 100.55069,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.726615671439497,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลองหวะ (สะพานแม็คโค)",
      "station_code": "HDY003",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.98642,
      "lon": 100.48182,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.683538588783914,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "แก้มลิงคลองเรียน",
      "station_code": "HDY004",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.995633,
      "lon": 100.51233,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.891893403807423,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ปตร.คลองเรียน (ช้อนทอง)",
      "station_code": "HDY005",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.995416,
      "lon": 100.5013,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.681282131275738,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ต้นคลอง ร. 5 ",
      "station_code": "HDY006",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 7.029,
      "lon": 100.4915,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.715837481067213,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "คลอง ร. 1 ขนส่ง 2 (ตลาดเกษตร)",
      "station_code": "HDY007",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.998513,
      "lon": 100.44635,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 9.612778936452026,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "rainfall",
      "station": "ท้ายปตร.บางหยี",
      "station_code": "HDY009",
      "province": "สงขลา",
      "district": "ควนเนียง",
      "lat": 7.133623,
      "lon": 100.43394,
      "rainfall_mm": 0.0,
      "value_text": "0 มม.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.162917520878327,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านแม่แต",
      "station_code": "P.67",
      "province": "เชียงใหม่",
      "district": "แม่ริม",
      "lat": 19.00982,
      "lon": 98.95963,
      "waterlevel_msl": 314.95,
      "storage_percent": 29.81,
      "bankfull_msl": null,
      "value_text": "314.95 ม.รทก.",
      "observed_at": "2026-12-31 12:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.07280342162833,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานห้วยแม่ตาช้าง",
      "station_code": "MOU010",
      "province": "เชียงใหม่",
      "district": "หางดง",
      "lat": 18.771976,
      "lon": 98.862595,
      "waterlevel_msl": 379.5,
      "storage_percent": 29.75,
      "bankfull_msl": null,
      "value_text": "379.5 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 26.3732617114831,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "waterlevel",
      "station": "บ้านป่า",
      "station_code": "S.9",
      "province": "สระบุรี",
      "district": "แก่งคอย",
      "lat": 14.62918,
      "lon": 101.01444,
      "waterlevel_msl": 9.44,
      "storage_percent": 29.56,
      "bankfull_msl": null,
      "value_text": "9.44 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 0.84761243129202,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านปันจอร์",
      "station_code": "X.279",
      "province": "สตูล",
      "district": "ควนโดน",
      "lat": 6.77741,
      "lon": 100.07149,
      "waterlevel_msl": 19.35,
      "storage_percent": 29.36,
      "bankfull_msl": null,
      "value_text": "19.35 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.888929497048785,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านโป่ง",
      "station_code": "RAJ002",
      "province": "ราชบุรี",
      "district": "บ้านโป่ง",
      "lat": 13.81866,
      "lon": 99.86508,
      "waterlevel_msl": 2.86,
      "storage_percent": 28.98,
      "bankfull_msl": null,
      "value_text": "2.86 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.232421477602117,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านท่าไฮ",
      "station_code": "E.65",
      "province": "กาฬสินธุ์",
      "district": "ท่าคันโท",
      "lat": 16.95174,
      "lon": 103.168053,
      "waterlevel_msl": 161.68,
      "storage_percent": 28.71,
      "bankfull_msl": null,
      "value_text": "161.68 ม.รทก.",
      "observed_at": "2026-12-31 06:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.86838939842491,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานอาคารเซรุ่ม",
      "station_code": "M.89",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.69785,
      "lon": 101.41515,
      "waterlevel_msl": 292.84,
      "storage_percent": 28.53,
      "bankfull_msl": null,
      "value_text": "292.84 ม.รทก.",
      "observed_at": "2026-12-29 23:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 44.537531448559136,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองผันน้ำยม-น่าน4",
      "station_code": "DIV004",
      "province": "พิษณุโลก",
      "district": "เมืองพิษณุโลก",
      "lat": 16.67167,
      "lon": 100.24581,
      "waterlevel_msl": 36.9,
      "storage_percent": 28.25,
      "bankfull_msl": null,
      "value_text": "36.9 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.872698547385934,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านเขาวังไทร",
      "station_code": "Z.11",
      "province": "ระยอง",
      "district": "แกลง",
      "lat": 12.85775,
      "lon": 101.61572,
      "waterlevel_msl": 4.67,
      "storage_percent": 28.16,
      "bankfull_msl": null,
      "value_text": "4.67 ม.รทก.",
      "observed_at": "2026-12-31 06:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.592646274135905,
      "nearest_estate": "นิคมอุตสาหกรรมหลักชัยเมืองยาง",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านกลาง",
      "station_code": "P.71A",
      "province": "เชียงใหม่",
      "district": "สันป่าตอง",
      "lat": 18.541296,
      "lon": 98.861031,
      "waterlevel_msl": 284.49,
      "storage_percent": 28.03,
      "bankfull_msl": null,
      "value_text": "284.49 ม.รทก.",
      "observed_at": "2026-12-31 12:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 19.766421712814978,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ควนกาหลง",
      "station_code": "STU004",
      "province": "สตูล",
      "district": "ควนกาหลง",
      "lat": 6.928349,
      "lon": 99.936035,
      "waterlevel_msl": 21.41,
      "storage_percent": 27.76,
      "bankfull_msl": null,
      "value_text": "21.41 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 47.6096254577221,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านเขานางบวช",
      "station_code": "Ny.1B",
      "province": "นครนายก",
      "district": "เมืองนครนายก",
      "lat": 14.24582,
      "lon": 101.27425,
      "waterlevel_msl": 4.11,
      "storage_percent": 27.69,
      "bankfull_msl": null,
      "value_text": "4.11 ม.รทก.",
      "observed_at": "2026-12-31 06:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 42.886806906264724,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บางกระทุ่ม",
      "station_code": "NAN006",
      "province": "พิษณุโลก",
      "district": "บางกระทุ่ม",
      "lat": 16.58046,
      "lon": 100.23858,
      "waterlevel_msl": 32.01,
      "storage_percent": 26.81,
      "bankfull_msl": null,
      "value_text": "32.01 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 9.569436005387221,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านนาสีทอง",
      "station_code": "X.67A",
      "province": "สงขลา",
      "district": "รัตภูมิ",
      "lat": 7.11393,
      "lon": 100.20431,
      "waterlevel_msl": 34.13,
      "storage_percent": 26.8,
      "bankfull_msl": null,
      "value_text": "34.13 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 20.79663946276486,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านฉลุงเหนือ",
      "station_code": "X.239",
      "province": "สตูล",
      "district": "เมืองสตูล",
      "lat": 6.72662,
      "lon": 100.06274,
      "waterlevel_msl": 13.59,
      "storage_percent": 26.69,
      "bankfull_msl": null,
      "value_text": "13.59 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.86240308485926,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ชุมแสง",
      "station_code": "NAN008",
      "province": "นครสวรรค์",
      "district": "ชุมแสง",
      "lat": 15.86923,
      "lon": 100.26481,
      "waterlevel_msl": 19.34,
      "storage_percent": 26.65,
      "bankfull_msl": null,
      "value_text": "19.34 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 41.6003120453232,
      "nearest_estate": "นิคมอุตสาหกรรมแอลพีพี นครสวรรค์",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "ลำน้ำสานบ้านทุ่งยาวเหนือ",
      "station_code": "FOP016",
      "province": "ลำพูน",
      "district": "เมืองลำพูน",
      "lat": 18.511826,
      "lon": 99.07731,
      "waterlevel_msl": 317.72,
      "storage_percent": 26.5,
      "bankfull_msl": null,
      "value_text": "317.72 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 9.52263887180247,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "พพภ"
    },
    {
      "kind": "waterlevel",
      "station": "สะพานบ้านคันแม่น้ำบน",
      "station_code": "SKT004",
      "province": "สุโขทัย",
      "district": "คีรีมาศ",
      "lat": 16.81476,
      "lon": 99.80374,
      "waterlevel_msl": 45.16,
      "storage_percent": 25.43,
      "bankfull_msl": null,
      "value_text": "45.16 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.3918896494035,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "ปากแม่น้ำท่าจีน",
      "station_code": "GLF002",
      "province": "สมุทรสาคร",
      "district": "เมืองสมุทรสาคร",
      "lat": 13.5178,
      "lon": 100.27499,
      "waterlevel_msl": -0.17,
      "storage_percent": 25.03,
      "bankfull_msl": null,
      "value_text": "-0.17 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 5.407063059099814,
      "nearest_estate": "นิคมอุตสาหกรรมสมุทรสาคร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "วัดท่าระหัด",
      "station_code": "S.7A",
      "province": "สระบุรี",
      "district": "วังม่วง",
      "lat": 14.78944,
      "lon": 101.117104,
      "waterlevel_msl": 43.61,
      "storage_percent": 24.81,
      "bankfull_msl": null,
      "value_text": "43.61 ม.รทก.",
      "observed_at": "2026-12-29 12:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.753226281537014,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานป่าโมก",
      "station_code": "HDA009",
      "province": "อ่างทอง",
      "district": "ป่าโมก",
      "lat": 14.498074,
      "lon": 100.44962,
      "waterlevel_msl": 0.92,
      "storage_percent": 24.02,
      "bankfull_msl": null,
      "value_text": "0.92 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.758642782654789,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "แม่น้ำปิงที่ อ.จอมทอง",
      "station_code": "BBU01",
      "province": "เชียงใหม่",
      "district": "ดอยหล่อ",
      "lat": 18.435266,
      "lon": 98.740107,
      "waterlevel_msl": 272.6,
      "storage_percent": 23.87,
      "bankfull_msl": null,
      "value_text": "272.6 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.409006009977226,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "กฟผ."
    },
    {
      "kind": "waterlevel",
      "station": "ปตร.ปลายคลองบางซอ (ทุ่งเจ้าเจ็ด)",
      "station_code": "TCP002",
      "province": "สุพรรณบุรี",
      "district": "สองพี่น้อง",
      "lat": 14.194874,
      "lon": 100.13267,
      "waterlevel_msl": 1.05,
      "storage_percent": 23.86,
      "bankfull_msl": null,
      "value_text": "1.05 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.28443791048643,
      "nearest_estate": "นิคมอุตสาหกรรมบางปะอิน",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลอง ร. 1 ขนส่ง 2 (ตลาดเกษตร)",
      "station_code": "HDY007",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.998513,
      "lon": 100.44635,
      "waterlevel_msl": 0.88,
      "storage_percent": 22.22,
      "bankfull_msl": null,
      "value_text": "0.88 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 9.612778936452026,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "ปตร กุฎิ (ทุ่งป่าโมก)",
      "station_code": "TCP006",
      "province": "พระนครศรีอยุธยา",
      "district": "ผักไห่",
      "lat": 14.412405,
      "lon": 100.40116,
      "waterlevel_msl": 1.93,
      "storage_percent": 22.0,
      "bankfull_msl": null,
      "value_text": "1.93 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.629065557313126,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านวังนกแอ่น",
      "station_code": "N.24A",
      "province": "พิษณุโลก",
      "district": "วังทอง",
      "lat": 16.84712,
      "lon": 100.5121,
      "waterlevel_msl": 43.34,
      "storage_percent": 21.92,
      "bankfull_msl": null,
      "value_text": "43.34 ม.รทก.",
      "observed_at": "2026-12-30 08:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.08076814767186,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานเขานางบวช",
      "station_code": "NYK008",
      "province": "นครนายก",
      "district": "เมืองนครนายก",
      "lat": 14.245718,
      "lon": 101.27481,
      "waterlevel_msl": 4.0,
      "storage_percent": 21.68,
      "bankfull_msl": null,
      "value_text": "4 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 42.94713605347155,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านคลองหวะ",
      "station_code": "X.174",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.98637,
      "lon": 100.48187,
      "waterlevel_msl": 4.99,
      "storage_percent": 21.41,
      "bankfull_msl": null,
      "value_text": "4.99 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.689957481995084,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองอู่ตะเภา",
      "station_code": "SLA003",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.796667,
      "lon": 100.442406,
      "waterlevel_msl": 11.9,
      "storage_percent": 21.23,
      "bankfull_msl": null,
      "value_text": "11.9 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.23310872749929,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "วังทอง",
      "station_code": "NAN013",
      "province": "พิษณุโลก",
      "district": "วังทอง",
      "lat": 16.8222,
      "lon": 100.43159,
      "waterlevel_msl": 40.59,
      "storage_percent": 20.52,
      "bankfull_msl": null,
      "value_text": "40.59 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.73752831943657,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "แม่น้ำสงคราม",
      "station_code": "UDN003",
      "province": "สกลนคร",
      "district": "สว่างแดนดิน",
      "lat": 17.39577,
      "lon": 103.30043,
      "waterlevel_msl": 163.74,
      "storage_percent": 19.67,
      "bankfull_msl": null,
      "value_text": "163.74 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.45760158424925,
      "nearest_estate": "นิคมอุตสาหกรรมอุดรธานี",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านสบแม่สะป๊วด",
      "station_code": "P.77",
      "province": "ลำพูน",
      "district": "แม่ทา",
      "lat": 18.43338,
      "lon": 99.08508,
      "waterlevel_msl": 366.59,
      "storage_percent": 19.45,
      "bankfull_msl": null,
      "value_text": "366.59 ม.รทก.",
      "observed_at": "2026-12-31 12:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 18.113505546544147,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "พรหมบุรี",
      "station_code": "CPY007",
      "province": "สิงห์บุรี",
      "district": "พรหมบุรี",
      "lat": 14.79091,
      "lon": 100.45184,
      "waterlevel_msl": 0.97,
      "storage_percent": 18.69,
      "bankfull_msl": null,
      "value_text": "0.97 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 36.93348365136987,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านสลวงนอก",
      "station_code": "P.93",
      "province": "เชียงใหม่",
      "district": "แม่ริม",
      "lat": 19.015091,
      "lon": 98.880836,
      "waterlevel_msl": 340.86,
      "storage_percent": 18.56,
      "bankfull_msl": null,
      "value_text": "340.86 ม.รทก.",
      "observed_at": "2026-12-31 06:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 48.79068518938278,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านนาแขม",
      "station_code": "Kgt.43A",
      "province": "ปราจีนบุรี",
      "district": "กบินทร์บุรี",
      "lat": 14.02174,
      "lon": 101.75067,
      "waterlevel_msl": 3.5,
      "storage_percent": 18.35,
      "bankfull_msl": null,
      "value_text": "3.5 ม.รทก.",
      "observed_at": "2026-12-29 19:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.030592001081597,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานต้นน้ำบางปะกง",
      "station_code": "Kgt.3",
      "province": "ปราจีนบุรี",
      "district": "กบินทร์บุรี",
      "lat": 13.98669,
      "lon": 101.70539,
      "waterlevel_msl": 0.64,
      "storage_percent": 18.17,
      "bankfull_msl": null,
      "value_text": "0.64 ม.รทก.",
      "observed_at": "2026-12-29 19:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.592994298351229,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานน้ำลำตะคอง",
      "station_code": "MOU246",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.550208,
      "lon": 101.459465,
      "waterlevel_msl": 344.94,
      "storage_percent": 17.9,
      "bankfull_msl": null,
      "value_text": "344.94 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.271067024949225,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "พพภ"
    },
    {
      "kind": "waterlevel",
      "station": "แก้มลิงคลองเรียน",
      "station_code": "HDY004",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.995633,
      "lon": 100.51233,
      "waterlevel_msl": 13.87,
      "storage_percent": 16.96,
      "bankfull_msl": null,
      "value_text": "13.87 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 16.891893403807423,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "โพธิ์ประทับช้าง",
      "station_code": "YOM009",
      "province": "พิจิตร",
      "district": "โพธิ์ประทับช้าง",
      "lat": 16.31077,
      "lon": 100.27173,
      "waterlevel_msl": 27.59,
      "storage_percent": 16.56,
      "bankfull_msl": null,
      "value_text": "27.59 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 32.2038263788759,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านค่าย",
      "station_code": "RAY004",
      "province": "ระยอง",
      "district": "บ้านค่าย",
      "lat": 12.706861,
      "lon": 101.300354,
      "waterlevel_msl": 0.66,
      "storage_percent": 16.55,
      "bankfull_msl": null,
      "value_text": "0.66 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.250183047104377,
      "nearest_estate": "นิคมอุตสาหกรรมซีพีจีซี",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านแม่หวาน",
      "station_code": "P.79",
      "province": "เชียงใหม่",
      "district": "ดอยสะเก็ด",
      "lat": 18.9643,
      "lon": 99.237518,
      "waterlevel_msl": 442.57,
      "storage_percent": 16.54,
      "bankfull_msl": null,
      "value_text": "442.57 ม.รทก.",
      "observed_at": "2026-12-31 07:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.46351091466168,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บางระกำ",
      "station_code": "YOM008",
      "province": "พิษณุโลก",
      "district": "บางระกำ",
      "lat": 16.70818,
      "lon": 100.17179,
      "waterlevel_msl": 31.35,
      "storage_percent": 16.52,
      "bankfull_msl": null,
      "value_text": "31.35 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.967810300867315,
      "nearest_estate": "นิคมอุตสาหกรรมพิจิตร",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านพันตน",
      "station_code": "P.84",
      "province": "เชียงใหม่",
      "district": "แม่วาง",
      "lat": 18.59131,
      "lon": 98.7966,
      "waterlevel_msl": 303.58,
      "storage_percent": 16.25,
      "bankfull_msl": null,
      "value_text": "303.58 ม.รทก.",
      "observed_at": "2026-12-31 12:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 25.391960760266873,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานคลองวังตะไคร้",
      "station_code": "MOU462",
      "province": "นครนายก",
      "district": "เมืองนครนายก",
      "lat": 14.321305,
      "lon": 101.30604,
      "waterlevel_msl": 26.59,
      "storage_percent": 15.8,
      "bankfull_msl": null,
      "value_text": "26.59 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 43.95471174698642,
      "nearest_estate": "นิคมอุตสาหกรรมหนองแค",
      "agency": "พพภ"
    },
    {
      "kind": "waterlevel",
      "station": "ท้ายเขื่อนป่าสักชลสิทธิ์",
      "station_code": "S.28",
      "province": "ลพบุรี",
      "district": "พัฒนานิคม",
      "lat": 14.83464,
      "lon": 101.0843,
      "waterlevel_msl": 17.84,
      "storage_percent": 15.72,
      "bankfull_msl": null,
      "value_text": "17.84 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.746191510170405,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านโห้ง",
      "station_code": "P.86",
      "province": "เชียงใหม่",
      "district": "สันกำแพง",
      "lat": 18.739611,
      "lon": 99.218651,
      "waterlevel_msl": 340.99,
      "storage_percent": 15.44,
      "bankfull_msl": null,
      "value_text": "340.99 ม.รทก.",
      "observed_at": "2026-12-31 07:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.47590252766334,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "คลองหวะ (สะพานแม็คโค)",
      "station_code": "HDY003",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.98642,
      "lon": 100.48182,
      "waterlevel_msl": 5.21,
      "storage_percent": 14.81,
      "bankfull_msl": null,
      "value_text": "5.21 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.683538588783914,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองหวะ วัดนาหม่อม",
      "station_code": "HDY001",
      "province": "สงขลา",
      "district": "นาหม่อม",
      "lat": 6.96051,
      "lon": 100.55069,
      "waterlevel_msl": 21.18,
      "storage_percent": 14.17,
      "bankfull_msl": null,
      "value_text": "21.18 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 21.726615671439497,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านป่าซาง",
      "station_code": "P.87",
      "province": "ลำพูน",
      "district": "ป่าซาง",
      "lat": 18.5191,
      "lon": 98.94227,
      "waterlevel_msl": 288.87,
      "storage_percent": 13.81,
      "bankfull_msl": null,
      "value_text": "288.87 ม.รทก.",
      "observed_at": "2026-12-31 12:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 13.500366394830873,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านโนนสุขภูมิ",
      "station_code": "Kgt.13A",
      "province": "ปราจีนบุรี",
      "district": "กบินทร์บุรี",
      "lat": 13.91009,
      "lon": 101.83821,
      "waterlevel_msl": 6.55,
      "storage_percent": 13.18,
      "bankfull_msl": null,
      "value_text": "6.55 ม.รทก.",
      "observed_at": "2026-12-31 06:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 6.914574254464463,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านป่าข่อยใต้ ",
      "station_code": "P.103",
      "province": "เชียงใหม่",
      "district": "แม่ริม",
      "lat": 18.86651,
      "lon": 98.97819,
      "waterlevel_msl": 302.12,
      "storage_percent": 12.7,
      "bankfull_msl": null,
      "value_text": "302.12 ม.รทก.",
      "observed_at": "2026-12-31 12:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 30.057763968635438,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "นาดี",
      "station_code": "PRC003",
      "province": "ปราจีนบุรี",
      "district": "นาดี",
      "lat": 14.133605,
      "lon": 101.72767,
      "waterlevel_msl": 8.65,
      "storage_percent": 12.65,
      "bankfull_msl": null,
      "value_text": "8.65 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 24.92980239014854,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านหนองไผ่",
      "station_code": "K.62",
      "province": "กาญจนบุรี",
      "district": "ด่านมะขามเตี้ย",
      "lat": 13.78102,
      "lon": 99.421,
      "waterlevel_msl": 48.37,
      "storage_percent": 12.4,
      "bankfull_msl": null,
      "value_text": "48.37 ม.รทก.",
      "observed_at": "2026-12-29 14:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.024049525427536,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านม่วงก็อง",
      "station_code": "X.173A",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.8232,
      "lon": 100.4382,
      "waterlevel_msl": 9.79,
      "storage_percent": 12.31,
      "bankfull_msl": null,
      "value_text": "9.79 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 22.323247079213925,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานอนุสรณ์ 100 ปีสิงห์บุรี (สะพานหลวงพ่อแพ 89)",
      "station_code": "HDA006",
      "province": "สิงห์บุรี",
      "district": "เมืองสิงห์บุรี",
      "lat": 14.870205,
      "lon": 100.408585,
      "waterlevel_msl": 1.46,
      "storage_percent": 12.02,
      "bankfull_msl": null,
      "value_text": "1.46 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.8907144661931,
      "nearest_estate": "นิคมอุตสาหกรรมนครหลวง",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านโป่ง",
      "station_code": "P.81",
      "province": "เชียงใหม่",
      "district": "สารภี",
      "lat": 18.69521,
      "lon": 99.07875,
      "waterlevel_msl": 290.78,
      "storage_percent": 11.79,
      "bankfull_msl": null,
      "value_text": "290.78 ม.รทก.",
      "observed_at": "2026-12-31 12:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 11.243347784857878,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ต้นคลอง ร. 5 ",
      "station_code": "HDY006",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 7.029,
      "lon": 100.4915,
      "waterlevel_msl": 1.07,
      "storage_percent": 11.48,
      "bankfull_msl": null,
      "value_text": "1.07 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 14.715837481067213,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านทุ่งปราบ",
      "station_code": "X.113",
      "province": "สงขลา",
      "district": "สะเดา",
      "lat": 6.63504,
      "lon": 100.39341,
      "waterlevel_msl": 32.06,
      "storage_percent": 10.53,
      "bankfull_msl": null,
      "value_text": "32.06 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 10.599631491585654,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ประจันตคาม (KGT7A)",
      "station_code": "PRC004",
      "province": "ปราจีนบุรี",
      "district": "ประจันตคาม",
      "lat": 14.070941,
      "lon": 101.51893,
      "waterlevel_msl": 1.51,
      "storage_percent": 10.43,
      "bankfull_msl": null,
      "value_text": "1.51 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.337808011616087,
      "nearest_estate": "นิคมอุตสาหกรรมไฮเทค กบินทร์",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สันทราย",
      "station_code": "CHM001",
      "province": "เชียงใหม่",
      "district": "สันทราย",
      "lat": 19.00979,
      "lon": 98.95975,
      "waterlevel_msl": 313.91,
      "storage_percent": 9.9,
      "bankfull_msl": null,
      "value_text": "313.91 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.06728169191569,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานพัฒนามิตรภาพแม่น้ำตุ๋ย",
      "station_code": "MOU325",
      "province": "ลำปาง",
      "district": "เมืองลำปาง",
      "lat": 18.474373,
      "lon": 99.46628,
      "waterlevel_msl": 265.94,
      "storage_percent": 9.74,
      "bankfull_msl": null,
      "value_text": "265.94 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 46.30543843174566,
      "nearest_estate": "นิคมอุตสาหกรรมภาคเหนือ",
      "agency": "พพภ"
    },
    {
      "kind": "waterlevel",
      "station": "วัดหินแท่น (K.62)",
      "station_code": "MKVKD09",
      "province": "กาญจนบุรี",
      "district": "ด่านมะขามเตี้ย",
      "lat": 13.78093,
      "lon": 99.42085,
      "waterlevel_msl": 49.02,
      "storage_percent": 8.95,
      "bankfull_msl": null,
      "value_text": "49.02 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 49.03611661451666,
      "nearest_estate": "นิคมอุตสาหกรรมราชบุรี",
      "agency": "กฟผ."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านโป่งดิน",
      "station_code": "P.80",
      "province": "เชียงใหม่",
      "district": "ดอยสะเก็ด",
      "lat": 18.916401,
      "lon": 99.235817,
      "waterlevel_msl": 455.38,
      "storage_percent": 8.89,
      "bankfull_msl": null,
      "value_text": "455.38 ม.รทก.",
      "observed_at": "2026-12-31 07:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 40.72868375605304,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านท่ามะปรางค์",
      "station_code": "M.43A",
      "province": "นครราชสีมา",
      "district": "ปากช่อง",
      "lat": 14.51204,
      "lon": 101.38035,
      "waterlevel_msl": 372.15,
      "storage_percent": 8.68,
      "bankfull_msl": null,
      "value_text": "372.15 ม.รทก.",
      "observed_at": "2026-12-31 06:00",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 41.971913670627686,
      "nearest_estate": "นิคมอุตสาหกรรมแก่งคอย",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ที่ทำการอุทยานแห่งชาติแม่ตะไคร้ ",
      "station_code": "DNP077",
      "province": "เชียงใหม่",
      "district": "ดอยสะเก็ด",
      "lat": 18.96566,
      "lon": 99.2407,
      "waterlevel_msl": 446.44,
      "storage_percent": 8.21,
      "bankfull_msl": null,
      "value_text": "446.44 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 45.75334189255487,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "waterlevel",
      "station": "สะพานน้ำแม่ขาน",
      "station_code": "MOU293",
      "province": "เชียงใหม่",
      "district": "สะเมิง",
      "lat": 18.7955,
      "lon": 98.7307,
      "waterlevel_msl": 439.87,
      "storage_percent": 5.84,
      "bankfull_msl": null,
      "value_text": "439.87 ม.รทก.",
      "observed_at": "2026-12-31 17:30",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 38.79867579046488,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "waterlevel",
      "station": "สะพานผูกประดู่",
      "station_code": "HDY002",
      "province": "สงขลา",
      "district": "นาทวี",
      "lat": 6.684695,
      "lon": 100.68691,
      "waterlevel_msl": 24.73,
      "storage_percent": 5.44,
      "bankfull_msl": null,
      "value_text": "24.73 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 34.1117440926558,
      "nearest_estate": "นิคมอุตสาหกรรมสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "ปตร.คลองเรียน (ช้อนทอง)",
      "station_code": "HDY005",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.995416,
      "lon": 100.5013,
      "waterlevel_msl": 11.49,
      "storage_percent": 4.75,
      "bankfull_msl": null,
      "value_text": "11.49 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 15.681282131275738,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "คลองพระปรง",
      "station_code": "SKE001",
      "province": "สระแก้ว",
      "district": "เมืองสระแก้ว",
      "lat": 13.937348,
      "lon": 101.92199,
      "waterlevel_msl": 10.5,
      "storage_percent": 3.25,
      "bankfull_msl": null,
      "value_text": "10.5 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 5.700797070919295,
      "nearest_estate": "นิคมอุตสาหกรรมบ่อทอง 33",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "สะพานน้ำแม่สา",
      "station_code": "MOU009",
      "province": "เชียงใหม่",
      "district": "แม่ริม",
      "lat": 18.885838,
      "lon": 98.826904,
      "waterlevel_msl": 735.18,
      "storage_percent": -0.93,
      "bankfull_msl": null,
      "value_text": "735.18 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 38.55447608245622,
      "nearest_estate": "นิคมอุตสาหกรรมเวิลด์ (ลำพูน)",
      "agency": "พพภ"
    },
    {
      "kind": "waterlevel",
      "station": "จะนะ",
      "station_code": "JNA001",
      "province": "สงขลา",
      "district": "จะนะ",
      "lat": 6.916742,
      "lon": 100.72962,
      "waterlevel_msl": 2.3,
      "storage_percent": -18.78,
      "bankfull_msl": null,
      "value_text": "2.3 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 42.06762398773943,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "เสนา (ทุ่งบางบาล-บ้านแพน)",
      "station_code": "TCP012",
      "province": "พระนครศรีอยุธยา",
      "district": "เสนา",
      "lat": 14.327773,
      "lon": 100.405464,
      "waterlevel_msl": -1.11,
      "storage_percent": -37.0,
      "bankfull_msl": null,
      "value_text": "-1.11 ม.รทก.",
      "observed_at": "2026-12-31 17:40",
      "status": "ปกติ",
      "severity_score": 0,
      "distance_km": 23.830034274183255,
      "nearest_estate": "นิคมอุตสาหกรรมบ้านหว้า",
      "agency": "สสน."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านการะเกตุ",
      "station_code": "X.261",
      "province": "สตูล",
      "district": "ควนโดน",
      "lat": 6.83836,
      "lon": 100.06958,
      "waterlevel_msl": 26.86,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "26.86 ม.รทก.",
      "observed_at": "2026-12-30 06:00",
      "status": "ไม่มีข้อมูล",
      "severity_score": 0,
      "distance_km": 37.19182768267731,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านหูแร่",
      "station_code": "X.240",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 6.98306,
      "lon": 100.328331,
      "waterlevel_msl": 18.23,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "18.23 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "ไม่มีข้อมูล",
      "severity_score": 0,
      "distance_km": 4.463048298170036,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ปากแม่น้ำบางปะกง",
      "station_code": "TKgt54",
      "province": "ฉะเชิงเทรา",
      "district": "บางปะกง",
      "lat": 13.474833,
      "lon": 100.98196,
      "waterlevel_msl": -1.07,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "-1.07 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ไม่มีข้อมูล",
      "severity_score": 0,
      "distance_km": 6.39764781236248,
      "nearest_estate": "นิคมอุตสาหกรรมอมตะซิตี้ ชลบุรี",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านแหลม",
      "station_code": "TPB15",
      "province": "เพชรบุรี",
      "district": "บ้านแหลม",
      "lat": 13.212777,
      "lon": 99.982754,
      "waterlevel_msl": -0.1,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "-0.1 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ไม่มีข้อมูล",
      "severity_score": 0,
      "distance_km": 43.438133353034026,
      "nearest_estate": "นิคมอุตสาหกรรมมหาราชนคร",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านคลองแห",
      "station_code": "X.181",
      "province": "สงขลา",
      "district": "บางกล่ำ",
      "lat": 7.05997,
      "lon": 100.453194,
      "waterlevel_msl": 0.63,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "0.63 ม.รทก.",
      "observed_at": "2026-12-29 15:00",
      "status": "ไม่มีข้อมูล",
      "severity_score": 0,
      "distance_km": 11.80161601309584,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "ปตร.คลอง 1ซ-ร1",
      "station_code": "TSL27",
      "province": "สงขลา",
      "district": "หาดใหญ่",
      "lat": 7.008409,
      "lon": 100.442098,
      "waterlevel_msl": -9.99,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "-9.99 ม.รทก.",
      "observed_at": "2026-12-31 17:00",
      "status": "ไม่มีข้อมูล",
      "severity_score": 0,
      "distance_km": 9.082132755141009,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    },
    {
      "kind": "waterlevel",
      "station": "บ้านแม่ขรี",
      "station_code": "X.267",
      "province": "พัทลุง",
      "district": "ตะโหมด",
      "lat": 7.33842,
      "lon": 100.109978,
      "waterlevel_msl": 22.29,
      "storage_percent": null,
      "bankfull_msl": null,
      "value_text": "22.29 ม.รทก.",
      "observed_at": "2026-12-29 14:00",
      "status": "ไม่มีข้อมูล",
      "severity_score": 0,
      "distance_km": 45.906976440754036,
      "nearest_estate": "นิคมอุตสาหกรรมภาคใต้จังหวัดสงขลา",
      "agency": "ชป."
    }
  ],
  "summary": {
    "estate_total": 70,
    "estate_count": 54,
    "station_count": 1205,
    "alert_station_count": 121,
    "heavy_rain_estate_count": 0,
    "rain_alert_estate_count": 0,
    "water_alert_estate_count": 54,
    "critical_count": 68,
    "rain_station_count": 908,
    "waterlevel_station_count": 297,
    "waterlevel_alert_count": 121,
    "max_rainfall_mm": 3.8,
    "risk_level": "ล้นตลิ่ง",
    "storm_count": 0,
    "storm_names": [],
    "flood_watch_provinces": [],
    "flood_watch_province_count": 0,
    "flash_flood_24h_area_count": 0,
    "flash_flood_48h_area_count": 1,
    "warning_title": "กรมอุตุนิยมวิทยา | ประกาศเตือนภัยลักษณะอากาศ",
    "warning_summary": "",
    "warning_url": "https://tmd.go.th/warning-and-events/warning-storm"
  },
  "errors": [],
  "coverage": {
    "stations_complete": true,
    "station_count": 1205,
    "estate_location_source": "ArcGIS geometry in EPSG:4326"
  },
  "flash_flood": {
    "24h": {
      "period": "24h",
      "status": "ok",
      "date": "2026-12-31",
      "time": "17:00:00",
      "type": "แผนที่แสดงพื้นที่เสี่ยงน้ำท่วมฉับพลัน (รายตำบล)ใน 24 ชม. ข้างหน้า จากปริมาณฝนสะสมที่สถานีโทรมาตร",
      "areas": [],
      "area_nearby": [],
      "risk_map": "https://api.hii.or.th/v2/proxy-image/3days_riskmap_31_12_2026.png?1798711704",
      "source_url": "https://api.hii.or.th/v2/4UQaYnf0Bx4fXPYyCdDRbqHyXH9Ixvd2nVUjaN1cLBY=/warning/flashflood-24h"
    },
    "48h": {
      "period": "48h",
      "status": "ok",
      "date": "2026-12-31",
      "time": "17:00:00",
      "type": "พื้นที่เฝ้าระวังพิเศษ ล่วงหน้า 48 ชม. เสี่ยงน้ำท่วมจากฝนตกสะสม",
      "areas": [
        {
          "geocode": "760806",
          "tambon": "ต.ห้วยแม่เพรียง",
          "amphoe": "อ.แก่งกระจาน",
          "province": "จ.เพชรบุรี",
          "region_id": "5",
          "region_name": "ภาคตะวันตก",
          "station": "หน่วยพิทักษ์อุทยานแห่งชาติแก่งกระจาน 10",
          "latitude": 12.97823,
          "longitude": 99.37312,
          "sum_rainfall_mm": 173.2,
          "observed_at": "2026-12-31T16:00:00+07:00",
          "geometry": {
            "rings": [
              [
                [
                  99.43044,
                  13.0673
                ],
                [
                  99.43239,
                  13.06566
                ],
                [
                  99.43586,
                  13.06652
                ],
                [
                  99.43396,
                  13.0642
                ],
                [
                  99.43408,
                  13.06114
                ],
                [
                  99.43682,
                  13.0598
                ],
                [
                  99.43616,
                  13.05824
                ],
                [
                  99.43954,
                  13.05538
                ],
                [
                  99.43868,
                  13.05002
                ],
                [
                  99.43581,
                  13.05061
                ],
                [
                  99.43236,
                  13.04888
                ],
                [
                  99.43198,
                  13.04758
                ],
                [
                  99.43634,
                  13.04645
                ],
                [
                  99.4369,
                  13.0432
                ],
                [
                  99.44056,
                  13.04476
                ],
                [
                  99.44033,
                  13.04066
                ],
                [
                  99.44319,
                  13.03693
                ],
                [
                  99.44841,
                  13.03712
                ],
                [
                  99.44883,
                  13.03431
                ],
                [
                  99.44497,
                  13.03251
                ],
                [
                  99.44706,
                  13.03045
                ],
                [
                  99.44712,
                  13.02483
                ],
                [
                  99.44837,
                  13.02446
                ],
                [
                  99.4504,
                  13.02637
                ],
                [
                  99.45374,
                  13.02631
                ],
                [
                  99.45431,
                  13.02362
                ],
                [
                  99.45739,
                  13.02039
                ],
                [
                  99.45573,
                  13.01867
                ],
                [
                  99.45568,
                  13.01593
                ],
                [
                  99.45846,
                  13.01546
                ],
                [
                  99.4582,
                  13.01324
                ],
                [
                  99.46092,
                  13.00972
                ],
                [
                  99.4642,
                  13.00964
                ],
                [
                  99.46192,
                  13.00701
                ],
                [
                  99.46265,
                  13.00548
                ],
                [
                  99.46586,
                  13.00484
                ],
                [
                  99.46419,
                  13.0025
                ],
                [
                  99.46425,
                  12.99934
                ],
                [
                  99.4598,
                  13.00026
                ],
                [
                  99.45789,
                  12.99837
                ],
                [
                  99.45803,
                  12.99619
                ],
                [
                  99.45522,
                  12.99428
                ],
                [
                  99.45903,
                  12.99147
                ],
                [
                  99.46171,
                  12.99094
                ],
                [
                  99.46246,
                  12.98692
                ],
                [
                  99.46582,
                  12.98378
                ],
                [
                  99.46304,
                  12.98059
                ],
                [
                  99.46916,
                  12.9777
                ],
                [
                  99.47182,
                  12.97973
                ],
                [
                  99.4746,
                  12.97984
                ],
                [
                  99.47464,
                  12.97798
                ],
                [
                  99.47054,
                  12.97621
                ],
                [
                  99.4704,
                  12.97319
                ],
                [
                  99.47419,
                  12.9755
                ],
                [
                  99.48085,
                  12.97386
                ],
                [
                  99.48315,
                  12.97451
                ],
                [
                  99.48429,
                  12.97011
                ],
                [
                  99.48722,
                  12.96865
                ],
                [
                  99.48702,
                  12.96518
                ],
                [
                  99.48368,
                  12.96564
                ],
                [
                  99.48316,
                  12.96274
                ],
                [
                  99.48558,
                  12.96121
                ],
                [
                  99.48284,
                  12.95765
                ],
                [
                  99.48344,
                  12.95563
                ],
                [
                  99.48712,
                  12.95274
                ],
                [
                  99.48669,
                  12.95175
                ],
                [
                  99.4843,
                  12.95174
                ],
                [
                  99.4863,
                  12.94873
                ],
                [
                  99.48326,
                  12.94731
                ],
                [
                  99.47984,
                  12.94873
                ],
                [
                  99.47829,
                  12.94806
                ],
                [
                  99.47787,
                  12.94582
                ],
                [
                  99.48014,
                  12.94156
                ],
                [
                  99.47892,
                  12.939
                ],
                [
                  99.47776,
                  12.93945
                ],
                [
                  99.47719,
                  12.94286
                ],
                [
                  99.47049,
                  12.94431
                ],
                [
                  99.46875,
                  12.94221
                ],
                [
                  99.47322,
                  12.93878
                ],
                [
                  99.47374,
                  12.93624
                ],
                [
                  99.4716,
                  12.9351
                ],
                [
                  99.46527,
                  12.93619
                ],
                [
                  99.46563,
                  12.93542
                ],
                [
                  99.48764,
                  12.9169
                ],
                [
                  99.49864,
                  12.91018
                ],
                [
                  99.50309,
                  12.90845
                ],
                [
                  99.51825,
                  12.90655
                ],
                [
                  99.52862,
                  12.89966
                ],
                [
                  99.53695,
                  12.90121
                ],
                [
                  99.54501,
                  12.8956
                ],
                [
                  99.55553,
                  12.87759
                ],
                [
                  99.57837,
                  12.86023
                ],
                [
                  99.57263,
                  12.85546
                ],
                [
                  99.56037,
                  12.84027
                ],
                [
                  99.56323,
                  12.83235
                ],
                [
                  99.56834,
                  12.82336
                ],
                [
                  99.5782,
                  12.8131
                ],
                [
                  99.58558,
                  12.8031
                ],
                [
                  99.58898,
                  12.79612
                ],
                [
                  99.59187,
                  12.79264
                ],
                [
                  99.59766,
                  12.79002
                ],
                [
                  99.61118,
                  12.78664
                ],
                [
                  99.62238,
                  12.78554
                ],
                [
                  99.64475,
                  12.78789
                ],
                [
                  99.64114,
                  12.78291
                ],
                [
                  99.64,
                  12.77906
                ],
                [
                  99.64133,
                  12.77594
                ],
                [
                  99.64833,
                  12.76988
                ],
                [
                  99.64781,
                  12.76321
                ],
                [
                  99.64433,
                  12.75839
                ],
                [
                  99.63543,
                  12.75629
                ],
                [
                  99.63309,
                  12.75363
                ],
                [
                  99.63032,
                  12.75554
                ],
                [
                  99.62801,
                  12.75463
                ],
                [
                  99.62526,
                  12.7561
                ],
                [
                  99.62527,
                  12.75366
                ],
                [
                  99.62171,
                  12.75586
                ],
                [
                  99.61719,
                  12.75474
                ],
                [
                  99.61386,
                  12.75733
                ],
                [
                  99.61116,
                  12.75423
                ],
                [
                  99.60687,
                  12.75177
                ],
                [
                  99.60575,
                  12.74724
                ],
                [
                  99.60633,
                  12.74281
                ],
                [
                  99.60513,
                  12.73942
                ],
                [
                  99.59696,
                  12.73884
                ],
                [
                  99.58965,
                  12.73973
                ],
                [
                  99.58419,
                  12.7421
                ],
                [
                  99.54536,
                  12.76719
                ],
                [
                  99.53096,
                  12.75381
                ],
                [
                  99.52851,
                  12.74959
                ],
                [
                  99.52831,
                  12.73921
                ],
                [
                  99.52256,
                  12.73146
                ],
                [
                  99.51492,
                  12.72602
                ],
                [
                  99.48837,
                  12.71783
                ],
                [
                  99.4713,
                  12.70741
                ],
                [
                  99.446,
                  12.70745
                ],
                [
                  99.43176,
                  12.70577
                ],
                [
                  99.41485,
                  12.70152
                ],
                [
                  99.38677,
                  12.6922
                ],
                [
                  99.37822,
                  12.69544
                ],
                [
                  99.36644,
                  12.6959
                ],
                [
                  99.35619,
                  12.69966
                ],
                [
                  99.35384,
                  12.69891
                ],
                [
                  99.34984,
                  12.69514
                ],
                [
                  99.34907,
                  12.68776
                ],
                [
                  99.34768,
                  12.6848
                ],
                [
                  99.3369,
                  12.6777
                ],
                [
                  99.33446,
                  12.67465
                ],
                [
                  99.33234,
                  12.66508
                ],
                [
                  99.32548,
                  12.66705
                ],
                [
                  99.32337,
                  12.66867
                ],
                [
                  99.31829,
                  12.66935
                ],
                [
                  99.31332,
                  12.66689
                ],
                [
                  99.30868,
                  12.66783
                ],
                [
                  99.3075,
                  12.671
                ],
                [
                  99.29793,
                  12.67702
                ],
                [
                  99.29535,
                  12.67759
                ],
                [
                  99.2959,
                  12.68145
                ],
                [
                  99.29907,
                  12.68405
                ],
                [
                  99.30011,
                  12.68991
                ],
                [
                  99.29407,
                  12.69717
                ],
                [
                  99.28939,
                  12.69894
                ],
                [
                  99.29039,
                  12.70626
                ],
                [
                  99.28851,
                  12.70994
                ],
                [
                  99.2905,
                  12.71377
                ],
                [
                  99.28996,
                  12.71566
                ],
                [
                  99.28432,
                  12.71535
                ],
                [
                  99.27828,
                  12.71758
                ],
                [
                  99.2757,
                  12.72233
                ],
                [
                  99.27143,
                  12.72526
                ],
                [
                  99.27033,
                  12.72934
                ],
                [
                  99.26444,
                  12.72572
                ],
                [
                  99.26006,
                  12.7262
                ],
                [
                  99.25273,
                  12.72386
                ],
                [
                  99.24931,
                  12.72006
                ],
                [
                  99.24455,
                  12.71989
                ],
                [
                  99.2396,
                  12.72414
                ],
                [
                  99.23431,
                  12.73517
                ],
                [
                  99.23439,
                  12.73795
                ],
                [
                  99.23127,
                  12.74151
                ],
                [
                  99.22814,
                  12.74307
                ],
                [
                  99.22762,
                  12.7442
                ],
                [
                  99.22892,
                  12.74681
                ],
                [
                  99.23222,
                  12.7482
                ],
                [
                  99.23401,
                  12.75173
                ],
                [
                  99.23456,
                  12.75483
                ],
                [
                  99.23255,
                  12.77035
                ],
                [
                  99.23466,
                  12.77796
                ],
                [
                  99.2338,
                  12.78227
                ],
                [
                  99.23114,
                  12.78383
                ],
                [
                  99.22828,
                  12.79113
                ],
                [
                  99.22906,
                  12.79856
                ],
                [
                  99.22721,
                  12.80143
                ],
                [
                  99.22475,
                  12.81121
                ],
                [
                  99.22521,
                  12.81334
                ],
                [
                  99.22306,
                  12.81427
                ],
                [
                  99.22273,
                  12.82373
                ],
                [
                  99.21924,
                  12.82356
                ],
                [
                  99.21791,
                  12.82851
                ],
                [
                  99.2116,
                  12.82634
                ],
                [
                  99.20711,
                  12.8319
                ],
                [
                  99.20644,
                  12.83587
                ],
                [
                  99.20435,
                  12.83874
                ],
                [
                  99.19868,
                  12.84047
                ],
                [
                  99.19741,
                  12.8451
                ],
                [
                  99.18961,
                  12.84591
                ],
                [
                  99.1885,
                  12.84844
                ],
                [
                  99.18607,
                  12.85032
                ],
                [
                  99.1873,
                  12.85572
                ],
                [
                  99.18525,
                  12.86211
                ],
                [
                  99.18756,
                  12.86882
                ],
                [
                  99.18739,
                  12.8772
                ],
                [
                  99.18877,
                  12.8797
                ],
                [
                  99.18544,
                  12.88385
                ],
                [
                  99.18242,
                  12.88482
                ],
                [
                  99.18113,
                  12.88706
                ],
                [
                  99.18092,
                  12.88888
                ],
                [
                  99.18356,
                  12.89285
                ],
                [
                  99.18338,
                  12.90121
                ],
                [
                  99.18171,
                  12.90703
                ],
                [
                  99.18312,
                  12.91021
                ],
                [
                  99.17893,
                  12.91719
                ],
                [
                  99.17485,
                  12.9213
                ],
                [
                  99.16594,
                  12.92477
                ],
                [
                  99.16317,
                  12.92776
                ],
                [
                  99.1679,
                  12.93015
                ],
                [
                  99.16829,
                  12.93303
                ],
                [
                  99.17119,
                  12.93537
                ],
                [
                  99.17225,
                  12.94252
                ],
                [
                  99.18469,
                  12.94466
                ],
                [
                  99.18626,
                  12.94843
                ],
                [
                  99.18841,
                  12.94933
                ],
                [
                  99.1886,
                  12.95184
                ],
                [
                  99.19362,
                  12.95357
                ],
                [
                  99.19542,
                  12.95639
                ],
                [
                  99.19542,
                  12.96018
                ],
                [
                  99.19335,
                  12.96563
                ],
                [
                  99.18987,
                  12.96769
                ],
                [
                  99.18718,
                  12.9763
                ],
                [
                  99.19523,
                  12.97606
                ],
                [
                  99.19616,
                  12.97769
                ],
                [
                  99.19815,
                  12.97823
                ],
                [
                  99.20801,
                  12.99121
                ],
                [
                  99.2083,
                  12.99444
                ],
                [
                  99.21009,
                  12.99535
                ],
                [
                  99.21208,
                  13.00058
                ],
                [
                  99.2155,
                  13.00039
                ],
                [
                  99.22014,
                  13.00506
                ],
                [
                  99.22402,
                  13.00668
                ],
                [
                  99.22789,
                  13.00639
                ],
                [
                  99.22773,
                  13.00843
                ],
                [
                  99.23066,
                  13.01113
                ],
                [
                  99.23075,
                  13.01231
                ],
                [
                  99.2297,
                  13.01213
                ],
                [
                  99.23137,
                  13.01479
                ],
                [
                  99.23866,
                  13.01827
                ],
                [
                  99.2395,
                  13.02016
                ],
                [
                  99.24406,
                  13.02362
                ],
                [
                  99.2454,
                  13.02582
                ],
                [
                  99.24569,
                  13.03017
                ],
                [
                  99.2405,
                  13.03806
                ],
                [
                  99.24257,
                  13.03803
                ],
                [
                  99.24997,
                  13.03413
                ],
                [
                  99.25967,
                  13.03353
                ],
                [
                  99.26234,
                  13.03196
                ],
                [
                  99.26681,
                  13.03139
                ],
                [
                  99.27074,
                  13.03299
                ],
                [
                  99.27397,
                  13.03794
                ],
                [
                  99.2756,
                  13.04315
                ],
                [
                  99.27178,
                  13.04117
                ],
                [
                  99.27273,
                  13.04619
                ],
                [
                  99.27155,
                  13.04666
                ],
                [
                  99.2711,
                  13.04523
                ],
                [
                  99.2699,
                  13.04524
                ],
                [
                  99.26881,
                  13.04773
                ],
                [
                  99.27213,
                  13.05092
                ],
                [
                  99.26792,
                  13.05089
                ],
                [
                  99.26128,
                  13.0541
                ],
                [
                  99.26286,
                  13.05709
                ],
                [
                  99.26158,
                  13.05993
                ],
                [
                  99.25801,
                  13.05982
                ],
                [
                  99.25714,
                  13.06094
                ],
                [
                  99.25971,
                  13.06336
                ],
                [
                  99.2543,
                  13.0687
                ],
                [
                  99.25221,
                  13.06949
                ],
                [
                  99.25279,
                  13.07079
                ],
                [
                  99.25521,
                  13.07165
                ],
                [
                  99.25161,
                  13.07314
                ],
                [
                  99.25257,
                  13.07569
                ],
                [
                  99.2519,
                  13.07724
                ],
                [
                  99.24792,
                  13.07719
                ],
                [
                  99.24892,
                  13.07991
                ],
                [
                  99.24634,
                  13.08314
                ],
                [
                  99.241,
                  13.085
                ],
                [
                  99.24125,
                  13.08969
                ],
                [
                  99.24441,
                  13.09169
                ],
                [
                  99.24853,
                  13.0909
                ],
                [
                  99.24943,
                  13.09314
                ],
                [
                  99.25369,
                  13.09302
                ],
                [
                  99.2552,
                  13.09744
                ],
                [
                  99.26141,
                  13.10207
                ],
                [
                  99.27324,
                  13.10022
                ],
                [
                  99.27718,
                  13.10626
                ],
                [
                  99.28139,
                  13.10908
                ],
                [
                  99.29018,
                  13.11231
                ],
                [
                  99.2905,
                  13.11404
                ],
                [
                  99.293,
                  13.115
                ],
                [
                  99.29655,
                  13.12089
                ],
                [
                  99.3047,
                  13.1232
                ],
                [
                  99.31153,
                  13.13041
                ],
                [
                  99.32093,
                  13.13326
                ],
                [
                  99.3273,
                  13.13729
                ],
                [
                  99.33065,
                  13.13672
                ],
                [
                  99.33412,
                  13.13863
                ],
                [
                  99.33642,
                  13.14332
                ],
                [
                  99.33901,
                  13.14334
                ],
                [
                  99.3422,
                  13.1413
                ],
                [
                  99.3427,
                  13.13799
                ],
                [
                  99.34599,
                  13.13494
                ],
                [
                  99.34923,
                  13.13674
                ],
                [
                  99.35008,
                  13.13474
                ],
                [
                  99.35224,
                  13.13538
                ],
                [
                  99.35289,
                  13.13103
                ],
                [
                  99.35409,
                  13.13016
                ],
                [
                  99.3558,
                  13.13086
                ],
                [
                  99.36081,
                  13.12709
                ],
                [
                  99.3594,
                  13.12554
                ],
                [
                  99.36476,
                  13.12181
                ],
                [
                  99.3664,
                  13.122
                ],
                [
                  99.36691,
                  13.12013
                ],
                [
                  99.36908,
                  13.11951
                ],
                [
                  99.37024,
                  13.1173
                ],
                [
                  99.37168,
                  13.11792
                ],
                [
                  99.37614,
                  13.11401
                ],
                [
                  99.37542,
                  13.11037
                ],
                [
                  99.38003,
                  13.10923
                ],
                [
                  99.38036,
                  13.10514
                ],
                [
                  99.38438,
                  13.10498
                ],
                [
                  99.38434,
                  13.10354
                ],
                [
                  99.38591,
                  13.10341
                ],
                [
                  99.3844,
                  13.10047
                ],
                [
                  99.38762,
                  13.10034
                ],
                [
                  99.38813,
                  13.10227
                ],
                [
                  99.38974,
                  13.10245
                ],
                [
                  99.39107,
                  13.10103
                ],
                [
                  99.39227,
                  13.09745
                ],
                [
                  99.39142,
                  13.09472
                ],
                [
                  99.39286,
                  13.09327
                ],
                [
                  99.39495,
                  13.09407
                ],
                [
                  99.39821,
                  13.08694
                ],
                [
                  99.3974,
                  13.08442
                ],
                [
                  99.39908,
                  13.08009
                ],
                [
                  99.39817,
                  13.07797
                ],
                [
                  99.40158,
                  13.07628
                ],
                [
                  99.39924,
                  13.07499
                ],
                [
                  99.39969,
                  13.07258
                ],
                [
                  99.39816,
                  13.07041
                ],
                [
                  99.40147,
                  13.0704
                ],
                [
                  99.40174,
                  13.0664
                ],
                [
                  99.40535,
                  13.06849
                ],
                [
                  99.40504,
                  13.06595
                ],
                [
                  99.40749,
                  13.06733
                ],
                [
                  99.40955,
                  13.06572
                ],
                [
                  99.417,
                  13.0677
                ],
                [
                  99.41717,
                  13.06982
                ],
                [
                  99.41935,
                  13.06952
                ],
                [
                  99.4206,
                  13.07082
                ],
                [
                  99.42311,
                  13.06912
                ],
                [
                  99.42334,
                  13.07099
                ],
                [
                  99.42699,
                  13.06673
                ],
                [
                  99.43044,
                  13.0673
                ]
              ]
            ]
          }
        }
      ],
      "area_nearby": [
        {
          "geocode": "760801",
          "tambon": "ต.แก่งกระจาน",
          "amphoe": "อ.แก่งกระจาน",
          "province": "จ.เพชรบุรี",
          "region_id": "5",
          "region_name": "ภาคตะวันตก",
          "station": "บ้านแม่คะเมย",
          "latitude": 12.9996,
          "longitude": 99.586,
          "sum_rainfall_mm": 0.0,
          "observed_at": "2026-12-31T16:00:00+07:00",
          "geometry": {
            "rings": [
              [
                [
                  99.62483,
                  13.04015
                ],
                [
                  99.62164,
                  13.03887
                ],
                [
                  99.62114,
                  13.03638
                ],
                [
                  99.64127,
                  13.01688
                ],
                [
                  99.6589,
                  13.00175
                ],
                [
                  99.65924,
                  12.99929
                ],
                [
                  99.66328,
                  12.99352
                ],
                [
                  99.66596,
                  12.9865
                ],
                [
                  99.66549,
                  12.97501
                ],
                [
                  99.66376,
                  12.96931
                ],
                [
                  99.66864,
                  12.96638
                ],
                [
                  99.67656,
                  12.96447
                ],
                [
                  99.67912,
                  12.95816
                ],
                [
                  99.6776,
                  12.95117
                ],
                [
                  99.68019,
                  12.94655
                ],
                [
                  99.68126,
                  12.94132
                ],
                [
                  99.68394,
                  12.94096
                ],
                [
                  99.68773,
                  12.93775
                ],
                [
                  99.69247,
                  12.93585
                ],
                [
                  99.70795,
                  12.93554
                ],
                [
                  99.70967,
                  12.93428
                ],
                [
                  99.71735,
                  12.9257
                ],
                [
                  99.71778,
                  12.92058
                ],
                [
                  99.72367,
                  12.90476
                ],
                [
                  99.72342,
                  12.89999
                ],
                [
                  99.72568,
                  12.90028
                ],
                [
                  99.72957,
                  12.89792
                ],
                [
                  99.74055,
                  12.89571
                ],
                [
                  99.73573,
                  12.88582
                ],
                [
                  99.7341,
                  12.87931
                ],
                [
                  99.74173,
                  12.87177
                ],
                [
                  99.74352,
                  12.86818
                ],
                [
                  99.75032,
                  12.86558
                ],
                [
                  99.75144,
                  12.86416
                ],
                [
                  99.75378,
                  12.85967
                ],
                [
                  99.7561,
                  12.84931
                ],
                [
                  99.76173,
                  12.84259
                ],
                [
                  99.75366,
                  12.83513
                ],
                [
                  99.75065,
                  12.83432
                ],
                [
                  99.7497,
                  12.83503
                ],
                [
                  99.74715,
                  12.84156
                ],
                [
                  99.7458,
                  12.84173
                ],
                [
                  99.74335,
                  12.83816
                ],
                [
                  99.73761,
                  12.844
                ],
                [
                  99.73365,
                  12.84428
                ],
                [
                  99.72898,
                  12.83714
                ],
                [
                  99.72217,
                  12.83406
                ],
                [
                  99.72351,
                  12.829
                ],
                [
                  99.72263,
                  12.82474
                ],
                [
                  99.71956,
                  12.82329
                ],
                [
                  99.71502,
                  12.81885
                ],
                [
                  99.7136,
                  12.81915
                ],
                [
                  99.71279,
                  12.83224
                ],
                [
                  99.70271,
                  12.84853
                ],
                [
                  99.6995,
                  12.85889
                ],
                [
                  99.69927,
                  12.86387
                ],
                [
                  99.70163,
                  12.87067
                ],
                [
                  99.69113,
                  12.87556
                ],
                [
                  99.68608,
                  12.87938
                ],
                [
                  99.68052,
                  12.88576
                ],
                [
                  99.67412,
                  12.88599
                ],
                [
                  99.64954,
                  12.88126
                ],
                [
                  99.64751,
                  12.882
                ],
                [
                  99.64593,
                  12.88527
                ],
                [
                  99.64357,
                  12.88591
                ],
                [
                  99.63565,
                  12.8799
                ],
                [
                  99.63094,
                  12.87952
                ],
                [
                  99.62573,
                  12.88675
                ],
                [
                  99.61371,
                  12.89004
                ],
                [
                  99.60252,
                  12.89559
                ],
                [
                  99.59617,
                  12.89677
                ],
                [
                  99.58236,
                  12.89417
                ],
                [
                  99.5694,
                  12.89905
                ],
                [
                  99.56126,
                  12.90494
                ],
                [
                  99.55609,
                  12.90524
                ],
                [
                  99.5521,
                  12.90832
                ],
                [
                  99.54842,
                  12.908
                ],
                [
                  99.54461,
                  12.9091
                ],
                [
                  99.54234,
                  12.91177
                ],
                [
                  99.54416,
                  12.91158
                ],
                [
                  99.5452,
                  12.91432
                ],
                [
                  99.54253,
                  12.91531
                ],
                [
                  99.54218,
                  12.91676
                ],
                [
                  99.5395,
                  12.91459
                ],
                [
                  99.53887,
                  12.9122
                ],
                [
                  99.53507,
                  12.90995
                ],
                [
                  99.53535,
                  12.91257
                ],
                [
                  99.5371,
                  12.91283
                ],
                [
                  99.53787,
                  12.9142
                ],
                [
                  99.53474,
                  12.91618
                ],
                [
                  99.53705,
                  12.92394
                ],
                [
                  99.53643,
                  12.92787
                ],
                [
                  99.53366,
                  12.92824
                ],
                [
                  99.52924,
                  12.92464
                ],
                [
                  99.52466,
                  12.92599
                ],
                [
                  99.52417,
                  12.92687
                ],
                [
                  99.52588,
                  12.92998
                ],
                [
                  99.52455,
                  12.9309
                ],
                [
                  99.52037,
                  12.93013
                ],
                [
                  99.51921,
                  12.93326
                ],
                [
                  99.51608,
                  12.93163
                ],
                [
                  99.50759,
                  12.93375
                ],
                [
                  99.50079,
                  12.9332
                ],
                [
                  99.49687,
                  12.94258
                ],
                [
                  99.49166,
                  12.94388
                ],
                [
                  99.48984,
                  12.9494
                ],
                [
                  99.4883,
                  12.95025
                ],
                [
                  99.48633,
                  12.94913
                ],
                [
                  99.48429,
                  12.95116
                ],
                [
                  99.48712,
                  12.95274
                ],
                [
                  99.4829,
                  12.95704
                ],
                [
                  99.48558,
                  12.96121
                ],
                [
                  99.48316,
                  12.96274
                ],
                [
                  99.48357,
                  12.96535
                ],
                [
                  99.48702,
                  12.96518
                ],
                [
                  99.48722,
                  12.96865
                ],
                [
                  99.48429,
                  12.97011
                ],
                [
                  99.48354,
                  12.97412
                ],
                [
                  99.47419,
                  12.9755
                ],
                [
                  99.4704,
                  12.97319
                ],
                [
                  99.4707,
                  12.97643
                ],
                [
                  99.4744,
                  12.97778
                ],
                [
                  99.47504,
                  12.97927
                ],
                [
                  99.47182,
                  12.97973
                ],
                [
                  99.46916,
                  12.9777
                ],
                [
                  99.46362,
                  12.97984
                ],
                [
                  99.46307,
                  12.98122
                ],
                [
                  99.46594,
                  12.98354
                ],
                [
                  99.46246,
                  12.98692
                ],
                [
                  99.46171,
                  12.99094
                ],
                [
                  99.45903,
                  12.99147
                ],
                [
                  99.45522,
                  12.99428
                ],
                [
                  99.45803,
                  12.99619
                ],
                [
                  99.45789,
                  12.99837
                ],
                [
                  99.4598,
                  13.00026
                ],
                [
                  99.46404,
                  12.99912
                ],
                [
                  99.46419,
                  13.0025
                ],
                [
                  99.46592,
                  13.00434
                ],
                [
                  99.46531,
                  13.00539
                ],
                [
                  99.46224,
                  13.00595
                ],
                [
                  99.46208,
                  13.00757
                ],
                [
                  99.4642,
                  13.00964
                ],
                [
                  99.46092,
                  13.00972
                ],
                [
                  99.4582,
                  13.01324
                ],
                [
                  99.45846,
                  13.01546
                ],
                [
                  99.45568,
                  13.01593
                ],
                [
                  99.45585,
                  13.01798
                ],
                [
                  99.45908,
                  13.01805
                ],
                [
                  99.46251,
                  13.02031
                ],
                [
                  99.46503,
                  13.01789
                ],
                [
                  99.46884,
                  13.02006
                ],
                [
                  99.46784,
                  13.02189
                ],
                [
                  99.47065,
                  13.02499
                ],
                [
                  99.47676,
                  13.02692
                ],
                [
                  99.4765,
                  13.03022
                ],
                [
                  99.47841,
                  13.03072
                ],
                [
                  99.47845,
                  13.03216
                ],
                [
                  99.48838,
                  13.03355
                ],
                [
                  99.49683,
                  13.02998
                ],
                [
                  99.49942,
                  13.03383
                ],
                [
                  99.50632,
                  13.03526
                ],
                [
                  99.51014,
                  13.03771
                ],
                [
                  99.50918,
                  13.04074
                ],
                [
                  99.51028,
                  13.04337
                ],
                [
                  99.51457,
                  13.04749
                ],
                [
                  99.51773,
                  13.04906
                ],
                [
                  99.52504,
                  13.04957
                ],
                [
                  99.52781,
                  13.04724
                ],
                [
                  99.53225,
                  13.04639
                ],
                [
                  99.53829,
                  13.05065
                ],
                [
                  99.53976,
                  13.05407
                ],
                [
                  99.55158,
                  13.06107
                ],
                [
                  99.55775,
                  13.06263
                ],
                [
                  99.56018,
                  13.06191
                ],
                [
                  99.56031,
                  13.05586
                ],
                [
                  99.56233,
                  13.05198
                ],
                [
                  99.55938,
                  13.04772
                ],
                [
                  99.56467,
                  13.04611
                ],
                [
                  99.56885,
                  13.04283
                ],
                [
                  99.56845,
                  13.03987
                ],
                [
                  99.57142,
                  13.03924
                ],
                [
                  99.56889,
                  13.03486
                ],
                [
                  99.57214,
                  13.03174
                ],
                [
                  99.57186,
                  13.02819
                ],
                [
                  99.57281,
                  13.02728
                ],
                [
                  99.57382,
                  13.02704
                ],
                [
                  99.57498,
                  13.0325
                ],
                [
                  99.57808,
                  13.03296
                ],
                [
                  99.57839,
                  13.03907
                ],
                [
                  99.58193,
                  13.04076
                ],
                [
                  99.58611,
                  13.04729
                ],
                [
                  99.5965,
                  13.05226
                ],
                [
                  99.59591,
                  13.05513
                ],
                [
                  99.60048,
                  13.05714
                ],
                [
                  99.60121,
                  13.06141
                ],
                [
                  99.60704,
                  13.06607
                ],
                [
                  99.60963,
                  13.06541
                ],
                [
                  99.61129,
                  13.06039
                ],
                [
                  99.61481,
                  13.05785
                ],
                [
                  99.615,
                  13.05119
                ],
                [
                  99.61962,
                  13.04904
                ],
                [
                  99.62069,
                  13.04512
                ],
                [
                  99.6248,
                  13.04252
                ],
                [
                  99.62483,
                  13.04015
                ]
              ]
            ]
          }
        },
        {
          "geocode": "760801",
          "tambon": "ต.แก่งกระจาน",
          "amphoe": "อ.แก่งกระจาน",
          "province": "จ.เพชรบุรี",
          "region_id": "5",
          "region_name": "ภาคตะวันตก",
          "station": "บ้านแม่คะเมย",
          "latitude": 12.999495,
          "longitude": 99.586067,
          "sum_rainfall_mm": 0.0,
          "observed_at": "2026-12-31T15:00:00+07:00",
          "geometry": {
            "rings": [
              [
                [
                  99.62483,
                  13.04015
                ],
                [
                  99.62164,
                  13.03887
                ],
                [
                  99.62114,
                  13.03638
                ],
                [
                  99.64127,
                  13.01688
                ],
                [
                  99.6589,
                  13.00175
                ],
                [
                  99.65924,
                  12.99929
                ],
                [
                  99.66328,
                  12.99352
                ],
                [
                  99.66596,
                  12.9865
                ],
                [
                  99.66549,
                  12.97501
                ],
                [
                  99.66376,
                  12.96931
                ],
                [
                  99.66864,
                  12.96638
                ],
                [
                  99.67656,
                  12.96447
                ],
                [
                  99.67912,
                  12.95816
                ],
                [
                  99.6776,
                  12.95117
                ],
                [
                  99.68019,
                  12.94655
                ],
                [
                  99.68126,
                  12.94132
                ],
                [
                  99.68394,
                  12.94096
                ],
                [
                  99.68773,
                  12.93775
                ],
                [
                  99.69247,
                  12.93585
                ],
                [
                  99.70795,
                  12.93554
                ],
                [
                  99.70967,
                  12.93428
                ],
                [
                  99.71735,
                  12.9257
                ],
                [
                  99.71778,
                  12.92058
                ],
                [
                  99.72367,
                  12.90476
                ],
                [
                  99.72342,
                  12.89999
                ],
                [
                  99.72568,
                  12.90028
                ],
                [
                  99.72957,
                  12.89792
                ],
                [
                  99.74055,
                  12.89571
                ],
                [
                  99.73573,
                  12.88582
                ],
                [
                  99.7341,
                  12.87931
                ],
                [
                  99.74173,
                  12.87177
                ],
                [
                  99.74352,
                  12.86818
                ],
                [
                  99.75032,
                  12.86558
                ],
                [
                  99.75144,
                  12.86416
                ],
                [
                  99.75378,
                  12.85967
                ],
                [
                  99.7561,
                  12.84931
                ],
                [
                  99.76173,
                  12.84259
                ],
                [
                  99.75366,
                  12.83513
                ],
                [
                  99.75065,
                  12.83432
                ],
                [
                  99.7497,
                  12.83503
                ],
                [
                  99.74715,
                  12.84156
                ],
                [
                  99.7458,
                  12.84173
                ],
                [
                  99.74335,
                  12.83816
                ],
                [
                  99.73761,
                  12.844
                ],
                [
                  99.73365,
                  12.84428
                ],
                [
                  99.72898,
                  12.83714
                ],
                [
                  99.72217,
                  12.83406
                ],
                [
                  99.72351,
                  12.829
                ],
                [
                  99.72263,
                  12.82474
                ],
                [
                  99.71956,
                  12.82329
                ],
                [
                  99.71502,
                  12.81885
                ],
                [
                  99.7136,
                  12.81915
                ],
                [
                  99.71279,
                  12.83224
                ],
                [
                  99.70271,
                  12.84853
                ],
                [
                  99.6995,
                  12.85889
                ],
                [
                  99.69927,
                  12.86387
                ],
                [
                  99.70163,
                  12.87067
                ],
                [
                  99.69113,
                  12.87556
                ],
                [
                  99.68608,
                  12.87938
                ],
                [
                  99.68052,
                  12.88576
                ],
                [
                  99.67412,
                  12.88599
                ],
                [
                  99.64954,
                  12.88126
                ],
                [
                  99.64751,
                  12.882
                ],
                [
                  99.64593,
                  12.88527
                ],
                [
                  99.64357,
                  12.88591
                ],
                [
                  99.63565,
                  12.8799
                ],
                [
                  99.63094,
                  12.87952
                ],
                [
                  99.62573,
                  12.88675
                ],
                [
                  99.61371,
                  12.89004
                ],
                [
                  99.60252,
                  12.89559
                ],
                [
                  99.59617,
                  12.89677
                ],
                [
                  99.58236,
                  12.89417
                ],
                [
                  99.5694,
                  12.89905
                ],
                [
                  99.56126,
                  12.90494
                ],
                [
                  99.55609,
                  12.90524
                ],
                [
                  99.5521,
                  12.90832
                ],
                [
                  99.54842,
                  12.908
                ],
                [
                  99.54461,
                  12.9091
                ],
                [
                  99.54234,
                  12.91177
                ],
                [
                  99.54416,
                  12.91158
                ],
                [
                  99.5452,
                  12.91432
                ],
                [
                  99.54253,
                  12.91531
                ],
                [
                  99.54218,
                  12.91676
                ],
                [
                  99.5395,
                  12.91459
                ],
                [
                  99.53887,
                  12.9122
                ],
                [
                  99.53507,
                  12.90995
                ],
                [
                  99.53535,
                  12.91257
                ],
                [
                  99.5371,
                  12.91283
                ],
                [
                  99.53787,
                  12.9142
                ],
                [
                  99.53474,
                  12.91618
                ],
                [
                  99.53705,
                  12.92394
                ],
                [
                  99.53643,
                  12.92787
                ],
                [
                  99.53366,
                  12.92824
                ],
                [
                  99.52924,
                  12.92464
                ],
                [
                  99.52466,
                  12.92599
                ],
                [
                  99.52417,
                  12.92687
                ],
                [
                  99.52588,
                  12.92998
                ],
                [
                  99.52455,
                  12.9309
                ],
                [
                  99.52037,
                  12.93013
                ],
                [
                  99.51921,
                  12.93326
                ],
                [
                  99.51608,
                  12.93163
                ],
                [
                  99.50759,
                  12.93375
                ],
                [
                  99.50079,
                  12.9332
                ],
                [
                  99.49687,
                  12.94258
                ],
                [
                  99.49166,
                  12.94388
                ],
                [
                  99.48984,
                  12.9494
                ],
                [
                  99.4883,
                  12.95025
                ],
                [
                  99.48633,
                  12.94913
                ],
                [
                  99.48429,
                  12.95116
                ],
                [
                  99.48712,
                  12.95274
                ],
                [
                  99.4829,
                  12.95704
                ],
                [
                  99.48558,
                  12.96121
                ],
                [
                  99.48316,
                  12.96274
                ],
                [
                  99.48357,
                  12.96535
                ],
                [
                  99.48702,
                  12.96518
                ],
                [
                  99.48722,
                  12.96865
                ],
                [
                  99.48429,
                  12.97011
                ],
                [
                  99.48354,
                  12.97412
                ],
                [
                  99.47419,
                  12.9755
                ],
                [
                  99.4704,
                  12.97319
                ],
                [
                  99.4707,
                  12.97643
                ],
                [
                  99.4744,
                  12.97778
                ],
                [
                  99.47504,
                  12.97927
                ],
                [
                  99.47182,
                  12.97973
                ],
                [
                  99.46916,
                  12.9777
                ],
                [
                  99.46362,
                  12.97984
                ],
                [
                  99.46307,
                  12.98122
                ],
                [
                  99.46594,
                  12.98354
                ],
                [
                  99.46246,
                  12.98692
                ],
                [
                  99.46171,
                  12.99094
                ],
                [
                  99.45903,
                  12.99147
                ],
                [
                  99.45522,
                  12.99428
                ],
                [
                  99.45803,
                  12.99619
                ],
                [
                  99.45789,
                  12.99837
                ],
                [
                  99.4598,
                  13.00026
                ],
                [
                  99.46404,
                  12.99912
                ],
                [
                  99.46419,
                  13.0025
                ],
                [
                  99.46592,
                  13.00434
                ],
                [
                  99.46531,
                  13.00539
                ],
                [
                  99.46224,
                  13.00595
                ],
                [
                  99.46208,
                  13.00757
                ],
                [
                  99.4642,
                  13.00964
                ],
                [
                  99.46092,
                  13.00972
                ],
                [
                  99.4582,
                  13.01324
                ],
                [
                  99.45846,
                  13.01546
                ],
                [
                  99.45568,
                  13.01593
                ],
                [
                  99.45585,
                  13.01798
                ],
                [
                  99.45908,
                  13.01805
                ],
                [
                  99.46251,
                  13.02031
                ],
                [
                  99.46503,
                  13.01789
                ],
                [
                  99.46884,
                  13.02006
                ],
                [
                  99.46784,
                  13.02189
                ],
                [
                  99.47065,
                  13.02499
                ],
                [
                  99.47676,
                  13.02692
                ],
                [
                  99.4765,
                  13.03022
                ],
                [
                  99.47841,
                  13.03072
                ],
                [
                  99.47845,
                  13.03216
                ],
                [
                  99.48838,
                  13.03355
                ],
                [
                  99.49683,
                  13.02998
                ],
                [
                  99.49942,
                  13.03383
                ],
                [
                  99.50632,
                  13.03526
                ],
                [
                  99.51014,
                  13.03771
                ],
                [
                  99.50918,
                  13.04074
                ],
                [
                  99.51028,
                  13.04337
                ],
                [
                  99.51457,
                  13.04749
                ],
                [
                  99.51773,
                  13.04906
                ],
                [
                  99.52504,
                  13.04957
                ],
                [
                  99.52781,
                  13.04724
                ],
                [
                  99.53225,
                  13.04639
                ],
                [
                  99.53829,
                  13.05065
                ],
                [
                  99.53976,
                  13.05407
                ],
                [
                  99.55158,
                  13.06107
                ],
                [
                  99.55775,
                  13.06263
                ],
                [
                  99.56018,
                  13.06191
                ],
                [
                  99.56031,
                  13.05586
                ],
                [
                  99.56233,
                  13.05198
                ],
                [
                  99.55938,
                  13.04772
                ],
                [
                  99.56467,
                  13.04611
                ],
                [
                  99.56885,
                  13.04283
                ],
                [
                  99.56845,
                  13.03987
                ],
                [
                  99.57142,
                  13.03924
                ],
                [
                  99.56889,
                  13.03486
                ],
                [
                  99.57214,
                  13.03174
                ],
                [
                  99.57186,
                  13.02819
                ],
                [
                  99.57281,
                  13.02728
                ],
                [
                  99.57382,
                  13.02704
                ],
                [
                  99.57498,
                  13.0325
                ],
                [
                  99.57808,
                  13.03296
                ],
                [
                  99.57839,
                  13.03907
                ],
                [
                  99.58193,
                  13.04076
                ],
                [
                  99.58611,
                  13.04729
                ],
                [
                  99.5965,
                  13.05226
                ],
                [
                  99.59591,
                  13.05513
                ],
                [
                  99.60048,
                  13.05714
                ],
                [
                  99.60121,
                  13.06141
                ],
                [
                  99.60704,
                  13.06607
                ],
                [
                  99.60963,
                  13.06541
                ],
                [
                  99.61129,
                  13.06039
                ],
                [
                  99.61481,
                  13.05785
                ],
                [
                  99.615,
                  13.05119
                ],
                [
                  99.61962,
                  13.04904
                ],
                [
                  99.62069,
                  13.04512
                ],
                [
                  99.6248,
                  13.04252
                ],
                [
                  99.62483,
                  13.04015
                ]
              ]
            ]
          }
        },
        {
          "geocode": "760801",
          "tambon": "ต.แก่งกระจาน",
          "amphoe": "อ.แก่งกระจาน",
          "province": "จ.เพชรบุรี",
          "region_id": "5",
          "region_name": "ภาคตะวันตก",
          "station": "บ้านลำตะเคียน",
          "latitude": 12.983723,
          "longitude": 99.640643,
          "sum_rainfall_mm": 0.0,
          "observed_at": "2026-12-31T15:00:00+07:00",
          "geometry": {
            "rings": [
              [
                [
                  99.62483,
                  13.04015
                ],
                [
                  99.62164,
                  13.03887
                ],
                [
                  99.62114,
                  13.03638
                ],
                [
                  99.64127,
                  13.01688
                ],
                [
                  99.6589,
                  13.00175
                ],
                [
                  99.65924,
                  12.99929
                ],
                [
                  99.66328,
                  12.99352
                ],
                [
                  99.66596,
                  12.9865
                ],
                [
                  99.66549,
                  12.97501
                ],
                [
                  99.66376,
                  12.96931
                ],
                [
                  99.66864,
                  12.96638
                ],
                [
                  99.67656,
                  12.96447
                ],
                [
                  99.67912,
                  12.95816
                ],
                [
                  99.6776,
                  12.95117
                ],
                [
                  99.68019,
                  12.94655
                ],
                [
                  99.68126,
                  12.94132
                ],
                [
                  99.68394,
                  12.94096
                ],
                [
                  99.68773,
                  12.93775
                ],
                [
                  99.69247,
                  12.93585
                ],
                [
                  99.70795,
                  12.93554
                ],
                [
                  99.70967,
                  12.93428
                ],
                [
                  99.71735,
                  12.9257
                ],
                [
                  99.71778,
                  12.92058
                ],
                [
                  99.72367,
                  12.90476
                ],
                [
                  99.72342,
                  12.89999
                ],
                [
                  99.72568,
                  12.90028
                ],
                [
                  99.72957,
                  12.89792
                ],
                [
                  99.74055,
                  12.89571
                ],
                [
                  99.73573,
                  12.88582
                ],
                [
                  99.7341,
                  12.87931
                ],
                [
                  99.74173,
                  12.87177
                ],
                [
                  99.74352,
                  12.86818
                ],
                [
                  99.75032,
                  12.86558
                ],
                [
                  99.75144,
                  12.86416
                ],
                [
                  99.75378,
                  12.85967
                ],
                [
                  99.7561,
                  12.84931
                ],
                [
                  99.76173,
                  12.84259
                ],
                [
                  99.75366,
                  12.83513
                ],
                [
                  99.75065,
                  12.83432
                ],
                [
                  99.7497,
                  12.83503
                ],
                [
                  99.74715,
                  12.84156
                ],
                [
                  99.7458,
                  12.84173
                ],
                [
                  99.74335,
                  12.83816
                ],
                [
                  99.73761,
                  12.844
                ],
                [
                  99.73365,
                  12.84428
                ],
                [
                  99.72898,
                  12.83714
                ],
                [
                  99.72217,
                  12.83406
                ],
                [
                  99.72351,
                  12.829
                ],
                [
                  99.72263,
                  12.82474
                ],
                [
                  99.71956,
                  12.82329
                ],
                [
                  99.71502,
                  12.81885
                ],
                [
                  99.7136,
                  12.81915
                ],
                [
                  99.71279,
                  12.83224
                ],
                [
                  99.70271,
                  12.84853
                ],
                [
                  99.6995,
                  12.85889
                ],
                [
                  99.69927,
                  12.86387
                ],
                [
                  99.70163,
                  12.87067
                ],
                [
                  99.69113,
                  12.87556
                ],
                [
                  99.68608,
                  12.87938
                ],
                [
                  99.68052,
                  12.88576
                ],
                [
                  99.67412,
                  12.88599
                ],
                [
                  99.64954,
                  12.88126
                ],
                [
                  99.64751,
                  12.882
                ],
                [
                  99.64593,
                  12.88527
                ],
                [
                  99.64357,
                  12.88591
                ],
                [
                  99.63565,
                  12.8799
                ],
                [
                  99.63094,
                  12.87952
                ],
                [
                  99.62573,
                  12.88675
                ],
                [
                  99.61371,
                  12.89004
                ],
                [
                  99.60252,
                  12.89559
                ],
                [
                  99.59617,
                  12.89677
                ],
                [
                  99.58236,
                  12.89417
                ],
                [
                  99.5694,
                  12.89905
                ],
                [
                  99.56126,
                  12.90494
                ],
                [
                  99.55609,
                  12.90524
                ],
                [
                  99.5521,
                  12.90832
                ],
                [
                  99.54842,
                  12.908
                ],
                [
                  99.54461,
                  12.9091
                ],
                [
                  99.54234,
                  12.91177
                ],
                [
                  99.54416,
                  12.91158
                ],
                [
                  99.5452,
                  12.91432
                ],
                [
                  99.54253,
                  12.91531
                ],
                [
                  99.54218,
                  12.91676
                ],
                [
                  99.5395,
                  12.91459
                ],
                [
                  99.53887,
                  12.9122
                ],
                [
                  99.53507,
                  12.90995
                ],
                [
                  99.53535,
                  12.91257
                ],
                [
                  99.5371,
                  12.91283
                ],
                [
                  99.53787,
                  12.9142
                ],
                [
                  99.53474,
                  12.91618
                ],
                [
                  99.53705,
                  12.92394
                ],
                [
                  99.53643,
                  12.92787
                ],
                [
                  99.53366,
                  12.92824
                ],
                [
                  99.52924,
                  12.92464
                ],
                [
                  99.52466,
                  12.92599
                ],
                [
                  99.52417,
                  12.92687
                ],
                [
                  99.52588,
                  12.92998
                ],
                [
                  99.52455,
                  12.9309
                ],
                [
                  99.52037,
                  12.93013
                ],
                [
                  99.51921,
                  12.93326
                ],
                [
                  99.51608,
                  12.93163
                ],
                [
                  99.50759,
                  12.93375
                ],
                [
                  99.50079,
                  12.9332
                ],
                [
                  99.49687,
                  12.94258
                ],
                [
                  99.49166,
                  12.94388
                ],
                [
                  99.48984,
                  12.9494
                ],
                [
                  99.4883,
                  12.95025
                ],
                [
                  99.48633,
                  12.94913
                ],
                [
                  99.48429,
                  12.95116
                ],
                [
                  99.48712,
                  12.95274
                ],
                [
                  99.4829,
                  12.95704
                ],
                [
                  99.48558,
                  12.96121
                ],
                [
                  99.48316,
                  12.96274
                ],
                [
                  99.48357,
                  12.96535
                ],
                [
                  99.48702,
                  12.96518
                ],
                [
                  99.48722,
                  12.96865
                ],
                [
                  99.48429,
                  12.97011
                ],
                [
                  99.48354,
                  12.97412
                ],
                [
                  99.47419,
                  12.9755
                ],
                [
                  99.4704,
                  12.97319
                ],
                [
                  99.4707,
                  12.97643
                ],
                [
                  99.4744,
                  12.97778
                ],
                [
                  99.47504,
                  12.97927
                ],
                [
                  99.47182,
                  12.97973
                ],
                [
                  99.46916,
                  12.9777
                ],
                [
                  99.46362,
                  12.97984
                ],
                [
                  99.46307,
                  12.98122
                ],
                [
                  99.46594,
                  12.98354
                ],
                [
                  99.46246,
                  12.98692
                ],
                [
                  99.46171,
                  12.99094
                ],
                [
                  99.45903,
                  12.99147
                ],
                [
                  99.45522,
                  12.99428
                ],
                [
                  99.45803,
                  12.99619
                ],
                [
                  99.45789,
                  12.99837
                ],
                [
                  99.4598,
                  13.00026
                ],
                [
                  99.46404,
                  12.99912
                ],
                [
                  99.46419,
                  13.0025
                ],
                [
                  99.46592,
                  13.00434
                ],
                [
                  99.46531,
                  13.00539
                ],
                [
                  99.46224,
                  13.00595
                ],
                [
                  99.46208,
                  13.00757
                ],
                [
                  99.4642,
                  13.00964
                ],
                [
                  99.46092,
                  13.00972
                ],
                [
                  99.4582,
                  13.01324
                ],
                [
                  99.45846,
                  13.01546
                ],
                [
                  99.45568,
                  13.01593
                ],
                [
                  99.45585,
                  13.01798
                ],
                [
                  99.45908,
                  13.01805
                ],
                [
                  99.46251,
                  13.02031
                ],
                [
                  99.46503,
                  13.01789
                ],
                [
                  99.46884,
                  13.02006
                ],
                [
                  99.46784,
                  13.02189
                ],
                [
                  99.47065,
                  13.02499
                ],
                [
                  99.47676,
                  13.02692
                ],
                [
                  99.4765,
                  13.03022
                ],
                [
                  99.47841,
                  13.03072
                ],
                [
                  99.47845,
                  13.03216
                ],
                [
                  99.48838,
                  13.03355
                ],
                [
                  99.49683,
                  13.02998
                ],
                [
                  99.49942,
                  13.03383
                ],
                [
                  99.50632,
                  13.03526
                ],
                [
                  99.51014,
                  13.03771
                ],
                [
                  99.50918,
                  13.04074
                ],
                [
                  99.51028,
                  13.04337
                ],
                [
                  99.51457,
                  13.04749
                ],
                [
                  99.51773,
                  13.04906
                ],
                [
                  99.52504,
                  13.04957
                ],
                [
                  99.52781,
                  13.04724
                ],
                [
                  99.53225,
                  13.04639
                ],
                [
                  99.53829,
                  13.05065
                ],
                [
                  99.53976,
                  13.05407
                ],
                [
                  99.55158,
                  13.06107
                ],
                [
                  99.55775,
                  13.06263
                ],
                [
                  99.56018,
                  13.06191
                ],
                [
                  99.56031,
                  13.05586
                ],
                [
                  99.56233,
                  13.05198
                ],
                [
                  99.55938,
                  13.04772
                ],
                [
                  99.56467,
                  13.04611
                ],
                [
                  99.56885,
                  13.04283
                ],
                [
                  99.56845,
                  13.03987
                ],
                [
                  99.57142,
                  13.03924
                ],
                [
                  99.56889,
                  13.03486
                ],
                [
                  99.57214,
                  13.03174
                ],
                [
                  99.57186,
                  13.02819
                ],
                [
                  99.57281,
                  13.02728
                ],
                [
                  99.57382,
                  13.02704
                ],
                [
                  99.57498,
                  13.0325
                ],
                [
                  99.57808,
                  13.03296
                ],
                [
                  99.57839,
                  13.03907
                ],
                [
                  99.58193,
                  13.04076
                ],
                [
                  99.58611,
                  13.04729
                ],
                [
                  99.5965,
                  13.05226
                ],
                [
                  99.59591,
                  13.05513
                ],
                [
                  99.60048,
                  13.05714
                ],
                [
                  99.60121,
                  13.06141
                ],
                [
                  99.60704,
                  13.06607
                ],
                [
                  99.60963,
                  13.06541
                ],
                [
                  99.61129,
                  13.06039
                ],
                [
                  99.61481,
                  13.05785
                ],
                [
                  99.615,
                  13.05119
                ],
                [
                  99.61962,
                  13.04904
                ],
                [
                  99.62069,
                  13.04512
                ],
                [
                  99.6248,
                  13.04252
                ],
                [
                  99.62483,
                  13.04015
                ]
              ]
            ]
          }
        },
        {
          "geocode": "760801",
          "tambon": "ต.แก่งกระจาน",
          "amphoe": "อ.แก่งกระจาน",
          "province": "จ.เพชรบุรี",
          "region_id": "5",
          "region_name": "ภาคตะวันตก",
          "station": "บ้านหนองเกตุ",
          "latitude": 12.948548,
          "longitude": 99.669796,
          "sum_rainfall_mm": 0.0,
          "observed_at": "2026-12-31T15:00:00+07:00",
          "geometry": {
            "rings": [
              [
                [
                  99.62483,
                  13.04015
                ],
                [
                  99.62164,
                  13.03887
                ],
                [
                  99.62114,
                  13.03638
                ],
                [
                  99.64127,
                  13.01688
                ],
                [
                  99.6589,
                  13.00175
                ],
                [
                  99.65924,
                  12.99929
                ],
                [
                  99.66328,
                  12.99352
                ],
                [
                  99.66596,
                  12.9865
                ],
                [
                  99.66549,
                  12.97501
                ],
                [
                  99.66376,
                  12.96931
                ],
                [
                  99.66864,
                  12.96638
                ],
                [
                  99.67656,
                  12.96447
                ],
                [
                  99.67912,
                  12.95816
                ],
                [
                  99.6776,
                  12.95117
                ],
                [
                  99.68019,
                  12.94655
                ],
                [
                  99.68126,
                  12.94132
                ],
                [
                  99.68394,
                  12.94096
                ],
                [
                  99.68773,
                  12.93775
                ],
                [
                  99.69247,
                  12.93585
                ],
                [
                  99.70795,
                  12.93554
                ],
                [
                  99.70967,
                  12.93428
                ],
                [
                  99.71735,
                  12.9257
                ],
                [
                  99.71778,
                  12.92058
                ],
                [
                  99.72367,
                  12.90476
                ],
                [
                  99.72342,
                  12.89999
                ],
                [
                  99.72568,
                  12.90028
                ],
                [
                  99.72957,
                  12.89792
                ],
                [
                  99.74055,
                  12.89571
                ],
                [
                  99.73573,
                  12.88582
                ],
                [
                  99.7341,
                  12.87931
                ],
                [
                  99.74173,
                  12.87177
                ],
                [
                  99.74352,
                  12.86818
                ],
                [
                  99.75032,
                  12.86558
                ],
                [
                  99.75144,
                  12.86416
                ],
                [
                  99.75378,
                  12.85967
                ],
                [
                  99.7561,
                  12.84931
                ],
                [
                  99.76173,
                  12.84259
                ],
                [
                  99.75366,
                  12.83513
                ],
                [
                  99.75065,
                  12.83432
                ],
                [
                  99.7497,
                  12.83503
                ],
                [
                  99.74715,
                  12.84156
                ],
                [
                  99.7458,
                  12.84173
                ],
                [
                  99.74335,
                  12.83816
                ],
                [
                  99.73761,
                  12.844
                ],
                [
                  99.73365,
                  12.84428
                ],
                [
                  99.72898,
                  12.83714
                ],
                [
                  99.72217,
                  12.83406
                ],
                [
                  99.72351,
                  12.829
                ],
                [
                  99.72263,
                  12.82474
                ],
                [
                  99.71956,
                  12.82329
                ],
                [
                  99.71502,
                  12.81885
                ],
                [
                  99.7136,
                  12.81915
                ],
                [
                  99.71279,
                  12.83224
                ],
                [
                  99.70271,
                  12.84853
                ],
                [
                  99.6995,
                  12.85889
                ],
                [
                  99.69927,
                  12.86387
                ],
                [
                  99.70163,
                  12.87067
                ],
                [
                  99.69113,
                  12.87556
                ],
                [
                  99.68608,
                  12.87938
                ],
                [
                  99.68052,
                  12.88576
                ],
                [
                  99.67412,
                  12.88599
                ],
                [
                  99.64954,
                  12.88126
                ],
                [
                  99.64751,
                  12.882
                ],
                [
                  99.64593,
                  12.88527
                ],
                [
                  99.64357,
                  12.88591
                ],
                [
                  99.63565,
                  12.8799
                ],
                [
                  99.63094,
                  12.87952
                ],
                [
                  99.62573,
                  12.88675
                ],
                [
                  99.61371,
                  12.89004
                ],
                [
                  99.60252,
                  12.89559
                ],
                [
                  99.59617,
                  12.89677
                ],
                [
                  99.58236,
                  12.89417
                ],
                [
                  99.5694,
                  12.89905
                ],
                [
                  99.56126,
                  12.90494
                ],
                [
                  99.55609,
                  12.90524
                ],
                [
                  99.5521,
                  12.90832
                ],
                [
                  99.54842,
                  12.908
                ],
                [
                  99.54461,
                  12.9091
                ],
                [
                  99.54234,
                  12.91177
                ],
                [
                  99.54416,
                  12.91158
                ],
                [
                  99.5452,
                  12.91432
                ],
                [
                  99.54253,
                  12.91531
                ],
                [
                  99.54218,
                  12.91676
                ],
                [
                  99.5395,
                  12.91459
                ],
                [
                  99.53887,
                  12.9122
                ],
                [
                  99.53507,
                  12.90995
                ],
                [
                  99.53535,
                  12.91257
                ],
                [
                  99.5371,
                  12.91283
                ],
                [
                  99.53787,
                  12.9142
                ],
                [
                  99.53474,
                  12.91618
                ],
                [
                  99.53705,
                  12.92394
                ],
                [
                  99.53643,
                  12.92787
                ],
                [
                  99.53366,
                  12.92824
                ],
                [
                  99.52924,
                  12.92464
                ],
                [
                  99.52466,
                  12.92599
                ],
                [
                  99.52417,
                  12.92687
                ],
                [
                  99.52588,
                  12.92998
                ],
                [
                  99.52455,
                  12.9309
                ],
                [
                  99.52037,
                  12.93013
                ],
                [
                  99.51921,
                  12.93326
                ],
                [
                  99.51608,
                  12.93163
                ],
                [
                  99.50759,
                  12.93375
                ],
                [
                  99.50079,
                  12.9332
                ],
                [
                  99.49687,
                  12.94258
                ],
                [
                  99.49166,
                  12.94388
                ],
                [
                  99.48984,
                  12.9494
                ],
                [
                  99.4883,
                  12.95025
                ],
                [
                  99.48633,
                  12.94913
                ],
                [
                  99.48429,
                  12.95116
                ],
                [
                  99.48712,
                  12.95274
                ],
                [
                  99.4829,
                  12.95704
                ],
                [
                  99.48558,
                  12.96121
                ],
                [
                  99.48316,
                  12.96274
                ],
                [
                  99.48357,
                  12.96535
                ],
                [
                  99.48702,
                  12.96518
                ],
                [
                  99.48722,
                  12.96865
                ],
                [
                  99.48429,
                  12.97011
                ],
                [
                  99.48354,
                  12.97412
                ],
                [
                  99.47419,
                  12.9755
                ],
                [
                  99.4704,
                  12.97319
                ],
                [
                  99.4707,
                  12.97643
                ],
                [
                  99.4744,
                  12.97778
                ],
                [
                  99.47504,
                  12.97927
                ],
                [
                  99.47182,
                  12.97973
                ],
                [
                  99.46916,
                  12.9777
                ],
                [
                  99.46362,
                  12.97984
                ],
                [
                  99.46307,
                  12.98122
                ],
                [
                  99.46594,
                  12.98354
                ],
                [
                  99.46246,
                  12.98692
                ],
                [
                  99.46171,
                  12.99094
                ],
                [
                  99.45903,
                  12.99147
                ],
                [
                  99.45522,
                  12.99428
                ],
                [
                  99.45803,
                  12.99619
                ],
                [
                  99.45789,
                  12.99837
                ],
                [
                  99.4598,
                  13.00026
                ],
                [
                  99.46404,
                  12.99912
                ],
                [
                  99.46419,
                  13.0025
                ],
                [
                  99.46592,
                  13.00434
                ],
                [
                  99.46531,
                  13.00539
                ],
                [
                  99.46224,
                  13.00595
                ],
                [
                  99.46208,
                  13.00757
                ],
                [
                  99.4642,
                  13.00964
                ],
                [
                  99.46092,
                  13.00972
                ],
                [
                  99.4582,
                  13.01324
                ],
                [
                  99.45846,
                  13.01546
                ],
                [
                  99.45568,
                  13.01593
                ],
                [
                  99.45585,
                  13.01798
                ],
                [
                  99.45908,
                  13.01805
                ],
                [
                  99.46251,
                  13.02031
                ],
                [
                  99.46503,
                  13.01789
                ],
                [
                  99.46884,
                  13.02006
                ],
                [
                  99.46784,
                  13.02189
                ],
                [
                  99.47065,
                  13.02499
                ],
                [
                  99.47676,
                  13.02692
                ],
                [
                  99.4765,
                  13.03022
                ],
                [
                  99.47841,
                  13.03072
                ],
                [
                  99.47845,
                  13.03216
                ],
                [
                  99.48838,
                  13.03355
                ],
                [
                  99.49683,
                  13.02998
                ],
                [
                  99.49942,
                  13.03383
                ],
                [
                  99.50632,
                  13.03526
                ],
                [
                  99.51014,
                  13.03771
                ],
                [
                  99.50918,
                  13.04074
                ],
                [
                  99.51028,
                  13.04337
                ],
                [
                  99.51457,
                  13.04749
                ],
                [
                  99.51773,
                  13.04906
                ],
                [
                  99.52504,
                  13.04957
                ],
                [
                  99.52781,
                  13.04724
                ],
                [
                  99.53225,
                  13.04639
                ],
                [
                  99.53829,
                  13.05065
                ],
                [
                  99.53976,
                  13.05407
                ],
                [
                  99.55158,
                  13.06107
                ],
                [
                  99.55775,
                  13.06263
                ],
                [
                  99.56018,
                  13.06191
                ],
                [
                  99.56031,
                  13.05586
                ],
                [
                  99.56233,
                  13.05198
                ],
                [
                  99.55938,
                  13.04772
                ],
                [
                  99.56467,
                  13.04611
                ],
                [
                  99.56885,
                  13.04283
                ],
                [
                  99.56845,
                  13.03987
                ],
                [
                  99.57142,
                  13.03924
                ],
                [
                  99.56889,
                  13.03486
                ],
                [
                  99.57214,
                  13.03174
                ],
                [
                  99.57186,
                  13.02819
                ],
                [
                  99.57281,
                  13.02728
                ],
                [
                  99.57382,
                  13.02704
                ],
                [
                  99.57498,
                  13.0325
                ],
                [
                  99.57808,
                  13.03296
                ],
                [
                  99.57839,
                  13.03907
                ],
                [
                  99.58193,
                  13.04076
                ],
                [
                  99.58611,
                  13.04729
                ],
                [
                  99.5965,
                  13.05226
                ],
                [
                  99.59591,
                  13.05513
                ],
                [
                  99.60048,
                  13.05714
                ],
                [
                  99.60121,
                  13.06141
                ],
                [
                  99.60704,
                  13.06607
                ],
                [
                  99.60963,
                  13.06541
                ],
                [
                  99.61129,
                  13.06039
                ],
                [
                  99.61481,
                  13.05785
                ],
                [
                  99.615,
                  13.05119
                ],
                [
                  99.61962,
                  13.04904
                ],
                [
                  99.62069,
                  13.04512
                ],
                [
                  99.6248,
                  13.04252
                ],
                [
                  99.62483,
                  13.04015
                ]
              ]
            ]
          }
        },
        {
          "geocode": "760801",
          "tambon": "ต.แก่งกระจาน",
          "amphoe": "อ.แก่งกระจาน",
          "province": "จ.เพชรบุรี",
          "region_id": "5",
          "region_name": "ภาคตะวันตก",
          "station": "วัดคะเมยกาญจนผลาราม",
          "latitude": 13.00169,
          "longitude": 99.5863,
          "sum_rainfall_mm": 0.0,
          "observed_at": "2026-12-31T16:00:00+07:00",
          "geometry": {
            "rings": [
              [
                [
                  99.62483,
                  13.04015
                ],
                [
                  99.62164,
                  13.03887
                ],
                [
                  99.62114,
                  13.03638
                ],
                [
                  99.64127,
                  13.01688
                ],
                [
                  99.6589,
                  13.00175
                ],
                [
                  99.65924,
                  12.99929
                ],
                [
                  99.66328,
                  12.99352
                ],
                [
                  99.66596,
                  12.9865
                ],
                [
                  99.66549,
                  12.97501
                ],
                [
                  99.66376,
                  12.96931
                ],
                [
                  99.66864,
                  12.96638
                ],
                [
                  99.67656,
                  12.96447
                ],
                [
                  99.67912,
                  12.95816
                ],
                [
                  99.6776,
                  12.95117
                ],
                [
                  99.68019,
                  12.94655
                ],
                [
                  99.68126,
                  12.94132
                ],
                [
                  99.68394,
                  12.94096
                ],
                [
                  99.68773,
                  12.93775
                ],
                [
                  99.69247,
                  12.93585
                ],
                [
                  99.70795,
                  12.93554
                ],
                [
                  99.70967,
                  12.93428
                ],
                [
                  99.71735,
                  12.9257
                ],
                [
                  99.71778,
                  12.92058
                ],
                [
                  99.72367,
                  12.90476
                ],
                [
                  99.72342,
                  12.89999
                ],
                [
                  99.72568,
                  12.90028
                ],
                [
                  99.72957,
                  12.89792
                ],
                [
                  99.74055,
                  12.89571
                ],
                [
                  99.73573,
                  12.88582
                ],
                [
                  99.7341,
                  12.87931
                ],
                [
                  99.74173,
                  12.87177
                ],
                [
                  99.74352,
                  12.86818
                ],
                [
                  99.75032,
                  12.86558
                ],
                [
                  99.75144,
                  12.86416
                ],
                [
                  99.75378,
                  12.85967
                ],
                [
                  99.7561,
                  12.84931
                ],
                [
                  99.76173,
                  12.84259
                ],
                [
                  99.75366,
                  12.83513
                ],
                [
                  99.75065,
                  12.83432
                ],
                [
                  99.7497,
                  12.83503
                ],
                [
                  99.74715,
                  12.84156
                ],
                [
                  99.7458,
                  12.84173
                ],
                [
                  99.74335,
                  12.83816
                ],
                [
                  99.73761,
                  12.844
                ],
                [
                  99.73365,
                  12.84428
                ],
                [
                  99.72898,
                  12.83714
                ],
                [
                  99.72217,
                  12.83406
                ],
                [
                  99.72351,
                  12.829
                ],
                [
                  99.72263,
                  12.82474
                ],
                [
                  99.71956,
                  12.82329
                ],
                [
                  99.71502,
                  12.81885
                ],
                [
                  99.7136,
                  12.81915
                ],
                [
                  99.71279,
                  12.83224
                ],
                [
                  99.70271,
                  12.84853
                ],
                [
                  99.6995,
                  12.85889
                ],
                [
                  99.69927,
                  12.86387
                ],
                [
                  99.70163,
                  12.87067
                ],
                [
                  99.69113,
                  12.87556
                ],
                [
                  99.68608,
                  12.87938
                ],
                [
                  99.68052,
                  12.88576
                ],
                [
                  99.67412,
                  12.88599
                ],
                [
                  99.64954,
                  12.88126
                ],
                [
                  99.64751,
                  12.882
                ],
                [
                  99.64593,
                  12.88527
                ],
                [
                  99.64357,
                  12.88591
                ],
                [
                  99.63565,
                  12.8799
                ],
                [
                  99.63094,
                  12.87952
                ],
                [
                  99.62573,
                  12.88675
                ],
                [
                  99.61371,
                  12.89004
                ],
                [
                  99.60252,
                  12.89559
                ],
                [
                  99.59617,
                  12.89677
                ],
                [
                  99.58236,
                  12.89417
                ],
                [
                  99.5694,
                  12.89905
                ],
                [
                  99.56126,
                  12.90494
                ],
                [
                  99.55609,
                  12.90524
                ],
                [
                  99.5521,
                  12.90832
                ],
                [
                  99.54842,
                  12.908
                ],
                [
                  99.54461,
                  12.9091
                ],
                [
                  99.54234,
                  12.91177
                ],
                [
                  99.54416,
                  12.91158
                ],
                [
                  99.5452,
                  12.91432
                ],
                [
                  99.54253,
                  12.91531
                ],
                [
                  99.54218,
                  12.91676
                ],
                [
                  99.5395,
                  12.91459
                ],
                [
                  99.53887,
                  12.9122
                ],
                [
                  99.53507,
                  12.90995
                ],
                [
                  99.53535,
                  12.91257
                ],
                [
                  99.5371,
                  12.91283
                ],
                [
                  99.53787,
                  12.9142
                ],
                [
                  99.53474,
                  12.91618
                ],
                [
                  99.53705,
                  12.92394
                ],
                [
                  99.53643,
                  12.92787
                ],
                [
                  99.53366,
                  12.92824
                ],
                [
                  99.52924,
                  12.92464
                ],
                [
                  99.52466,
                  12.92599
                ],
                [
                  99.52417,
                  12.92687
                ],
                [
                  99.52588,
                  12.92998
                ],
                [
                  99.52455,
                  12.9309
                ],
                [
                  99.52037,
                  12.93013
                ],
                [
                  99.51921,
                  12.93326
                ],
                [
                  99.51608,
                  12.93163
                ],
                [
                  99.50759,
                  12.93375
                ],
                [
                  99.50079,
                  12.9332
                ],
                [
                  99.49687,
                  12.94258
                ],
                [
                  99.49166,
                  12.94388
                ],
                [
                  99.48984,
                  12.9494
                ],
                [
                  99.4883,
                  12.95025
                ],
                [
                  99.48633,
                  12.94913
                ],
                [
                  99.48429,
                  12.95116
                ],
                [
                  99.48712,
                  12.95274
                ],
                [
                  99.4829,
                  12.95704
                ],
                [
                  99.48558,
                  12.96121
                ],
                [
                  99.48316,
                  12.96274
                ],
                [
                  99.48357,
                  12.96535
                ],
                [
                  99.48702,
                  12.96518
                ],
                [
                  99.48722,
                  12.96865
                ],
                [
                  99.48429,
                  12.97011
                ],
                [
                  99.48354,
                  12.97412
                ],
                [
                  99.47419,
                  12.9755
                ],
                [
                  99.4704,
                  12.97319
                ],
                [
                  99.4707,
                  12.97643
                ],
                [
                  99.4744,
                  12.97778
                ],
                [
                  99.47504,
                  12.97927
                ],
                [
                  99.47182,
                  12.97973
                ],
                [
                  99.46916,
                  12.9777
                ],
                [
                  99.46362,
                  12.97984
                ],
                [
                  99.46307,
                  12.98122
                ],
                [
                  99.46594,
                  12.98354
                ],
                [
                  99.46246,
                  12.98692
                ],
                [
                  99.46171,
                  12.99094
                ],
                [
                  99.45903,
                  12.99147
                ],
                [
                  99.45522,
                  12.99428
                ],
                [
                  99.45803,
                  12.99619
                ],
                [
                  99.45789,
                  12.99837
                ],
                [
                  99.4598,
                  13.00026
                ],
                [
                  99.46404,
                  12.99912
                ],
                [
                  99.46419,
                  13.0025
                ],
                [
                  99.46592,
                  13.00434
                ],
                [
                  99.46531,
                  13.00539
                ],
                [
                  99.46224,
                  13.00595
                ],
                [
                  99.46208,
                  13.00757
                ],
                [
                  99.4642,
                  13.00964
                ],
                [
                  99.46092,
                  13.00972
                ],
                [
                  99.4582,
                  13.01324
                ],
                [
                  99.45846,
                  13.01546
                ],
                [
                  99.45568,
                  13.01593
                ],
                [
                  99.45585,
                  13.01798
                ],
                [
                  99.45908,
                  13.01805
                ],
                [
                  99.46251,
                  13.02031
                ],
                [
                  99.46503,
                  13.01789
                ],
                [
                  99.46884,
                  13.02006
                ],
                [
                  99.46784,
                  13.02189
                ],
                [
                  99.47065,
                  13.02499
                ],
                [
                  99.47676,
                  13.02692
                ],
                [
                  99.4765,
                  13.03022
                ],
                [
                  99.47841,
                  13.03072
                ],
                [
                  99.47845,
                  13.03216
                ],
                [
                  99.48838,
                  13.03355
                ],
                [
                  99.49683,
                  13.02998
                ],
                [
                  99.49942,
                  13.03383
                ],
                [
                  99.50632,
                  13.03526
                ],
                [
                  99.51014,
                  13.03771
                ],
                [
                  99.50918,
                  13.04074
                ],
                [
                  99.51028,
                  13.04337
                ],
                [
                  99.51457,
                  13.04749
                ],
                [
                  99.51773,
                  13.04906
                ],
                [
                  99.52504,
                  13.04957
                ],
                [
                  99.52781,
                  13.04724
                ],
                [
                  99.53225,
                  13.04639
                ],
                [
                  99.53829,
                  13.05065
                ],
                [
                  99.53976,
                  13.05407
                ],
                [
                  99.55158,
                  13.06107
                ],
                [
                  99.55775,
                  13.06263
                ],
                [
                  99.56018,
                  13.06191
                ],
                [
                  99.56031,
                  13.05586
                ],
                [
                  99.56233,
                  13.05198
                ],
                [
                  99.55938,
                  13.04772
                ],
                [
                  99.56467,
                  13.04611
                ],
                [
                  99.56885,
                  13.04283
                ],
                [
                  99.56845,
                  13.03987
                ],
                [
                  99.57142,
                  13.03924
                ],
                [
                  99.56889,
                  13.03486
                ],
                [
                  99.57214,
                  13.03174
                ],
                [
                  99.57186,
                  13.02819
                ],
                [
                  99.57281,
                  13.02728
                ],
                [
                  99.57382,
                  13.02704
                ],
                [
                  99.57498,
                  13.0325
                ],
                [
                  99.57808,
                  13.03296
                ],
                [
                  99.57839,
                  13.03907
                ],
                [
                  99.58193,
                  13.04076
                ],
                [
                  99.58611,
                  13.04729
                ],
                [
                  99.5965,
                  13.05226
                ],
                [
                  99.59591,
                  13.05513
                ],
                [
                  99.60048,
                  13.05714
                ],
                [
                  99.60121,
                  13.06141
                ],
                [
                  99.60704,
                  13.06607
                ],
                [
                  99.60963,
                  13.06541
                ],
                [
                  99.61129,
                  13.06039
                ],
                [
                  99.61481,
                  13.05785
                ],
                [
                  99.615,
                  13.05119
                ],
                [
                  99.61962,
                  13.04904
                ],
                [
                  99.62069,
                  13.04512
                ],
                [
                  99.6248,
                  13.04252
                ],
                [
                  99.62483,
                  13.04015
                ]
              ]
            ]
          }
        },
        {
          "geocode": "760804",
          "tambon": "ต.ป่าเด็ง",
          "amphoe": "อ.แก่งกระจาน",
          "province": "จ.เพชรบุรี",
          "region_id": "5",
          "region_name": "ภาคตะวันตก",
          "station": "หน่วยจัดการต้นน้ำและพัฒนาชุมชนในพื้นที่ป่าอนุรักษ์ปราณบุรี",
          "latitude": 12.611995,
          "longitude": 99.54675,
          "sum_rainfall_mm": 0.0,
          "observed_at": "2026-12-31T16:00:00+07:00",
          "geometry": {
            "rings": [
              [
                [
                  99.58092,
                  12.74471
                ],
                [
                  99.58965,
                  12.73973
                ],
                [
                  99.59696,
                  12.73884
                ],
                [
                  99.60513,
                  12.73942
                ],
                [
                  99.60261,
                  12.7331
                ],
                [
                  99.60264,
                  12.72416
                ],
                [
                  99.60848,
                  12.72151
                ],
                [
                  99.61637,
                  12.71527
                ],
                [
                  99.61603,
                  12.71122
                ],
                [
                  99.61756,
                  12.70525
                ],
                [
                  99.61547,
                  12.69359
                ],
                [
                  99.61784,
                  12.68091
                ],
                [
                  99.61616,
                  12.6635
                ],
                [
                  99.61633,
                  12.65361
                ],
                [
                  99.61696,
                  12.64025
                ],
                [
                  99.61872,
                  12.6371
                ],
                [
                  99.61898,
                  12.623
                ],
                [
                  99.61759,
                  12.61961
                ],
                [
                  99.61791,
                  12.60992
                ],
                [
                  99.62835,
                  12.60001
                ],
                [
                  99.62628,
                  12.59879
                ],
                [
                  99.62577,
                  12.59503
                ],
                [
                  99.62277,
                  12.59201
                ],
                [
                  99.62163,
                  12.58699
                ],
                [
                  99.61594,
                  12.58198
                ],
                [
                  99.59036,
                  12.57047
                ],
                [
                  99.58731,
                  12.56794
                ],
                [
                  99.58515,
                  12.56856
                ],
                [
                  99.58416,
                  12.57286
                ],
                [
                  99.57903,
                  12.57923
                ],
                [
                  99.5759,
                  12.57707
                ],
                [
                  99.57335,
                  12.57678
                ],
                [
                  99.56816,
                  12.57833
                ],
                [
                  99.55931,
                  12.57779
                ],
                [
                  99.5482,
                  12.57991
                ],
                [
                  99.54054,
                  12.57858
                ],
                [
                  99.53666,
                  12.58111
                ],
                [
                  99.53976,
                  12.57504
                ],
                [
                  99.53584,
                  12.57293
                ],
                [
                  99.53446,
                  12.56947
                ],
                [
                  99.53227,
                  12.56764
                ],
                [
                  99.52603,
                  12.56554
                ],
                [
                  99.52337,
                  12.56181
                ],
                [
                  99.5201,
                  12.56158
                ],
                [
                  99.51182,
                  12.56831
                ],
                [
                  99.50586,
                  12.56943
                ],
                [
                  99.49856,
                  12.57417
                ],
                [
                  99.49687,
                  12.5936
                ],
                [
                  99.49447,
                  12.59076
                ],
                [
                  99.49191,
                  12.5899
                ],
                [
                  99.4879,
                  12.59078
                ],
                [
                  99.48448,
                  12.58874
                ],
                [
                  99.47919,
                  12.59028
                ],
                [
                  99.47303,
                  12.58886
                ],
                [
                  99.46844,
                  12.58613
                ],
                [
                  99.4642,
                  12.58559
                ],
                [
                  99.46104,
                  12.58163
                ],
                [
                  99.45449,
                  12.57913
                ],
                [
                  99.44498,
                  12.58149
                ],
                [
                  99.44147,
                  12.58088
                ],
                [
                  99.43655,
                  12.58585
                ],
                [
                  99.43395,
                  12.5908
                ],
                [
                  99.43118,
                  12.5913
                ],
                [
                  99.42817,
                  12.59456
                ],
                [
                  99.42503,
                  12.5956
                ],
                [
                  99.4229,
                  12.60269
                ],
                [
                  99.42044,
                  12.60512
                ],
                [
                  99.42023,
                  12.60855
                ],
                [
                  99.41781,
                  12.60982
                ],
                [
                  99.41235,
                  12.61595
                ],
                [
                  99.40466,
                  12.61388
                ],
                [
                  99.39815,
                  12.61391
                ],
                [
                  99.39197,
                  12.61488
                ],
                [
                  99.38995,
                  12.61673
                ],
                [
                  99.3863,
                  12.61779
                ],
                [
                  99.37934,
                  12.61539
                ],
                [
                  99.37751,
                  12.6222
                ],
                [
                  99.37091,
                  12.62214
                ],
                [
                  99.36594,
                  12.62493
                ],
                [
                  99.36703,
                  12.63314
                ],
                [
                  99.36618,
                  12.63443
                ],
                [
                  99.35661,
                  12.63597
                ],
                [
                  99.35467,
                  12.63737
                ],
                [
                  99.35423,
                  12.6405
                ],
                [
                  99.35097,
                  12.64038
                ],
                [
                  99.34775,
                  12.63875
                ],
                [
                  99.34648,
                  12.63965
                ],
                [
                  99.34362,
                  12.64213
                ],
                [
                  99.34501,
                  12.64815
                ],
                [
                  99.33875,
                  12.65914
                ],
                [
                  99.33867,
                  12.66137
                ],
                [
                  99.33234,
                  12.66508
                ],
                [
                  99.33446,
                  12.67465
                ],
                [
                  99.3369,
                  12.6777
                ],
                [
                  99.34768,
                  12.6848
                ],
                [
                  99.34907,
                  12.68776
                ],
                [
                  99.34984,
                  12.69514
                ],
                [
                  99.35384,
                  12.69891
                ],
                [
                  99.35619,
                  12.69966
                ],
                [
                  99.36644,
                  12.6959
                ],
                [
                  99.37822,
                  12.69544
                ],
                [
                  99.38708,
                  12.69223
                ],
                [
                  99.41485,
                  12.70152
                ],
                [
                  99.43176,
                  12.70577
                ],
                [
                  99.446,
                  12.70745
                ],
                [
                  99.47057,
                  12.7071
                ],
                [
                  99.48837,
                  12.71783
                ],
                [
                  99.51492,
                  12.72602
                ],
                [
                  99.52256,
                  12.73146
                ],
                [
                  99.52694,
                  12.73642
                ],
                [
                  99.52831,
                  12.73921
                ],
                [
                  99.52851,
                  12.74959
                ],
                [
                  99.53096,
                  12.75381
                ],
                [
                  99.54536,
                  12.76719
                ],
                [
                  99.58092,
                  12.74471
                ]
              ]
            ]
          }
        },
        {
          "geocode": "760804",
          "tambon": "ต.ป่าเด็ง",
          "amphoe": "อ.แก่งกระจาน",
          "province": "จ.เพชรบุรี",
          "region_id": "5",
          "region_name": "ภาคตะวันตก",
          "station": "รร.ตชด. นเรศวรบ้านห้วยโสก",
          "latitude": 12.66014,
          "longitude": 99.53867,
          "sum_rainfall_mm": 0.0,
          "observed_at": "2026-12-31T16:00:00+07:00",
          "geometry": {
            "rings": [
              [
                [
                  99.58092,
                  12.74471
                ],
                [
                  99.58965,
                  12.73973
                ],
                [
                  99.59696,
                  12.73884
                ],
                [
                  99.60513,
                  12.73942
                ],
                [
                  99.60261,
                  12.7331
                ],
                [
                  99.60264,
                  12.72416
                ],
                [
                  99.60848,
                  12.72151
                ],
                [
                  99.61637,
                  12.71527
                ],
                [
                  99.61603,
                  12.71122
                ],
                [
                  99.61756,
                  12.70525
                ],
                [
                  99.61547,
                  12.69359
                ],
                [
                  99.61784,
                  12.68091
                ],
                [
                  99.61616,
                  12.6635
                ],
                [
                  99.61633,
                  12.65361
                ],
                [
                  99.61696,
                  12.64025
                ],
                [
                  99.61872,
                  12.6371
                ],
                [
                  99.61898,
                  12.623
                ],
                [
                  99.61759,
                  12.61961
                ],
                [
                  99.61791,
                  12.60992
                ],
                [
                  99.62835,
                  12.60001
                ],
                [
                  99.62628,
                  12.59879
                ],
                [
                  99.62577,
                  12.59503
                ],
                [
                  99.62277,
                  12.59201
                ],
                [
                  99.62163,
                  12.58699
                ],
                [
                  99.61594,
                  12.58198
                ],
                [
                  99.59036,
                  12.57047
                ],
                [
                  99.58731,
                  12.56794
                ],
                [
                  99.58515,
                  12.56856
                ],
                [
                  99.58416,
                  12.57286
                ],
                [
                  99.57903,
                  12.57923
                ],
                [
                  99.5759,
                  12.57707
                ],
                [
                  99.57335,
                  12.57678
                ],
                [
                  99.56816,
                  12.57833
                ],
                [
                  99.55931,
                  12.57779
                ],
                [
                  99.5482,
                  12.57991
                ],
                [
                  99.54054,
                  12.57858
                ],
                [
                  99.53666,
                  12.58111
                ],
                [
                  99.53976,
                  12.57504
                ],
                [
                  99.53584,
                  12.57293
                ],
                [
                  99.53446,
                  12.56947
                ],
                [
                  99.53227,
                  12.56764
                ],
                [
                  99.52603,
                  12.56554
                ],
                [
                  99.52337,
                  12.56181
                ],
                [
                  99.5201,
                  12.56158
                ],
                [
                  99.51182,
                  12.56831
                ],
                [
                  99.50586,
                  12.56943
                ],
                [
                  99.49856,
                  12.57417
                ],
                [
                  99.49687,
                  12.5936
                ],
                [
                  99.49447,
                  12.59076
                ],
                [
                  99.49191,
                  12.5899
                ],
                [
                  99.4879,
                  12.59078
                ],
                [
                  99.48448,
                  12.58874
                ],
                [
                  99.47919,
                  12.59028
                ],
                [
                  99.47303,
                  12.58886
                ],
                [
                  99.46844,
                  12.58613
                ],
                [
                  99.4642,
                  12.58559
                ],
                [
                  99.46104,
                  12.58163
                ],
                [
                  99.45449,
                  12.57913
                ],
                [
                  99.44498,
                  12.58149
                ],
                [
                  99.44147,
                  12.58088
                ],
                [
                  99.43655,
                  12.58585
                ],
                [
                  99.43395,
                  12.5908
                ],
                [
                  99.43118,
                  12.5913
                ],
                [
                  99.42817,
                  12.59456
                ],
                [
                  99.42503,
                  12.5956
                ],
                [
                  99.4229,
                  12.60269
                ],
                [
                  99.42044,
                  12.60512
                ],
                [
                  99.42023,
                  12.60855
                ],
                [
                  99.41781,
                  12.60982
                ],
                [
                  99.41235,
                  12.61595
                ],
                [
                  99.40466,
                  12.61388
                ],
                [
                  99.39815,
                  12.61391
                ],
                [
                  99.39197,
                  12.61488
                ],
                [
                  99.38995,
                  12.61673
                ],
                [
                  99.3863,
                  12.61779
                ],
                [
                  99.37934,
                  12.61539
                ],
                [
                  99.37751,
                  12.6222
                ],
                [
                  99.37091,
                  12.62214
                ],
                [
                  99.36594,
                  12.62493
                ],
                [
                  99.36703,
                  12.63314
                ],
                [
                  99.36618,
                  12.63443
                ],
                [
                  99.35661,
                  12.63597
                ],
                [
                  99.35467,
                  12.63737
                ],
                [
                  99.35423,
                  12.6405
                ],
                [
                  99.35097,
                  12.64038
                ],
                [
                  99.34775,
                  12.63875
                ],
                [
                  99.34648,
                  12.63965
                ],
                [
                  99.34362,
                  12.64213
                ],
                [
                  99.34501,
                  12.64815
                ],
                [
                  99.33875,
                  12.65914
                ],
                [
                  99.33867,
                  12.66137
                ],
                [
                  99.33234,
                  12.66508
                ],
                [
                  99.33446,
                  12.67465
                ],
                [
                  99.3369,
                  12.6777
                ],
                [
                  99.34768,
                  12.6848
                ],
                [
                  99.34907,
                  12.68776
                ],
                [
                  99.34984,
                  12.69514
                ],
                [
                  99.35384,
                  12.69891
                ],
                [
                  99.35619,
                  12.69966
                ],
                [
                  99.36644,
                  12.6959
                ],
                [
                  99.37822,
                  12.69544
                ],
                [
                  99.38708,
                  12.69223
                ],
                [
                  99.41485,
                  12.70152
                ],
                [
                  99.43176,
                  12.70577
                ],
                [
                  99.446,
                  12.70745
                ],
                [
                  99.47057,
                  12.7071
                ],
                [
                  99.48837,
                  12.71783
                ],
                [
                  99.51492,
                  12.72602
                ],
                [
                  99.52256,
                  12.73146
                ],
                [
                  99.52694,
                  12.73642
                ],
                [
                  99.52831,
                  12.73921
                ],
                [
                  99.52851,
                  12.74959
                ],
                [
                  99.53096,
                  12.75381
                ],
                [
                  99.54536,
                  12.76719
                ],
                [
                  99.58092,
                  12.74471
                ]
              ]
            ]
          }
        },
        {
          "geocode": "760805",
          "tambon": "ต.พุสวรรค์",
          "amphoe": "อ.แก่งกระจาน",
          "province": "จ.เพชรบุรี",
          "region_id": "5",
          "region_name": "ภาคตะวันตก",
          "station": "อบต.พุสวรรค์",
          "latitude": 13.00646,
          "longitude": 99.7397,
          "sum_rainfall_mm": 0.0,
          "observed_at": "2026-12-31T16:00:00+07:00",
          "geometry": {
            "rings": [
              [
                [
                  99.72732,
                  13.03185
                ],
                [
                  99.72811,
                  13.03065
                ],
                [
                  99.72992,
                  13.03094
                ],
                [
                  99.73448,
                  13.02911
                ],
                [
                  99.74084,
                  13.02216
                ],
                [
                  99.74264,
                  13.01745
                ],
                [
                  99.75145,
                  13.01273
                ],
                [
                  99.77159,
                  12.99763
                ],
                [
                  99.78,
                  12.98445
                ],
                [
                  99.78325,
                  12.97578
                ],
                [
                  99.77007,
                  12.96834
                ],
                [
                  99.76598,
                  12.96752
                ],
                [
                  99.76132,
                  12.96939
                ],
                [
                  99.76018,
                  12.9725
                ],
                [
                  99.75205,
                  12.9756
                ],
                [
                  99.74327,
                  12.97692
                ],
                [
                  99.73494,
                  12.97224
                ],
                [
                  99.73333,
                  12.97241
                ],
                [
                  99.73027,
                  12.97654
                ],
                [
                  99.72837,
                  12.97691
                ],
                [
                  99.72551,
                  12.97623
                ],
                [
                  99.72113,
                  12.97283
                ],
                [
                  99.71743,
                  12.9738
                ],
                [
                  99.71199,
                  12.97349
                ],
                [
                  99.70885,
                  12.97798
                ],
                [
                  99.70532,
                  12.97891
                ],
                [
                  99.69901,
                  12.97804
                ],
                [
                  99.69343,
                  12.97999
                ],
                [
                  99.68847,
                  12.98537
                ],
                [
                  99.68592,
                  12.98638
                ],
                [
                  99.67996,
                  12.98786
                ],
                [
                  99.67179,
                  12.98587
                ],
                [
                  99.66941,
                  12.98699
                ],
                [
                  99.66588,
                  12.98674
                ],
                [
                  99.66209,
                  12.99578
                ],
                [
                  99.65924,
                  12.99929
                ],
                [
                  99.6589,
                  13.00175
                ],
                [
                  99.64127,
                  13.01688
                ],
                [
                  99.62287,
                  13.03454
                ],
                [
                  99.62104,
                  13.03788
                ],
                [
                  99.62754,
                  13.04122
                ],
                [
                  99.63849,
                  13.04121
                ],
                [
                  99.66038,
                  13.0297
                ],
                [
                  99.67595,
                  13.03035
                ],
                [
                  99.68519,
                  13.02872
                ],
                [
                  99.70978,
                  13.02756
                ],
                [
                  99.72165,
                  13.02889
                ],
                [
                  99.72732,
                  13.03185
                ]
              ]
            ]
          }
        },
        {
          "geocode": "760802",
          "tambon": "ต.สองพี่น้อง",
          "amphoe": "อ.แก่งกระจาน",
          "province": "จ.เพชรบุรี",
          "region_id": "5",
          "region_name": "ภาคตะวันตก",
          "station": "อบต.สองพี่น้อง",
          "latitude": 12.87273,
          "longitude": 99.6842,
          "sum_rainfall_mm": 0.0,
          "observed_at": "2026-12-31T16:00:00+07:00",
          "geometry": {
            "rings": [
              [
                [
                  99.49687,
                  12.94258
                ],
                [
                  99.50103,
                  12.93309
                ],
                [
                  99.50759,
                  12.93375
                ],
                [
                  99.51608,
                  12.93163
                ],
                [
                  99.51921,
                  12.93326
                ],
                [
                  99.52037,
                  12.93013
                ],
                [
                  99.52455,
                  12.9309
                ],
                [
                  99.52588,
                  12.92998
                ],
                [
                  99.52417,
                  12.92687
                ],
                [
                  99.52466,
                  12.92599
                ],
                [
                  99.52924,
                  12.92464
                ],
                [
                  99.53366,
                  12.92824
                ],
                [
                  99.53622,
                  12.92806
                ],
                [
                  99.53709,
                  12.92424
                ],
                [
                  99.53474,
                  12.91618
                ],
                [
                  99.53787,
                  12.9142
                ],
                [
                  99.5371,
                  12.91283
                ],
                [
                  99.53535,
                  12.91257
                ],
                [
                  99.53507,
                  12.90995
                ],
                [
                  99.53887,
                  12.9122
                ],
                [
                  99.5395,
                  12.91459
                ],
                [
                  99.54218,
                  12.91676
                ],
                [
                  99.54253,
                  12.91531
                ],
                [
                  99.5452,
                  12.91432
                ],
                [
                  99.54416,
                  12.91158
                ],
                [
                  99.5424,
                  12.91214
                ],
                [
                  99.54409,
                  12.90937
                ],
                [
                  99.54842,
                  12.908
                ],
                [
                  99.5521,
                  12.90832
                ],
                [
                  99.55609,
                  12.90524
                ],
                [
                  99.56152,
                  12.90484
                ],
                [
                  99.5694,
                  12.89905
                ],
                [
                  99.57767,
                  12.89552
                ],
                [
                  99.58318,
                  12.89411
                ],
                [
                  99.5959,
                  12.89675
                ],
                [
                  99.60134,
                  12.89597
                ],
                [
                  99.614,
                  12.88993
                ],
                [
                  99.62546,
                  12.8869
                ],
                [
                  99.63094,
                  12.87952
                ],
                [
                  99.63565,
                  12.8799
                ],
                [
                  99.64357,
                  12.88591
                ],
                [
                  99.64593,
                  12.88527
                ],
                [
                  99.64751,
                  12.882
                ],
                [
                  99.64954,
                  12.88126
                ],
                [
                  99.67412,
                  12.88599
                ],
                [
                  99.68052,
                  12.88576
                ],
                [
                  99.68608,
                  12.87938
                ],
                [
                  99.69113,
                  12.87556
                ],
                [
                  99.70163,
                  12.87067
                ],
                [
                  99.69927,
                  12.86387
                ],
                [
                  99.6995,
                  12.85889
                ],
                [
                  99.70271,
                  12.84853
                ],
                [
                  99.71279,
                  12.83224
                ],
                [
                  99.7136,
                  12.81915
                ],
                [
                  99.71201,
                  12.81957
                ],
                [
                  99.70871,
                  12.8174
                ],
                [
                  99.70109,
                  12.82207
                ],
                [
                  99.6968,
                  12.82123
                ],
                [
                  99.69211,
                  12.81638
                ],
                [
                  99.6863,
                  12.81347
                ],
                [
                  99.6833,
                  12.81344
                ],
                [
                  99.67955,
                  12.8009
                ],
                [
                  99.67707,
                  12.79744
                ],
                [
                  99.67815,
                  12.79506
                ],
                [
                  99.6696,
                  12.79453
                ],
                [
                  99.66328,
                  12.78998
                ],
                [
                  99.65695,
                  12.78737
                ],
                [
                  99.65492,
                  12.7876
                ],
                [
                  99.65146,
                  12.79116
                ],
                [
                  99.64912,
                  12.79188
                ],
                [
                  99.64475,
                  12.78789
                ],
                [
                  99.62238,
                  12.78554
                ],
                [
                  99.60836,
                  12.78708
                ],
                [
                  99.59187,
                  12.79264
                ],
                [
                  99.5782,
                  12.8131
                ],
                [
                  99.56834,
                  12.82336
                ],
                [
                  99.56323,
                  12.83235
                ],
                [
                  99.56037,
                  12.84027
                ],
                [
                  99.57263,
                  12.85546
                ],
                [
                  99.57837,
                  12.86023
                ],
                [
                  99.55553,
                  12.87759
                ],
                [
                  99.54655,
                  12.89377
                ],
                [
                  99.53788,
                  12.90086
                ],
                [
                  99.52862,
                  12.89966
                ],
                [
                  99.51825,
                  12.90655
                ],
                [
                  99.50309,
                  12.90845
                ],
                [
                  99.49864,
                  12.91018
                ],
                [
                  99.4893,
                  12.91572
                ],
                [
                  99.47778,
                  12.92457
                ],
                [
                  99.46527,
                  12.93619
                ],
                [
                  99.47008,
                  12.93502
                ],
                [
                  99.47374,
                  12.93624
                ],
                [
                  99.47322,
                  12.93878
                ],
                [
                  99.46875,
                  12.94221
                ],
                [
                  99.47136,
                  12.9447
                ],
                [
                  99.47719,
                  12.94286
                ],
                [
                  99.47776,
                  12.93945
                ],
                [
                  99.47963,
                  12.93945
                ],
                [
                  99.47986,
                  12.94274
                ],
                [
                  99.47783,
                  12.94608
                ],
                [
                  99.4793,
                  12.94872
                ],
                [
                  99.48394,
                  12.94738
                ],
                [
                  99.4883,
                  12.95025
                ],
                [
                  99.49012,
                  12.94904
                ],
                [
                  99.49166,
                  12.94388
                ],
                [
                  99.49687,
                  12.94258
                ]
              ]
            ]
          }
        },
        {
          "geocode": "760806",
          "tambon": "ต.ห้วยแม่เพรียง",
          "amphoe": "อ.แก่งกระจาน",
          "province": "จ.เพชรบุรี",
          "region_id": "5",
          "region_name": "ภาคตะวันตก",
          "station": "บ้านพุไทร",
          "latitude": 12.857866,
          "longitude": 99.552015,
          "sum_rainfall_mm": 0.0,
          "observed_at": "2026-12-31T15:00:00+07:00",
          "geometry": {
            "rings": [
              [
                [
                  99.43044,
                  13.0673
                ],
                [
                  99.43239,
                  13.06566
                ],
                [
                  99.43586,
                  13.06652
                ],
                [
                  99.43396,
                  13.0642
                ],
                [
                  99.43408,
                  13.06114
                ],
                [
                  99.43682,
                  13.0598
                ],
                [
                  99.43616,
                  13.05824
                ],
                [
                  99.43954,
                  13.05538
                ],
                [
                  99.43868,
                  13.05002
                ],
                [
                  99.43581,
                  13.05061
                ],
                [
                  99.43236,
                  13.04888
                ],
                [
                  99.43198,
                  13.04758
                ],
                [
                  99.43634,
                  13.04645
                ],
                [
                  99.4369,
                  13.0432
                ],
                [
                  99.44056,
                  13.04476
                ],
                [
                  99.44033,
                  13.04066
                ],
                [
                  99.44319,
                  13.03693
                ],
                [
                  99.44841,
                  13.03712
                ],
                [
                  99.44883,
                  13.03431
                ],
                [
                  99.44497,
                  13.03251
                ],
                [
                  99.44706,
                  13.03045
                ],
                [
                  99.44712,
                  13.02483
                ],
                [
                  99.44837,
                  13.02446
                ],
                [
                  99.4504,
                  13.02637
                ],
                [
                  99.45374,
                  13.02631
                ],
                [
                  99.45431,
                  13.02362
                ],
                [
                  99.45739,
                  13.02039
                ],
                [
                  99.45573,
                  13.01867
                ],
                [
                  99.45568,
                  13.01593
                ],
                [
                  99.45846,
                  13.01546
                ],
                [
                  99.4582,
                  13.01324
                ],
                [
                  99.46092,
                  13.00972
                ],
                [
                  99.4642,
                  13.00964
                ],
                [
                  99.46192,
                  13.00701
                ],
                [
                  99.46265,
                  13.00548
                ],
                [
                  99.46586,
                  13.00484
                ],
                [
                  99.46419,
                  13.0025
                ],
                [
                  99.46425,
                  12.99934
                ],
                [
                  99.4598,
                  13.00026
                ],
                [
                  99.45789,
                  12.99837
                ],
                [
                  99.45803,
                  12.99619
                ],
                [
                  99.45522,
                  12.99428
                ],
                [
                  99.45903,
                  12.99147
                ],
                [
                  99.46171,
                  12.99094
                ],
                [
                  99.46246,
                  12.98692
                ],
                [
                  99.46582,
                  12.98378
                ],
                [
                  99.46304,
                  12.98059
                ],
                [
                  99.46916,
                  12.9777
                ],
                [
                  99.47182,
                  12.97973
                ],
                [
                  99.4746,
                  12.97984
                ],
                [
                  99.47464,
                  12.97798
                ],
                [
                  99.47054,
                  12.97621
                ],
                [
                  99.4704,
                  12.97319
                ],
                [
                  99.47419,
                  12.9755
                ],
                [
                  99.48085,
                  12.97386
                ],
                [
                  99.48315,
                  12.97451
                ],
                [
                  99.48429,
                  12.97011
                ],
                [
                  99.48722,
                  12.96865
                ],
                [
                  99.48702,
                  12.96518
                ],
                [
                  99.48368,
                  12.96564
                ],
                [
                  99.48316,
                  12.96274
                ],
                [
                  99.48558,
                  12.96121
                ],
                [
                  99.48284,
                  12.95765
                ],
                [
                  99.48344,
                  12.95563
                ],
                [
                  99.48712,
                  12.95274
                ],
                [
                  99.48669,
                  12.95175
                ],
                [
                  99.4843,
                  12.95174
                ],
                [
                  99.4863,
                  12.94873
                ],
                [
                  99.48326,
                  12.94731
                ],
                [
                  99.47984,
                  12.94873
                ],
                [
                  99.47829,
                  12.94806
                ],
                [
                  99.47787,
                  12.94582
                ],
                [
                  99.48014,
                  12.94156
                ],
                [
                  99.47892,
                  12.939
                ],
                [
                  99.47776,
                  12.93945
                ],
                [
                  99.47719,
                  12.94286
                ],
                [
                  99.47049,
                  12.94431
                ],
                [
                  99.46875,
                  12.94221
                ],
                [
                  99.47322,
                  12.93878
                ],
                [
                  99.47374,
                  12.93624
                ],
                [
                  99.4716,
                  12.9351
                ],
                [
                  99.46527,
                  12.93619
                ],
                [
                  99.46563,
                  12.93542
                ],
                [
                  99.48764,
                  12.9169
                ],
                [
                  99.49864,
                  12.91018
                ],
                [
                  99.50309,
                  12.90845
                ],
                [
                  99.51825,
                  12.90655
                ],
                [
                  99.52862,
                  12.89966
                ],
                [
                  99.53695,
                  12.90121
                ],
                [
                  99.54501,
                  12.8956
                ],
                [
                  99.55553,
                  12.87759
                ],
                [
                  99.57837,
                  12.86023
                ],
                [
                  99.57263,
                  12.85546
                ],
                [
                  99.56037,
                  12.84027
                ],
                [
                  99.56323,
                  12.83235
                ],
                [
                  99.56834,
                  12.82336
                ],
                [
                  99.5782,
                  12.8131
                ],
                [
                  99.58558,
                  12.8031
                ],
                [
                  99.58898,
                  12.79612
                ],
                [
                  99.59187,
                  12.79264
                ],
                [
                  99.59766,
                  12.79002
                ],
                [
                  99.61118,
                  12.78664
                ],
                [
                  99.62238,
                  12.78554
                ],
                [
                  99.64475,
                  12.78789
                ],
                [
                  99.64114,
                  12.78291
                ],
                [
                  99.64,
                  12.77906
                ],
                [
                  99.64133,
                  12.77594
                ],
                [
                  99.64833,
                  12.76988
                ],
                [
                  99.64781,
                  12.76321
                ],
                [
                  99.64433,
                  12.75839
                ],
                [
                  99.63543,
                  12.75629
                ],
                [
                  99.63309,
                  12.75363
                ],
                [
                  99.63032,
                  12.75554
                ],
                [
                  99.62801,
                  12.75463
                ],
                [
                  99.62526,
                  12.7561
                ],
                [
                  99.62527,
                  12.75366
                ],
                [
                  99.62171,
                  12.75586
                ],
                [
                  99.61719,
                  12.75474
                ],
                [
                  99.61386,
                  12.75733
                ],
                [
                  99.61116,
                  12.75423
                ],
                [
                  99.60687,
                  12.75177
                ],
                [
                  99.60575,
                  12.74724
                ],
                [
                  99.60633,
                  12.74281
                ],
                [
                  99.60513,
                  12.73942
                ],
                [
                  99.59696,
                  12.73884
                ],
                [
                  99.58965,
                  12.73973
                ],
                [
                  99.58419,
                  12.7421
                ],
                [
                  99.54536,
                  12.76719
                ],
                [
                  99.53096,
                  12.75381
                ],
                [
                  99.52851,
                  12.74959
                ],
                [
                  99.52831,
                  12.73921
                ],
                [
                  99.52256,
                  12.73146
                ],
                [
                  99.51492,
                  12.72602
                ],
                [
                  99.48837,
                  12.71783
                ],
                [
                  99.4713,
                  12.70741
                ],
                [
                  99.446,
                  12.70745
                ],
                [
                  99.43176,
                  12.70577
                ],
                [
                  99.41485,
                  12.70152
                ],
                [
                  99.38677,
                  12.6922
                ],
                [
                  99.37822,
                  12.69544
                ],
                [
                  99.36644,
                  12.6959
                ],
                [
                  99.35619,
                  12.69966
                ],
                [
                  99.35384,
                  12.69891
                ],
                [
                  99.34984,
                  12.69514
                ],
                [
                  99.34907,
                  12.68776
                ],
                [
                  99.34768,
                  12.6848
                ],
                [
                  99.3369,
                  12.6777
                ],
                [
                  99.33446,
                  12.67465
                ],
                [
                  99.33234,
                  12.66508
                ],
                [
                  99.32548,
                  12.66705
                ],
                [
                  99.32337,
                  12.66867
                ],
                [
                  99.31829,
                  12.66935
                ],
                [
                  99.31332,
                  12.66689
                ],
                [
                  99.30868,
                  12.66783
                ],
                [
                  99.3075,
                  12.671
                ],
                [
                  99.29793,
                  12.67702
                ],
                [
                  99.29535,
                  12.67759
                ],
                [
                  99.2959,
                  12.68145
                ],
                [
                  99.29907,
                  12.68405
                ],
                [
                  99.30011,
                  12.68991
                ],
                [
                  99.29407,
                  12.69717
                ],
                [
                  99.28939,
                  12.69894
                ],
                [
                  99.29039,
                  12.70626
                ],
                [
                  99.28851,
                  12.70994
                ],
                [
                  99.2905,
                  12.71377
                ],
                [
                  99.28996,
                  12.71566
                ],
                [
                  99.28432,
                  12.71535
                ],
                [
                  99.27828,
                  12.71758
                ],
                [
                  99.2757,
                  12.72233
                ],
                [
                  99.27143,
                  12.72526
                ],
                [
                  99.27033,
                  12.72934
                ],
                [
                  99.26444,
                  12.72572
                ],
                [
                  99.26006,
                  12.7262
                ],
                [
                  99.25273,
                  12.72386
                ],
                [
                  99.24931,
                  12.72006
                ],
                [
                  99.24455,
                  12.71989
                ],
                [
                  99.2396,
                  12.72414
                ],
                [
                  99.23431,
                  12.73517
                ],
                [
                  99.23439,
                  12.73795
                ],
                [
                  99.23127,
                  12.74151
                ],
                [
                  99.22814,
                  12.74307
                ],
                [
                  99.22762,
                  12.7442
                ],
                [
                  99.22892,
                  12.74681
                ],
                [
                  99.23222,
                  12.7482
                ],
                [
                  99.23401,
                  12.75173
                ],
                [
                  99.23456,
                  12.75483
                ],
                [
                  99.23255,
                  12.77035
                ],
                [
                  99.23466,
                  12.77796
                ],
                [
                  99.2338,
                  12.78227
                ],
                [
                  99.23114,
                  12.78383
                ],
                [
                  99.22828,
                  12.79113
                ],
                [
                  99.22906,
                  12.79856
                ],
                [
                  99.22721,
                  12.80143
                ],
                [
                  99.22475,
                  12.81121
                ],
                [
                  99.22521,
                  12.81334
                ],
                [
                  99.22306,
                  12.81427
                ],
                [
                  99.22273,
                  12.82373
                ],
                [
                  99.21924,
                  12.82356
                ],
                [
                  99.21791,
                  12.82851
                ],
                [
                  99.2116,
                  12.82634
                ],
                [
                  99.20711,
                  12.8319
                ],
                [
                  99.20644,
                  12.83587
                ],
                [
                  99.20435,
                  12.83874
                ],
                [
                  99.19868,
                  12.84047
                ],
                [
                  99.19741,
                  12.8451
                ],
                [
                  99.18961,
                  12.84591
                ],
                [
                  99.1885,
                  12.84844
                ],
                [
                  99.18607,
                  12.85032
                ],
                [
                  99.1873,
                  12.85572
                ],
                [
                  99.18525,
                  12.86211
                ],
                [
                  99.18756,
                  12.86882
                ],
                [
                  99.18739,
                  12.8772
                ],
                [
                  99.18877,
                  12.8797
                ],
                [
                  99.18544,
                  12.88385
                ],
                [
                  99.18242,
                  12.88482
                ],
                [
                  99.18113,
                  12.88706
                ],
                [
                  99.18092,
                  12.88888
                ],
                [
                  99.18356,
                  12.89285
                ],
                [
                  99.18338,
                  12.90121
                ],
                [
                  99.18171,
                  12.90703
                ],
                [
                  99.18312,
                  12.91021
                ],
                [
                  99.17893,
                  12.91719
                ],
                [
                  99.17485,
                  12.9213
                ],
                [
                  99.16594,
                  12.92477
                ],
                [
                  99.16317,
                  12.92776
                ],
                [
                  99.1679,
                  12.93015
                ],
                [
                  99.16829,
                  12.93303
                ],
                [
                  99.17119,
                  12.93537
                ],
                [
                  99.17225,
                  12.94252
                ],
                [
                  99.18469,
                  12.94466
                ],
                [
                  99.18626,
                  12.94843
                ],
                [
                  99.18841,
                  12.94933
                ],
                [
                  99.1886,
                  12.95184
                ],
                [
                  99.19362,
                  12.95357
                ],
                [
                  99.19542,
                  12.95639
                ],
                [
                  99.19542,
                  12.96018
                ],
                [
                  99.19335,
                  12.96563
                ],
                [
                  99.18987,
                  12.96769
                ],
                [
                  99.18718,
                  12.9763
                ],
                [
                  99.19523,
                  12.97606
                ],
                [
                  99.19616,
                  12.97769
                ],
                [
                  99.19815,
                  12.97823
                ],
                [
                  99.20801,
                  12.99121
                ],
                [
                  99.2083,
                  12.99444
                ],
                [
                  99.21009,
                  12.99535
                ],
                [
                  99.21208,
                  13.00058
                ],
                [
                  99.2155,
                  13.00039
                ],
                [
                  99.22014,
                  13.00506
                ],
                [
                  99.22402,
                  13.00668
                ],
                [
                  99.22789,
                  13.00639
                ],
                [
                  99.22773,
                  13.00843
                ],
                [
                  99.23066,
                  13.01113
                ],
                [
                  99.23075,
                  13.01231
                ],
                [
                  99.2297,
                  13.01213
                ],
                [
                  99.23137,
                  13.01479
                ],
                [
                  99.23866,
                  13.01827
                ],
                [
                  99.2395,
                  13.02016
                ],
                [
                  99.24406,
                  13.02362
                ],
                [
                  99.2454,
                  13.02582
                ],
                [
                  99.24569,
                  13.03017
                ],
                [
                  99.2405,
                  13.03806
                ],
                [
                  99.24257,
                  13.03803
                ],
                [
                  99.24997,
                  13.03413
                ],
                [
                  99.25967,
                  13.03353
                ],
                [
                  99.26234,
                  13.03196
                ],
                [
                  99.26681,
                  13.03139
                ],
                [
                  99.27074,
                  13.03299
                ],
                [
                  99.27397,
                  13.03794
                ],
                [
                  99.2756,
                  13.04315
                ],
                [
                  99.27178,
                  13.04117
                ],
                [
                  99.27273,
                  13.04619
                ],
                [
                  99.27155,
                  13.04666
                ],
                [
                  99.2711,
                  13.04523
                ],
                [
                  99.2699,
                  13.04524
                ],
                [
                  99.26881,
                  13.04773
                ],
                [
                  99.27213,
                  13.05092
                ],
                [
                  99.26792,
                  13.05089
                ],
                [
                  99.26128,
                  13.0541
                ],
                [
                  99.26286,
                  13.05709
                ],
                [
                  99.26158,
                  13.05993
                ],
                [
                  99.25801,
                  13.05982
                ],
                [
                  99.25714,
                  13.06094
                ],
                [
                  99.25971,
                  13.06336
                ],
                [
                  99.2543,
                  13.0687
                ],
                [
                  99.25221,
                  13.06949
                ],
                [
                  99.25279,
                  13.07079
                ],
                [
                  99.25521,
                  13.07165
                ],
                [
                  99.25161,
                  13.07314
                ],
                [
                  99.25257,
                  13.07569
                ],
                [
                  99.2519,
                  13.07724
                ],
                [
                  99.24792,
                  13.07719
                ],
                [
                  99.24892,
                  13.07991
                ],
                [
                  99.24634,
                  13.08314
                ],
                [
                  99.241,
                  13.085
                ],
                [
                  99.24125,
                  13.08969
                ],
                [
                  99.24441,
                  13.09169
                ],
                [
                  99.24853,
                  13.0909
                ],
                [
                  99.24943,
                  13.09314
                ],
                [
                  99.25369,
                  13.09302
                ],
                [
                  99.2552,
                  13.09744
                ],
                [
                  99.26141,
                  13.10207
                ],
                [
                  99.27324,
                  13.10022
                ],
                [
                  99.27718,
                  13.10626
                ],
                [
                  99.28139,
                  13.10908
                ],
                [
                  99.29018,
                  13.11231
                ],
                [
                  99.2905,
                  13.11404
                ],
                [
                  99.293,
                  13.115
                ],
                [
                  99.29655,
                  13.12089
                ],
                [
                  99.3047,
                  13.1232
                ],
                [
                  99.31153,
                  13.13041
                ],
                [
                  99.32093,
                  13.13326
                ],
                [
                  99.3273,
                  13.13729
                ],
                [
                  99.33065,
                  13.13672
                ],
                [
                  99.33412,
                  13.13863
                ],
                [
                  99.33642,
                  13.14332
                ],
                [
                  99.33901,
                  13.14334
                ],
                [
                  99.3422,
                  13.1413
                ],
                [
                  99.3427,
                  13.13799
                ],
                [
                  99.34599,
                  13.13494
                ],
                [
                  99.34923,
                  13.13674
                ],
                [
                  99.35008,
                  13.13474
                ],
                [
                  99.35224,
                  13.13538
                ],
                [
                  99.35289,
                  13.13103
                ],
                [
                  99.35409,
                  13.13016
                ],
                [
                  99.3558,
                  13.13086
                ],
                [
                  99.36081,
                  13.12709
                ],
                [
                  99.3594,
                  13.12554
                ],
                [
                  99.36476,
                  13.12181
                ],
                [
                  99.3664,
                  13.122
                ],
                [
                  99.36691,
                  13.12013
                ],
                [
                  99.36908,
                  13.11951
                ],
                [
                  99.37024,
                  13.1173
                ],
                [
                  99.37168,
                  13.11792
                ],
                [
                  99.37614,
                  13.11401
                ],
                [
                  99.37542,
                  13.11037
                ],
                [
                  99.38003,
                  13.10923
                ],
                [
                  99.38036,
                  13.10514
                ],
                [
                  99.38438,
                  13.10498
                ],
                [
                  99.38434,
                  13.10354
                ],
                [
                  99.38591,
                  13.10341
                ],
                [
                  99.3844,
                  13.10047
                ],
                [
                  99.38762,
                  13.10034
                ],
                [
                  99.38813,
                  13.10227
                ],
                [
                  99.38974,
                  13.10245
                ],
                [
                  99.39107,
                  13.10103
                ],
                [
                  99.39227,
                  13.09745
                ],
                [
                  99.39142,
                  13.09472
                ],
                [
                  99.39286,
                  13.09327
                ],
                [
                  99.39495,
                  13.09407
                ],
                [
                  99.39821,
                  13.08694
                ],
                [
                  99.3974,
                  13.08442
                ],
                [
                  99.39908,
                  13.08009
                ],
                [
                  99.39817,
                  13.07797
                ],
                [
                  99.40158,
                  13.07628
                ],
                [
                  99.39924,
                  13.07499
                ],
                [
                  99.39969,
                  13.07258
                ],
                [
                  99.39816,
                  13.07041
                ],
                [
                  99.40147,
                  13.0704
                ],
                [
                  99.40174,
                  13.0664
                ],
                [
                  99.40535,
                  13.06849
                ],
                [
                  99.40504,
                  13.06595
                ],
                [
                  99.40749,
                  13.06733
                ],
                [
                  99.40955,
                  13.06572
                ],
                [
                  99.417,
                  13.0677
                ],
                [
                  99.41717,
                  13.06982
                ],
                [
                  99.41935,
                  13.06952
                ],
                [
                  99.4206,
                  13.07082
                ],
                [
                  99.42311,
                  13.06912
                ],
                [
                  99.42334,
                  13.07099
                ],
                [
                  99.42699,
                  13.06673
                ],
                [
                  99.43044,
                  13.0673
                ]
              ]
            ]
          }
        },
        {
          "geocode": "760806",
          "tambon": "ต.ห้วยแม่เพรียง",
          "amphoe": "อ.แก่งกระจาน",
          "province": "จ.เพชรบุรี",
          "region_id": "5",
          "region_name": "ภาคตะวันตก",
          "station": "บ้านห้วยไผ่",
          "latitude": 12.760391,
          "longitude": 99.61231,
          "sum_rainfall_mm": 0.0,
          "observed_at": "2026-12-31T15:00:00+07:00",
          "geometry": {
            "rings": [
              [
                [
                  99.43044,
                  13.0673
                ],
                [
                  99.43239,
                  13.06566
                ],
                [
                  99.43586,
                  13.06652
                ],
                [
                  99.43396,
                  13.0642
                ],
                [
                  99.43408,
                  13.06114
                ],
                [
                  99.43682,
                  13.0598
                ],
                [
                  99.43616,
                  13.05824
                ],
                [
                  99.43954,
                  13.05538
                ],
                [
                  99.43868,
                  13.05002
                ],
                [
                  99.43581,
                  13.05061
                ],
                [
                  99.43236,
                  13.04888
                ],
                [
                  99.43198,
                  13.04758
                ],
                [
                  99.43634,
                  13.04645
                ],
                [
                  99.4369,
                  13.0432
                ],
                [
                  99.44056,
                  13.04476
                ],
                [
                  99.44033,
                  13.04066
                ],
                [
                  99.44319,
                  13.03693
                ],
                [
                  99.44841,
                  13.03712
                ],
                [
                  99.44883,
                  13.03431
                ],
                [
                  99.44497,
                  13.03251
                ],
                [
                  99.44706,
                  13.03045
                ],
                [
                  99.44712,
                  13.02483
                ],
                [
                  99.44837,
                  13.02446
                ],
                [
                  99.4504,
                  13.02637
                ],
                [
                  99.45374,
                  13.02631
                ],
                [
                  99.45431,
                  13.02362
                ],
                [
                  99.45739,
                  13.02039
                ],
                [
                  99.45573,
                  13.01867
                ],
                [
                  99.45568,
                  13.01593
                ],
                [
                  99.45846,
                  13.01546
                ],
                [
                  99.4582,
                  13.01324
                ],
                [
                  99.46092,
                  13.00972
                ],
                [
                  99.4642,
                  13.00964
                ],
                [
                  99.46192,
                  13.00701
                ],
                [
                  99.46265,
                  13.00548
                ],
                [
                  99.46586,
                  13.00484
                ],
                [
                  99.46419,
                  13.0025
                ],
                [
                  99.46425,
                  12.99934
                ],
                [
                  99.4598,
                  13.00026
                ],
                [
                  99.45789,
                  12.99837
                ],
                [
                  99.45803,
                  12.99619
                ],
                [
                  99.45522,
                  12.99428
                ],
                [
                  99.45903,
                  12.99147
                ],
                [
                  99.46171,
                  12.99094
                ],
                [
                  99.46246,
                  12.98692
                ],
                [
                  99.46582,
                  12.98378
                ],
                [
                  99.46304,
                  12.98059
                ],
                [
                  99.46916,
                  12.9777
                ],
                [
                  99.47182,
                  12.97973
                ],
                [
                  99.4746,
                  12.97984
                ],
                [
                  99.47464,
                  12.97798
                ],
                [
                  99.47054,
                  12.97621
                ],
                [
                  99.4704,
                  12.97319
                ],
                [
                  99.47419,
                  12.9755
                ],
                [
                  99.48085,
                  12.97386
                ],
                [
                  99.48315,
                  12.97451
                ],
                [
                  99.48429,
                  12.97011
                ],
                [
                  99.48722,
                  12.96865
                ],
                [
                  99.48702,
                  12.96518
                ],
                [
                  99.48368,
                  12.96564
                ],
                [
                  99.48316,
                  12.96274
                ],
                [
                  99.48558,
                  12.96121
                ],
                [
                  99.48284,
                  12.95765
                ],
                [
                  99.48344,
                  12.95563
                ],
                [
                  99.48712,
                  12.95274
                ],
                [
                  99.48669,
                  12.95175
                ],
                [
                  99.4843,
                  12.95174
                ],
                [
                  99.4863,
                  12.94873
                ],
                [
                  99.48326,
                  12.94731
                ],
                [
                  99.47984,
                  12.94873
                ],
                [
                  99.47829,
                  12.94806
                ],
                [
                  99.47787,
                  12.94582
                ],
                [
                  99.48014,
                  12.94156
                ],
                [
                  99.47892,
                  12.939
                ],
                [
                  99.47776,
                  12.93945
                ],
                [
                  99.47719,
                  12.94286
                ],
                [
                  99.47049,
                  12.94431
                ],
                [
                  99.46875,
                  12.94221
                ],
                [
                  99.47322,
                  12.93878
                ],
                [
                  99.47374,
                  12.93624
                ],
                [
                  99.4716,
                  12.9351
                ],
                [
                  99.46527,
                  12.93619
                ],
                [
                  99.46563,
                  12.93542
                ],
                [
                  99.48764,
                  12.9169
                ],
                [
                  99.49864,
                  12.91018
                ],
                [
                  99.50309,
                  12.90845
                ],
                [
                  99.51825,
                  12.90655
                ],
                [
                  99.52862,
                  12.89966
                ],
                [
                  99.53695,
                  12.90121
                ],
                [
                  99.54501,
                  12.8956
                ],
                [
                  99.55553,
                  12.87759
                ],
                [
                  99.57837,
                  12.86023
                ],
                [
                  99.57263,
                  12.85546
                ],
                [
                  99.56037,
                  12.84027
                ],
                [
                  99.56323,
                  12.83235
                ],
                [
                  99.56834,
                  12.82336
                ],
                [
                  99.5782,
                  12.8131
                ],
                [
                  99.58558,
                  12.8031
                ],
                [
                  99.58898,
                  12.79612
                ],
                [
                  99.59187,
                  12.79264
                ],
                [
                  99.59766,
                  12.79002
                ],
                [
                  99.61118,
                  12.78664
                ],
                [
                  99.62238,
                  12.78554
                ],
                [
                  99.64475,
                  12.78789
                ],
                [
                  99.64114,
                  12.78291
                ],
                [
                  99.64,
                  12.77906
                ],
                [
                  99.64133,
                  12.77594
                ],
                [
                  99.64833,
                  12.76988
                ],
                [
                  99.64781,
                  12.76321
                ],
                [
                  99.64433,
                  12.75839
                ],
                [
                  99.63543,
                  12.75629
                ],
                [
                  99.63309,
                  12.75363
                ],
                [
                  99.63032,
                  12.75554
                ],
                [
                  99.62801,
                  12.75463
                ],
                [
                  99.62526,
                  12.7561
                ],
                [
                  99.62527,
                  12.75366
                ],
                [
                  99.62171,
                  12.75586
                ],
                [
                  99.61719,
                  12.75474
                ],
                [
                  99.61386,
                  12.75733
                ],
                [
                  99.61116,
                  12.75423
                ],
                [
                  99.60687,
                  12.75177
                ],
                [
                  99.60575,
                  12.74724
                ],
                [
                  99.60633,
                  12.74281
                ],
                [
                  99.60513,
                  12.73942
                ],
                [
                  99.59696,
                  12.73884
                ],
                [
                  99.58965,
                  12.73973
                ],
                [
                  99.58419,
                  12.7421
                ],
                [
                  99.54536,
                  12.76719
                ],
                [
                  99.53096,
                  12.75381
                ],
                [
                  99.52851,
                  12.74959
                ],
                [
                  99.52831,
                  12.73921
                ],
                [
                  99.52256,
                  12.73146
                ],
                [
                  99.51492,
                  12.72602
                ],
                [
                  99.48837,
                  12.71783
                ],
                [
                  99.4713,
                  12.70741
                ],
                [
                  99.446,
                  12.70745
                ],
                [
                  99.43176,
                  12.70577
                ],
                [
                  99.41485,
                  12.70152
                ],
                [
                  99.38677,
                  12.6922
                ],
                [
                  99.37822,
                  12.69544
                ],
                [
                  99.36644,
                  12.6959
                ],
                [
                  99.35619,
                  12.69966
                ],
                [
                  99.35384,
                  12.69891
                ],
                [
                  99.34984,
                  12.69514
                ],
                [
                  99.34907,
                  12.68776
                ],
                [
                  99.34768,
                  12.6848
                ],
                [
                  99.3369,
                  12.6777
                ],
                [
                  99.33446,
                  12.67465
                ],
                [
                  99.33234,
                  12.66508
                ],
                [
                  99.32548,
                  12.66705
                ],
                [
                  99.32337,
                  12.66867
                ],
                [
                  99.31829,
                  12.66935
                ],
                [
                  99.31332,
                  12.66689
                ],
                [
                  99.30868,
                  12.66783
                ],
                [
                  99.3075,
                  12.671
                ],
                [
                  99.29793,
                  12.67702
                ],
                [
                  99.29535,
                  12.67759
                ],
                [
                  99.2959,
                  12.68145
                ],
                [
                  99.29907,
                  12.68405
                ],
                [
                  99.30011,
                  12.68991
                ],
                [
                  99.29407,
                  12.69717
                ],
                [
                  99.28939,
                  12.69894
                ],
                [
                  99.29039,
                  12.70626
                ],
                [
                  99.28851,
                  12.70994
                ],
                [
                  99.2905,
                  12.71377
                ],
                [
                  99.28996,
                  12.71566
                ],
                [
                  99.28432,
                  12.71535
                ],
                [
                  99.27828,
                  12.71758
                ],
                [
                  99.2757,
                  12.72233
                ],
                [
                  99.27143,
                  12.72526
                ],
                [
                  99.27033,
                  12.72934
                ],
                [
                  99.26444,
                  12.72572
                ],
                [
                  99.26006,
                  12.7262
                ],
                [
                  99.25273,
                  12.72386
                ],
                [
                  99.24931,
                  12.72006
                ],
                [
                  99.24455,
                  12.71989
                ],
                [
                  99.2396,
                  12.72414
                ],
                [
                  99.23431,
                  12.73517
                ],
                [
                  99.23439,
                  12.73795
                ],
                [
                  99.23127,
                  12.74151
                ],
                [
                  99.22814,
                  12.74307
                ],
                [
                  99.22762,
                  12.7442
                ],
                [
                  99.22892,
                  12.74681
                ],
                [
                  99.23222,
                  12.7482
                ],
                [
                  99.23401,
                  12.75173
                ],
                [
                  99.23456,
                  12.75483
                ],
                [
                  99.23255,
                  12.77035
                ],
                [
                  99.23466,
                  12.77796
                ],
                [
                  99.2338,
                  12.78227
                ],
                [
                  99.23114,
                  12.78383
                ],
                [
                  99.22828,
                  12.79113
                ],
                [
                  99.22906,
                  12.79856
                ],
                [
                  99.22721,
                  12.80143
                ],
                [
                  99.22475,
                  12.81121
                ],
                [
                  99.22521,
                  12.81334
                ],
                [
                  99.22306,
                  12.81427
                ],
                [
                  99.22273,
                  12.82373
                ],
                [
                  99.21924,
                  12.82356
                ],
                [
                  99.21791,
                  12.82851
                ],
                [
                  99.2116,
                  12.82634
                ],
                [
                  99.20711,
                  12.8319
                ],
                [
                  99.20644,
                  12.83587
                ],
                [
                  99.20435,
                  12.83874
                ],
                [
                  99.19868,
                  12.84047
                ],
                [
                  99.19741,
                  12.8451
                ],
                [
                  99.18961,
                  12.84591
                ],
                [
                  99.1885,
                  12.84844
                ],
                [
                  99.18607,
                  12.85032
                ],
                [
                  99.1873,
                  12.85572
                ],
                [
                  99.18525,
                  12.86211
                ],
                [
                  99.18756,
                  12.86882
                ],
                [
                  99.18739,
                  12.8772
                ],
                [
                  99.18877,
                  12.8797
                ],
                [
                  99.18544,
                  12.88385
                ],
                [
                  99.18242,
                  12.88482
                ],
                [
                  99.18113,
                  12.88706
                ],
                [
                  99.18092,
                  12.88888
                ],
                [
                  99.18356,
                  12.89285
                ],
                [
                  99.18338,
                  12.90121
                ],
                [
                  99.18171,
                  12.90703
                ],
                [
                  99.18312,
                  12.91021
                ],
                [
                  99.17893,
                  12.91719
                ],
                [
                  99.17485,
                  12.9213
                ],
                [
                  99.16594,
                  12.92477
                ],
                [
                  99.16317,
                  12.92776
                ],
                [
                  99.1679,
                  12.93015
                ],
                [
                  99.16829,
                  12.93303
                ],
                [
                  99.17119,
                  12.93537
                ],
                [
                  99.17225,
                  12.94252
                ],
                [
                  99.18469,
                  12.94466
                ],
                [
                  99.18626,
                  12.94843
                ],
                [
                  99.18841,
                  12.94933
                ],
                [
                  99.1886,
                  12.95184
                ],
                [
                  99.19362,
                  12.95357
                ],
                [
                  99.19542,
                  12.95639
                ],
                [
                  99.19542,
                  12.96018
                ],
                [
                  99.19335,
                  12.96563
                ],
                [
                  99.18987,
                  12.96769
                ],
                [
                  99.18718,
                  12.9763
                ],
                [
                  99.19523,
                  12.97606
                ],
                [
                  99.19616,
                  12.97769
                ],
                [
                  99.19815,
                  12.97823
                ],
                [
                  99.20801,
                  12.99121
                ],
                [
                  99.2083,
                  12.99444
                ],
                [
                  99.21009,
                  12.99535
                ],
                [
                  99.21208,
                  13.00058
                ],
                [
                  99.2155,
                  13.00039
                ],
                [
                  99.22014,
                  13.00506
                ],
                [
                  99.22402,
                  13.00668
                ],
                [
                  99.22789,
                  13.00639
                ],
                [
                  99.22773,
                  13.00843
                ],
                [
                  99.23066,
                  13.01113
                ],
                [
                  99.23075,
                  13.01231
                ],
                [
                  99.2297,
                  13.01213
                ],
                [
                  99.23137,
                  13.01479
                ],
                [
                  99.23866,
                  13.01827
                ],
                [
                  99.2395,
                  13.02016
                ],
                [
                  99.24406,
                  13.02362
                ],
                [
                  99.2454,
                  13.02582
                ],
                [
                  99.24569,
                  13.03017
                ],
                [
                  99.2405,
                  13.03806
                ],
                [
                  99.24257,
                  13.03803
                ],
                [
                  99.24997,
                  13.03413
                ],
                [
                  99.25967,
                  13.03353
                ],
                [
                  99.26234,
                  13.03196
                ],
                [
                  99.26681,
                  13.03139
                ],
                [
                  99.27074,
                  13.03299
                ],
                [
                  99.27397,
                  13.03794
                ],
                [
                  99.2756,
                  13.04315
                ],
                [
                  99.27178,
                  13.04117
                ],
                [
                  99.27273,
                  13.04619
                ],
                [
                  99.27155,
                  13.04666
                ],
                [
                  99.2711,
                  13.04523
                ],
                [
                  99.2699,
                  13.04524
                ],
                [
                  99.26881,
                  13.04773
                ],
                [
                  99.27213,
                  13.05092
                ],
                [
                  99.26792,
                  13.05089
                ],
                [
                  99.26128,
                  13.0541
                ],
                [
                  99.26286,
                  13.05709
                ],
                [
                  99.26158,
                  13.05993
                ],
                [
                  99.25801,
                  13.05982
                ],
                [
                  99.25714,
                  13.06094
                ],
                [
                  99.25971,
                  13.06336
                ],
                [
                  99.2543,
                  13.0687
                ],
                [
                  99.25221,
                  13.06949
                ],
                [
                  99.25279,
                  13.07079
                ],
                [
                  99.25521,
                  13.07165
                ],
                [
                  99.25161,
                  13.07314
                ],
                [
                  99.25257,
                  13.07569
                ],
                [
                  99.2519,
                  13.07724
                ],
                [
                  99.24792,
                  13.07719
                ],
                [
                  99.24892,
                  13.07991
                ],
                [
                  99.24634,
                  13.08314
                ],
                [
                  99.241,
                  13.085
                ],
                [
                  99.24125,
                  13.08969
                ],
                [
                  99.24441,
                  13.09169
                ],
                [
                  99.24853,
                  13.0909
                ],
                [
                  99.24943,
                  13.09314
                ],
                [
                  99.25369,
                  13.09302
                ],
                [
                  99.2552,
                  13.09744
                ],
                [
                  99.26141,
                  13.10207
                ],
                [
                  99.27324,
                  13.10022
                ],
                [
                  99.27718,
                  13.10626
                ],
                [
                  99.28139,
                  13.10908
                ],
                [
                  99.29018,
                  13.11231
                ],
                [
                  99.2905,
                  13.11404
                ],
                [
                  99.293,
                  13.115
                ],
                [
                  99.29655,
                  13.12089
                ],
                [
                  99.3047,
                  13.1232
                ],
                [
                  99.31153,
                  13.13041
                ],
                [
                  99.32093,
                  13.13326
                ],
                [
                  99.3273,
                  13.13729
                ],
                [
                  99.33065,
                  13.13672
                ],
                [
                  99.33412,
                  13.13863
                ],
                [
                  99.33642,
                  13.14332
                ],
                [
                  99.33901,
                  13.14334
                ],
                [
                  99.3422,
                  13.1413
                ],
                [
                  99.3427,
                  13.13799
                ],
                [
                  99.34599,
                  13.13494
                ],
                [
                  99.34923,
                  13.13674
                ],
                [
                  99.35008,
                  13.13474
                ],
                [
                  99.35224,
                  13.13538
                ],
                [
                  99.35289,
                  13.13103
                ],
                [
                  99.35409,
                  13.13016
                ],
                [
                  99.3558,
                  13.13086
                ],
                [
                  99.36081,
                  13.12709
                ],
                [
                  99.3594,
                  13.12554
                ],
                [
                  99.36476,
                  13.12181
                ],
                [
                  99.3664,
                  13.122
                ],
                [
                  99.36691,
                  13.12013
                ],
                [
                  99.36908,
                  13.11951
                ],
                [
                  99.37024,
                  13.1173
                ],
                [
                  99.37168,
                  13.11792
                ],
                [
                  99.37614,
                  13.11401
                ],
                [
                  99.37542,
                  13.11037
                ],
                [
                  99.38003,
                  13.10923
                ],
                [
                  99.38036,
                  13.10514
                ],
                [
                  99.38438,
                  13.10498
                ],
                [
                  99.38434,
                  13.10354
                ],
                [
                  99.38591,
                  13.10341
                ],
                [
                  99.3844,
                  13.10047
                ],
                [
                  99.38762,
                  13.10034
                ],
                [
                  99.38813,
                  13.10227
                ],
                [
                  99.38974,
                  13.10245
                ],
                [
                  99.39107,
                  13.10103
                ],
                [
                  99.39227,
                  13.09745
                ],
                [
                  99.39142,
                  13.09472
                ],
                [
                  99.39286,
                  13.09327
                ],
                [
                  99.39495,
                  13.09407
                ],
                [
                  99.39821,
                  13.08694
                ],
                [
                  99.3974,
                  13.08442
                ],
                [
                  99.39908,
                  13.08009
                ],
                [
                  99.39817,
                  13.07797
                ],
                [
                  99.40158,
                  13.07628
                ],
                [
                  99.39924,
                  13.07499
                ],
                [
                  99.39969,
                  13.07258
                ],
                [
                  99.39816,
                  13.07041
                ],
                [
                  99.40147,
                  13.0704
                ],
                [
                  99.40174,
                  13.0664
                ],
                [
                  99.40535,
                  13.06849
                ],
                [
                  99.40504,
                  13.06595
                ],
                [
                  99.40749,
                  13.06733
                ],
                [
                  99.40955,
                  13.06572
                ],
                [
                  99.417,
                  13.0677
                ],
                [
                  99.41717,
                  13.06982
                ],
                [
                  99.41935,
                  13.06952
                ],
                [
                  99.4206,
                  13.07082
                ],
                [
                  99.42311,
                  13.06912
                ],
                [
                  99.42334,
                  13.07099
                ],
                [
                  99.42699,
                  13.06673
                ],
                [
                  99.43044,
                  13.0673
                ]
              ]
            ]
          }
        },
        {
          "geocode": "760806",
          "tambon": "ต.ห้วยแม่เพรียง",
          "amphoe": "อ.แก่งกระจาน",
          "province": "จ.เพชรบุรี",
          "region_id": "5",
          "region_name": "ภาคตะวันตก",
          "station": "บ้านหนองน้ำดำ",
          "latitude": 12.784578,
          "longitude": 99.568753,
          "sum_rainfall_mm": 0.0,
          "observed_at": "2026-12-31T15:00:00+07:00",
          "geometry": {
            "rings": [
              [
                [
                  99.43044,
                  13.0673
                ],
                [
                  99.43239,
                  13.06566
                ],
                [
                  99.43586,
                  13.06652
                ],
                [
                  99.43396,
                  13.0642
                ],
                [
                  99.43408,
                  13.06114
                ],
                [
                  99.43682,
                  13.0598
                ],
                [
                  99.43616,
                  13.05824
                ],
                [
                  99.43954,
                  13.05538
                ],
                [
                  99.43868,
                  13.05002
                ],
                [
                  99.43581,
                  13.05061
                ],
                [
                  99.43236,
                  13.04888
                ],
                [
                  99.43198,
                  13.04758
                ],
                [
                  99.43634,
                  13.04645
                ],
                [
                  99.4369,
                  13.0432
                ],
                [
                  99.44056,
                  13.04476
                ],
                [
                  99.44033,
                  13.04066
                ],
                [
                  99.44319,
                  13.03693
                ],
                [
                  99.44841,
                  13.03712
                ],
                [
                  99.44883,
                  13.03431
                ],
                [
                  99.44497,
                  13.03251
                ],
                [
                  99.44706,
                  13.03045
                ],
                [
                  99.44712,
                  13.02483
                ],
                [
                  99.44837,
                  13.02446
                ],
                [
                  99.4504,
                  13.02637
                ],
                [
                  99.45374,
                  13.02631
                ],
                [
                  99.45431,
                  13.02362
                ],
                [
                  99.45739,
                  13.02039
                ],
                [
                  99.45573,
                  13.01867
                ],
                [
                  99.45568,
                  13.01593
                ],
                [
                  99.45846,
                  13.01546
                ],
                [
                  99.4582,
                  13.01324
                ],
                [
                  99.46092,
                  13.00972
                ],
                [
                  99.4642,
                  13.00964
                ],
                [
                  99.46192,
                  13.00701
                ],
                [
                  99.46265,
                  13.00548
                ],
                [
                  99.46586,
                  13.00484
                ],
                [
                  99.46419,
                  13.0025
                ],
                [
                  99.46425,
                  12.99934
                ],
                [
                  99.4598,
                  13.00026
                ],
                [
                  99.45789,
                  12.99837
                ],
                [
                  99.45803,
                  12.99619
                ],
                [
                  99.45522,
                  12.99428
                ],
                [
                  99.45903,
                  12.99147
                ],
                [
                  99.46171,
                  12.99094
                ],
                [
                  99.46246,
                  12.98692
                ],
                [
                  99.46582,
                  12.98378
                ],
                [
                  99.46304,
                  12.98059
                ],
                [
                  99.46916,
                  12.9777
                ],
                [
                  99.47182,
                  12.97973
                ],
                [
                  99.4746,
                  12.97984
                ],
                [
                  99.47464,
                  12.97798
                ],
                [
                  99.47054,
                  12.97621
                ],
                [
                  99.4704,
                  12.97319
                ],
                [
                  99.47419,
                  12.9755
                ],
                [
                  99.48085,
                  12.97386
                ],
                [
                  99.48315,
                  12.97451
                ],
                [
                  99.48429,
                  12.97011
                ],
                [
                  99.48722,
                  12.96865
                ],
                [
                  99.48702,
                  12.96518
                ],
                [
                  99.48368,
                  12.96564
                ],
                [
                  99.48316,
                  12.96274
                ],
                [
                  99.48558,
                  12.96121
                ],
                [
                  99.48284,
                  12.95765
                ],
                [
                  99.48344,
                  12.95563
                ],
                [
                  99.48712,
                  12.95274
                ],
                [
                  99.48669,
                  12.95175
                ],
                [
                  99.4843,
                  12.95174
                ],
                [
                  99.4863,
                  12.94873
                ],
                [
                  99.48326,
                  12.94731
                ],
                [
                  99.47984,
                  12.94873
                ],
                [
                  99.47829,
                  12.94806
                ],
                [
                  99.47787,
                  12.94582
                ],
                [
                  99.48014,
                  12.94156
                ],
                [
                  99.47892,
                  12.939
                ],
                [
                  99.47776,
                  12.93945
                ],
                [
                  99.47719,
                  12.94286
                ],
                [
                  99.47049,
                  12.94431
                ],
                [
                  99.46875,
                  12.94221
                ],
                [
                  99.47322,
                  12.93878
                ],
                [
                  99.47374,
                  12.93624
                ],
                [
                  99.4716,
                  12.9351
                ],
                [
                  99.46527,
                  12.93619
                ],
                [
                  99.46563,
                  12.93542
                ],
                [
                  99.48764,
                  12.9169
                ],
                [
                  99.49864,
                  12.91018
                ],
                [
                  99.50309,
                  12.90845
                ],
                [
                  99.51825,
                  12.90655
                ],
                [
                  99.52862,
                  12.89966
                ],
                [
                  99.53695,
                  12.90121
                ],
                [
                  99.54501,
                  12.8956
                ],
                [
                  99.55553,
                  12.87759
                ],
                [
                  99.57837,
                  12.86023
                ],
                [
                  99.57263,
                  12.85546
                ],
                [
                  99.56037,
                  12.84027
                ],
                [
                  99.56323,
                  12.83235
                ],
                [
                  99.56834,
                  12.82336
                ],
                [
                  99.5782,
                  12.8131
                ],
                [
                  99.58558,
                  12.8031
                ],
                [
                  99.58898,
                  12.79612
                ],
                [
                  99.59187,
                  12.79264
                ],
                [
                  99.59766,
                  12.79002
                ],
                [
                  99.61118,
                  12.78664
                ],
                [
                  99.62238,
                  12.78554
                ],
                [
                  99.64475,
                  12.78789
                ],
                [
                  99.64114,
                  12.78291
                ],
                [
                  99.64,
                  12.77906
                ],
                [
                  99.64133,
                  12.77594
                ],
                [
                  99.64833,
                  12.76988
                ],
                [
                  99.64781,
                  12.76321
                ],
                [
                  99.64433,
                  12.75839
                ],
                [
                  99.63543,
                  12.75629
                ],
                [
                  99.63309,
                  12.75363
                ],
                [
                  99.63032,
                  12.75554
                ],
                [
                  99.62801,
                  12.75463
                ],
                [
                  99.62526,
                  12.7561
                ],
                [
                  99.62527,
                  12.75366
                ],
                [
                  99.62171,
                  12.75586
                ],
                [
                  99.61719,
                  12.75474
                ],
                [
                  99.61386,
                  12.75733
                ],
                [
                  99.61116,
                  12.75423
                ],
                [
                  99.60687,
                  12.75177
                ],
                [
                  99.60575,
                  12.74724
                ],
                [
                  99.60633,
                  12.74281
                ],
                [
                  99.60513,
                  12.73942
                ],
                [
                  99.59696,
                  12.73884
                ],
                [
                  99.58965,
                  12.73973
                ],
                [
                  99.58419,
                  12.7421
                ],
                [
                  99.54536,
                  12.76719
                ],
                [
                  99.53096,
                  12.75381
                ],
                [
                  99.52851,
                  12.74959
                ],
                [
                  99.52831,
                  12.73921
                ],
                [
                  99.52256,
                  12.73146
                ],
                [
                  99.51492,
                  12.72602
                ],
                [
                  99.48837,
                  12.71783
                ],
                [
                  99.4713,
                  12.70741
                ],
                [
                  99.446,
                  12.70745
                ],
                [
                  99.43176,
                  12.70577
                ],
                [
                  99.41485,
                  12.70152
                ],
                [
                  99.38677,
                  12.6922
                ],
                [
                  99.37822,
                  12.69544
                ],
                [
                  99.36644,
                  12.6959
                ],
                [
                  99.35619,
                  12.69966
                ],
                [
                  99.35384,
                  12.69891
                ],
                [
                  99.34984,
                  12.69514
                ],
                [
                  99.34907,
                  12.68776
                ],
                [
                  99.34768,
                  12.6848
                ],
                [
                  99.3369,
                  12.6777
                ],
                [
                  99.33446,
                  12.67465
                ],
                [
                  99.33234,
                  12.66508
                ],
                [
                  99.32548,
                  12.66705
                ],
                [
                  99.32337,
                  12.66867
                ],
                [
                  99.31829,
                  12.66935
                ],
                [
                  99.31332,
                  12.66689
                ],
                [
                  99.30868,
                  12.66783
                ],
                [
                  99.3075,
                  12.671
                ],
                [
                  99.29793,
                  12.67702
                ],
                [
                  99.29535,
                  12.67759
                ],
                [
                  99.2959,
                  12.68145
                ],
                [
                  99.29907,
                  12.68405
                ],
                [
                  99.30011,
                  12.68991
                ],
                [
                  99.29407,
                  12.69717
                ],
                [
                  99.28939,
                  12.69894
                ],
                [
                  99.29039,
                  12.70626
                ],
                [
                  99.28851,
                  12.70994
                ],
                [
                  99.2905,
                  12.71377
                ],
                [
                  99.28996,
                  12.71566
                ],
                [
                  99.28432,
                  12.71535
                ],
                [
                  99.27828,
                  12.71758
                ],
                [
                  99.2757,
                  12.72233
                ],
                [
                  99.27143,
                  12.72526
                ],
                [
                  99.27033,
                  12.72934
                ],
                [
                  99.26444,
                  12.72572
                ],
                [
                  99.26006,
                  12.7262
                ],
                [
                  99.25273,
                  12.72386
                ],
                [
                  99.24931,
                  12.72006
                ],
                [
                  99.24455,
                  12.71989
                ],
                [
                  99.2396,
                  12.72414
                ],
                [
                  99.23431,
                  12.73517
                ],
                [
                  99.23439,
                  12.73795
                ],
                [
                  99.23127,
                  12.74151
                ],
                [
                  99.22814,
                  12.74307
                ],
                [
                  99.22762,
                  12.7442
                ],
                [
                  99.22892,
                  12.74681
                ],
                [
                  99.23222,
                  12.7482
                ],
                [
                  99.23401,
                  12.75173
                ],
                [
                  99.23456,
                  12.75483
                ],
                [
                  99.23255,
                  12.77035
                ],
                [
                  99.23466,
                  12.77796
                ],
                [
                  99.2338,
                  12.78227
                ],
                [
                  99.23114,
                  12.78383
                ],
                [
                  99.22828,
                  12.79113
                ],
                [
                  99.22906,
                  12.79856
                ],
                [
                  99.22721,
                  12.80143
                ],
                [
                  99.22475,
                  12.81121
                ],
                [
                  99.22521,
                  12.81334
                ],
                [
                  99.22306,
                  12.81427
                ],
                [
                  99.22273,
                  12.82373
                ],
                [
                  99.21924,
                  12.82356
                ],
                [
                  99.21791,
                  12.82851
                ],
                [
                  99.2116,
                  12.82634
                ],
                [
                  99.20711,
                  12.8319
                ],
                [
                  99.20644,
                  12.83587
                ],
                [
                  99.20435,
                  12.83874
                ],
                [
                  99.19868,
                  12.84047
                ],
                [
                  99.19741,
                  12.8451
                ],
                [
                  99.18961,
                  12.84591
                ],
                [
                  99.1885,
                  12.84844
                ],
                [
                  99.18607,
                  12.85032
                ],
                [
                  99.1873,
                  12.85572
                ],
                [
                  99.18525,
                  12.86211
                ],
                [
                  99.18756,
                  12.86882
                ],
                [
                  99.18739,
                  12.8772
                ],
                [
                  99.18877,
                  12.8797
                ],
                [
                  99.18544,
                  12.88385
                ],
                [
                  99.18242,
                  12.88482
                ],
                [
                  99.18113,
                  12.88706
                ],
                [
                  99.18092,
                  12.88888
                ],
                [
                  99.18356,
                  12.89285
                ],
                [
                  99.18338,
                  12.90121
                ],
                [
                  99.18171,
                  12.90703
                ],
                [
                  99.18312,
                  12.91021
                ],
                [
                  99.17893,
                  12.91719
                ],
                [
                  99.17485,
                  12.9213
                ],
                [
                  99.16594,
                  12.92477
                ],
                [
                  99.16317,
                  12.92776
                ],
                [
                  99.1679,
                  12.93015
                ],
                [
                  99.16829,
                  12.93303
                ],
                [
                  99.17119,
                  12.93537
                ],
                [
                  99.17225,
                  12.94252
                ],
                [
                  99.18469,
                  12.94466
                ],
                [
                  99.18626,
                  12.94843
                ],
                [
                  99.18841,
                  12.94933
                ],
                [
                  99.1886,
                  12.95184
                ],
                [
                  99.19362,
                  12.95357
                ],
                [
                  99.19542,
                  12.95639
                ],
                [
                  99.19542,
                  12.96018
                ],
                [
                  99.19335,
                  12.96563
                ],
                [
                  99.18987,
                  12.96769
                ],
                [
                  99.18718,
                  12.9763
                ],
                [
                  99.19523,
                  12.97606
                ],
                [
                  99.19616,
                  12.97769
                ],
                [
                  99.19815,
                  12.97823
                ],
                [
                  99.20801,
                  12.99121
                ],
                [
                  99.2083,
                  12.99444
                ],
                [
                  99.21009,
                  12.99535
                ],
                [
                  99.21208,
                  13.00058
                ],
                [
                  99.2155,
                  13.00039
                ],
                [
                  99.22014,
                  13.00506
                ],
                [
                  99.22402,
                  13.00668
                ],
                [
                  99.22789,
                  13.00639
                ],
                [
                  99.22773,
                  13.00843
                ],
                [
                  99.23066,
                  13.01113
                ],
                [
                  99.23075,
                  13.01231
                ],
                [
                  99.2297,
                  13.01213
                ],
                [
                  99.23137,
                  13.01479
                ],
                [
                  99.23866,
                  13.01827
                ],
                [
                  99.2395,
                  13.02016
                ],
                [
                  99.24406,
                  13.02362
                ],
                [
                  99.2454,
                  13.02582
                ],
                [
                  99.24569,
                  13.03017
                ],
                [
                  99.2405,
                  13.03806
                ],
                [
                  99.24257,
                  13.03803
                ],
                [
                  99.24997,
                  13.03413
                ],
                [
                  99.25967,
                  13.03353
                ],
                [
                  99.26234,
                  13.03196
                ],
                [
                  99.26681,
                  13.03139
                ],
                [
                  99.27074,
                  13.03299
                ],
                [
                  99.27397,
                  13.03794
                ],
                [
                  99.2756,
                  13.04315
                ],
                [
                  99.27178,
                  13.04117
                ],
                [
                  99.27273,
                  13.04619
                ],
                [
                  99.27155,
                  13.04666
                ],
                [
                  99.2711,
                  13.04523
                ],
                [
                  99.2699,
                  13.04524
                ],
                [
                  99.26881,
                  13.04773
                ],
                [
                  99.27213,
                  13.05092
                ],
                [
                  99.26792,
                  13.05089
                ],
                [
                  99.26128,
                  13.0541
                ],
                [
                  99.26286,
                  13.05709
                ],
                [
                  99.26158,
                  13.05993
                ],
                [
                  99.25801,
                  13.05982
                ],
                [
                  99.25714,
                  13.06094
                ],
                [
                  99.25971,
                  13.06336
                ],
                [
                  99.2543,
                  13.0687
                ],
                [
                  99.25221,
                  13.06949
                ],
                [
                  99.25279,
                  13.07079
                ],
                [
                  99.25521,
                  13.07165
                ],
                [
                  99.25161,
                  13.07314
                ],
                [
                  99.25257,
                  13.07569
                ],
                [
                  99.2519,
                  13.07724
                ],
                [
                  99.24792,
                  13.07719
                ],
                [
                  99.24892,
                  13.07991
                ],
                [
                  99.24634,
                  13.08314
                ],
                [
                  99.241,
                  13.085
                ],
                [
                  99.24125,
                  13.08969
                ],
                [
                  99.24441,
                  13.09169
                ],
                [
                  99.24853,
                  13.0909
                ],
                [
                  99.24943,
                  13.09314
                ],
                [
                  99.25369,
                  13.09302
                ],
                [
                  99.2552,
                  13.09744
                ],
                [
                  99.26141,
                  13.10207
                ],
                [
                  99.27324,
                  13.10022
                ],
                [
                  99.27718,
                  13.10626
                ],
                [
                  99.28139,
                  13.10908
                ],
                [
                  99.29018,
                  13.11231
                ],
                [
                  99.2905,
                  13.11404
                ],
                [
                  99.293,
                  13.115
                ],
                [
                  99.29655,
                  13.12089
                ],
                [
                  99.3047,
                  13.1232
                ],
                [
                  99.31153,
                  13.13041
                ],
                [
                  99.32093,
                  13.13326
                ],
                [
                  99.3273,
                  13.13729
                ],
                [
                  99.33065,
                  13.13672
                ],
                [
                  99.33412,
                  13.13863
                ],
                [
                  99.33642,
                  13.14332
                ],
                [
                  99.33901,
                  13.14334
                ],
                [
                  99.3422,
                  13.1413
                ],
                [
                  99.3427,
                  13.13799
                ],
                [
                  99.34599,
                  13.13494
                ],
                [
                  99.34923,
                  13.13674
                ],
                [
                  99.35008,
                  13.13474
                ],
                [
                  99.35224,
                  13.13538
                ],
                [
                  99.35289,
                  13.13103
                ],
                [
                  99.35409,
                  13.13016
                ],
                [
                  99.3558,
                  13.13086
                ],
                [
                  99.36081,
                  13.12709
                ],
                [
                  99.3594,
                  13.12554
                ],
                [
                  99.36476,
                  13.12181
                ],
                [
                  99.3664,
                  13.122
                ],
                [
                  99.36691,
                  13.12013
                ],
                [
                  99.36908,
                  13.11951
                ],
                [
                  99.37024,
                  13.1173
                ],
                [
                  99.37168,
                  13.11792
                ],
                [
                  99.37614,
                  13.11401
                ],
                [
                  99.37542,
                  13.11037
                ],
                [
                  99.38003,
                  13.10923
                ],
                [
                  99.38036,
                  13.10514
                ],
                [
                  99.38438,
                  13.10498
                ],
                [
                  99.38434,
                  13.10354
                ],
                [
                  99.38591,
                  13.10341
                ],
                [
                  99.3844,
                  13.10047
                ],
                [
                  99.38762,
                  13.10034
                ],
                [
                  99.38813,
                  13.10227
                ],
                [
                  99.38974,
                  13.10245
                ],
                [
                  99.39107,
                  13.10103
                ],
                [
                  99.39227,
                  13.09745
                ],
                [
                  99.39142,
                  13.09472
                ],
                [
                  99.39286,
                  13.09327
                ],
                [
                  99.39495,
                  13.09407
                ],
                [
                  99.39821,
                  13.08694
                ],
                [
                  99.3974,
                  13.08442
                ],
                [
                  99.39908,
                  13.08009
                ],
                [
                  99.39817,
                  13.07797
                ],
                [
                  99.40158,
                  13.07628
                ],
                [
                  99.39924,
                  13.07499
                ],
                [
                  99.39969,
                  13.07258
                ],
                [
                  99.39816,
                  13.07041
                ],
                [
                  99.40147,
                  13.0704
                ],
                [
                  99.40174,
                  13.0664
                ],
                [
                  99.40535,
                  13.06849
                ],
                [
                  99.40504,
                  13.06595
                ],
                [
                  99.40749,
                  13.06733
                ],
                [
                  99.40955,
                  13.06572
                ],
                [
                  99.417,
                  13.0677
                ],
                [
                  99.41717,
                  13.06982
                ],
                [
                  99.41935,
                  13.06952
                ],
                [
                  99.4206,
                  13.07082
                ],
                [
                  99.42311,
                  13.06912
                ],
                [
                  99.42334,
                  13.07099
                ],
                [
                  99.42699,
                  13.06673
                ],
                [
                  99.43044,
                  13.0673
                ]
              ]
            ]
          }
        },
        {
          "geocode": "760806",
          "tambon": "ต.ห้วยแม่เพรียง",
          "amphoe": "อ.แก่งกระจาน",
          "province": "จ.เพชรบุรี",
          "region_id": "5",
          "region_name": "ภาคตะวันตก",
          "station": "หน่วยพิทักษ์อุทยานแห่งชาติที่ 6 (เขามะเร็ว)",
          "latitude": 12.8701,
          "longitude": 99.53721,
          "sum_rainfall_mm": 0.0,
          "observed_at": "2026-12-31T16:00:00+07:00",
          "geometry": {
            "rings": [
              [
                [
                  99.43044,
                  13.0673
                ],
                [
                  99.43239,
                  13.06566
                ],
                [
                  99.43586,
                  13.06652
                ],
                [
                  99.43396,
                  13.0642
                ],
                [
                  99.43408,
                  13.06114
                ],
                [
                  99.43682,
                  13.0598
                ],
                [
                  99.43616,
                  13.05824
                ],
                [
                  99.43954,
                  13.05538
                ],
                [
                  99.43868,
                  13.05002
                ],
                [
                  99.43581,
                  13.05061
                ],
                [
                  99.43236,
                  13.04888
                ],
                [
                  99.43198,
                  13.04758
                ],
                [
                  99.43634,
                  13.04645
                ],
                [
                  99.4369,
                  13.0432
                ],
                [
                  99.44056,
                  13.04476
                ],
                [
                  99.44033,
                  13.04066
                ],
                [
                  99.44319,
                  13.03693
                ],
                [
                  99.44841,
                  13.03712
                ],
                [
                  99.44883,
                  13.03431
                ],
                [
                  99.44497,
                  13.03251
                ],
                [
                  99.44706,
                  13.03045
                ],
                [
                  99.44712,
                  13.02483
                ],
                [
                  99.44837,
                  13.02446
                ],
                [
                  99.4504,
                  13.02637
                ],
                [
                  99.45374,
                  13.02631
                ],
                [
                  99.45431,
                  13.02362
                ],
                [
                  99.45739,
                  13.02039
                ],
                [
                  99.45573,
                  13.01867
                ],
                [
                  99.45568,
                  13.01593
                ],
                [
                  99.45846,
                  13.01546
                ],
                [
                  99.4582,
                  13.01324
                ],
                [
                  99.46092,
                  13.00972
                ],
                [
                  99.4642,
                  13.00964
                ],
                [
                  99.46192,
                  13.00701
                ],
                [
                  99.46265,
                  13.00548
                ],
                [
                  99.46586,
                  13.00484
                ],
                [
                  99.46419,
                  13.0025
                ],
                [
                  99.46425,
                  12.99934
                ],
                [
                  99.4598,
                  13.00026
                ],
                [
                  99.45789,
                  12.99837
                ],
                [
                  99.45803,
                  12.99619
                ],
                [
                  99.45522,
                  12.99428
                ],
                [
                  99.45903,
                  12.99147
                ],
                [
                  99.46171,
                  12.99094
                ],
                [
                  99.46246,
                  12.98692
                ],
                [
                  99.46582,
                  12.98378
                ],
                [
                  99.46304,
                  12.98059
                ],
                [
                  99.46916,
                  12.9777
                ],
                [
                  99.47182,
                  12.97973
                ],
                [
                  99.4746,
                  12.97984
                ],
                [
                  99.47464,
                  12.97798
                ],
                [
                  99.47054,
                  12.97621
                ],
                [
                  99.4704,
                  12.97319
                ],
                [
                  99.47419,
                  12.9755
                ],
                [
                  99.48085,
                  12.97386
                ],
                [
                  99.48315,
                  12.97451
                ],
                [
                  99.48429,
                  12.97011
                ],
                [
                  99.48722,
                  12.96865
                ],
                [
                  99.48702,
                  12.96518
                ],
                [
                  99.48368,
                  12.96564
                ],
                [
                  99.48316,
                  12.96274
                ],
                [
                  99.48558,
                  12.96121
                ],
                [
                  99.48284,
                  12.95765
                ],
                [
                  99.48344,
                  12.95563
                ],
                [
                  99.48712,
                  12.95274
                ],
                [
                  99.48669,
                  12.95175
                ],
                [
                  99.4843,
                  12.95174
                ],
                [
                  99.4863,
                  12.94873
                ],
                [
                  99.48326,
                  12.94731
                ],
                [
                  99.47984,
                  12.94873
                ],
                [
                  99.47829,
                  12.94806
                ],
                [
                  99.47787,
                  12.94582
                ],
                [
                  99.48014,
                  12.94156
                ],
                [
                  99.47892,
                  12.939
                ],
                [
                  99.47776,
                  12.93945
                ],
                [
                  99.47719,
                  12.94286
                ],
                [
                  99.47049,
                  12.94431
                ],
                [
                  99.46875,
                  12.94221
                ],
                [
                  99.47322,
                  12.93878
                ],
                [
                  99.47374,
                  12.93624
                ],
                [
                  99.4716,
                  12.9351
                ],
                [
                  99.46527,
                  12.93619
                ],
                [
                  99.46563,
                  12.93542
                ],
                [
                  99.48764,
                  12.9169
                ],
                [
                  99.49864,
                  12.91018
                ],
                [
                  99.50309,
                  12.90845
                ],
                [
                  99.51825,
                  12.90655
                ],
                [
                  99.52862,
                  12.89966
                ],
                [
                  99.53695,
                  12.90121
                ],
                [
                  99.54501,
                  12.8956
                ],
                [
                  99.55553,
                  12.87759
                ],
                [
                  99.57837,
                  12.86023
                ],
                [
                  99.57263,
                  12.85546
                ],
                [
                  99.56037,
                  12.84027
                ],
                [
                  99.56323,
                  12.83235
                ],
                [
                  99.56834,
                  12.82336
                ],
                [
                  99.5782,
                  12.8131
                ],
                [
                  99.58558,
                  12.8031
                ],
                [
                  99.58898,
                  12.79612
                ],
                [
                  99.59187,
                  12.79264
                ],
                [
                  99.59766,
                  12.79002
                ],
                [
                  99.61118,
                  12.78664
                ],
                [
                  99.62238,
                  12.78554
                ],
                [
                  99.64475,
                  12.78789
                ],
                [
                  99.64114,
                  12.78291
                ],
                [
                  99.64,
                  12.77906
                ],
                [
                  99.64133,
                  12.77594
                ],
                [
                  99.64833,
                  12.76988
                ],
                [
                  99.64781,
                  12.76321
                ],
                [
                  99.64433,
                  12.75839
                ],
                [
                  99.63543,
                  12.75629
                ],
                [
                  99.63309,
                  12.75363
                ],
                [
                  99.63032,
                  12.75554
                ],
                [
                  99.62801,
                  12.75463
                ],
                [
                  99.62526,
                  12.7561
                ],
                [
                  99.62527,
                  12.75366
                ],
                [
                  99.62171,
                  12.75586
                ],
                [
                  99.61719,
                  12.75474
                ],
                [
                  99.61386,
                  12.75733
                ],
                [
                  99.61116,
                  12.75423
                ],
                [
                  99.60687,
                  12.75177
                ],
                [
                  99.60575,
                  12.74724
                ],
                [
                  99.60633,
                  12.74281
                ],
                [
                  99.60513,
                  12.73942
                ],
                [
                  99.59696,
                  12.73884
                ],
                [
                  99.58965,
                  12.73973
                ],
                [
                  99.58419,
                  12.7421
                ],
                [
                  99.54536,
                  12.76719
                ],
                [
                  99.53096,
                  12.75381
                ],
                [
                  99.52851,
                  12.74959
                ],
                [
                  99.52831,
                  12.73921
                ],
                [
                  99.52256,
                  12.73146
                ],
                [
                  99.51492,
                  12.72602
                ],
                [
                  99.48837,
                  12.71783
                ],
                [
                  99.4713,
                  12.70741
                ],
                [
                  99.446,
                  12.70745
                ],
                [
                  99.43176,
                  12.70577
                ],
                [
                  99.41485,
                  12.70152
                ],
                [
                  99.38677,
                  12.6922
                ],
                [
                  99.37822,
                  12.69544
                ],
                [
                  99.36644,
                  12.6959
                ],
                [
                  99.35619,
                  12.69966
                ],
                [
                  99.35384,
                  12.69891
                ],
                [
                  99.34984,
                  12.69514
                ],
                [
                  99.34907,
                  12.68776
                ],
                [
                  99.34768,
                  12.6848
                ],
                [
                  99.3369,
                  12.6777
                ],
                [
                  99.33446,
                  12.67465
                ],
                [
                  99.33234,
                  12.66508
                ],
                [
                  99.32548,
                  12.66705
                ],
                [
                  99.32337,
                  12.66867
                ],
                [
                  99.31829,
                  12.66935
                ],
                [
                  99.31332,
                  12.66689
                ],
                [
                  99.30868,
                  12.66783
                ],
                [
                  99.3075,
                  12.671
                ],
                [
                  99.29793,
                  12.67702
                ],
                [
                  99.29535,
                  12.67759
                ],
                [
                  99.2959,
                  12.68145
                ],
                [
                  99.29907,
                  12.68405
                ],
                [
                  99.30011,
                  12.68991
                ],
                [
                  99.29407,
                  12.69717
                ],
                [
                  99.28939,
                  12.69894
                ],
                [
                  99.29039,
                  12.70626
                ],
                [
                  99.28851,
                  12.70994
                ],
                [
                  99.2905,
                  12.71377
                ],
                [
                  99.28996,
                  12.71566
                ],
                [
                  99.28432,
                  12.71535
                ],
                [
                  99.27828,
                  12.71758
                ],
                [
                  99.2757,
                  12.72233
                ],
                [
                  99.27143,
                  12.72526
                ],
                [
                  99.27033,
                  12.72934
                ],
                [
                  99.26444,
                  12.72572
                ],
                [
                  99.26006,
                  12.7262
                ],
                [
                  99.25273,
                  12.72386
                ],
                [
                  99.24931,
                  12.72006
                ],
                [
                  99.24455,
                  12.71989
                ],
                [
                  99.2396,
                  12.72414
                ],
                [
                  99.23431,
                  12.73517
                ],
                [
                  99.23439,
                  12.73795
                ],
                [
                  99.23127,
                  12.74151
                ],
                [
                  99.22814,
                  12.74307
                ],
                [
                  99.22762,
                  12.7442
                ],
                [
                  99.22892,
                  12.74681
                ],
                [
                  99.23222,
                  12.7482
                ],
                [
                  99.23401,
                  12.75173
                ],
                [
                  99.23456,
                  12.75483
                ],
                [
                  99.23255,
                  12.77035
                ],
                [
                  99.23466,
                  12.77796
                ],
                [
                  99.2338,
                  12.78227
                ],
                [
                  99.23114,
                  12.78383
                ],
                [
                  99.22828,
                  12.79113
                ],
                [
                  99.22906,
                  12.79856
                ],
                [
                  99.22721,
                  12.80143
                ],
                [
                  99.22475,
                  12.81121
                ],
                [
                  99.22521,
                  12.81334
                ],
                [
                  99.22306,
                  12.81427
                ],
                [
                  99.22273,
                  12.82373
                ],
                [
                  99.21924,
                  12.82356
                ],
                [
                  99.21791,
                  12.82851
                ],
                [
                  99.2116,
                  12.82634
                ],
                [
                  99.20711,
                  12.8319
                ],
                [
                  99.20644,
                  12.83587
                ],
                [
                  99.20435,
                  12.83874
                ],
                [
                  99.19868,
                  12.84047
                ],
                [
                  99.19741,
                  12.8451
                ],
                [
                  99.18961,
                  12.84591
                ],
                [
                  99.1885,
                  12.84844
                ],
                [
                  99.18607,
                  12.85032
                ],
                [
                  99.1873,
                  12.85572
                ],
                [
                  99.18525,
                  12.86211
                ],
                [
                  99.18756,
                  12.86882
                ],
                [
                  99.18739,
                  12.8772
                ],
                [
                  99.18877,
                  12.8797
                ],
                [
                  99.18544,
                  12.88385
                ],
                [
                  99.18242,
                  12.88482
                ],
                [
                  99.18113,
                  12.88706
                ],
                [
                  99.18092,
                  12.88888
                ],
                [
                  99.18356,
                  12.89285
                ],
                [
                  99.18338,
                  12.90121
                ],
                [
                  99.18171,
                  12.90703
                ],
                [
                  99.18312,
                  12.91021
                ],
                [
                  99.17893,
                  12.91719
                ],
                [
                  99.17485,
                  12.9213
                ],
                [
                  99.16594,
                  12.92477
                ],
                [
                  99.16317,
                  12.92776
                ],
                [
                  99.1679,
                  12.93015
                ],
                [
                  99.16829,
                  12.93303
                ],
                [
                  99.17119,
                  12.93537
                ],
                [
                  99.17225,
                  12.94252
                ],
                [
                  99.18469,
                  12.94466
                ],
                [
                  99.18626,
                  12.94843
                ],
                [
                  99.18841,
                  12.94933
                ],
                [
                  99.1886,
                  12.95184
                ],
                [
                  99.19362,
                  12.95357
                ],
                [
                  99.19542,
                  12.95639
                ],
                [
                  99.19542,
                  12.96018
                ],
                [
                  99.19335,
                  12.96563
                ],
                [
                  99.18987,
                  12.96769
                ],
                [
                  99.18718,
                  12.9763
                ],
                [
                  99.19523,
                  12.97606
                ],
                [
                  99.19616,
                  12.97769
                ],
                [
                  99.19815,
                  12.97823
                ],
                [
                  99.20801,
                  12.99121
                ],
                [
                  99.2083,
                  12.99444
                ],
                [
                  99.21009,
                  12.99535
                ],
                [
                  99.21208,
                  13.00058
                ],
                [
                  99.2155,
                  13.00039
                ],
                [
                  99.22014,
                  13.00506
                ],
                [
                  99.22402,
                  13.00668
                ],
                [
                  99.22789,
                  13.00639
                ],
                [
                  99.22773,
                  13.00843
                ],
                [
                  99.23066,
                  13.01113
                ],
                [
                  99.23075,
                  13.01231
                ],
                [
                  99.2297,
                  13.01213
                ],
                [
                  99.23137,
                  13.01479
                ],
                [
                  99.23866,
                  13.01827
                ],
                [
                  99.2395,
                  13.02016
                ],
                [
                  99.24406,
                  13.02362
                ],
                [
                  99.2454,
                  13.02582
                ],
                [
                  99.24569,
                  13.03017
                ],
                [
                  99.2405,
                  13.03806
                ],
                [
                  99.24257,
                  13.03803
                ],
                [
                  99.24997,
                  13.03413
                ],
                [
                  99.25967,
                  13.03353
                ],
                [
                  99.26234,
                  13.03196
                ],
                [
                  99.26681,
                  13.03139
                ],
                [
                  99.27074,
                  13.03299
                ],
                [
                  99.27397,
                  13.03794
                ],
                [
                  99.2756,
                  13.04315
                ],
                [
                  99.27178,
                  13.04117
                ],
                [
                  99.27273,
                  13.04619
                ],
                [
                  99.27155,
                  13.04666
                ],
                [
                  99.2711,
                  13.04523
                ],
                [
                  99.2699,
                  13.04524
                ],
                [
                  99.26881,
                  13.04773
                ],
                [
                  99.27213,
                  13.05092
                ],
                [
                  99.26792,
                  13.05089
                ],
                [
                  99.26128,
                  13.0541
                ],
                [
                  99.26286,
                  13.05709
                ],
                [
                  99.26158,
                  13.05993
                ],
                [
                  99.25801,
                  13.05982
                ],
                [
                  99.25714,
                  13.06094
                ],
                [
                  99.25971,
                  13.06336
                ],
                [
                  99.2543,
                  13.0687
                ],
                [
                  99.25221,
                  13.06949
                ],
                [
                  99.25279,
                  13.07079
                ],
                [
                  99.25521,
                  13.07165
                ],
                [
                  99.25161,
                  13.07314
                ],
                [
                  99.25257,
                  13.07569
                ],
                [
                  99.2519,
                  13.07724
                ],
                [
                  99.24792,
                  13.07719
                ],
                [
                  99.24892,
                  13.07991
                ],
                [
                  99.24634,
                  13.08314
                ],
                [
                  99.241,
                  13.085
                ],
                [
                  99.24125,
                  13.08969
                ],
                [
                  99.24441,
                  13.09169
                ],
                [
                  99.24853,
                  13.0909
                ],
                [
                  99.24943,
                  13.09314
                ],
                [
                  99.25369,
                  13.09302
                ],
                [
                  99.2552,
                  13.09744
                ],
                [
                  99.26141,
                  13.10207
                ],
                [
                  99.27324,
                  13.10022
                ],
                [
                  99.27718,
                  13.10626
                ],
                [
                  99.28139,
                  13.10908
                ],
                [
                  99.29018,
                  13.11231
                ],
                [
                  99.2905,
                  13.11404
                ],
                [
                  99.293,
                  13.115
                ],
                [
                  99.29655,
                  13.12089
                ],
                [
                  99.3047,
                  13.1232
                ],
                [
                  99.31153,
                  13.13041
                ],
                [
                  99.32093,
                  13.13326
                ],
                [
                  99.3273,
                  13.13729
                ],
                [
                  99.33065,
                  13.13672
                ],
                [
                  99.33412,
                  13.13863
                ],
                [
                  99.33642,
                  13.14332
                ],
                [
                  99.33901,
                  13.14334
                ],
                [
                  99.3422,
                  13.1413
                ],
                [
                  99.3427,
                  13.13799
                ],
                [
                  99.34599,
                  13.13494
                ],
                [
                  99.34923,
                  13.13674
                ],
                [
                  99.35008,
                  13.13474
                ],
                [
                  99.35224,
                  13.13538
                ],
                [
                  99.35289,
                  13.13103
                ],
                [
                  99.35409,
                  13.13016
                ],
                [
                  99.3558,
                  13.13086
                ],
                [
                  99.36081,
                  13.12709
                ],
                [
                  99.3594,
                  13.12554
                ],
                [
                  99.36476,
                  13.12181
                ],
                [
                  99.3664,
                  13.122
                ],
                [
                  99.36691,
                  13.12013
                ],
                [
                  99.36908,
                  13.11951
                ],
                [
                  99.37024,
                  13.1173
                ],
                [
                  99.37168,
                  13.11792
                ],
                [
                  99.37614,
                  13.11401
                ],
                [
                  99.37542,
                  13.11037
                ],
                [
                  99.38003,
                  13.10923
                ],
                [
                  99.38036,
                  13.10514
                ],
                [
                  99.38438,
                  13.10498
                ],
                [
                  99.38434,
                  13.10354
                ],
                [
                  99.38591,
                  13.10341
                ],
                [
                  99.3844,
                  13.10047
                ],
                [
                  99.38762,
                  13.10034
                ],
                [
                  99.38813,
                  13.10227
                ],
                [
                  99.38974,
                  13.10245
                ],
                [
                  99.39107,
                  13.10103
                ],
                [
                  99.39227,
                  13.09745
                ],
                [
                  99.39142,
                  13.09472
                ],
                [
                  99.39286,
                  13.09327
                ],
                [
                  99.39495,
                  13.09407
                ],
                [
                  99.39821,
                  13.08694
                ],
                [
                  99.3974,
                  13.08442
                ],
                [
                  99.39908,
                  13.08009
                ],
                [
                  99.39817,
                  13.07797
                ],
                [
                  99.40158,
                  13.07628
                ],
                [
                  99.39924,
                  13.07499
                ],
                [
                  99.39969,
                  13.07258
                ],
                [
                  99.39816,
                  13.07041
                ],
                [
                  99.40147,
                  13.0704
                ],
                [
                  99.40174,
                  13.0664
                ],
                [
                  99.40535,
                  13.06849
                ],
                [
                  99.40504,
                  13.06595
                ],
                [
                  99.40749,
                  13.06733
                ],
                [
                  99.40955,
                  13.06572
                ],
                [
                  99.417,
                  13.0677
                ],
                [
                  99.41717,
                  13.06982
                ],
                [
                  99.41935,
                  13.06952
                ],
                [
                  99.4206,
                  13.07082
                ],
                [
                  99.42311,
                  13.06912
                ],
                [
                  99.42334,
                  13.07099
                ],
                [
                  99.42699,
                  13.06673
                ],
                [
                  99.43044,
                  13.0673
                ]
              ]
            ]
          }
        }
      ],
      "risk_map": "https://api.hii.or.th/v2/proxy-image/3days_riskmap_31_12_2026.png?1798711693",
      "source_url": "https://api.hii.or.th/v2/4UQaYnf0Bx4fXPYyCdDRbqHyXH9Ixvd2nVUjaN1cLBY=/warning/flashflood-48h"
    }
  }
};
