/**
 * DỮ LIỆU TẬP TRUNG — HỘI TRẠI XUÂN 2027
 * Trường THPT Phan Bội Châu – Phan Thiết
 *
 * Đã cập nhật chính thức từ bộ tài liệu "final trại xuân" (22/12/2026):
 * - Chương trình Hội trại Xuân 2027 (28/01 – 29/01/2027)
 * - Sơ đồ Hội trại Xuân 2027 – Bố trí 10 cụm lớp (68 lớp)
 * - Bảng phân chia 10 cụm lớp
 * - Nội quy Hội trại Xuân 2027 (15 điều, ký bởi Trưởng BTC Trần Minh Hải)
 * - 3 tài liệu PDF đính kèm (Sơ đồ, Đơn tham gia, Đơn không tham gia)
 */

window.CAMP_CONFIG = {
  eventName: 'Hội trại Xuân',
  year: '2027',
  theme: 'Biển gọi Xuân về – Trường Phan khoe sắc thắm',
  anthem: {
    title: 'Phan Bội Châu hành khúc',
    author: 'Nhạc sĩ Lê Hoàng Chung'
  },
  datesLabel: '28/01 – 29/01/2027',
  datesShort: '02 ngày (28/01 – 29/01/2027)',
  locationName: 'Trung đoàn BB812',
  locationAddress: 'Trung đoàn BB812, xã Tuyên Quang, tỉnh Lâm Đồng',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Trung+doan+812+Tuyen+Quang+Lam+Dong',
  signer: 'Trưởng BTC Trần Minh Hải',
  orgTop: 'SỞ GIÁO DỤC VÀ ĐÀO TẠO LÂM ĐỒNG',
  orgSchool: 'TRƯỜNG THPT PHAN BỘI CHÂU - PHAN THIẾT',
  fanpageUrl: 'https://www.facebook.com/clbbaochipbc/',
  youtubeUrl: 'https://www.youtube.com/@tuoitrepbc2026/featured',
  videoApi: {
    origin: 'https://dplay.ttkt.gt.tc',
    categoryUrl: 'https://dplay.ttkt.gt.tc/backend/api.php?action=get_category_videos&id=cat_6b2a75acf33d3',
    embedBase: 'https://dplay.ttkt.gt.tc/#/embed/'
  },
  hotlines: [
    { name: 'Thầy Nguyễn Thanh Xuân', role: 'Bí thư Đoàn trường · Đường dây nóng', phone: '0356155276' },
    { name: 'Thầy Phan Bá Linh', role: 'Phó Bí thư Đoàn trường', phone: '0362123721' },
    { name: 'Cô Trần Thị Bích Dung', role: 'Phó Bí thư Đoàn trường', phone: '0918260349' }
  ]
};

/**
 * TÀI LIỆU PDF ĐÍNH KÈM (hiển thị trong tab Lịch trình)
 */
window.ATTACHED_DOCS = [
  {
    title: 'Sơ đồ Hội trại Xuân 2027',
    meta: 'PDF · Bố trí 10 cụm lớp (68 lớp)',
    url: 'assets/docs/so-do-hoi-trai-xuan-2027.pdf',
    fileName: 'So-do-Hoi-trai-Xuan-2027.pdf'
  },
  {
    title: 'Đơn tham gia Hội trại Xuân 2027',
    meta: 'PDF · Mẫu đơn dành cho học sinh tham gia',
    url: 'assets/docs/don-tham-gia-hoi-trai-xuan-2027.pdf',
    fileName: 'Don-tham-gia-Hoi-trai-Xuan-2027.pdf'
  },
  {
    title: 'Đơn xin phép không tham gia Hội trại Xuân 2027',
    meta: 'PDF · Mẫu đơn xin phép nghỉ tham gia',
    url: 'assets/docs/don-khong-tham-gia-hoi-trai-xuan-2027.pdf',
    fileName: 'Don-khong-tham-gia-Hoi-trai-Xuan-2027.pdf'
  }
];

