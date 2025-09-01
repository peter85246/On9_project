# 工序詳細內容顯示修復報告

## 🎯 問題描述
工單詳情頁面無法顯示工序詳細內容，工序列表為空。

## 🔍 問題分析

### 可能的原因：
1. **API搜索關鍵字不匹配** - `SearchWorksOrderProcessing` API 需要正確的搜索關鍵字
2. **數據映射問題** - 後端返回的欄位名稱與前端映射不一致
3. **工序數據關聯問題** - 工序數據與工單ID的關聯邏輯有誤

## 🔧 修復內容

### 1. 增強API搜索策略 (`src/api/apiService.js`)

**修復邏輯：**
```javascript
// 如果製程搜索結果為空，嘗試用不同的關鍵字搜索
if (processResponse.length === 0 && mainOrderResponse.length > 0) {
  const mainOrderData = mainOrderResponse[0];
  
  // 嘗試用不同的關鍵字搜索製程
  const searchKeys = [
    mainOrderData.document_number || mainOrderData.document_Number,
    mainOrderData.product_code || mainOrderData.product_Code,
    workOrderId,
    '' // 空字符串獲取所有製程，然後過濾
  ].filter(key => key);

  for (const searchKey of searchKeys) {
    const processResult = await this.searchWorksOrderProcessing(searchKey);
    if (processResult.length > 0) {
      processResponse = processResult;
      break;
    }
  }
}
```

### 2. 修復工序數據映射 (`src/api/dataMapper.js`)

**根據 SearchWorksOrderProcessing API 規格修復：**
```javascript
// 🔧 根據 SearchWorksOrderProcessing API 確切欄位名稱進行映射
const mapped = {
  id: apiData.id || apiData.Id,
  works_Order_Id: apiData.works_Order_Id || apiData.Works_Order_Id,
  process_Id: apiData.process_Id || apiData.Process_Id,
  process_Name: apiData.process_Name || apiData.Process_Name,
  machine_Id: apiData.machine_Id || apiData.Machine_Id,
  machine_Name: apiData.machine_Name || apiData.Machine_Name,
  operator_Id: apiData.operator_Id || apiData.Operator_Id,
  operator_Name: apiData.operator_Name || apiData.Operator_Name,
  start_Time: apiData.start_Time || apiData.Start_Time,
  end_Time: apiData.end_Time || apiData.End_Time,
  status: apiData.status || apiData.Status,
  produced_Quantity: apiData.produced_Quantity || apiData.Produced_Quantity,
  estimated_hours: apiData.estimated_hours || apiData.Estimated_hours,
  actual_hours: apiData.actual_hours || apiData.Actual_hours,
  purchase_Order_Id: apiData.purchase_Order_Id || apiData.Purchase_Order_Id,
  product_Code: apiData.product_Code || apiData.Product_Code,
  product_Name: apiData.product_Name || apiData.Product_Name,
  remarks: apiData.remarks || apiData.Remarks,
  is_visible: apiData.is_visible
};
```

### 3. 增加調試信息 (`src/pages/WorkOrderPage.js`)

**增加詳細的調試日誌：**
```javascript
console.log('✅ 工單詳細資料載入成功:', {
  工單編號: detail.document_number || detail.produce_code,
  產品名稱: detail.product_name,
  狀態: detail.status,
  製程數量: detail.processings?.length || 0,
  製程詳細: detail.processings?.slice(0, 2) // 顯示前2個製程的詳細信息
});
```

**在UI中顯示調試信息：**
```javascript
{workOrder.processings && workOrder.processings.length > 0 ? (
  <div className="process-table-container">
    <div style={{marginBottom: '10px', fontSize: '12px', color: '#666'}}>
      📊 找到 {workOrder.processings.length} 個工序
    </div>
    // ... 工序表格
  </div>
) : (
  <div className="empty-state">
    <h3>暫無工序資料</h3>
    <div style={{fontSize: '12px', marginTop: '10px', color: '#666'}}>
      🔍 調試信息：工單ID = {workOrderId}, 製程數組長度 = {workOrder.processings?.length || 0}
    </div>
  </div>
)}
```

## 📊 支援的 SearchWorksOrderProcessing API 欄位

根據您提供的API文檔，該API應該返回以下欄位：

```json
{
  "id": 0,
  "works_Order_Id": 0,
  "process_Id": 0,
  "process_Name": "string",
  "machine_Id": 0,
  "machine_Name": "string",
  "start_Time": "2025-08-23T01:40:31.870Z",
  "end_Time": "2025-08-23T01:40:31.870Z",
  "status": "string",
  "produced_Quantity": 0,
  "operator_Id": 0,
  "operator_Name": "string",
  "estimated_hours": 0,
  "actual_hours": 0,
  "purchase_Order_Id": "string",
  "product_Code": "string",
  "product_Name": "string",
  "remarks": "string",
  "is_visible": true
}
```

## 🔍 測試步驟

1. **檢查API調用**
   - 打開瀏覽器開發者工具
   - 點擊工單列表中的任一工單
   - 查看Network標籤中的API調用
   - 確認 `SearchWorksOrderProcessing` API 是否被正確調用

2. **檢查API響應**
   - 查看 `SearchWorksOrderProcessing` API 的響應數據
   - 確認返回的數據結構是否符合預期
   - 檢查 `result` 數組是否包含工序數據

3. **檢查前端日誌**
   - 查看Console中的調試信息
   - 確認工序數據是否正確映射
   - 檢查 `processings` 數組的長度和內容

## 🎯 預期結果

修復後，工單詳情頁面應該能夠：
- ✅ 正確載入工序數據
- ✅ 顯示工序列表表格
- ✅ 顯示每個工序的詳細信息（工序名稱、機台、操作員、狀態等）
- ✅ 支援點擊工序進入製程時間軸

## 🚨 如果問題仍然存在

請檢查以下項目：

1. **後端API是否正常**
   - 直接測試 `SearchWorksOrderProcessing` API
   - 確認API返回的數據格式

2. **搜索關鍵字是否正確**
   - 確認傳遞給API的工單ID格式
   - 嘗試用不同的關鍵字搜索

3. **數據庫中是否有工序數據**
   - 檢查 `works_orders_processing` 表
   - 確認工序數據與工單的關聯關係

修復完成後，請測試工單詳情頁面的工序顯示功能。
