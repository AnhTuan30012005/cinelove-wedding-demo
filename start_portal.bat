@echo off
chcp 65001 >nul
echo ========================================================
echo   CINELOVE VIP AUTONOMOUS PORTAL - KHO 109 MẪU THIỆP CƯỚI
echo ========================================================
echo.
echo Đang mở Cổng Thiệp Cưới Toàn Năng trên cổng 3000...
echo Bạn có thể mở trực tiếp F:\web_tinhyeu\index.html bằng trình duyệt.
echo.
start "" http://localhost:3000/index.html
python -m http.server 3000 --directory F:\web_tinhyeu
pause

