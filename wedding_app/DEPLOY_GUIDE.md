# HƯỚNG DẪN TRIỂN KHAI MIỄN PHÍ VĨNH VIỄN (0 ĐỒNG / TRỌN ĐỜI)
> Bộ thiệp cưới số độc lập CineLove Clone không phụ thuộc vào bất kỳ server backend nào, chạy tĩnh 100% bằng HTML5/CSS3/JavaScript. Bạn có thể xuất bản lên internet trong vòng 3 phút với chi phí 0 VNĐ.

---

## CÁCH 1: TRIỂN KHAI QUA GITHUB PAGES (DỄ NHẤT, ĐỘ BỀN VĨNH CỬU)

1. **Tạo tài khoản & Repository trên GitHub:**
   - Đăng nhập [GitHub.com](https://github.com/) -> Bấm **New repository**.
   - Đặt tên Repository (ví dụ: `damcuoi-huy-thao` hoặc `wedding`).
   - Chọn chế độ **Public** -> Bấm **Create repository**.

2. **Tải toàn bộ file trong thư mục `wedding_app` lên:**
   - Kéo và thả toàn bộ các file và thư mục con (`index.html`, `dashboard.html`, `editor.html`, `config.js`, `css/`, `js/`, `assets/`) vào repository.
   - Bấm **Commit changes**.

3. **Kích hoạt GitHub Pages:**
   - Vào tab **Settings** của repository -> Chọn menu **Pages** ở cột bên trái.
   - Tại mục **Build and deployment** -> Chọn Source là **Deploy from a branch**.
   - Branch: Chọn `main` (hoặc `master`) và thư mục là `/ (root)` -> Bấm **Save**.
   - Chờ 30 giây, GitHub sẽ cấp cho bạn đường link thiệp cưới:
     `https://<ten-user>.github.io/<ten-repo>/`

4. **Gửi link có tên khách mời:**
   - Gửi link Zalo: `https://<ten-user>.github.io/<ten-repo>/?to=Anh+Nam`
   - Khách mở ra sẽ thấy nắp phong bì in đích danh "Thân mời: Anh Nam".

---

## CÁCH 2: TRIỂN KHAI QUA CLOUDFLARE PAGES (TỐC ĐỘ SIÊU NHANH TẠI VIỆT NAM)

1. Đăng nhập [Cloudflare Dashboard](https://dash.cloudflare.com/) -> Chọn mục **Workers & Pages**.
2. Chọn tab **Pages** -> Bấm **Create application** -> **Direct Upload**.
3. Đặt tên dự án (ví dụ: `damcuoihuythao`).
4. Kéo thả cả thư mục `wedding_app` vào ô tải lên -> Bấm **Deploy site**.
5. Nhận ngay đường link có chứng chỉ bảo mật SSL HTTPS:
   `https://damcuoihuythao.pages.dev`
6. *(Tùy chọn)* Gắn tên miền riêng hoàn toàn miễn phí (ví dụ: `huythao.wedding` hoặc `damcuoi.com`).

---

## CÁCH 3: TRIỂN KHAI QUA VERCEL (1-CLICK DEPLOY)

1. Cài đặt công cụ Vercel CLI nếu thích dòng lệnh:
   ```bash
   npm i -g vercel
   cd f:\web_tinhyeu\wedding_app
   vercel --prod
   ```
2. Hoặc kết nối Git qua dashboard [Vercel.com](https://vercel.com/) -> Chọn repository -> Bấm **Deploy**.

---

## TRUY CẬP CÁC CÔNG CỤ ĐI KÈM

- **Trang thiệp chính gửi khách:** `index.html` (hoặc `/?to=Tên+Khách`)
- **Bảng quản trị RSVP & Danh sách khách:** `dashboard.html`
  - Thống kê mâm cỗ, xuất Excel `.csv`, tạo link mời Zalo đích danh.
- **Trình chỉnh sửa thiết kế trực quan:** `editor.html`
  - Đổi màu theme, chỉnh ngày giờ, xem trước trên khung iPhone và xuất `config.js`.
- **Backend Google Sheets:** `google_apps_script.js`
  - Tự động lưu khách phản hồi vào trang tính Google Sheets của bạn.

