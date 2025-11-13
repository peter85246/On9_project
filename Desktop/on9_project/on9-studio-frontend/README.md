# on9.studio 電商平台前端

> 不只是穿搭，是每天的小小心情

## 專案簡介

這是 on9.studio 服飾電商平台的前端專案，採用 React + Vite 構建，提供現代化、響應式的購物體驗。

## 技術棧

### 核心技術
- **React 18+** - UI 框架
- **Vite 5** - 構建工具
- **React Router v6** - 路由管理
- **Ant Design** - UI 組件庫

### 狀態管理
- **Context API** - 全局狀態管理
  - CartContext - 購物車狀態
  - AuthContext - 用戶認證狀態

### 國際化
- **i18next** - 多語言支援
- **react-i18next** - React 整合
- 支援語言：繁體中文、簡體中文、英文、日文

### 其他依賴
- **Axios** - HTTP 請求（待後端整合）
- **React Hook Form** - 表單處理
- **Yup** - 表單驗證

## 專案結構

```
on9-studio-frontend/
├── public/
│   └── logo.jpg                # 品牌 Logo
├── src/
│   ├── assets/                 # 靜態資源
│   ├── components/             # 組件（僅包含 JSX）
│   │   ├── common/            # 共用組件
│   │   │   ├── ProductCard.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   └── layout/            # 佈局組件
│   │       ├── Header.jsx
│   │       └── Footer.jsx
│   ├── config/                # 配置文件
│   │   └── apiConfig.js       # API 自動配置（支援 IP 偵測）
│   ├── contexts/              # Context 狀態管理
│   │   ├── CartContext.jsx
│   │   └── AuthContext.jsx
│   ├── data/                  # Mock 數據
│   │   └── mockData.js
│   ├── locales/               # 多語言文件
│   │   ├── zh-TW.json
│   │   ├── zh-CN.json
│   │   ├── en.json
│   │   └── ja.json
│   ├── pages/                 # 頁面組件（僅包含 JSX）
│   │   └── Home/
│   │       └── HomePage.jsx
│   ├── styles/                # 統一的樣式目錄
│   │   ├── global.css         # 全局樣式
│   │   ├── theme.js           # 主題配置
│   │   ├── components/        # 組件樣式
│   │   │   ├── ProductCard.css
│   │   │   └── LoadingSpinner.css
│   │   ├── layout/            # 佈局樣式
│   │   │   ├── Header.css
│   │   │   └── Footer.css
│   │   └── pages/             # 頁面樣式
│   │       └── HomePage.css
│   ├── App.jsx                # 主應用組件
│   ├── main.jsx              # 入口文件
│   └── i18n.js               # 國際化配置
├── .env.development           # 開發環境變數
├── .env.production            # 生產環境變數
├── index.html
├── package.json
└── vite.config.js            # Vite 配置（支援網絡訪問）
```

## 功能特性

### 已完成功能

1. **多語言系統**
   - 繁體中文、簡體中文、英文、日文切換
   - 語言偏好本地儲存
   - 響應式語言切換 UI

2. **首頁**
   - Hero 輪播圖
   - 新品展示區
   - 熱銷商品區
   - 品牌故事展示
   - 會員註冊 CTA

3. **購物車系統**
   - 添加/移除商品
   - 數量調整
   - 本地儲存購物車數據
   - 購物車數量顯示

4. **用戶認證**
   - 登入/註冊 UI 框架
   - 用戶狀態管理
   - 認證持久化（LocalStorage）

5. **響應式設計**
   - 支援手機、平板、桌面設備
   - 移動端優化導航
   - 自適應佈局

### 待開發功能

- [ ] 商品列表頁（篩選、排序、搜尋）
- [ ] 商品詳情頁（圖片展示、規格選擇）
- [ ] 購物車頁面（結帳流程）
- [ ] 會員中心（訂單查詢、個人資料）
- [ ] 搜尋功能
- [ ] 收藏功能
- [ ] 關於我們頁面
- [ ] 常見問題頁面
- [ ] 聯絡我們頁面

## 安裝與運行

### 環境要求
- Node.js 20.11+ 或更高版本
- npm 或 yarn

### 安裝依賴

```bash
cd on9-studio-frontend
npm install
```

### 開發模式

```bash
# 方式 1（推薦）
npm start

# 方式 2
npm run dev
```

啟動後會自動開啟瀏覽器，或手動訪問：
- **本機訪問**：http://localhost:5173
- **網絡訪問**：http://[您的IP]:5173（例如：http://192.168.1.210:5173）

網絡訪問允許您使用手機、平板等設備在同一 WiFi 下測試專案

### 構建生產版本

```bash
npm run build
```

構建產物將生成在 `dist/` 目錄

### 預覽生產版本

```bash
npm run preview
```

## 設計系統

### 色彩方案
- **主色（品牌黑）**: `#000000`
- **輔色（純白）**: `#FFFFFF`
- **強調色（溫暖米色）**: `#F5E6D3`
- **點綴色（咖啡褐）**: `#8B7355`

### 字體
- **中文**: Noto Sans TC
- **英文**: Inter, Poppins
- **日文**: Noto Sans JP

### 斷點
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## API 整合準備

專案已預留 API 整合接口，待後端開發完成後：

1. 修改 `src/services/` 目錄下的 API 配置
2. 更新 Context 中的模擬數據為真實 API 調用
3. 配置環境變數（.env 文件）

## 後端整合指南

### 需要的 API 端點

```
# 用戶認證
POST /api/auth/login
POST /api/auth/register
POST /api/auth/logout
GET  /api/auth/profile

# 商品
GET  /api/products
GET  /api/products/:id
GET  /api/products/categories
GET  /api/products/search

# 購物車
GET  /api/cart
POST /api/cart/add
PUT  /api/cart/update/:id
DELETE /api/cart/remove/:id

# 訂單
GET  /api/orders
POST /api/orders
GET  /api/orders/:id
```

## 開發注意事項

1. **圖片資源**: 目前使用 Unsplash 的範例圖片，實際部署需替換為真實商品圖片
2. **Mock 數據**: `src/data/mockData.js` 中的數據僅供開發測試
3. **認證邏輯**: 目前為模擬登入，需後端 API 完成後整合
4. **環境變數**: 部署前需配置 API 端點等環境變數

## 瀏覽器支援

- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)

## 授權

© 2024 on9.studio 版權所有

## 聯絡方式

如有問題或建議，請聯繫開發團隊。
