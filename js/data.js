/**
 * DỮ LIỆU TẬP TRUNG — HỘI TRẠI XUÂN 2027
 * Trường THPT Phan Bội Châu – Phan Thiết
 *
 * HƯỚNG DẪN CẬP NHẬT:
 * - Khi BTC có lịch văn nghệ, sơ đồ trại, hoặc lịch xe buýt chính thức 2027,
 *   chỉ cần chỉnh sửa trực tiếp trong file này. Toàn bộ giao diện tự đồng bộ.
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
  locationName: 'Trung đoàn 812',
  locationAddress: 'Trung đoàn 812, xã Tuyên Quang, tỉnh Lâm Đồng',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Trung+doan+812+Tuyen+Quang+Lam+Dong',
  signer: 'Hiệu trưởng Trần Minh Hải',
  orgTop: 'SỞ GIÁO DỤC VÀ ĐÀO TẠO LÂM ĐỒNG',
  orgSchool: 'TRƯỜNG THPT PHAN BỘI CHÂU - PHAN THIẾT',
  fanpageUrl: 'https://www.facebook.com/clbbaochipbc/',
  youtubeUrl: 'https://www.youtube.com/@tuoitrepbc2026/featured',
  defaultCard: {
    name: 'Cao Phạm Anh Duy',
    className: '12A5',
    stt: '12',
    code: '63036',
    role: 'HỌC SINH'
  },
  hotlines: [
    { name: 'Thầy Nguyễn Thanh Xuân', role: 'Bí thư Đoàn trường', phone: '0356155276' },
    { name: 'Thầy Phan Bá Linh', role: 'Phó Bí thư Đoàn trường', phone: '0362123721' },
    { name: 'Cô Trần Thị Bích Dung', role: 'Phó Bí thư Đoàn trường', phone: '0918260349' },
    { name: 'Cô Thuỷ', role: 'Đường dây nóng Nội quy', phone: '0912259119' }
  ]
};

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
 * DANH SÁCH 20 TIẾT MỤC VĂN NGHỆ (THAM CHIẾU 2026)
 */
window.PERFORMANCES_DATA = [
  { stt: 1, cls: '11A2', title: 'Trung đoàn 812', type: 'Hát - Múa', filterGroup: 'hat-mua', note: 'VNXK hát' },
  { stt: 2, cls: '12A3', title: 'Con Đường Lý Tưởng Cách Mạng', type: 'Múa', filterGroup: 'mua', note: '' },
  { stt: 3, cls: '12A11', title: 'Mùa Xuân Tiến Bước Theo Đảng', type: 'Múa', filterGroup: 'mua', note: '' },
  { stt: 4, cls: '12C1', title: 'Tổ Quốc Trong Ánh Mặt Trời', type: 'Hát + Múa', filterGroup: 'hat-mua', note: '' },
  { stt: 5, cls: '11A6', title: 'Ngàn Năm Hồn Nước - Vạn Dặm Vươn Xa', type: 'Múa', filterGroup: 'mua', note: '' },
  { stt: 6, cls: '12A6', title: 'Mashup Vươn Vai Việt Nam', type: 'Múa', filterGroup: 'mua', note: '' },
  { stt: 7, cls: '12A8', title: 'Mashup Còn Gì Đẹp Hơn + Made In Vietnam', type: 'Múa', filterGroup: 'mua', note: '' },
  { stt: 8, cls: '12C4', title: 'Khúc Tráng Ca Giữa Hòa Bình', type: 'Hát + Múa', filterGroup: 'hat-mua', note: '' },
  { stt: 9, cls: '10A4', title: 'Mashup Nhà Tôi Có Treo Một Lá Cờ + Kiếp Sau Vẫn Là Người Việt Nam', type: 'Múa', filterGroup: 'mua', note: '' },
  { stt: 10, cls: '12C5', title: 'Mashup Cánh Chim Phượng Hoàng + Kiếp Sau Vẫn Là Người Việt Nam + Ngợi Ca Đất Nước Anh Hùng', type: 'Múa', filterGroup: 'mua', note: '' },
  { stt: 11, cls: '12C6', title: 'Mashup Đường Lên Phía Trước + Mặt Trời Trong Bóng Tối', type: 'Hát + Múa', filterGroup: 'hat-mua', note: '' },
  { stt: 12, cls: '12A7', title: 'Mashup Gặp Nhau Giữa Rừng Mơ + Chiếc Khăn Piêu', type: 'Múa + Nhảy', filterGroup: 'nhay', note: '' },
  { stt: 13, cls: '10B1', title: 'Mashup Kiếp Sau Vẫn Là Người Việt Nam + Trống Cơm', type: 'Múa', filterGroup: 'mua', note: '' },
  { stt: 14, cls: '12C3', title: 'Múa Vượt Sóng', type: 'Múa', filterGroup: 'mua', note: '' },
  { stt: 15, cls: '10C2', title: 'Mashup Bám Biển Quê Hương + Bài Ca Tôm Cá', type: 'Múa', filterGroup: 'mua', note: '' },
  { stt: 16, cls: '11B4', title: 'Hò Vươn Mình', type: 'Nhảy', filterGroup: 'nhay', note: '' },
  { stt: 17, cls: '10C5', title: 'Gieo Quẻ', type: 'Nhảy', filterGroup: 'nhay', note: '' },
  { stt: 18, cls: '11B3', title: 'Thanh Niên Việt Nam Tiến Bước', type: 'Múa', filterGroup: 'mua', note: '' },
  { stt: 19, cls: '11A5', title: 'Thênh Thang Đường Mới', type: 'Múa', filterGroup: 'mua', note: '' },
  { stt: 20, cls: 'PBC Dance', title: 'Nhảy hiện đại', type: 'Nhảy', filterGroup: 'nhay', note: '' }
];

