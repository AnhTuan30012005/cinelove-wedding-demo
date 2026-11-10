# LỘ TRÌNH CLONE TOÀN DIỆN NỀN TẢNG THIỆP CƯỚI SỐ (CINELOVE CLONE)
**Thư mục dự án:** `F:\web_tinhyeu\`  
**Mục tiêu:** Xây dựng hệ thống thiệp cưới số chuẩn xác 100% về giao diện và hiệu ứng như CineLove, mở khóa toàn bộ tính năng VIP (0 Watermark, lưu trữ vĩnh viễn, không giới hạn ảnh, link tên riêng, VietQR động, RSVP tự động) với chi phí vận hành 0 VNĐ.

---

## CẤU TRÚC THƯ MỤC DỰ ÁN ĐÃ LÀM GỌN

```
F:\web_tinhyeu\
├── PROJECT_ROADMAP.md        <-- Bản tài liệu lộ trình này
├── cinelove_analysis\        <-- Dữ liệu bóc tách, mẫu gốc, JSON, script phân tích
└── wedding_app\              <-- MÃ NGUỒN SẢN PHẨM CHÍNH THỨC
    ├── index.html            <-- Trang thiệp cưới chính
    ├── config.js             <-- Dữ liệu cấu hình cô dâu chú rể (Dễ sửa đổi)
    ├── css\
    │   ├── style.css         <-- CSS bố cục & phong bì
    │   └── animations.css    <-- Chuyển động rèm, nắp thư, hoa rơi
    ├── js\
    │   ├── app.js            <-- Logic điều khiển chính
    │   ├── envelope.js       <-- Module mở phong bì
    │   ├── audio.js          <-- Module nhạc nền thông minh
    │   ├── countdown.js      <-- Module đếm ngược
    │   └── rsvp.js           <-- Module gửi phản hồi tham dự
    └── assets\
        ├── fonts\            <-- Phông chữ SN Pro chuẩn CineLove
        ├── music\            <-- Nhạc nền cưới
        └── images\           <-- Ảnh cưới, QR code, texture phong bì
