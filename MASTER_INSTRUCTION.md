# HƯỚNG DẪN BÀN GIAO & ĐẶC TẢ DỰ ÁN: CLONE NỀN TẢNG THIỆP CƯỚI SỐ CINELOVE
> **Dành cho Agent tiếp nhận dự án:** Đọc tài liệu này để nắm 100% ngữ cảnh, tài nguyên đã có và bắt đầu thực hiện ngay công việc theo lộ trình bên dưới mà không cần hỏi lại người dùng.

---

## 1. TỔNG QUAN DỰ ÁN & MỤC TIÊU
- **Mục tiêu:** Xây dựng một trang web thiệp cưới số cao cấp, tái tạo chính xác 100% giao diện, hiệu ứng chuyển động và tính năng của nền tảng **CineLove** (`https://cinelove.me/`).
- **Lợi thế cạnh tranh vượt trội so với CineLove:**
  - **0 VNĐ chi phí duy trì:** Triển khai tĩnh trên GitHub Pages / Cloudflare Pages / Vercel.
  - **Không Watermark:** Sạch bóng logo thương hiệu ngay từ đầu.
  - **Lưu trữ vĩnh viễn:** Tồn tại suốt đời (không bị xóa sau 6 tháng hay 2 năm như gói Free/Basic của CineLove).
  - **Không giới hạn ảnh & lượt xem:** Khách xem thoải mái, tải bao nhiêu ảnh cũng được.
  - **Cá nhân hóa tên khách:** Đọc tên từ URL `?to=TenKhach` mà không cần mua gói VIP 299k.
  - **Hộp mừng VietQR tự động:** Khách quét mã Napas 247 chuyển khoản thẳng vào tài khoản cô dâu chú rể.
  - **RSVP Serverless:** Thu thập phản hồi tham dự và lời chúc tự động bắn về **Google Sheets** hoặc **Telegram Bot** của cặp đôi.

---

## 2. KHO TÀI NGUYÊN ĐÃ BÓC TÁCH CÓ SẴN
Trong thư mục `F:\web_tinhyeu\cinelove_analysis\` đã có đầy đủ dữ liệu bóc tách từ CineLove:
- `live_page.html`: **Tệp mẫu thực tế quan trọng nhất** (Đám cưới Trường Huy & Phương Thảo) — chứa đầy đủ mã nguồn HTML, hiệu ứng mở nắp phong bì (`envelope`), trình phát nhạc (`audio`), album ảnh cưới, bản đồ và mã VietQR. *(Lưu ý: file lưu dạng mã hóa UTF-16 LE)*.
- `template_44.html` & `template_44_rsc.txt`: Dữ liệu bóc tách mẫu thiệp Premium 44.
- `templates_catalog.json`: Toàn bộ danh mục 72+ mẫu thiệp cưới của CineLove kèm thông số mã mẫu, phân loại.
- `chunks/`: Các file bundle JavaScript và CSS gốc của CineLove.

---

## 3. CẤU TRÚC THƯ MỤC LÀM VIỆC CHÍNH THỨC (`wedding_app`)
Toàn bộ mã nguồn sản phẩm mới sẽ được xây dựng tại:
```
F:\web_tinhyeu\wedding_app\
├── index.html            <-- Trang thiệp cưới chính (Mobile-first)
├── config.js             <-- File cấu hình dữ liệu (Tên cô dâu chú rể, ngày cưới, STK, ảnh, nhạc)
├── css\
│   ├── style.css         <-- Bố cục trang, typography, màu sắc
│   └── animations.css    <-- Hiệu ứng mở phong bì 3D, rèm trượt, cánh hoa rơi
├── js\
│   ├── app.js            <-- Điều phối chung & đọc tên khách mời từ URL (?to=...)
│   ├── envelope.js       <-- Module mở phong bì rút thiệp tương tác
│   ├── audio.js          <-- Module nhạc nền thông minh (kích hoạt khi chạm lần đầu)
│   ├── countdown.js      <-- Module đồng hồ đếm ngược ngày cưới
│   └── rsvp.js           <-- Module gửi xác nhận tham dự về Google Sheets / Telegram
└── assets\
    ├── fonts\            <-- Font SN Pro chuẩn CineLove (SNPro-Regular, SNPro-SemiBold)
    ├── music\            <-- Nhạc nền cưới MP3
    └── images\           <-- Ảnh cưới, texture phong bì, icon