/**
 * LỊCH TRÌNH CHÍNH THỨC HỘI TRẠI XUÂN 2027 (28/01 – 29/01/2027)
 * Nguồn: Chương trình Hội trại Xuân 2027.docx
 */
window.SCHEDULE_DATA = [
  {
    session: 'sang-28',
    sessionLabel: 'Sáng 28/01',
    dateLabel: 'Thứ Năm · 28/01/2027',
    items: [
      { time: "6h00' – 8h00'", title: 'Dựng trại', actor: 'Tất cả các trại', tag: 'Trại' },
      { time: "8h00' – 8h30'", title: 'Khai mạc Hội trại', actor: 'BTC Hội trại', tag: 'Trọng tâm', highlight: true },
      { time: "8h30' – 9h30'", title: 'Họp trưởng tiểu trại; Hội ý BGK các nội dung; Họp các tiểu ban', actor: 'BTC Hội trại', tag: 'Điều hành' },
      { time: "9h30' – 11h00'", title: 'Kỹ sư tên lửa nước khối 10; Trò chơi vận động', actor: 'Nhóm phụ trách trò chơi vận động; Học sinh cả 03 khối', tag: 'Trò chơi', highlight: true },
      { time: "11h00'", title: 'Ẩm thực khối 10 và khối 11A, 11B', actor: 'Học sinh khối 10, 11', tag: 'Ẩm thực' },
      { time: "11h00' – 14h00'", title: 'Ăn và nghỉ trưa, sinh hoạt tại trại', actor: 'Tất cả các trại', tag: 'Sinh hoạt' }
    ]
  },
  {
    session: 'chieu-28',
    sessionLabel: 'Chiều 28/01',
    dateLabel: 'Thứ Năm · 28/01/2027',
    items: [
      {
        time: "14h00' – 16h00'",
        title: 'Trò chơi vận động của học sinh và thầy cô; Đua thuyền năng lượng khối 11A; Thi gói và trang trí bánh tét',
        actor: 'Nhóm phụ trách trò chơi vận động; Các cụm lớp theo bố trí của BTC',
        tag: 'Điểm mới 2027',
        highlight: true
      },
      { time: "16h00' – 16h30'", title: 'Ẩm thực khối 12, khối 11C, 11D, 11E', actor: 'Học sinh khối 12, 11', tag: 'Ẩm thực' },
      { time: "16h30' – 17h30'", title: 'Vệ sinh cá nhân, ăn chiều', actor: 'Tất cả các trại', tag: 'Sinh hoạt' }
    ]
  },
  {
    session: 'toi-28',
    sessionLabel: 'Tối 28/01',
    dateLabel: 'Thứ Năm · 28/01/2027',
    items: [
      {
        time: "18h00' – 22h00'",
        title: 'Đêm hội Lửa trại & Nấu bánh tét',
        actor: 'Nhóm phụ trách lửa trại; BTC Hội trại; Tất cả các trại',
        tag: 'Đêm hội',
        highlight: true,
        subItems: [
          { time: "19h00' – 19h30'", text: 'Chương trình lửa trại' },
          { time: "19h30' – 20h00'", text: 'Các trò chơi cộng đồng, Đêm nhạc EDM' },
          { time: "20h00' đến sáng", text: 'Nấu bánh tét theo các tiểu trại' },
          { time: 'Trong buổi tối', text: 'Họp trưởng tiểu trại; Giao lưu và sinh hoạt các trại' }
        ]
      },
      { time: "22h00'", title: 'Nghỉ tại trại (giữ gìn trật tự, yên lặng)', actor: 'Tất cả các trại', tag: 'Giới nghiêm' }
    ]
  },
  {
    session: 'sang-29',
    sessionLabel: 'Sáng 29/01',
    dateLabel: 'Thứ Sáu · 29/01/2027',
    items: [
      { time: "2h00' – 6h30'", title: 'Trò chơi lớn', actor: 'Nhóm phụ trách trò chơi lớn', tag: 'Trọng tâm', highlight: true },
      { time: "6h30' – 8h30'", title: 'Vệ sinh cá nhân, ăn sáng; Họp trưởng tiểu trại', actor: 'Tất cả các trại; BTC Hội trại', tag: 'Sinh hoạt' },
      { time: "8h30' – 10h00'", title: 'Vệ sinh khu vực trại; Dọn trại – Ra về', actor: 'Tất cả các trại sinh', tag: 'Bế mạc' }
    ]
  }
];

