@echo off
chcp 65001 >nul
echo ========================================================
echo   TRIỂN KHAI NỀN TẢNG THIỆP CƯỚI CINELOVE LÊN CDN ONLINE
echo ========================================================
echo.
echo 1. Đang tối ưu hóa và biên dịch hệ thống...
python F:\web_tinhyeu\build_portal.py
echo.
echo 2. Đang đẩy dữ liệu lên máy chủ Edge CDN Vercel...
cd /d F:\web_tinhyeu
npx --yes vercel deploy --prod --yes
echo.
echo ========================================================
echo   TRIỂN KHAI HOÀN TẤT!
echo ========================================================
pause

