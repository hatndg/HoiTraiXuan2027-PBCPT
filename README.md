# Hội trại Xuân 2027 – Trường THPT Phan Bội Châu - Phan Thiết

Trang web cẩm nang số (Mobile-First SPA) dùng làm trang đích khi học sinh quét **mã QR trên Thẻ Trại Sinh**.

## 1. Cấu trúc thư mục

```text
web/
├── index.html      # Giao diện chính
├── css/
│   └── style.css   # Hệ thống màu sắc, họa tiết lễ hội & animation push-in/push-out
└── js/
    ├── data.js     # Nơi DUY NHẤT cần sửa khi cập nhật lịch, văn nghệ, sơ đồ, xe buýt
    └── app.js      # Logic tương tác, bản đồ SVG, hiệu ứng hoa mai, .ics
```

## 2. Triển khai lên GitHub Pages (miễn phí, không cần build)

1. Tạo repository mới trên GitHub (ví dụ: `hoi-trai-xuan-2027`).
2. Tải toàn bộ nội dung **bên trong thư mục `web/`** (`index.html`, `css/`, `js/`) lên nhánh `main` của repository.
3. Vào **Settings → Pages → Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)`
   - Nhấn **Save**.
4. Đợi ~1 phút, GitHub cấp đường dẫn dạng `https://<ten-tai-khoan>.github.io/hoi-trai-xuan-2027/`.

## 3. Gắn dữ liệu học sinh vào mã QR trên Thẻ Trại Sinh

Mỗi mã QR truyền tham số query trực tiếp vào URL:

```text
https://<domain>/?name=Cao%20Phạm%20Anh%20Duy&class=12A5&stt=12&code=63036&role=HỌC%20SINH
```

Web tự động đọc các trường `name`, `class`, `stt`, `code`, `role`, hiển thị lên Thẻ Trại Sinh và **tự động tra cứu**:
- Đội thi liên khối (Trò chơi lớn & Team Building)
- Lượt xe buýt đi/về tham chiếu
- Nút nhảy thẳng tới vị trí ô trại trên sơ đồ

## 4. Cập nhật dữ liệu chính thức 2027

Mở `js/data.js`:
- `CAMP_CONFIG`: thông tin chung, địa điểm, đường dây nóng, link Fanpage/YouTube.
- `SCHEDULE_DATA`: đã cập nhật chính thức **28/01 – 29/01/2027**.
- `PERFORMANCES_DATA`: thay 20 tiết mục khi có danh sách công diễn 2027.
- `CAMP_ZONES`: chỉnh tọa độ `x`, `y`, `tent` (`purple`/`white`/`orange`/`red`) khi có sơ đồ chính thức 2027.
- `BUS_SCHEDULE`: cập nhật lịch lượt xe buýt từng lớp 2027.
