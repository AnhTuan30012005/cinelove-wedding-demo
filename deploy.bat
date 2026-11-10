@echo off
chcp 65001 >nul
echo =================================================================
echo       CINELOVE SUITE - BỘ CÔNG CỤ XUẤT BẢN WEBSITE 0 VNĐ
echo =================================================================
echo.
echo [1] Xuất bản lên GitHub Pages (Tự động kích hoạt GitHub Actions)
echo [2] Xuất bản lên Vercel (Yêu cầu cài đặt Vercel CLI)
echo [3] Đóng gói toàn bộ mã nguồn thành file ZIP mới
echo [4] Chạy kiểm thử tự động toàn diện (Lightpanda QA Suite)
echo [5] Khởi chạy máy chủ nội bộ xem thử (Localhost:8080)
echo.
set /p choice="Nhập lựa chọn của bạn (1-5): "

if "%choice%"=="1" goto GITHUB
if "%choice%"=="2" goto VERCEL
if "%choice%"=="3" goto ZIP
if "%choice%"=="4" goto QA
if "%choice%"=="5" goto LOCAL
goto END

:GITHUB
echo.
echo --- ĐANG ĐỒNG BỘ GIT VÀ ĐẨY LÊN GITHUB ---
git add .
set /p commit_msg="Nhập nội dung commit (Nhấn Enter để dùng mặc định): "
if "%commit_msg%"=="" set commit_msg=chore: update wedding suite for deployment
git commit -m "%commit_msg%"
echo.
echo Đang kiểm tra remote...
git remote -v
echo.
echo Nếu chưa cấu hình remote GitHub, hãy chạy:
echo   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
echo   git branch -M master
echo   git push -u origin master
echo.
set /p push_now="Bạn có muốn thực hiện 'git push origin master' ngay bây giờ không? (y/n): "
if /i "%push_now%"=="y" (
    git push origin master
    echo GitHub Actions sẽ tự động biên dịch và xuất bản lên GitHub Pages trong 1-2 phút!
)
goto END

:VERCEL
echo.
echo --- ĐANG TRIỂN KHAI LÊN VERCEL ---
npx vercel --prod
goto END

:ZIP
echo.
echo --- ĐANG ĐÓNG GÓI ZIP MỚI ---
python repack_zip.py
echo Đã cập nhật tệp cinelove_wedding_app.zip thành công!
goto END

:QA
echo.
echo --- ĐANG CHẠY BÀI TEST TỰ ĐỘNG LIGHTPANDA ---
python verify_suite.py
goto END

:LOCAL
echo.
echo --- KHỞI CHẠY LOCALHOST TRÊN CỔNG 8080 ---
echo Mở trình duyệt tại: http://localhost:8080/wedding_app/portal.html
python -m http.server 8080
goto END

:END
echo.
pause

