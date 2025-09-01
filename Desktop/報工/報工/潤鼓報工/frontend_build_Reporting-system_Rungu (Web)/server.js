const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();

// 檢查必要文件
const indexPath = path.join(__dirname, 'index.html');
if (!fs.existsSync(indexPath)) {
    console.error('[錯誤] 找不到 index.html 文件');
    process.exit(1);
}

// 錯誤處理
app.use((err, req, res, next) => {
    console.error('[錯誤]', err.stack);
    res.status(500).send('服務器錯誤');
});

// 靜態文件服務
app.use(express.static(__dirname));

// 所有路由返回 index.html（支持 React Router）
app.get('*', (req, res) => {
    res.sendFile(indexPath);
});

const PORT = process.env.PORT || 8000;

const server = app.listen(PORT, () => {
    console.log(`
=====================================
    前端服務器已啟動
    訪問地址: http://localhost:${PORT}
    
    按 Ctrl+C 可以停止服務器
=====================================
    `);
});
