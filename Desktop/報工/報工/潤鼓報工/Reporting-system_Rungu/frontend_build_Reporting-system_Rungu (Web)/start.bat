@echo off
chcp 65001
cls
echo ===================================
echo        前端服務器啟動器
echo ===================================
echo.
echo 請選擇操作：
echo 1. 首次運行（安裝依賴）
echo 2. 啟動服務器
echo.
set /p choice="請輸入選項（1 或 2）: "

if "%choice%"=="1" (
    call install.bat
) else if "%choice%"=="2" (
    call run.bat
) else (
    echo 無效的選項！
    pause
)