/**
 * PHÂN ĐỘI 8 ĐỘI (Trò chơi lớn & 3 trò Team Building)
 * Nguồn: HUONG DAN HOI TRAI XUAN PBC 2026 & TEAM BUILDING 1/2/3
 */
window.TEAMS_DATA = [
  { id: 1, name: 'Đội 1', classes: ['12A1', '12A4', '12A8', '11A12', '11A8', '11A3', '10A2', '10B1', '10C1'] },
  { id: 2, name: 'Đội 2', classes: ['12A14', '12C2', '12A11', '11A1', '11C1', '11B3', '10C4', '10B2', '10E1'] },
  { id: 3, name: 'Đội 3', classes: ['12A7', '12C1', '12A2', '11A9', '11C3', '11A16', '10A1', '10C2'] },
  { id: 4, name: 'Đội 4', classes: ['12A10', '12A5', '12C4', '11A6', '11B4', '11A14', '10B4', '10E2'] },
  { id: 5, name: 'Đội 5', classes: ['12A13', '12A9', '12C6', '11A4', '11C2', '11A11', '10A6', '10D2'] },
  { id: 6, name: 'Đội 6', classes: ['12A6', '12A15', '11B2', '11A7', '11A10', '10D1', '10C5', '10A7'] },
  { id: 7, name: 'Đội 7', classes: ['12A3', '12A12', '12C5', '11A2', '11C4', '11A15', '10A3', '10B3'] },
  { id: 8, name: 'Đội 8', classes: ['12A16', '12C3', '11A5', '11B1', '11A13', '10A4', '10A5', '10C3'] }
];

/**
 * LỊCH LƯỢT XE BUÝT ĐƯA ĐÓN THEO LỚP (THAM CHIẾU 2026)
 * Nguồn: DANH SÁCH LƯỢT ĐI CÁC LỚP HỘI TRẠI 2026.xlsx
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
 * SƠ ĐỒ MẶT BẰNG HỘI TRẠI (THAM CHIẾU TỪ "Sơ đồ trại xuân.jpg" — UNOFFICIAL)
 * viewBox chuẩn: 0 0 1200 720
 * Chú thích vòm:
 *   purple = 3 vòm (Tím)
 *   white  = 2 vòm (Trắng)
 *   orange = 1 vòm (Cam)
 *   red    = Để trống (Đỏ)
 *
 * BTC chỉ cần sửa tọa độ x, y hoặc tentType ở mảng CAMP_ZONES dưới đây khi có sơ đồ 2027 chính thức.
 */
