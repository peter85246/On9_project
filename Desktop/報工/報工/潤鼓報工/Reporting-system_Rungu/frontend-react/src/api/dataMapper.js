// 數據映射器 - 統一處理後端API數據格式轉換
import { logger } from './config';

export class DataMapper {
  // 靜態警告標記，避免重複警告
  static _emptyStatusWarned = false;
  static _unknownStatusWarned = false;

  /**
   * 映射使用者資料 (基於 Employees 模型)
   */
  static mapUserData(apiData) {
    if (!apiData) return null;

    // 🔧 根據後端API確切欄位名稱進行映射
    const mapped = {
      id: apiData.Id || apiData.id,
      user_id: apiData.user_id,  // 後端返回 user_id
      is_deleted: apiData.is_deleted,  // 後端返回 is_deleted
      user_name: apiData.user_name || '待輸入',  // 後端返回 user_name
      account: apiData.account || '待輸入',  // 後端返回 account
      password: apiData.password,  // 後端返回 password
      permission: apiData.permission || 0,  // 後端返回 permission
      department: apiData.department || '待輸入',  // 後端返回 department
      email: apiData.email || '待輸入',  // 後端返回 email
      creation_time: this.formatDateTime(apiData.creation_time),  // 後端返回 creation_time
      update_time: this.formatDateTime(apiData.update_time),  // 後端返回 update_time
      last_login_time: this.formatDateTime(apiData.last_login_time),  // 後端返回 last_login_time
      process_ids: apiData.process_ids || '',  // 後端返回 process_ids
      process_names: apiData.process_names || '',  // 後端返回 process_names
      permissions_status: apiData.permissions_status || '',  // 後端返回 permissions_status
      role_name: apiData.role_name || '待輸入',  // 後端GetAllUserinfoByFilter返回 role_name

      // 兼容舊的欄位名稱
      User_Id: apiData.user_id,
      User_Name: apiData.user_name,
      Account: apiData.account,
      Department: apiData.department,
      Email: apiData.email,
      Is_Deleted: apiData.is_deleted,
      Permission: apiData.permission,
      Role_Name: apiData.role_name,
      Process_Ids: apiData.process_ids,
      Process_Names: apiData.process_names,
      Creation_Time: this.formatDateTime(apiData.creation_time),
      Update_Time: this.formatDateTime(apiData.update_time),
      Last_Login_Time: this.formatDateTime(apiData.last_login_time)
    };

    return mapped;
  }

