# 通產報工系統 - 資料庫說明

## 檔案說明

### `reporting_system_complete.sql`
完整的資料庫建立腳本，包含：
- 建立所有 9 個資料表
- 建立所有索引和外鍵約束  
- 插入測試資料

## 使用方法

### 1. 建立資料庫 (手動)
在 PostgreSQL 中建立您的資料庫：
```sql
CREATE DATABASE reporting_system;
```

### 2. 執行腳本
在 PostgreSQL Query Tool 中執行 `reporting_system_complete.sql` 檔案

### 3. 驗證建立結果
腳本執行完成後會顯示：
- 建立成功訊息
- 各資料表的記錄數量統計

## 資料表結構

### 核心資料表
1. **employees** - 員工資訊表 (23筆測試資料)
2. **purchase_orders** - 訂單主表 (5筆測試資料)  
3. **purchase_order_items** - 訂單明細表 (5筆測試資料)
4. **products** - 產品主檔 (3筆測試資料)
5. **machine** - 機台表 (6筆測試資料)
6. **works_orders** - 工單主表 (5筆測試資料)
7. **works_orders_processing** - 工單明細表 (4筆測試資料)
8. **works_reporting_tracks** - 報工紀錄表 (4筆測試資料)
9. **product_process_templates** - 製程明細表 (2筆測試資料)

### 測試資料說明
- **管理員帳號：** admin / 123456 (已加密儲存)
- **工單狀態：** 包含 '待生產'、'進行中'、'已完成' 三種狀態
- **產品類型：** 精密模具、鎳合金零件等
- **製程流程：** CNC加工 → 拋光 等完整製程

## 前端開發參考

### 儀表板統計查詢
```sql
-- 進行中工單數量
SELECT COUNT(*) FROM works_orders WHERE status = '進行中';

-- 已完成工單數量  
SELECT COUNT(*) FROM works_orders WHERE status = '已完成';

-- 待分配工單數量
SELECT COUNT(*) FROM works_orders WHERE status = '待生產';

-- 設備總數
SELECT COUNT(*) FROM machine;
```

### 工單列表查詢
```sql
SELECT 
    wo.id as work_order_id,
    wo.purchase_order_id,
    poi.product_name,
    po.customer_name,
    wo.status,
    ROUND((wo.produced_quantity::DECIMAL / wo.batch_quantity) * 100, 2) as progress
FROM works_orders wo
JOIN purchase_order_items poi ON wo.purchase_order_id = poi.purchase_order_id 
    AND wo.produce_code = poi.produce_code
JOIN purchase_orders po ON wo.purchase_order_id = po.document_number
ORDER BY wo.id DESC;
```

### 工單詳細資訊查詢
```sql
SELECT 
    po.document_number,
    po.customer_name,
    po.order_date,
    poi.delivery_date,
    poi.produce_code,
    poi.product_code, 
    poi.product_name,
    poi.product_specification,
    poi.material1,
    poi.material2,
    poi.quantity
FROM purchase_orders po
JOIN purchase_order_items poi ON po.document_number = poi.purchase_order_id
WHERE po.document_number = '202507300001';
```

## 注意事項
- 所有密碼已使用 SHA-256 加密
- 時間戳記使用台北時區
- 外鍵約束確保資料完整性
- 建立了適當的索引提升查詢效能