window.CAMP_ZONES = (() => {
  const zones = [];

  const getGrade = (id) => {
    if (id.startsWith('10')) return '10';
    if (id.startsWith('11')) return '11';
    if (id.startsWith('12')) return '12';
    return 'facility';
  };

  // Hàng trên: 26 lớp từ trái sang phải
  const topRow = [
    ['10A1', 'white'], ['10A2', 'white'], ['10A3', 'white'], ['10A4', 'red'], ['10A7', 'red'],
    ['11A4', 'orange'], ['11A5', 'orange'], ['11A7', 'orange'], ['11A8', 'orange'], ['11A13', 'orange'],
    ['10B3', 'red'], ['10B4', 'orange'], ['10C2', 'orange'], ['10C3', 'white'], ['10C4', 'white'],
    ['10C5', 'red'], ['10D1', 'orange'], ['10D2', 'white'], ['10E1', 'red'], ['10E2', 'red'],
    ['11B4', 'orange'], ['11B3', 'orange'], ['11B2', 'white'], ['11B1', 'red'], ['12C6', 'white'], ['12C5', 'orange']
  ];
  topRow.forEach(([id, tent], i) => {
    zones.push({
      id,
      label: id,
      grade: getGrade(id),
      tent,
      side: 'Cạnh trên (phía Bắc sân vận động)',
      x: 118 + i * 37.2,
      y: 66,
      w: 35,
      h: 22
    });
  });

  // Cột trái: 14 lớp từ trên xuống dưới
  const leftCol = [
    ['11A1', 'white'], ['11A2', 'white'], ['11A3', 'white'], ['10B1', 'white'], ['10B2', 'white'],
    ['10A5', 'white'], ['10A6', 'white'], ['10C1', 'white'], ['11A6', 'purple'], ['11A9', 'white'],
    ['12A10', 'white'], ['12A9', 'white'], ['11A12', 'white'], ['11A14', 'white']
  ];
  leftCol.forEach(([id, tent], i) => {
    zones.push({
      id,
      label: id,
      grade: getGrade(id),
      tent,
      side: 'Cạnh trái (phía Tây sân vận động)',
      x: 78,
      y: 102 + i * 24.5,
      w: 44,
      h: 22
    });
  });

  // Cột phải: 14 lớp từ trên xuống dưới
  const rightCol = [
    ['12C2', 'orange'], ['11C3', 'orange'], ['11C1', 'orange'], ['11A15', 'red'], ['12A16', 'orange'],
    ['12A15', 'red'], ['12A2', 'red'], ['12A13', 'red'], ['12A12', 'orange'], ['12A11', 'orange'],
    ['11A10', 'orange'], ['11A11', 'red'], ['12A6', 'orange'], ['12A5', 'orange']
  ];
  rightCol.forEach(([id, tent], i) => {
    zones.push({
      id,
      label: id,
      grade: getGrade(id),
      tent,
      side: 'Cạnh phải (phía Đông sân vận động)',
      x: 1078,
      y: 102 + i * 24.5,
      w: 44,
      h: 22
    });
  });

  // Hàng dưới bên trái Trại Chỉ Huy: 6 lớp
  const bottomLeft = [
    ['11A16', 'white'], ['12C1', 'white'], ['12C3', 'white'],
    ['12C4', 'white'], ['11C2', 'white'], ['11C4', 'purple']
  ];
  bottomLeft.forEach(([id, tent], i) => {
    zones.push({
      id,
      label: id,
      grade: getGrade(id),
      tent,
      side: 'Cạnh dưới bên trái Trại Chỉ Huy',
      x: 120 + i * 48,
      y: 448,
      w: 45,
      h: 24
    });
  });

  // Hàng dưới bên phải Trại Chỉ Huy: 6 lớp
  const bottomRight = [
    ['12A1', 'white'], ['12A14', 'purple'], ['12A3', 'white'],
    ['12A4', 'white'], ['12A7', 'white'], ['12A8', 'white']
  ];
  bottomRight.forEach(([id, tent], i) => {
    zones.push({
      id,
      label: id,
      grade: getGrade(id),
      tent,
      side: 'Cạnh dưới bên phải Trại Chỉ Huy',
      x: 792 + i * 48,
      y: 448,
      w: 45,
      h: 24
    });
  });

  // Các khu vực trung tâm & tiện ích
  const facilities = [
    {
      id: 'khu-lua-trai',
      label: 'Sân vận động & Lửa trại',
      shortLabel: 'LỬA TRẠI & TRÒ CHƠI',
      grade: 'facility',
      kind: 'arena',
      side: 'Trung tâm Sân vận động 11 người – Trung đoàn 812',
      desc: 'Khu vực tổ chức Khai mạc, Trò chơi vận động, Team Building, Đêm nhạc EDM và Chương trình Lửa trại.',
      x: 170, y: 120, w: 860, h: 295
    },
    {
      id: 'trai-chi-huy',
      label: 'Trại Chỉ Huy (BTC)',
      shortLabel: 'TRẠI CHỈ HUY (BTC)',
      grade: 'facility',
      kind: 'hq',
      side: 'Trung tâm phía Nam sân vận động',
      desc: 'Nơi làm việc của Ban Tổ Chức, tiếp nhận chấm Ẩm thực, hỗ trợ Y tế và xử lý sự cố (liên hệ hotline khi cần).',
      x: 505, y: 428, w: 190, h: 52
    },
    {
      id: 'ho-boi',
      label: 'Hồ bơi Trung đoàn 812',
      shortLabel: 'HỒ BƠI',
      grade: 'facility',
      kind: 'pool',
      side: 'Phía Nam sân trại, đối diện dãy 12C1–11C4',
      desc: 'Khu vực thi Đua thuyền năng lượng khối 11A. Lưu ý nội quy Điều 8: TUYỆT ĐỐI không lại gần ngoài giờ thi.',
      x: 345, y: 504, w: 165, h: 66
    },
    {
      id: 'wc-nu',
      label: 'WC Nữ (2 dãy)',
      shortLabel: 'WC NỮ',
      grade: 'facility',
      kind: 'wc',
      side: 'Góc Tây Nam (gần đường vào)',
      desc: 'Khu vệ sinh dành cho học sinh nữ, gồm 2 dãy nhà vệ sinh phía bên trái khu hồ bơi.',
      x: 78, y: 494, w: 120, h: 86
    },
    {
      id: 'wc-nam-1',
      label: 'WC Nam (khu gần)',
      shortLabel: 'WC NAM',
      grade: 'facility',
      kind: 'wc',
      side: 'Phía Đông Nam (rẽ từ đường vào)',
      desc: 'Khu vệ sinh dành cho học sinh nam ở phía phải khu vực trại.',
      x: 1054, y: 496, w: 86, h: 72
    },
    {
      id: 'wc-nam-2',
      label: 'WC Nam (khu phụ)',
      shortLabel: 'WC NAM (phụ)',
      grade: 'facility',
      kind: 'wc',
      side: 'Bên kia đường vào Trung đoàn 812 (phía Đông Nam)',
      desc: 'Khu vệ sinh nam dự phòng bên kia đường trục chính.',
      x: 1068, y: 626, w: 86, h: 62
    },
    {
      id: 'duong-vao',
      label: 'Đường vào Trung đoàn 812',
      shortLabel: 'ĐƯỜNG VÀO TRUNG ĐOÀN 812',
      grade: 'facility',
      kind: 'road',
      side: 'Trục đường chính phía Nam',
      desc: 'Cổng ra vào & tuyến xe buýt đưa đón. Khi ra vào cổng doanh trại phải xuất trình huy hiệu trại sinh.',
      x: 40, y: 590, w: 1120, h: 30
    }
  ];

  return zones.concat(facilities);
})();