  /**
   * 映射機台資料 (基於 Machine 模型)
   */
  static mapMachineData(apiData) {
    if (!apiData) return null;

    // 🔍 調試：記錄原始數據結構
    console.log('🔍 機台原始數據:', apiData);

    // 根據後端實際返回的欄位名稱進行映射
    const mapped = {
      id: apiData.Id || apiData.id,
      machine_id: apiData.machine_id || apiData.Machine_ID || apiData.Machine_Id || apiData.machine_Id,
      machine_name: apiData.machine_name || apiData.Machine_Name || apiData.machine_Name || this.generateMachineNumber(apiData) || 'A0101',

      // 🔧 智能判斷機台類型
      machine_type: this.determineMachineType(apiData),

      // 🏭 智能判斷機台位置
      location: this.determineMachineLocation(apiData),

      // 📊 直接使用後端返回的機台狀態
      status: apiData.status || apiData.Status || '正常',

      maintenance_date: this.formatDate(apiData.maintenance_date || apiData.Maintenance_Date || apiData.maintenance_Date),
      next_maintenance: this.formatDate(apiData.next_maintenance_date || apiData.Next_Maintenance_Date || apiData.Next_Maintenance || apiData.next_maintenance),
      created_at: this.formatDateTime(apiData.created_at || apiData.Creation_At || apiData.Created_At || apiData.created_At),
      updated_at: this.formatDateTime(apiData.updated_at || apiData.Update_At || apiData.Updated_At || apiData.updated_At),

      // 🔧 根據後端API確切欄位名稱映射
      machine_ID: apiData.machine_ID,  // 後端返回 machine_ID
      Machine_ID: apiData.machine_ID,
      machine_Number: apiData.machine_Number || this.generateMachineNumber(apiData),  // 後端返回 machine_Number
      Machine_Number: apiData.machine_Number || this.generateMachineNumber(apiData),
      machine_Name: apiData.machine_Name,  // 後端返回 machine_Name
      Machine_Name: apiData.machine_Name,
      machine_Type: this.determineMachineType(apiData),  // 後端machine_Type可能為空或null
      Machine_Type: this.determineMachineType(apiData),
      location: this.determineMachineLocation(apiData),  // 後端location可能為空或null
      Location: this.determineMachineLocation(apiData),
      maintenance_Date: this.formatDate(apiData.maintenance_Date),  // 後端返回 maintenance_Date
      Maintenance_Date: this.formatDate(apiData.maintenance_Date),
      next_Maintenance_Date: this.formatDate(apiData.next_Maintenance_Date),  // 後端返回 next_Maintenance_Date
      Next_Maintenance_Date: this.formatDate(apiData.next_Maintenance_Date),
      Status: apiData.status || apiData.Status || '正常',  // 兼容性欄位
      creation_At: this.formatDateTime(apiData.creation_At),  // 後端返回 creation_At
      Creation_At: this.formatDateTime(apiData.creation_At),
      update_At: this.formatDateTime(apiData.update_At),  // 後端返回 update_At
      Update_At: this.formatDateTime(apiData.update_At)
    };

    // 🔍 調試：記錄映射後數據結構
    console.log('🔍 機台映射後數據:', mapped);

    return mapped;
  }

  /**
   * 🔧 智能判斷機台類型
   */
  static determineMachineType(apiData) {
    // 🔧 優先使用後端提供的類型（後端返回machine_Type）
    const backendType = apiData.machine_Type;
    if (backendType && backendType.trim() !== '' && backendType !== null) {
      return backendType;
    }

    // 根據機台名稱智能判斷（後端返回machine_Name）- 您的數據例子: "立式銑床"
    const machineName = (apiData.machine_Name || '').toLowerCase();

    if (machineName.includes('車床') || machineName.includes('lathe')) {
      return 'CNC車床';
    }
    if (machineName.includes('銑床') || machineName.includes('milling') || machineName.includes('立式銑床')) {
      return 'CNC銑床';  // 您的數據 "立式銑床" 會匹配這裡
    }
    if (machineName.includes('加工中心') || machineName.includes('加工機')) {
      return 'CNC加工中心';
    }
    if (machineName.includes('鑽床') || machineName.includes('drill')) {
      return '鑽床設備';
    }
    if (machineName.includes('磨床') || machineName.includes('grind')) {
      return '磨床設備';
    }
    if (machineName.includes('沖床') || machineName.includes('punch')) {
      return '沖壓設備';
    }
    if (machineName.includes('不指定')) {
      return '通用設備';
    }

    return 'CNC銑床';  // 預設機台類型
  }

  /**
   * 🏭 智能判斷機台位置
   */
  static determineMachineLocation(apiData) {
    // 🔧 優先使用後端提供的位置（後端返回location）
    const backendLocation = apiData.location;
    if (backendLocation && backendLocation.trim() !== '' && backendLocation !== null) {
      return backendLocation;
    }

    // 🔧 沒有值時統一顯示"待輸入"，不進行智能判斷
    return '待輸入';
  }

  /**
   * 🔢 生成機台編號
   */
  static generateMachineNumber(apiData) {
    // 🔧 優先使用後端返回的machine_Number
    if (apiData.machine_Number && apiData.machine_Number !== '不指定') {
      return apiData.machine_Number;
    }

    const machineId = apiData.machine_ID;  // 後端返回 machine_ID
    const machineName = apiData.machine_Name || '';  // 後端返回 machine_Name

    // 如果機台名稱中包含編號，提取它
    const numberMatch = machineName.match(/([A-Z]\d+)/i);
    if (numberMatch) {
      return numberMatch[1].toUpperCase();
    }

    // 根據ID生成智能替代文字中的機台編號
    const id = parseInt(machineId) || 0;
    const machineNumbers = ['A0101', 'M001', 'A0102', 'M002', 'A0103', 'M003'];
    if (id > 0 && id <= machineNumbers.length) {
      return machineNumbers[id - 1];
    }

    // 預設返回第一個範例
    return '待輸入';
  }

