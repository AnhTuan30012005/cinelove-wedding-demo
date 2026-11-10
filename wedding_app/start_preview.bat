@echo off
chcp 65001 >nul
echo ========================================================
echo   CINELOVE WEDDING SUITE - CHẠY THỬ NGHIỆM TẠI MÁY
echo ========================================================
echo.
echo Đang khởi động máy chủ Web nội bộ trên cổng 3000...
echo.
start "" http://localhost:3000/index.html?to=Anh+Nam
python -m http.server 3000
pause