/**
 * PHÂN CHIA 10 CỤM LỚP CHÍNH THỨC 2027 (68 lớp: 8 cụm 7 lớp + 2 cụm 6 lớp)
 * Nguồn: Bảng phân chia 10 cụm lớp.docx
 */
window.CLUSTERS_DATA = [
  { id: '01', name: 'Cụm 01', color: '#DCEBFA', stroke: '#4A79B0', side: 'Cạnh dưới bên trái Trại Chỉ Huy', classes: ['10C1', '10C2', '11A1', '11A2', '12A1', '12A2', '12A3'] },
  { id: '02', name: 'Cụm 02', color: '#DFF2EC', stroke: '#3D8C78', side: 'Cạnh trái (phía dưới)', classes: ['10A1', '10A2', '11B3', '11B4', '12A7', '12A8', '12A9'] },
  { id: '03', name: 'Cụm 03', color: '#FCF3CE', stroke: '#B08F2B', side: 'Cạnh trái (phía trên)', classes: ['10A3', '10A4', '11C1', '11C2', '12A10', '12A11', '12A12'] },
  { id: '04', name: 'Cụm 04', color: '#F9E1E5', stroke: '#B85A6C', side: 'Cạnh trên (góc trái)', classes: ['10A5', '10A6', '11D1', '11D2', '12C1', '12C2'] },
  { id: '05', name: 'Cụm 05', color: '#EAE1F7', stroke: '#7B58AC', side: 'Cạnh trên (giữa trái)', classes: ['10A7', '10A8', '11E1', '11E2', '12C3', '12C4'] },
  { id: '06', name: 'Cụm 06', color: '#DEF2F4', stroke: '#3A8E99', side: 'Cạnh trên (giữa phải)', classes: ['10B1', '10B2', '11C3', '11C4', '11C5', '12A15', '12A16'] },
  { id: '07', name: 'Cụm 07', color: '#FCE8D5', stroke: '#BD783A', side: 'Cạnh trên (góc phải)', classes: ['10B3', '10B4', '10B5', '11A7', '12A4', '12A5', '12A6'] },
  { id: '08', name: 'Cụm 08', color: '#E8F3DC', stroke: '#62943D', side: 'Cạnh phải (phía trên)', classes: ['10C3', '10C4', '10C5', '11B1', '11B2', '12A13', '12A14'] },
  { id: '09', name: 'Cụm 09', color: '#DFE8F9', stroke: '#4A6BB5', side: 'Cạnh phải (phía dưới)', classes: ['10D1', '10D2', '10D3', '11A3', '11A4', '12B1', '12B2'] },
  { id: '10', name: 'Cụm 10', color: '#FADED6', stroke: '#B85D43', side: 'Cạnh dưới bên phải Trại Chỉ Huy', classes: ['10E1', '10E2', '10E3', '11A5', '11A6', '12B3', '12B4'] }
];

/**
 * LỊCH LƯỢT XE BUÝT ĐƯA ĐÓN THEO LỚP (THAM CHIẾU 2026)
 */