```

---

## 4. LỘ TRÌNH TRIỂN KHAI 7 GIAI ĐOẠN

### GIAI ĐOẠN 1: LÕI THIỆP CƯỚI KHÁCH MỜI (BẮT ĐẦU TẠI ĐÂY)
*Tập trung xây dựng trang thiệp cưới khách mời hoàn chỉnh bên trong `wedding_app`:*
1. **Module 1.1 (Ưu tiên số 1):** Bóc tách và dựng **Hiệu ứng Mở nắp Phong bì 3D (Interactive Envelope)** từ `cinelove_analysis\live_page.html`. Khi chạm vào nắp thư, phong bì mở ra và thiệp từ từ trượt lên với phông chữ sang trọng.
2. **Module 1.2:** Tích hợp **Trình phát nhạc nền thông minh**, vượt rào cản cấm Autoplay của trình duyệt di động (nhạc tự phát ngay khi khách bấm mở phong bì).
3. **Module 1.3:** Tích hợp **Cá nhân hóa tên khách mời từ URL** (`const guest = new URLSearchParams(location.search).get('to') || 'Quý Khách'`).
4. **Module 1.4:** Dựng khối **Thông tin hai họ & Đồng hồ đếm ngược** (ngày dương, ngày âm, bố mẹ 2 bên, đếm ngược ngày-giờ-phút-giây).
5. **Module 1.5:** Dựng **Album ảnh cưới trượt cảm ứng (Swipe Lightbox Gallery)** mượt mà trên điện thoại.
6. **Module 1.6:** Dựng **Hộp mừng cưới VietQR động** (tự render mã QR ngân hàng chuẩn Napas 247).
7. **Module 1.7:** Dựng nút **Chỉ đường Google Maps** và nút **Thêm vào lịch cưới (Add to Calendar .ics)**.

### GIAI ĐOẠN 2: HỆ THỐNG PHẢN HỒI THAM DỰ & SỔ LỜI CHÚC (RSVP ENGINE)
- **Module 2.1:** Dựng form xác nhận tham dự phía khách (số người đi cùng, tiệc trưa/tối) và sổ gửi lời chúc kèm nút thả tim.
- **Module 2.2:** Đấu nối Webhook miễn phí: Ghi tự động vào **Google Sheets** qua Google Apps Script hoặc gửi tin nhắn thông báo tức thì vào **Telegram Bot** của cô dâu chú rể.
- **Module 2.3 (TRANG QUẢN TRỊ RSVP - `/dashboard/rsvp`):** 
  - Dựng trang Bảng điều khiển quản lý phản hồi (`dashboard_rsvp.html` hoặc `/dashboard/rsvp`) chuẩn 1:1 như CineLove.
  - **4 Thẻ số liệu thống kê (KPIs):** Tổng lượt phản hồi, Số người sẽ đến, Số người vắng, Ước tính số mâm cỗ tiệc cưới.
  - **Bảng dữ liệu khách mời:** Danh sách chi tiết (Tên khách, SĐT, Số người đi kèm, Lời chúc, Trạng thái phản hồi).
  - **Bộ lọc & Tìm kiếm:** Lọc theo trạng thái, tìm nhanh tên khách, nhóm khách nhà trai/nhà gái.
  - **Xuất dữ liệu Excel:** Nút 1-click xuất toàn bộ danh sách ra file `.xlsx` / `.csv` để ném thẳng cho quản lý nhà hàng chốt cỗ.
  - **Quản lý link cá nhân hóa:** Cột tạo nhanh link gửi Zalo đích danh cho từng khách mời.

### GIAI ĐOẠN 3: TÁCH DỮ LIỆU CẤU HÌNH (`config.js`)
- Gom toàn bộ thông tin thay đổi vào `config.js` để người không biết lập trình chỉ cần sửa chữ trong file text là trang thiệp tự động cập nhật.

### GIAI ĐOẠN 4: ĐA DẠNG HÓA KHO MẪU (MULTI-THEMES)
- Tái sử dụng lõi logic để nhân bản thêm các mẫu: Classic Ivory, Modern Navy, Vintage Rustic, Cinematic Dark.

### GIAI ĐOẠN 5: TRÌNH THIẾT KẾ TRỰC QUAN KÉO THẢ (WEB BUILDER / EDITOR)
- Dựng trang `/editor`: Form nhập dữ liệu, chọn màu, upload ảnh và khung mô phỏng di động xem trước thời gian thực.

### GIAI ĐOẠN 6: SẢN PHẨM MỞ RỘNG
- Màn hình LED tiệc cưới (`/led`), Minigame đếm ngày yêu (`/custom`), Tool nén ảnh client-side (`/compress`).

### GIAI ĐOẠN 7: TRIỂN KHAI VĨNH VIỄN (ZERO-COST HOSTING)
- Hướng dẫn xuất bản miễn phí lên GitHub Pages / Cloudflare Pages với tên miền riêng.

---

## 5. CHỈ DẪN HÀNH ĐỘNG CHO AGENT KHI ĐỌC FILE NÀY
Khi người dùng yêu cầu bắt đầu làm việc, hãy:
1. Đọc tệp `F:\web_tinhyeu\cinelove_analysis\live_page.html` (đọc dưới dạng encoding `utf-16`).
2. Bắt tay ngay vào **GIAI ĐOẠN 1 - MODULE 1.1**: Trích xuất cấu trúc HTML/CSS của Phong bì thư (`envelope`), chuyển động nắp thư và bộ phông chữ, sau đó tạo các tệp `index.html`, `css/style.css`, `css/animations.css` hoàn chỉnh bên trong `F:\web_tinhyeu\wedding_app\`.

