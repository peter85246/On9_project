// API 配置和智能日誌系統
export const API_CONFIG = {
  BASE_URL: 'http://127.0.0.1:7117/api/AREditior',
  // BASE_URL: 'http://192.168.1.10:7117/api/AREditior',
  TIMEOUT: 60000, // 60秒超時
  RETRY_ATTEMPTS: 2,
  SUCCESS_CODE: '0000',
  ENABLE_LOGS: process.env.NODE_ENV === 'development' // 開發模式下啟用日誌
};
/*
# 打包前端 修改IP串聯資料庫
BASE_URL: 'http://127.0.0.1:7117/api/AREditior' →  潤股主機IP：192.168.1.10:7117


# 切換到前端目錄
cd C:\Users\user\Desktop\報工\報工\潤鼓報工\Reporting-system_Rungu\frontend-react

# 安裝相依套件（如果尚未安裝）
npm install

# 打包建置
npm run build
*/ 

// 📊 智能日誌系統
const logHistory = new Set();
const KEY_OPERATIONS = ['登入', '工單載入', '篩選', '載入', '統計', '員工', '機台', '報工']; // 關鍵操作關鍵字

export const logger = {
  info: (message, data = null) => {
    if (API_CONFIG.ENABLE_LOGS) {
      // 只有關鍵操作才顯示
      const isKeyOperation = KEY_OPERATIONS.some(op => message.includes(op));
      if (isKeyOperation) {
        console.log(`🔵 [INFO] ${message}`, data ? `(${Object.keys(data).length} 項數據)` : '');
      }
    }
  },
  
  success: (message, data = null) => {
    if (API_CONFIG.ENABLE_LOGS) {
      // 避免重複的成功消息
      const logKey = `success-${message}`;
      if (!logHistory.has(logKey) || KEY_OPERATIONS.some(op => message.includes(op))) {
        // 顯示數據概要
        if (data) {
          if (Array.isArray(data)) {
            console.log(`🟢 [SUCCESS] ${message} (${data.length} 項)`);
            console.log('📄 [數據預覽]', data.slice(0, 3)); // 顯示前3項
            if (data.length > 3) {
              console.log(`   ... 還有 ${data.length - 3} 項數據`);
            }
          } else {
            console.log(`🟢 [SUCCESS] ${message}`);
            console.log('📄 [數據內容]', data);
          }
        } else {
          console.log(`🟢 [SUCCESS] ${message}`);
        }
        logHistory.add(logKey);
        
        // 清理舊記錄，避免無限增長
        if (logHistory.size > 20) {
          logHistory.clear();
        }
      }
    }
  },
  
  warning: (message, data = null) => {
    if (API_CONFIG.ENABLE_LOGS) {
      console.warn(`🟡 [WARNING] ${message}`, data || '');
    }
  },
  
  error: (message, error = null) => {
    // 錯誤總是顯示
    console.error(`🔴 [ERROR] ${message}`, error || '');
  },
  
  api: (method, url, data = null) => {
    if (API_CONFIG.ENABLE_LOGS) {
      // 只顯示關鍵API調用
      const isKeyAPI = url.includes('SignIn') || url.includes('Overview') || url.includes('Search') || url.includes('Detail');
      if (isKeyAPI) {
        console.log(`🚀 [API] ${method} ${url.split('/').pop()}`);
        if (data) {
          console.log('📤 [請求數據]', data);
        }
      }
    }
  },
  
  // 新增：API響應記錄
  apiResponse: (method, url, response = null) => {
    if (API_CONFIG.ENABLE_LOGS) {
      const isKeyAPI = url.includes('SignIn') || url.includes('Overview') || url.includes('Search') || url.includes('Detail');
      if (isKeyAPI && response) {
        console.log(`📥 [API響應] ${method} ${url.split('/').pop()}`);
        if (response.success && response.data) {
          if (Array.isArray(response.data)) {
            console.log(`✅ 成功返回 ${response.data.length} 項數據`);
            if (response.data.length > 0) {
              console.log('📄 [數據示例]', response.data[0]);
              if (response.data.length > 1) {
                console.log(`   ... 還有 ${response.data.length - 1} 項類似數據`);
              }
            }
          } else {
            console.log('📄 [響應數據]', response.data);
          }
        } else if (!response.success) {
          console.log('❌ API失敗:', response.message || '未知錯誤');
        }
      }
    }
  },
  
  // 新增：用戶操作記錄
  userAction: (action, details = null) => {
    if (API_CONFIG.ENABLE_LOGS) {
      console.log(`👤 [用戶操作] ${action}`, details || '');
    }
  }
};

// 初始化日誌
if (API_CONFIG.ENABLE_LOGS) {
  console.log('🔧 潤股 API 配置已載入 (開發模式)');
  console.log('💡 可透過 window.TungsanAPI 查看配置');
}

// 全局導出供調試使用
if (typeof window !== 'undefined') {
  window.TungsanAPI = {
    config: API_CONFIG,
    logger
  };
}