window.BUS_SCHEDULE = [
  {
    turn: 'Lượt 1 · 4h00 (ghi chú 4h30)',
    depart: "4h00'",
    returnTime: "9h30'",
    classes: ['10B2']
  },
  {
    turn: 'Lượt 2 · 4h30',
    depart: "4h30'",
    returnTime: "9h45'",
    classes: [
      '10A3', '10A6', '10B4', '10C2', '10D1', '10D2',
      '11A1', '11A2', '11A4', '11A5', '11A7', '11B1', '11B2', '11B3',
      '12A16', '12A2', '12A6', '12A8', '12C6'
    ]
  },
  {
    turn: 'Lượt 3 · 5h10',
    depart: "5h10'",
    returnTime: "10h15'",
    classes: [
      '10A1', '10A2', '10A4', '10C1', '10C4',
      '11A10', '11A15', '11A16', '11A3', '11B4', '11C1', '11C2',
      '12A11', '12A13', '12A3', '12A5', '12A7', '12C1', '12C4'
    ]
  },
  {
    turn: 'Lượt 4 · 5h40',
    depart: "5h40'",
    returnTime: "10h45'",
    classes: [
      '10E1', '10A5', '10A7', '10C3',
      '11A11', '11A12', '11A13', '11A14', '11A6', '11A8', '11A9', '11C3', '11C4',
      '12A10', '12A14', '12A9', '12C2', '12C3', '12C5'
    ]
  }
];

/**
 * SƠ ĐỒ MẶT BẰNG HỘI TRẠI XUÂN 2027 (68 lớp / 10 cụm lớp)
 * Nguồn: Sơ đồ Hội trại Xuân 2027 - Bố trí 10 cụm lớp.pdf
 * viewBox chuẩn: 0 0 1200 720
 */