window.TENT_META = {
  purple: { label: '3 vòm (Tím)', color: '#6D35A8', stroke: '#4A1F7A', text: '#FFFFFF' },
  white: { label: '2 vòm (Trắng)', color: '#FFFBF2', stroke: '#8E6B32', text: '#5E080B' },
  orange: { label: '1 vòm (Cam)', color: '#F09D26', stroke: '#9E5805', text: '#3F1B00' },
  red: { label: 'Để trống (Đỏ)', color: '#C61F25', stroke: '#7B0A0E', text: '#FFFFFF' }
};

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
    points: '08 Đội',
    summary: 'BTC chia 66 lớp thành 08 đội liên khối (Giải mỗi trò: 1 Nhất, 1 Nhì, 2 Ba).',
    sections: [
      {
        heading: '1. Rước Trạng về làng (2 HS/lớp: 1 nam, 1 nữ)',
        bullets: [
          'Hai bạn nam đan tay làm kiệu khiêng bạn nữ đội mão Trạng tự làm qua đường cắm cờ',
          'Đội hoàn thành đủ 4 kiệu trước giành chiến thắng (chạm cờ, lấn làn, rớt mão quay lại vạch xuất phát)'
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
          'Mỗi lớp cử 03 học sinh theo đúng biên chế 08 đội',
          'Điểm Trò chơi lớn, Ẩm thực và Văn nghệ được tính hệ số 2 khi xét giải toàn đoàn'
        ]
      }
    ]
  }
];

