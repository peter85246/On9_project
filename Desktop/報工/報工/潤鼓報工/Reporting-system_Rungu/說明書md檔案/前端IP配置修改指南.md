# 潤股報工系統 - 前端IP配置修改指南

**適用範圍：** 前端React應用程式部署  
**目的：** 指導如何修改前端API連接IP，以便連接到不同的後端伺服器

---

## 🎯 快速指南

**只需要修改 1 個檔案的 1 行程式碼，即可更改整個前端系統的後端連接IP！**

---

## 📁 需要修改的檔案

### 🔧 唯一需要修改的檔案：

```
檔案路徑：Reporting-system/frontend-react/src/api/config.js
修改行數：第3行
```

---

=================================================== 前端IP修改串聯 & 打包 ===================================================

## ⚙️ 具體修改步驟

### 步驟1：開啟配置檔案

使用任何文字編輯器開啟：
```
C:\Users\user\Desktop\報工\報工\潤鼓報工\Reporting-system_Rungu\frontend-react\src\api\config.js
```

### 步驟2：找到第3行

找到以下程式碼行：
```javascript
BASE_URL: 'http://127.0.0.1:7117/api/AREditior',
```

### 步驟3：修改IP地址

將 `127.0.0.1:7117` 替換為您的目標後端伺服器IP和端口：

#### 範例修改：

**原始設定（本機）：**
```javascript
BASE_URL: 'http://127.0.0.1:7117/api/AREditior',
```

**修改為其他主機：**
```javascript
BASE_URL: 'http://192.168.1.100:7117/api/AREditior',
```

**修改為雲端主機：**
```javascript
BASE_URL: 'http://your-server.com:7117/api/AREditior',
```

**修改為HTTPS（如果後端支援）：**
```javascript
BASE_URL: 'https://your-secure-server.com:7117/api/AREditior',
```

### 步驟4：儲存檔案

儲存修改後的 `config.js` 檔案。

### 步驟5：重新打包

在前端專案根目錄執行：

```bash
# 切換到前端目錄
cd C:\Users\user\Desktop\報工\報工\潤鼓報工\Reporting-system_Rungu\frontend-react

# 安裝相依套件（如果尚未安裝）
npm install

# 打包建置
npm run build
```

---

## 📋 完整的config.js檔案內容

修改後的檔案應該看起來像這樣：

```javascript
// API 配置和智能日誌系統
export const API_CONFIG = {
  BASE_URL: 'http://YOUR_SERVER_IP:7117/api/AREditior', // ← 修改這裡
  TIMEOUT: 60000, // 60秒超時
  RETRY_ATTEMPTS: 2,
  SUCCESS_CODE: '0000',
  ENABLE_LOGS: process.env.NODE_ENV === 'development' // 開發模式下啟用日誌
};

// ... 其餘程式碼保持不變
```

---

## 🌐 常見的IP配置範例

### 本機開發環境：
```javascript
BASE_URL: 'http://127.0.0.1:7117/api/AREditior',
```
或
```javascript
BASE_URL: 'http://localhost:7117/api/AREditior',
```

### 區域網路內其他電腦：
```javascript
BASE_URL: 'http://192.168.1.100:7117/api/AREditior',
```

### 外部伺服器（固定IP）：
```javascript
BASE_URL: 'http://203.104.123.45:7117/api/AREditior',
```

### 網域名稱：
```javascript
BASE_URL: 'http://api.yourcompany.com:7117/api/AREditior',
```

### HTTPS安全連線：
```javascript
BASE_URL: 'https://api.yourcompany.com:7117/api/AREditior',
```

---

## ⚠️ 重要注意事項

### 1. 端口號確認
- 確保後端API服務確實在指定的端口運行
- 預設端口：`7117`
- 如果後端使用不同端口，請一併修改

### 2. API路徑保持不變
- 始終保持 `/api/AREditior` 路徑不變
- 這是後端Controller的路由設定

### 3. 網路連接測試
修改後，先在瀏覽器測試連接：
```
http://YOUR_SERVER_IP:7117/api/AREditior/StatusCount
```

### 4. 防火牆設定
- 確保目標伺服器的7117端口已開放
- 檢查防火牆規則允許HTTP/HTTPS流量

### 5. CORS設定
- 後端已配置為允許跨域請求（AllowAnyOrigin）
- 如果遇到CORS錯誤，請檢查後端的CORS設定

---

## 🚀 部署完整流程

### 開發環境 → 測試環境：
1. 修改 `config.js` 中的IP為測試伺服器IP
2. 執行 `npm run build`
3. 將 `build` 資料夾部署到Web伺服器

### 測試環境 → 正式環境：
1. 修改 `config.js` 中的IP為正式伺服器IP
2. 執行 `npm run build`
3. 將 `build` 資料夾部署到正式Web伺服器

---

## 🔧 故障排除

### 問題1：無法連接到後端
**可能原因：**
- IP地址錯誤
- 端口號錯誤
- 後端服務未啟動
- 防火牆阻擋

**解決方法：**
1. 確認後端服務正在運行
2. 測試網路連通性：`ping YOUR_SERVER_IP`
3. 檢查端口開放：`telnet YOUR_SERVER_IP 7117`

### 問題2：CORS錯誤
**錯誤訊息：** `Access to fetch at 'http://...' from origin 'http://...' has been blocked by CORS policy`

**解決方法：**
後端已配置CORS，如果仍有問題，請確認後端Program.cs中的CORS設定。

### 問題3：404錯誤
**可能原因：**
- API路徑錯誤
- 後端路由設定問題

**檢查項目：**
1. 確認 `/api/AREditior` 路徑正確
2. 檢查後端Controller的Route設定

---

## 📝 部署檢查清單

部署前請確認：

- [ ] 已修改正確的IP地址
- [ ] 已確認端口號正確
- [ ] 已測試網路連通性
- [ ] 已執行 `npm run build`
- [ ] 已備份原始設定
- [ ] 已測試API連接正常

---

## 📞 技術支援

如果遇到連接問題，請檢查：

1. **後端狀態：** 確認後端API服務正常運行
2. **網路連通：** 確認前端可以訪問後端伺服器
3. **端口開放：** 確認7117端口已開放並可訪問
4. **設定正確：** 確認IP、端口、路徑都正確無誤

---

**建立者：** AI Assistant  
**最後更新：** 2025年01月09日  
**版本：** v1.0