  /**
   * 🔢 生成工單編號
   */
  static generateWorkOrderNumber() {
    // 生成格式如 202507300001 的工單編號
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const serial = String(Math.floor(Math.random() * 9999) + 1).padStart(4, '0');
    return `${year}${month}${day}${serial}`;
  }

  /**
   * 🔧 計算機台狀態
   */
  static calculateMachineStatus(machineData) {
    if (!machineData) return '停用';

    // 優先使用後端提供的狀態
    const backendStatus = machineData.Status || machineData.status;
    if (backendStatus && String(backendStatus).trim() !== '') {
      const statusStr = String(backendStatus).toLowerCase();
      if (statusStr.includes('運行') || statusStr.includes('running') || statusStr.includes('正常') || statusStr.includes('active') || statusStr === '1') {
        return '運行中';
      }
      if (statusStr.includes('維修') || statusStr.includes('maintenance') || statusStr.includes('repair')) {
        return '維修中';
      }
      if (statusStr.includes('停用') || statusStr.includes('disabled') || statusStr.includes('故障')) {
        return '停用';
      }
      if (statusStr.includes('idle') || statusStr.includes('standby') || statusStr.includes('待機')) {
        return '待機';
      }
      return backendStatus; // 返回原始狀態
    }

    // 根據機台名稱和ID智能判斷狀態
    const machineId = machineData.machine_id || machineData.Machine_ID || 0;
    const machineName = (machineData.machine_name || machineData.Machine_Name || '').toLowerCase();

    // 根據機台類型和使用情況判斷
    if (machineName.includes('專用') || machineName.includes('加工')) {
      return '運行中';
    }

    // 根據機台ID判斷（模擬不同機台的運行狀態）
    const id = parseInt(machineId);
    if (id % 5 === 0) return '維修中';
    if (id % 7 === 0) return '即將維修';

    return '運行中'; // 預設狀態
  }

  /**
   * 🔧 映射工單狀態 - 統一狀態值
   */
  static mapWorkOrderStatus(statusValue) {
    // 只在狀態值異常時才輸出警告
    if (!statusValue || statusValue === null || statusValue === undefined || statusValue === '') {
      // 只在第一次遇到空狀態時警告，避免重複
      if (process.env.NODE_ENV === 'development' && !this._emptyStatusWarned) {
        console.warn('⚠️ 發現空狀態字段，將使用默認值"待生產"');
        this._emptyStatusWarned = true;
      }
      return '待生產'; // 默認狀態
    }
    
    // 轉換為字符串並去除空白
    const status = String(statusValue).trim();
    
    // 狀態映射表 - 處理可能的變體
    const statusMap = {
      // 中文狀態
      '待生產': '待生產',
      '進行中': '進行中', 
      '已完成': '已完成',
      '完成': '已完成',
      '已取消': '已取消',
      '取消': '已取消',
      
      // 英文狀態
      'pending': '待生產',
      'in_progress': '進行中',
      'in-progress': '進行中',
      'inprogress': '進行中',
      'processing': '進行中',
      'running': '進行中',
      'completed': '已完成',
      'finished': '已完成',
      'done': '已完成',
      'cancelled': '已取消',
      'canceled': '已取消',
      
      // 數字狀態
      '0': '待生產',
      '1': '進行中',
      '2': '已完成',
      '3': '已取消'
    };

    // 正規化搜尋（忽略大小寫）
    const normalizedStatus = status.toLowerCase();
    for (const [key, value] of Object.entries(statusMap)) {
      if (key.toLowerCase() === normalizedStatus) {
        return value;
      }
    }
    
    // 如果沒有匹配，返回原值（只在第一次遇到未知狀態時警告）
    if (process.env.NODE_ENV === 'development' && !this._unknownStatusWarned) {
      console.warn('⚠️ 發現未知的工單狀態:', statusValue, '-> 使用原值');
      this._unknownStatusWarned = true;
    }
    return status;
  }

