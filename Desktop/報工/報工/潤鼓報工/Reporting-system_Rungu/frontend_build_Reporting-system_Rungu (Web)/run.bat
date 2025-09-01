@echo off
chcp 65001
echo 正在啟動服務器...
echo 請稍候，瀏覽器將自動打開...
timeout /t 2 > nul
start http://localhost:8000
node server.js
pause