window.CAMP_ZONES = (() => {
  const zones = [];
  const getGrade = (id) => {
    if (id.startsWith('10')) return '10';
    if (id.startsWith('11')) return '11';
    if (id.startsWith('12')) return '12';
    return 'facility';
  };
  const clusterMap = {};
  window.CLUSTERS_DATA.forEach((c) => { clusterMap[c.id] = c; });

  // Cạnh trên: 26 lớp (Cụm 04 + 05 + 06 + 07)
  const topList = [
    ['10A5', '04'], ['10A6', '04'], ['11D1', '04'], ['11D2', '04'], ['12C1', '04'], ['12C2', '04'],
    ['10A7', '05'], ['10A8', '05'], ['11E1', '05'], ['11E2', '05'], ['12C3', '05'], ['12C4', '05'],
    ['10B1', '06'], ['10B2', '06'], ['11C3', '06'], ['11C4', '06'], ['11C5', '06'], ['12A15', '06'], ['12A16', '06'],
    ['10B3', '07'], ['10B4', '07'], ['10B5', '07'], ['11A7', '07'], ['12A4', '07'], ['12A5', '07'], ['12A6', '07']
  ];
  topList.forEach(([id, cid], i) => {
    const cl = clusterMap[cid];
    zones.push({
      id, label: id, grade: getGrade(id), clusterId: cid, clusterName: cl.name,
      color: cl.color, stroke: cl.stroke, side: cl.side,
      x: 108 + i * 38, y: 60, w: 37, h: 26
    });
  });

  // Cạnh trái: 14 lớp (Cụm 03 trên + Cụm 02 dưới)
  const leftList = [
    ['10A3', '03'], ['10A4', '03'], ['11C1', '03'], ['11C2', '03'], ['12A10', '03'], ['12A11', '03'], ['12A12', '03'],
    ['10A1', '02'], ['10A2', '02'], ['11B3', '02'], ['11B4', '02'], ['12A7', '02'], ['12A8', '02'], ['12A9', '02']
  ];
  leftList.forEach(([id, cid], i) => {
    const cl = clusterMap[cid];
    zones.push({
      id, label: id, grade: getGrade(id), clusterId: cid, clusterName: cl.name,
      color: cl.color, stroke: cl.stroke, side: cl.side,
      x: 52, y: 94 + i * 25.5, w: 50, h: 24.5
    });
  });

  // Cạnh phải: 14 lớp (Cụm 08 trên + Cụm 09 dưới)
  const rightList = [
    ['10C3', '08'], ['10C4', '08'], ['10C5', '08'], ['11B1', '08'], ['11B2', '08'], ['12A13', '08'], ['12A14', '08'],
    ['10D1', '09'], ['10D2', '09'], ['10D3', '09'], ['11A3', '09'], ['11A4', '09'], ['12B1', '09'], ['12B2', '09']
  ];
  rightList.forEach(([id, cid], i) => {
    const cl = clusterMap[cid];
    zones.push({
      id, label: id, grade: getGrade(id), clusterId: cid, clusterName: cl.name,
      color: cl.color, stroke: cl.stroke, side: cl.side,
      x: 1098, y: 94 + i * 25.5, w: 50, h: 24.5
    });
  });

  // Cạnh dưới bên trái: 7 lớp (Cụm 01)
  ['10C1', '10C2', '11A1', '11A2', '12A1', '12A2', '12A3'].forEach((id, i) => {
    const cl = clusterMap['01'];
    zones.push({
      id, label: id, grade: getGrade(id), clusterId: '01', clusterName: cl.name,
      color: cl.color, stroke: cl.stroke, side: cl.side,
      x: 52 + i * 48, y: 458, w: 46, h: 26
    });
  });

  // Cạnh dưới bên phải: 7 lớp (Cụm 10)
  ['10E1', '10E2', '10E3', '11A5', '11A6', '12B3', '12B4'].forEach((id, i) => {
    const cl = clusterMap['10'];
    zones.push({
      id, label: id, grade: getGrade(id), clusterId: '10', clusterName: cl.name,
      color: cl.color, stroke: cl.stroke, side: cl.side,
      x: 812 + i * 48, y: 458, w: 46, h: 26
    });
  });

  // Nhãn vị trí 10 cụm trên sân
  window.CLUSTER_LABELS = [
    { label: 'CỤM 04', color: '#F9E1E5', x: 222, y: 109 },
    { label: 'CỤM 05', color: '#EAE1F7', x: 450, y: 109 },
    { label: 'CỤM 06', color: '#DEF2F4', x: 697, y: 109 },
    { label: 'CỤM 07', color: '#FCE8D5', x: 963, y: 109 },
    { label: 'CỤM 03', color: '#FCF3CE', x: 146, y: 183 },
    { label: 'CỤM 02', color: '#DFF2EC', x: 146, y: 362 },
    { label: 'CỤM 08', color: '#E8F3DC', x: 1054, y: 183 },
    { label: 'CỤM 09', color: '#DFE8F9', x: 1054, y: 362 },
    { label: 'CỤM 01', color: '#DCEBFA', x: 218, y: 438 },
    { label: 'CỤM 10', color: '#FADED6', x: 980, y: 438 }
  ];

  // Các khu vực trung tâm & tiện ích
  const facilities = [
    {
      id: 'khu-lua-trai',
      label: 'Khu tổ chức trò chơi & Lửa trại',
      shortLabel: 'KHU TỔ CHỨC TRÒ CHƠI VÀ LỬA TRẠI',
      grade: 'facility', kind: 'arena',
      side: 'Trung tâm Sân vận động 11 người – Trung đoàn BB812',
      desc: 'Khu vực tổ chức Khai mạc, Trò chơi vận động, Đêm nhạc EDM và Chương trình Lửa trại.',
      x: 345, y: 162, w: 340, h: 120
    },
    {
      id: 'trai-chi-huy',
      label: 'Trại Chỉ Huy (BTC)',
      shortLabel: 'TRẠI CHỈ HUY',
      grade: 'facility', kind: 'hq',
      side: 'Trung tâm phía Nam sân vận động',
      desc: 'Nơi làm việc của Ban Tổ Chức, tiếp nhận chấm Ẩm thực, hỗ trợ Y tế và xử lý sự cố (hotline thầy Xuân: 0356155276).',
      x: 472, y: 446, w: 180, h: 46
    },
    {
      id: 'duong-vao',
      label: 'Đường vào Trung đoàn BB812',
      shortLabel: 'ĐƯỜNG VÀO TRUNG ĐOÀN 812',
      grade: 'facility', kind: 'road',
      side: 'Trục đường chính phía Nam',
      desc: 'Cổng ra vào & tuyến xe buýt đưa đón. Khi ra vào cổng doanh trại phải xuất trình huy hiệu trại sinh.',
      x: 110, y: 534, w: 980, h: 48
    },
    {
      id: 'ho-boi',
      label: 'Hồ bơi Trung đoàn BB812',
      shortLabel: 'HỒ BƠI',
      grade: 'facility', kind: 'pool',
      side: 'Bên kia đường vào (góc Tây Nam)',
      desc: 'Khu vực thi Đua thuyền năng lượng khối 11A. Lưu ý Điều 8 Nội quy: TUYỆT ĐỐI không lại gần ngoài giờ thi.',
      x: 210, y: 616, w: 160, h: 70
    }
  ];

  return zones.concat(facilities);
})();