```

---

## 7 GIAI ĐOẠN TRIỂN KHAI TỪ ĐẦU ĐẾN HOÀN THIỆN

### GIAI ĐOẠN 1: LÕI SẢN PHẨM — TRANG THIỆP MỜI KHÁCH HÀNG (CORE INVITATION)
*Mục tiêu: Tạo ra một trang thiệp cưới tĩnh chạy mượt mà, đẹp 100% như gói VIP của CineLove.*
1. **Module 1.1: Phong bì tương tác (Interactive Envelope)**
   - Mô phỏng phong bì thư 3D với nắp mở ra khi chạm.
   - Thẻ thiệp bên trong từ từ trượt lên với phông chữ sang trọng.
2. **Module 1.2: Trình phát nhạc nền thông minh (Smart Audio Engine)**
   - Vượt rào cản Autoplay Policy của iOS Safari & Android Chrome (nhạc tự phát ngay khi chạm vào mở phong bì).
   - Nút bật/tắt đĩa than xoay ở góc màn hình.
3. **Module 1.3: Cá nhân hóa tên khách mời từ URL**
   - Đọc tham số `?to=TenKhach` để hiển thị: "Trân trọng kính mời: Cô Lan và gia đình".
4. **Module 1.4: Đồng hồ đếm ngược & Thông tin hai họ**
   - Đếm ngược ngày, giờ, phút, giây đến giờ làm lễ.
   - Hiển thị ngày dương lịch, ngày âm lịch, tên bố mẹ hai bên, địa chỉ nhà trai & nhà gái.
5. **Module 1.5: Album ảnh cưới trượt cảm ứng (Swipe Lightbox Gallery)**
   - Trình chiếu ảnh cưới toàn màn hình mượt mà trên di động.
6. **Module 1.6: Hộp mừng cưới sinh mã VietQR động**
   - Khách quét mã VietQR chuyển khoản trực tiếp vào tài khoản ngân hàng của cặp đôi mà không qua trung gian.
7. **Module 1.7: Tiện ích sự kiện**
   - Nút chỉ đường Google Maps dẫn thẳng tới tọa độ trung tâm tiệc cưới.
   - Nút "Thêm vào lịch" (xuất file `.ics` đồng bộ vào Google/Apple Calendar).

---

### GIAI ĐOẠN 2: HỆ THỐNG PHẢN HỒI THAM DỰ & SỔ LỜI CHÚC (RSVP ENGINE)
*Mục tiêu: Thu thập phản hồi của khách và quản lý danh sách cỗ cưới trực quan như CineLove.*
1. **Module 2.1: Form xác nhận tham dự (RSVP Client)**
   - Tùy chọn: Sẽ tham dự / Không đến được / Số người đi cùng / Lời nhắn riêng.
2. **Module 2.2: Sổ lời chúc điện tử & Thả tim**
   - Khách để lại lời chúc mừng, hiển thị danh sách lời chúc trên thiệp.
3. **Module 2.3: Đấu nối lưu trữ không máy chủ (Serverless Backend)**
   - **Tùy chọn A (Google Sheets):** Gửi dữ liệu tự động ghi vào 1 dòng trong Google Sheet của cô dâu chú rể qua Google Apps Script (0đ vĩnh viễn).
   - **Tùy chọn B (Telegram Bot):** Bắn thông báo về Telegram của cặp đôi ngay khi có khách bấm xác nhận: *"🔔 Cô Lan vừa xác nhận tham dự (3 người)!"*.
4. **Module 2.4: Bảng Điều Khiển Quản Trị Khách Mời & Chốt Cỗ (`/dashboard/rsvp`)**
   - Dựng trang `dashboard_rsvp.html` tái hiện giao diện quản lý khách mời 1:1 như CineLove.
   - Thống kê 4 thẻ: Tổng khách, Sẽ tham dự, Không tham dự, Số mâm tiệc ước tính.
   - Bảng tra cứu, tìm kiếm theo tên, số điện thoại, lọc theo trạng thái.
   - Nút xuất file Excel (`.xlsx` / `.csv`) ném thẳng cho nhà hàng tiệc cưới chốt số bàn.
   - Nút sao chép link mời cá nhân hóa cho từng khách gửi qua Zalo/Messenger.

---

### GIAI ĐOẠN 3: TÁCH DỮ LIỆU CẤU HÌNH (NO-CODE CONFIGURATION)
*Mục tiêu: Bất kỳ ai không biết lập trình cũng có thể tự tạo thiệp cho mình chỉ bằng việc sửa 1 file text.*
- Gom toàn bộ thông tin thay đổi vào `wedding_app\config.js`:
  ```javascript
  const WEDDING_CONFIG = {
    groom: { name: "Trường Huy", title: "Chú Rể", bank: "MB", stk: "..." },
    bride: { name: "Phương Thảo", title: "Cô Dâu", bank: "VCB", stk: "..." },
    date: "2026-11-20T11:00:00",
    venue: "Trung tâm Tiệc cưới Trống Đồng Palace",
    mapsUrl: "https://maps.google.com/...",
    photos: ["assets/images/1.jpg", "assets/images/2.jpg"],
    music: "assets/music/wedding-song.mp3"
  };
  ```

---

### GIAI ĐOẠN 4: ĐA DẠNG HÓA KHO MẪU (MULTI-TEMPLATE THEMES)
*Mục tiêu: Nhân bản thành nhiều phong cách thiệp khác nhau.*
- **Theme 1:** Classic Ivory & Rose (Trắng kem, hoa hồng cổ điển).
- **Theme 2:** Modern Minimalist Navy (Xanh navy, viền vàng kim sang trọng).
- **Theme 3:** Vintage Rustic (Nâu mộc, hoa khô).
- **Theme 4:** Cinematic Luxury (Tông tối đen huyền bí, chữ nhũ vàng).

---

### GIAI ĐOẠN 5: TRÌNH THIẾT KẾ KÉO THẢ TRỰC QUAN (WEB EDITOR)
*Mục tiêu: Dựng giao diện tạo thiệp trực quan tương tự CineLove.*
- Trang quản trị `/editor`: Form nhập thông tin, chọn màu, upload ảnh, đổi nhạc.
- Khung xem trước (Live Mobile Preview) phản chiếu tức thì những gì người dùng vừa nhập.
- Nút bấm xuất ra file HTML hoàn chỉnh hoặc lưu cấu hình.

---

### GIAI ĐOẠN 6: CÁC SẢN PHẨM PHỤ TRỢ (EXPANDED SUITE)
1. **Màn hình LED đám cưới (`/led`):**
   - Trang trình chiếu visual toàn màn hình (sao băng, lụa bay) kết nối với màn LED sân khấu tiệc cưới.
2. **Minigame & Happy Web (`/custom`):**
   - Mini-game troll "Crush Killer", đếm ngày yêu nhau.
3. **Công cụ nén ảnh cưới Client-Side (`/compress`):**
   - Nén ảnh JPG/PNG/WebP hàng loạt trực tiếp trên trình duyệt.

---

### GIAI ĐOẠN 7: XUẤT BẢN & DUY TRÌ VĨNH VIỄN (ZERO-COST HOSTING)
- Triển khai miễn phí lên **GitHub Pages**, **Vercel** hoặc **Cloudflare Pages**.
- Hỗ trợ gắn tên miền riêng miễn phí (ví dụ: `huythao.wedding` hoặc `yourname.github.io`).
- Cam kết: Không watermark, không giới hạn lượt xem, tồn tại vĩnh viễn suốt đời.