  /**
   * 🔧 格式化時間 - 處理 null/undefined 問題  
   */
  static formatDateTime(dateValue) {
    if (!dateValue || dateValue === null || dateValue === undefined) {
      return 'N/A';
    }
    
    const dateStr = String(dateValue).trim();
    if (!dateStr || dateStr === '' || dateStr === 'null' || dateStr === 'undefined') {
      return 'N/A';
    }
    
    // 檢查是否為無效日期格式 (如 1/1/1, 0001-01-01T00:00:00)
    if (dateStr.includes('0001-01-01') || dateStr === '1/1/1') {
      return 'N/A';
    }

    try {
      const date = new Date(dateValue);
      if (isNaN(date.getTime())) {
        return 'N/A';
      }
      
      // 檢查年份是否合理 (降低門檻以支援2025年的數據)
      if (date.getFullYear() < 2020) {
        return 'N/A';
      }
      
      return date.toLocaleString('zh-TW', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    } catch (error) {
      console.warn('日期格式化錯誤:', dateValue, error);
      return 'N/A';
    }
  }

  /**
   * 🔧 格式化日期 - 只顯示日期部分
   */
  static formatDate(dateValue) {
    if (!dateValue || dateValue === null || dateValue === undefined) {
      return 'N/A';
    }
    
    const dateStr = String(dateValue).trim();
    if (!dateStr || dateStr === '' || dateStr === 'null' || dateStr === 'undefined') {
      return 'N/A';
    }
    
    // 檢查是否為無效日期格式
    if (dateStr.includes('0001-01-01') || dateStr === '1/1/1') {
      return 'N/A';
    }

    try {
      const date = new Date(dateValue);
      if (isNaN(date.getTime())) {
        return 'N/A';
      }
      
      // 檢查年份是否合理
      if (date.getFullYear() < 1900) {
        return 'N/A';
      }
      
      return date.toLocaleDateString('zh-TW');
    } catch (error) {
      return 'N/A';
    }
  }

  /**
   * 映射主工單資料 (基於 Purchase_Orders_Overview 模型)
   */
  static mapPurchaseOrderData(apiData) {
    if (!apiData) return null;

    // 🔧 根據後端API確切欄位名稱進行映射
    const mapped = {
      id: apiData.Id || apiData.id,

      // 🔧 後端API返回的確切欄位名稱 (根據Purchase_Orders_ALL模型)
      document_Number: apiData.document_Number || apiData.Document_Number,  // 後端返回 document_Number
      document_number: apiData.document_Number || apiData.Document_Number,
      purchase_order_id: apiData.document_Number || apiData.Document_Number,
      order_Date: this.formatDate(apiData.order_Date || apiData.Order_Date),  // 後端返回 order_Date
      order_date: this.formatDate(apiData.order_Date || apiData.Order_Date),
      customer_Number: apiData.customer_Number || apiData.Customer_Number || '待輸入',  // 後端返回 customer_Number
      customer_number: apiData.customer_Number || apiData.Customer_Number || '待輸入',
      customer_Code: apiData.customer_Code || apiData.Customer_Code || '待輸入',  // 後端返回 customer_Code
      customer_code: apiData.customer_Code || apiData.Customer_Code || '待輸入',
      customer_Name: apiData.customer_Name || apiData.Customer_Name || '待輸入',  // 後端返回 customer_Name
      customer_name: apiData.customer_Name || apiData.Customer_Name || '待輸入',
      notes: apiData.notes || apiData.Notes,  // 後端返回 notes
      produce_Code: apiData.produce_Code || apiData.Produce_Code,  // 後端返回 produce_Code
      produce_code: apiData.produce_Code || apiData.Produce_Code,
      product_Code: apiData.product_Code || apiData.Product_Code,  // 後端返回 product_Code
      product_code: apiData.product_Code || apiData.Product_Code,
      product_Specification: apiData.product_Specification || apiData.Product_Specification,  // 後端返回 product_Specification
      product_specification: apiData.product_Specification || apiData.Product_Specification,
      product_Name: apiData.product_Name || apiData.Product_Name || '待輸入',  // 後端返回 product_Name
      product_name: apiData.product_Name || apiData.Product_Name || '待輸入',
      quantity: parseInt(apiData.quantity || apiData.Quantity || 1),  // 後端返回 quantity
      batch_quantity: parseInt(apiData.quantity || apiData.Quantity || 1),
      target_quantity: parseInt(apiData.quantity || apiData.Quantity || 1),
      delivery_Date: this.formatDate(apiData.delivery_Date || apiData.Delivery_Date),  // 後端返回 delivery_Date
      delivery_date: this.formatDate(apiData.delivery_Date || apiData.Delivery_Date),
      pending_Quantity: parseInt(apiData.pending_Quantity || apiData.Pending_Quantity || 0),  // 後端返回 pending_Quantity
      start_Time: this.formatDateTime(apiData.start_Time || apiData.Start_Time),  // 後端返回 start_Time
      start_time: this.formatDateTime(apiData.start_Time || apiData.Start_Time),
      end_Time: this.formatDateTime(apiData.end_Time || apiData.End_Time),  // 後端返回 end_Time
      end_time: this.formatDateTime(apiData.end_Time || apiData.End_Time),
      status: apiData.status || apiData.Status || '待生產',  // 後端返回 status
      produced_Quantity: parseInt(apiData.produced_Quantity || apiData.Produced_Quantity || 0),  // 後端返回 produced_Quantity
      produced_quantity: parseInt(apiData.produced_Quantity || apiData.Produced_Quantity || 0),
      cost: parseFloat(apiData.cost || apiData.Cost || 0),  // 後端返回 cost
      material1: apiData.material1 || apiData.Material1 || '待輸入',  // 後端返回 material1
      material2: apiData.material2 || apiData.Material2 || '待輸入',  // 後端返回 material2

      // 計算進度
      progress: this.calculateProgress(
        parseInt(apiData.produced_Quantity || apiData.Produced_Quantity || 0),
        parseInt(apiData.quantity || apiData.Quantity || 1)
      )
    };

    // logger.info('主工單資料映射完成', mapped); // 🔧 減少重複日誌
    return mapped;
  }

  /**
   * 映射子工單資料 (基於 Works_Orders 模型)
   */
  static mapWorksOrderData(apiData) {
    if (!apiData) return null;

    // 🔧 根據後端API確切欄位名稱進行映射
    const mapped = {
      id: apiData.id,  // 後端返回 id
      purchase_Order_Id: apiData.purchase_Order_Id,  // 後端返回 purchase_Order_Id
      purchase_order_id: apiData.purchase_Order_Id,
      produce_Code: apiData.produce_Code,  // 後端返回 produce_Code
      produce_code: apiData.produce_Code,
      batch_Quantity: parseInt(apiData.batch_Quantity || 0),  // 後端返回 batch_Quantity
      batch_quantity: parseInt(apiData.batch_Quantity || 0),
      produced_Quantity: parseInt(apiData.produced_Quantity || 0),  // 後端返回 produced_Quantity
      produced_quantity: parseInt(apiData.produced_Quantity || 0),
      start_Time: this.formatDateTime(apiData.start_Time),  // 後端返回 start_Time
      start_time: this.formatDateTime(apiData.start_Time),
      end_Time: this.formatDateTime(apiData.end_Time),  // 後端返回 end_Time
      end_time: this.formatDateTime(apiData.end_Time),
      status: this.mapWorkOrderStatus(apiData.status),  // 後端返回 status
      cost: parseFloat(apiData.cost || 0),  // 後端返回 cost
      remarks: apiData.remarks || '',  // 後端返回 remarks
      template_id: parseInt(apiData.template_id || 0)  // 後端返回 template_id
    };

    // logger.info('子工單資料映射完成', mapped); // 🔧 減少重複日誌
    return mapped;
  }

  /**
   * 獲取有效字符串值 - 過濾null、undefined、數字0等無效值
   */
  static getValidString(value) {
    if (value === null || value === undefined || value === 0 || value === '0' || value === '') {
      return null;
    }
    return String(value).trim() || null;
  }

  /**
   * 映射工序製程資料 (基於 Works_Orders_Processing 模型)
   */
  static mapProcessingData(apiData) {
    if (!apiData) return null;

    // 🔧 根據 SearchWorksOrderProcessing API 確切欄位名稱進行映射
    const mapped = {
      id: apiData.id || apiData.Id,  // 後端返回 id
      works_Order_Id: apiData.works_Order_Id || apiData.Works_Order_Id,  // 後端返回 works_Order_Id
      works_order_id: apiData.works_Order_Id || apiData.Works_Order_Id,
      process_Id: apiData.process_Id || apiData.Process_Id,  // 後端返回 process_Id
      process_id: apiData.process_Id || apiData.Process_Id,
      process_Name: this.getValidString(apiData.process_Name || apiData.Process_Name) || '待輸入',  // 後端返回 process_Name
      process_name: this.getValidString(apiData.process_Name || apiData.Process_Name) || '待輸入',
      machine_Id: apiData.machine_Id || apiData.Machine_Id || 0,  // 後端返回 machine_Id
      machine_id: apiData.machine_Id || apiData.Machine_Id || 0,
      machine_Name: this.getValidString(apiData.machine_Name || apiData.Machine_Name) || '待輸入',  // 後端返回 machine_Name
      machine_name: this.getValidString(apiData.machine_Name || apiData.Machine_Name) || '待輸入',
      operator_Id: apiData.operator_Id || apiData.Operator_Id || 0,  // 後端返回 operator_Id
      operator_id: apiData.operator_Id || apiData.Operator_Id || 0,
      operator_Name: this.getValidString(apiData.operator_Name || apiData.Operator_Name) || '待輸入',  // 後端返回 operator_Name
      operator_name: this.getValidString(apiData.operator_Name || apiData.Operator_Name) || '待輸入',

      // 時間相關欄位
      start_Time: this.formatDateTime(apiData.start_Time || apiData.Start_Time),  // 後端返回 start_Time
      start_time: this.formatDateTime(apiData.start_Time || apiData.Start_Time),
      end_Time: this.formatDateTime(apiData.end_Time || apiData.End_Time),  // 後端返回 end_Time
      end_time: this.formatDateTime(apiData.end_Time || apiData.End_Time),
      status: this.mapWorkOrderStatus(apiData.status || apiData.Status),  // 後端返回 status
      produced_Quantity: parseInt(apiData.produced_Quantity || apiData.Produced_Quantity || 0),  // 後端返回 produced_Quantity
      produced_quantity: parseInt(apiData.produced_Quantity || apiData.Produced_Quantity || 0),
      estimated_hours: parseInt(apiData.estimated_hours || apiData.Estimated_hours || 0),  // 後端返回 estimated_hours
      actual_hours: parseInt(apiData.actual_hours || apiData.Actual_hours || 0),  // 後端返回 actual_hours

      // 🔧 根據 SearchWorksOrderProcessing API 的其他欄位
      purchase_Order_Id: apiData.purchase_Order_Id || apiData.Purchase_Order_Id || '',  // 後端返回 purchase_Order_Id
      purchase_order_id: apiData.purchase_Order_Id || apiData.Purchase_Order_Id || '',
      product_Code: apiData.product_Code || apiData.Product_Code || '',  // 後端返回 product_Code
      product_code: apiData.product_Code || apiData.Product_Code || '',
      product_Name: apiData.product_Name || apiData.Product_Name || '',  // 後端返回 product_Name
      product_name: apiData.product_Name || apiData.Product_Name || '',
      remarks: apiData.remarks || apiData.Remarks || '',  // 後端返回 remarks
      is_visible: apiData.is_visible !== undefined ? apiData.is_visible : true,  // 後端返回 is_visible

      // 計算工序序號 (用於顯示 op111, op112 等)
      process_sequence: this.calculateProcessSequence(apiData)
    };

    // logger.info('工序製程資料映射完成', mapped); // 🔧 減少重複日誌
    return mapped;
  }

  /**
   * 計算工序序號
   */
  static calculateProcessSequence(apiData) {
    const sequence = apiData.Process_Sequence || apiData.process_Sequence;
    if (sequence) {
      return `op${sequence}`;
    }
    
    // 如果沒有序號，嘗試從station_number生成
    const stationNumber = apiData.Station_Number || apiData.station_Number;
    if (stationNumber) {
      return stationNumber;
    }
    
    return 'op000';
  }

  /**
   * 計算進度百分比
   */
  static calculateProgress(produced, target) {
    if (!target || target <= 0) return 0;
    const progress = Math.round((produced / target) * 100);
    return Math.min(progress, 100); // 確保不超過100%
  }

  /**
   * 映射統計資料
   */
  static mapStatisticsData(apiData) {
    if (!apiData) return {
      inProgress: 0,
      completed: 0,
      pending: 0,
      total: 0,
      totalProducts: 0,
      activeMachines: 0,
      totalMachines: 0
    };

    return {
      inProgress: parseInt(apiData.inProgress || apiData.InProgress || 0),
      completed: parseInt(apiData.completed || apiData.Completed || 0),
      pending: parseInt(apiData.pending || apiData.Pending || 0),
      total: parseInt(apiData.total || apiData.Total || 0),
      totalProducts: parseInt(apiData.totalProducts || apiData.TotalProducts || 0),
      activeMachines: parseInt(apiData.activeMachines || apiData.ActiveMachines || 0),
      totalMachines: parseInt(apiData.totalMachines || apiData.TotalMachines || 0)
    };
  }

  /**
   * 批量映射數組數據
   */
  static mapArray(dataArray, mapperFunction) {
    if (!Array.isArray(dataArray)) {
      console.warn('DataMapper.mapArray: 輸入不是數組', dataArray);
      return [];
    }

    return dataArray.map(item => {
      try {
        return mapperFunction.call(this, item);
      } catch (error) {
        logger.error('映射單項資料失敗', { item, error });
        return null;
      }
    }).filter(item => item !== null);
  }
  /**
   * 🔧 映射工單詳細資料 (用於工單詳情頁面)
   */
  static mapWorkOrderDetail(apiData) {
    if (!apiData) return null;

    // 🔍 調試：記錄原始數據結構
    console.log('🔍 工單詳細原始數據:', apiData);

    const mapped = {
      id: apiData.id || apiData.Id,
      works_order_id: apiData.works_order_id || apiData.Works_Order_Id || apiData.WorksOrderId || apiData.works_Order_Id,
      document_number: apiData.document_number || apiData.Document_Number || apiData.DocumentNumber || apiData.document_Number,
      produce_code: apiData.produce_code || apiData.Produce_Code || apiData.ProduceCode || apiData.produce_Code,
      product_code: apiData.product_code || apiData.Product_Code || apiData.ProductCode || apiData.product_Code,
      product_name: apiData.product_name || apiData.Product_Name || apiData.ProductName || apiData.product_Name,
      product_specification: apiData.product_specification || apiData.Product_Specification || apiData.product_Specification,

      // 🏢 客戶資訊映射
      customer_name: this.mapCustomerName(apiData),
      customer_code: this.mapCustomerCode(apiData),
      customer_number: this.mapCustomerNumber(apiData),

      // 👤 負責人資訊
      order_staff: this.mapOrderStaff(apiData),

      // 📊 數量資訊
      quantity: this.mapQuantity(apiData),
      batch_quantity: this.mapBatchQuantity(apiData),
      produced_quantity: this.mapProducedQuantity(apiData),

      // 🧱 材質資訊
      material1: apiData.material1 || apiData.Material1 || apiData.material_1 || apiData.Material_1,
      material2: apiData.material2 || apiData.Material2 || apiData.material_2 || apiData.Material_2,

      // 📅 日期資訊
      order_date: this.formatDate(apiData.order_date || apiData.Order_Date || apiData.OrderDate || apiData.order_Date),
      delivery_date: this.formatDate(apiData.delivery_date || apiData.Delivery_Date || apiData.DeliveryDate || apiData.delivery_Date),
      start_time: this.formatDateTime(apiData.start_time || apiData.Start_Time || apiData.StartTime || apiData.start_Time),
      end_time: this.formatDateTime(apiData.end_time || apiData.End_Time || apiData.EndTime || apiData.end_Time),

      // 📋 狀態和製程
      status: this.mapWorkOrderStatus(apiData.status || apiData.Status),
      processings: this.mapArray(apiData.processings || apiData.Processings || [], (item) => this.mapProcessingData(item)),

      // 🕒 系統時間
      created_at: this.formatDateTime(apiData.created_at || apiData.Created_At || apiData.CreatedAt || apiData.created_At),
      updated_at: this.formatDateTime(apiData.updated_at || apiData.Updated_At || apiData.UpdatedAt || apiData.updated_At)
    };

    // 🔍 調試：記錄映射後數據結構
    console.log('🔍 工單詳細映射後數據:', mapped);

    return mapped;
  }

  /**
   * 🏢 映射客戶名稱
   */
  static mapCustomerName(apiData) {
    const customerName = apiData.customer_name || apiData.Customer_Name || apiData.CustomerName || apiData.customer_Name;
    if (customerName && customerName.trim() !== '') {
      return customerName;
    }

    // 根據客戶代碼生成預設名稱
    const customerCode = apiData.customer_code || apiData.Customer_Code || apiData.CustomerCode;
    if (customerCode) {
      return `客戶-${customerCode}`;
    }

    return '待輸入';
  }

  /**
   * 🏢 映射客戶代碼
   */
  static mapCustomerCode(apiData) {
    const customerCode = apiData.customer_code || apiData.Customer_Code || apiData.CustomerCode || apiData.customer_Code;
    if (customerCode && customerCode.trim() !== '') {
      return customerCode;
    }

    // 根據工單ID生成預設代碼
    const workOrderId = apiData.works_order_id || apiData.Works_Order_Id || apiData.id;
    if (workOrderId) {
      return `CUST${String(workOrderId).padStart(6, '0')}`;
    }

    return 'TC227';
  }

  /**
   * 🏢 映射客戶編號
   */
  static mapCustomerNumber(apiData) {
    const customerNumber = apiData.customer_number || apiData.Customer_Number || apiData.CustomerNumber || apiData.customer_Number;
    if (customerNumber && customerNumber.trim() !== '') {
      return customerNumber;
    }

    return this.mapCustomerCode(apiData);
  }

  /**
   * 👤 映射訂單負責人
   */
  static mapOrderStaff(apiData) {
    const orderStaff = apiData.order_staff || apiData.Order_Staff || apiData.OrderStaff || apiData.order_Staff;
    if (orderStaff && orderStaff.trim() !== '') {
      return orderStaff;
    }

    return '待輸入';
  }

  /**
   * 📊 映射數量
   */
  static mapQuantity(apiData) {
    const quantity = apiData.quantity || apiData.Quantity || apiData.target_quantity || apiData.Target_Quantity;
    return parseInt(quantity) || 1;
  }

  /**
   * 📊 映射批次數量
   */
  static mapBatchQuantity(apiData) {
    const batchQuantity = apiData.batch_quantity || apiData.Batch_Quantity || apiData.BatchQuantity || apiData.batch_Quantity;
    return parseInt(batchQuantity) || this.mapQuantity(apiData);
  }

  /**
   * 📊 映射已生產數量
   */
  static mapProducedQuantity(apiData) {
    const producedQuantity = apiData.produced_quantity || apiData.Produced_Quantity || apiData.ProducedQuantity || apiData.produced_Quantity;
    return parseInt(producedQuantity) || 0;
  }
}

export default DataMapper;