/**
 * QUY ĐỊNH TRANG PHỤC (theo Hướng dẫn Hội trại Xuân)
 */
window.DRESS_CODE = [
  { activity: 'Khai mạc, chấm trang trí, triển lãm Sắc Xuân, gian hàng khéo tay', attire: 'Áo Đoàn, quần tây đồng phục' },
  { activity: 'Đêm nhạc EDM, công diễn văn nghệ, lửa trại', attire: 'Áo lớp' },
  { activity: 'Tên lửa nước, Trò chơi lớn, Team Building', attire: 'Đồng phục thể dục trường (không mặc quần lửng, quần đùi)' },
  { activity: 'Các hoạt động còn lại', attire: 'Tự do nhưng lịch sự, kín đáo (nữ không mặc váy)' }
];

/**
 * 15 ĐIỀU NỘI QUY HỘI TRẠI XUÂN (nguồn: Nội qui Hội trại Xuân 2026.pdf)
 */
window.CAMP_RULES = [
  'Tổ chức cắm trại đúng vị trí, diện tích được BTC phân bổ, đúng thời gian và tiến độ theo quy định.',
  'Chấp hành nghiêm túc giờ giấc và hiệu lệnh của BTC. Không tự ý rời khỏi khu vực hội trại khi chưa có sự đồng ý của BTC (trường hợp đặc biệt cần GVCN bảo lãnh).',
  'Mang huy hiệu trại sinh suốt thời gian hội trại; xuất trình khi ra vào cổng doanh trại quân đội. Đảm bảo trang phục theo quy định BTC (không quần lửng, quần đùi, không mặc váy).',
  'Không mang vũ khí, vật sắc nhọn, vật liệu cháy nổ, pháo nổ/pháo hoa; không rượu bia, chất kích thích; không đánh bài ăn tiền hay trò chơi không lành mạnh.',
  'Không đưa người lạ vào khu vực hội trại khi chưa được sự đồng ý của BTC.',
  'Không sử dụng phương tiện cá nhân đi lại suốt thời gian hội trại. Không mang trang sức quý giá, điện thoại đắt tiền và nhiều tiền mặt.',
  'Không chặt phá cây xanh, bẻ hoa, không tự ý vào khu phòng ban của Trung đoàn 812. Đi vệ sinh đúng nơi quy định; dọn sạch rác trước khi bế mạc.',
  'Giữ gìn trật tự, yên lặng trong lều trại sau 22h đêm. Tuyệt đối không đến gần khu vực hồ bơi (trừ lúc thi Đua thuyền năng lượng) và khu vực huấn luyện của Trung đoàn 812.',
  'Xây dựng tinh thần đoàn kết, thân ái, vui vẻ, hòa đồng giữa các trại sinh và các tiểu trại.',
  'Trả đầy đủ dụng cụ, vật dụng mượn của tiểu trại hoặc BTC. Mọi hư hỏng, mất mát phải chịu trách nhiệm bồi thường.',
  'Nguồn điện chỉ dùng để thắp sáng và trang trí. Không dùng thiết bị điện, âm thanh công suất lớn hoặc bình đun nước siêu tốc.',
  'Nghiêm cấm mọi hành vi gây mất đoàn kết, mất an ninh trật tự, an toàn trong khu vực trại.',
  'Mỗi tiểu trại tự phân công thành viên trực tại trại để bảo vệ tài sản của tiểu trại mình.',
  'Khi có vấn đề phát sinh ngoài quy định, chỉ có Trưởng BTC là người duy nhất có quyền giải quyết và xử lý.',
  'Mọi vi phạm sẽ bị trừ điểm thi đua và xử lý theo quy định của nhà trường.'
];
