# 潤股報工系統 - Web版本

## 專案概述

這是潤股工業有限公司的 Web 版報工管理系統，提供工單管理、進度追蹤和數據可視化功能。

## 技術棧

- **前端：** React 18 + JavaScript
- **後端：** .NET C# (待開發)
- **資料庫：** PostgreSQL
- **樣式：** 現代化 CSS + Inter 字體 (工業風格主題)
- **設計：** 玻璃效果、漸變色彩、動畫效果

## 專案結構

```
Reporting-system/
├── database/                           # 資料庫相關檔案
│   ├── reporting_system_complete.sql   # 完整資料庫建立腳本
│   └── README.md                       # 資料庫使用說明
├── frontend-react/                     # React 前端
│   ├── public/
│   │   └── index.html                  # HTML 模板
│   ├── src/
│   │   ├── components/                 # React 組件
│   │   │   ├── Header.js               # 頁面標題組件
│   │   │   ├── StatCard.js             # 統計卡片組件
│   │   │   └── WorkOrderList.js        # 工單列表組件
│   │   ├── pages/                      # 頁面組件
│   │   │   ├── LoginPage.js            # 登入頁面
│   │   │   ├── DashboardPage.js        # 儀表板頁面
│   │   │   └── WorkOrderPage.js        # 工單詳細頁面
│   │   ├── styles/                     # 樣式檔案
│   │   │   ├── Global.css              # 全域樣式
│   │   │   ├── Login.css               # 登入頁面樣式
│   │   │   ├── Dashboard.css           # 儀表板樣式
│   │   │   └── WorkOrder.css           # 工單詳細樣式
│   │   ├── data/
│   │   │   └── mockData.js             # 模擬資料 (對應資料庫欄位)
│   │   ├── utils/
│   │   │   ├── auth.js                 # 認證相關工具
│   │   │   └── constants.js            # 常數定義
│   │   ├── App.js                      # 主要 App 組件
│   │   └── index.js                    # React 入口點
│   └── package.json                    # 專案依賴設定
└── README.md                           # 專案說明 (本檔案)
```

## 功能特色

### ✅ 已完成功能

1. **登入系統**
   - 帳號：admin / 密碼：123456
   - Session 管理
   - 自動登入檢查

2. **儀表板**
   - 即時統計數據顯示
   - 工單狀態卡片
   - 設備使用統計

3. **工單管理**
   - 工單列表檢視
   - 狀態篩選 (待生產/進行中/已完成)
   - 搜尋功能
   - 進度條顯示

4. **工單詳細**
   - 完整工單資訊
   - 製程進度追蹤
   - 時間軸視覺化
   - 基本資訊與產品規格

5. **現代化設計**
   - 專業工業風格 UI
   - 藍橙配色方案
   - 玻璃效果和動畫
   - 響應式設計

### 🔧 資料庫整合

- 所有前端模擬資料完全對應資料庫欄位
- 包含 9 個主要資料表的完整結構
- 測試資料涵蓋各種工單狀態

## 安裝與執行

### 1. 資料庫設置

```bash
# 1. 建立 PostgreSQL 資料庫
CREATE DATABASE reporting_system;

# 2. 在 Query Tool 中執行
database/reporting_system_complete.sql
```

### 2. 前端開發環境

```bash
# 進入前端目錄
cd frontend-react

# 安裝依賴 (如果有 Node.js)
npm install

# 啟動開發伺服器
npm start
```

### 3. 直接使用

由於前端使用模擬資料，您可以直接用瀏覽器開啟 `public/index.html` 來測試界面。

## 使用說明

### 登入
- 開啟應用程式會自動跳轉到登入頁面
- 使用測試帳號：`admin` / `123456`

### 儀表板
- 顯示即時統計：進行中、已完成、待分配工單數量
- 工單列表支援篩選和搜尋
- 點擊工單列可檢視詳細資訊

### 工單詳細
- 完整的工單基本資訊
- 產品規格與材質資訊  
- 製程進度時間軸
- 各工站狀態追蹤

## 資料結構

### 主要資料表對應

- `employees` - 員工資訊 (23筆)
- `purchase_orders` - 訂單主表 (5筆)
- `purchase_order_items` - 訂單明細 (5筆)
- `works_orders` - 工單主表 (5筆)
- `works_orders_processing` - 工單製程 (4筆)
- `machine` - 機台設備 (6筆)

### 狀態管理

- **待生產：** 黃色標籤
- **進行中：** 綠色標籤  
- **已完成：** 紅色標籤

## 後續開發計劃

### Phase 2: 後端 API 開發
- [ ] .NET Core Web API
- [ ] PostgreSQL 連線
- [ ] RESTful API 端點
- [ ] JWT 認證

### Phase 3: 進階功能
- [ ] 即時報工功能
- [ ] 圖面查看系統
- [ ] 列印報表功能
- [ ] 行動裝置 App

## 開發注意事項

1. **資料一致性：** 所有模擬資料欄位名稱與資料庫表格完全對應
2. **狀態管理：** 使用 constants.js 統一管理狀態值
3. **響應式設計：** 使用 CSS Grid 和 Flexbox
4. **深色主題：** 所有組件遵循深色主題設計規範

## 聯絡資訊

- **專案：** 潤股報工系統 Web 版本
- **開發階段：** Phase 1 - 前端 UI + 資料庫
- **技術支援：** 請參考各模組的 README 文檔

---

**版本：** 1.0.0  
**最後更新：** 2025-08-22