/**
 * THỂ LỆ CHẤM ĐIỂM & CÁC HOẠT ĐỘNG THI
 */
window.RULES_RUBRIC = [
  {
    id: 'trang-tri',
    title: 'Trang trí trại & Triển lãm “Sắc Xuân”',
    points: '10 điểm',
    summary: 'Chấm toàn trường, kết hợp thuyết trình cổng trại (≤ 2 phút) & không gian triển lãm 100×60cm.',
    sections: [
      {
        heading: '1. Lều trại (3,0 điểm)',
        bullets: [
          'Bàn để ảnh Bác Hồ và cờ Tổ quốc',
          'Bình hoa tươi & trái cây',
          'Túi cứu thương & bao đựng rác',
          'Thiếu mỗi tiêu chí trừ 0,5 điểm'
        ]
      },
      {
        heading: '2. Cổng trại / Trang trí & triển lãm “Sắc Xuân” (7,0 điểm)',
        bullets: [
          'Trang trí đẹp, sáng tạo, tiết kiệm (3,5 điểm)',
          'Đầy đủ Cờ Tổ quốc, cờ Đoàn / logo Đoàn, tên Chi đoàn (1,5 điểm — thiếu mỗi tiêu chí trừ 0,5 điểm)',
          'Có tính thẩm mỹ, mang màu sắc mùa xuân, không khí Tết đến xuân về (2,0 điểm)'
        ]
      },
      {
        heading: 'Đơn vị chấm điểm (tham chiếu 2026)',
        bullets: [
          'Khối 10: Tổ Hoá học',
          'Khối 11: Tổ Địa lý – GDKT&PL',
          'Khối 12: Tổ Toán'
        ]
      }
    ]
  },
  {
    id: 'am-thuc',
    title: 'Hội chợ Ẩm thực',
    points: '10 điểm',
    summary: 'Mỗi lớp chuẩn bị 01 món ăn nộp tại khu vực Trại Chỉ Huy để BGK chấm điểm.',
    sections: [
      {
        heading: 'Tiêu chí chấm điểm',
        bullets: [
          'Chất lượng món ăn (ngon, hợp vệ sinh): 7,0 điểm',
          'Trình bày đẹp mắt, ý nghĩa: 3,0 điểm'
        ]
      },
      {
        heading: 'Cơ cấu giải thưởng (mỗi khối)',
        bullets: [
          '01 Giải Nhất · 02 Giải Nhì · 03 Giải Ba'
        ]
      },
      {
        heading: 'Đơn vị chấm điểm (tham chiếu 2026)',
        bullets: [
          'Khối 10: Tổ Ngoại Ngữ — Tổ trưởng Phạm Thị Kim Phượng',
          'Khối 11: Tổ Ngữ văn — Tổ trưởng Phan Thị Ngọc Linh',
          'Khối 12: Tổ Lịch sử — Tổ trưởng Lê Thị Thanh Trang'
        ]
      }
    ]
  },
  {
    id: 'banh-tet-kheo-tay',
    title: 'Gói bánh tét & Gian hàng khéo tay',
    points: 'Điểm mới 2027',
    summary: 'Thi gói & trang trí bánh tét chiều 28/01, nấu bánh tét qua đêm theo tiểu trại.',
    sections: [
      {
        heading: 'Thi gói & nấu bánh tét (Lịch trình 2027)',
        bullets: [
          "14h00' – 16h00' ngày 28/01: Thi gói và trang trí bánh tét theo cụm lớp",
          "20h00' đến sáng: Nấu bánh tét theo các tiểu trại"
        ]
      },
      {
        heading: 'Gian hàng khéo tay (tham chiếu 2026)',
        bullets: [
          'Bắt buộc với 11B, 11C, 10D, 10E; khuyến khích các lớp còn lại',
          'Trưng bày ít nhất 03 sản phẩm thủ công/đặc trưng địa phương; thuyết trình ≤ 3 phút',
          'Giá trao đổi, mua bán không quá 50.000đ/sản phẩm'
        ]
      }
    ]
  },
  {
    id: 'team-building',
    title: '3 Trò chơi Team Building & Trò chơi lớn',
    points: '10 Cụm lớp',
    summary: '68 lớp được chia thành 10 cụm lớp (8 cụm 7 lớp + 2 cụm 6 lớp) bố trí liền kề.',
    sections: [
      {
        heading: '1. Rước Trạng về làng (2 HS/lớp: 1 nam, 1 nữ)',
        bullets: [
          'Hai bạn nam đan tay làm kiệu khiêng bạn nữ đội mão Trạng tự làm qua đường cắm cờ',
          'Đội hoàn thành đủ lượt kiệu trước giành chiến thắng (chạm cờ, lấn làn, rớt mão quay lại vạch xuất phát)'
        ]
      },
      {
        heading: '2. Đua thuyền trên cạn (2 HS/lớp: 1 nam, 1 nữ)',
        bullets: [
          'Ngồi hàng dọc kẹp chân vào bụng người trước, dùng hai tay & hai chân chèo thuyền vượt 2 lượt',
          'Đứt thuyền phải dừng lại nối; chạm cờ quay đầu hoặc lấn làn sẽ bị trừ điểm'
        ]
      },
      {
        heading: '3. Cân não (1 HS/lớp)',
        bullets: [
          'Chạy đến vòng tròn, chống gậy quay đủ 8 vòng rồi chạy về trao gậy tiếp sức',
          'Tính thành tích theo thời gian; quay thiếu vòng không tính lượt đó'
        ]
      },
      {
        heading: '4. Trò chơi lớn (2h00\' – 6h30\' sáng 29/01)',
        bullets: [
          'Mỗi lớp cử 03 học sinh tham gia theo biên chế BTC',
          'Điểm Trò chơi lớn và Ẩm thực được tính hệ số 2 khi xét giải toàn đoàn (tham chiếu)'
        ]
      }
    ]
  }
];

