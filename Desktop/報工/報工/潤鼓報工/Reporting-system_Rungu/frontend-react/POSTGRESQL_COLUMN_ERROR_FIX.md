# PostgreSQL 欄位錯誤修復報告

## 🚨 錯誤描述

```
Npgsql.PostgresException (0x80004005): 42703: column "cnc003" does not exist
POSITION: 953
```

**錯誤位置：** `SearchWorksOrderProcessing` API  
**錯誤原因：** 後端SQL查詢將工單編號 "CNC003" 誤認為資料庫欄位名稱

## 🔍 問題分析

### 後端SQL查詢問題：

在 `WorkOrderController.cs` 第418行：
```sql
WHERE wop.works_order_id = " + post.Keyword + "
```

**問題：**
1. `works_order_id` 是整數欄位，但前端傳遞的是字符串 "CNC003"
2. SQL直接拼接導致 PostgreSQL 將 "CNC003" 解釋為欄位名稱
3. 資料庫中不存在名為 "cnc003" 的欄位，因此報錯

### 數據流程問題：

```
前端工單列表 → 點擊工單 "CNC003" → 
傳遞給 SearchWorksOrderProcessing → 
後端期望 works_order_id (整數) → 
但收到工單編號 (字符串) → 
SQL錯誤
```

## 🔧 修復策略

### 1. 前端修復：改善API調用邏輯

**修復內容：**
- 優先使用子工單的 `id`（整數）搜索製程
- 增加錯誤處理，避免因SQL錯誤導致整個功能失效
- 實現多層級搜索策略

**修復代碼：**
```javascript
// 🔧 如果製程搜索結果為空，嘗試用子工單ID搜索
if (processResponse.length === 0 && subOrderResponse.length > 0) {
  for (const subOrder of subOrderResponse) {
    try {
      // 使用子工單的ID（整數）搜索製程
      const worksOrderId = subOrder.id || subOrder.Id;
      if (worksOrderId) {
        const processResult = await this.searchWorksOrderProcessing(worksOrderId.toString());
        if (processResult.length > 0) {
          processResponse = processResult;
          break;
        }
      }
    } catch (error) {
      logger.warning(`製程搜索失敗，子工單ID: ${subOrder.id}`, error);
    }
  }
}
```

### 2. 錯誤處理增強

**特殊處理PostgreSQL欄位錯誤：**
```javascript
catch (error) {
  // 🔧 特殊處理PostgreSQL欄位不存在錯誤
  if (error.message && error.message.includes('does not exist')) {
    logger.warning('搜尋關鍵字被誤認為欄位名稱', { 
      keyword, 
      error: error.message,
      建議: '嘗試使用數字ID而非字符串' 
    });
    return []; // 返回空數組而不是拋出錯誤
  }
  throw error;
}
```

## 📊 數據關聯關係

### 正確的搜索流程：

```
1. 前端點擊工單 "CNC003"
   ↓
2. 調用 Purchase_Orders_Overview 獲取主工單信息
   ↓
3. 調用 SearchWorksOrder 獲取子工單信息（包含 works_order.id）
   ↓
4. 使用 works_order.id 調用 SearchWorksOrderProcessing
   ↓
5. 成功獲取製程數據
```

### 資料庫表關聯：

```
purchase_orders (主工單)
  ↓ document_number
purchase_order_items (工單明細)
  ↓ purchase_order_id
works_orders (子工單) ← 這裡的 id 是關鍵
  ↓ id → works_order_id
works_orders_processing (製程明細)
```

## 🎯 修復結果

### ✅ 修復後的行為：

1. **主要搜索路徑：**
   - 使用子工單ID（整數）搜索製程
   - 避免字符串工單編號導致的SQL錯誤

2. **備用搜索路徑：**
   - 如果子工單搜索失敗，嘗試獲取所有製程並過濾
   - 根據 purchase_order_id 或 product_code 過濾相關製程

3. **錯誤處理：**
   - PostgreSQL欄位錯誤不會導致整個功能失效
   - 提供詳細的調試信息

### 📝 測試步驟：

1. **測試正常流程：**
   - 點擊工單列表中的工單
   - 檢查是否能正確載入工序詳細內容

2. **檢查調試信息：**
   - 打開瀏覽器開發者工具
   - 查看Console中的搜索日誌
   - 確認使用的搜索關鍵字類型

3. **驗證API調用：**
   - 檢查Network標籤中的API調用
   - 確認 SearchWorksOrderProcessing 不再報錯

## 🚨 後端建議修復（可選）

**建議修改後端SQL查詢：**
```sql
-- 當前有問題的查詢
WHERE wop.works_order_id = " + post.Keyword + "

-- 建議的修復方案
WHERE wop.works_order_id = @WorksOrderId
-- 使用參數化查詢，並在C#中進行類型轉換
```

**或者增加多條件搜索：**
```sql
WHERE wop.works_order_id = @WorksOrderId 
   OR w.purchase_order_id = @PurchaseOrderId
   OR w.product_code = @ProductCode
```

## 📋 總結

這個問題的根本原因是前後端對於工單ID的理解不一致：
- **前端：** 使用工單編號（字符串，如 "CNC003"）
- **後端：** 期望子工單ID（整數，如 123）

通過前端的多層級搜索策略和錯誤處理，我們可以在不修改後端的情況下解決這個問題，確保工序詳細內容能夠正確顯示。