/**
 * QUY ĐỊNH TRANG PHỤC (cập nhật theo Nội quy Hội trại Xuân 2027)
 */
window.DRESS_CODE = [
  { activity: 'Ngày 28/01/2027 (nhập trại, vận động, trò chơi)', attire: 'Đồng phục thể dục của trường' },
  { activity: 'Buổi tối ngày thứ nhất & ngày bế mạc', attire: 'Quần tây, áo đồng phục trường hoặc áo lớp' },
  { activity: 'Quy định chung cho tất cả trại sinh', attire: 'Không mặc quần lửng, quần đùi (nam & nữ); nữ không mặc váy' }
];

/**
 * 15 ĐIỀU NỘI QUY HỘI TRẠI XUÂN 2027
 * Nguồn: NỘI QUI HỘI TRẠI XUÂN 2027.doc (Phú Thuỷ, ngày 10/01/2027 – Trưởng BTC Trần Minh Hải)
 */
window.CAMP_RULES = [
  'Tổ chức cắm trại đúng vị trí, diện tích được Ban Tổ chức (BTC) phân bổ, đúng thời gian và tiến độ theo qui định.',
  'Chấp hành nghiêm túc giờ giấc và hiệu lệnh của BTC. Không tự ý rời khỏi khu vực hội trại khi chưa có sự đồng ý của BTC. Trường hợp đặc biệt phải có sự đồng ý, bảo lãnh của GVCN.',
  'Phải mang huy hiệu trại sinh trong suốt thời gian hội trại. Khi ra vào cổng doanh trại quân đội phải xuất trình huy hiệu trại sinh. Ngày 28/01/2027, tất cả trại sinh mặc đồng phục thể dục của trường. Buổi tối 28/01 và ngày 29/01/2027 (bản gốc ghi 30/01 và 31/01/2027) mặc quần tây, áo đồng phục trường hoặc áo lớp. Phải đảm bảo trang phục theo quy định của BTC, không mặc quần lửng, quần đùi (cả nam và nữ); không mặc váy (đối với nữ).',
  'Không mang vào khu vực cắm trại các loại vũ khí (các vật sắc nhọn, dao, súng cao su…), vật liệu cháy nổ, công cụ hỗ trợ và đốt pháo nổ, pháo hoa nổ các loại; không uống rượu, bia và sử dụng các chất kích thích, chất gây nghiện; không được tổ chức đánh bài ăn tiền (được phép đánh bài giải trí) và các hình thức vui chơi giải trí không lành mạnh khác.',
  'Không đưa người lạ vào trong khu vực hội trại khi chưa được sự đồng ý của Ban Tổ chức Hội trại.',
  'Không sử dụng phương tiện cá nhân đi lại trong suốt thời gian Hội trại. Trường hợp ra về phải đi taxi hoặc người thân đưa đón. Không mang theo đồ trang sức quý giá, điện thoại đắt tiền và tiền mặt quá nhiều.',
  'Không chặt phá cây xanh, bẻ hoa, không tự ý đi vào các khu vực phòng ban của đơn vị chủ quản (Trung đoàn BB812). Đi vệ sinh phải đúng nơi qui định theo hướng dẫn của BTC Hội trại. Trước khi bế mạc Hội trại các lớp phải làm vệ sinh sạch sẽ khu vực cắm trại của lớp mình, đổ rác đúng nơi qui định theo hướng dẫn của BTC. Nếu lớp nào vi phạm các nội dung này sẽ không tính điểm toàn đoàn Hội trại.',
  'Giữ gìn trật tự, yên lặng trong lều trại sau 22h đêm. Tuyệt đối không được đến gần khu vực hồ bơi (trừ thời gian thi Đua thuyền năng lượng), khu vực huấn luyện của Trung đoàn BB812.',
  'Xây dựng tinh thần đoàn kết, thân ái, vui vẻ, hòa đồng giữa các trại sinh và giữa các tiểu trại với nhau.',
  'Phải trả đầy đủ các dụng cụ, vật dụng mượn của các tiểu trại hoặc của BTC. Mọi hư hỏng, mất mát phải chịu trách nhiệm bồi thường.',
  'Nguồn điện chỉ được sử dụng để thắp sáng và trang trí. Không sử dụng các thiết bị điện, âm thanh có công suất lớn, bình đun nước sôi siêu tốc để đun nước…',
  'Nghiêm cấm mọi hành vi, hành động gây mất đoàn kết, mất an ninh trật tự, an toàn trong khu vực trại.',
  'Mỗi tiểu trại tự phân công thành viên trực tại trại để bảo vệ tài sản của tiểu trại mình.',
  'Khi có vấn đề phát sinh không được nêu trong quy định này chỉ có Trưởng BTC là người duy nhất có quyền giải quyết và xử lí.',
  'Mọi hình thức vi phạm sẽ bị trừ điểm thi đua và xử lí theo quy định của nhà trường. Ban Tổ chức Hội trại có trách nhiệm phổ biến nội dung bảng nội quy này đến từng thành viên tham dự trại và nhắc nhở các trại sinh nghiêm chỉnh chấp hành.'
];
