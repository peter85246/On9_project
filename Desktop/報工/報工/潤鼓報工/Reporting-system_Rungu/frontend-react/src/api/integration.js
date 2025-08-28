// API 整合層 - 統一數據接入點
import { apiService } from './apiService';
import { logger, API_CONFIG } from './config';

/**
 * 🔧 通用API包裝器 - 提供錯誤處理和重試機制
 */
async function apiWrapper(apiCall, fallbackData = null, apiName = 'API') {
  try {
    logger.info(`[${apiName}] 呼叫真實 API`);
    const result = await apiCall();
    logger.success(`[${apiName}] API 調用成功`, result);
    return result;
  } catch (error) {
    logger.error(`[${apiName}] API 錯誤`, error);
    
    if (fallbackData !== null) {
      logger.warning(`[${apiName}] 回退到模擬資料`);
      return fallbackData;
    }
    
    throw error;
  }
}

/**
 * 🔑 用戶認證
 */
export async function login(account, password) {
  return await apiWrapper(
    () => apiService.signIn(account, password),
    null,
    'login'
  );
}

/**
 * 🚪 用戶登出
 */
export async function logout() {
  return await apiWrapper(
    () => apiService.signOut(),
    { success: true, message: '登出成功' },
    'logout'
  );
}

/**
 * 👤 獲取當前用戶信息
 */
export async function getCurrentUser() {
  // 這裡可以添加獲取當前登入用戶信息的邏輯
  // 暫時返回預設用戶
  return {
    id: 1,
    user_name: "Manager",
    account: "admin",
    permission: 1,
    department: "管理部"
  };
}

/**
 * 📊 獲取統計數據
 */
export async function getStatistics() {
  return await apiWrapper(
    () => apiService.getStatistics(),
    {
      inProgress: 0,
      completed: 0,
      pending: 0,
      total: 0,
      totalProducts: 0,
      activeMachines: 0,
      totalMachines: 0
    },
    'getStatistics'
  );
}

/**
 * 📋 獲取工單列表
 */
export async function getWorkOrdersList(keyword = '') {
  return await apiWrapper(
    () => apiService.getPurchaseOrdersOverview(keyword),
    [],
    'getWorkOrdersList'
  );
}

/**
 * 📄 獲取工單詳細資料
 */
export async function getWorkOrderDetail(workOrderId) {
  return await apiWrapper(
    () => apiService.getWorkOrderDetail(workOrderId),
    null,
    'getWorkOrderDetail'
  );
}

/**
 * 👥 獲取所有員工
 */
export async function getAllEmployees() {
  return await apiWrapper(
    () => apiService.getAllUsers(),
    [],
    'getAllEmployees'
  );
}

/**
 * 🏭 獲取所有機台
 */
export async function getAllMachines() {
  return await apiWrapper(
    () => apiService.getMachineOverview(),
    [],
    'getAllMachines'
  );
}

/**
 * 📋 獲取所有報工追蹤記錄
 */
export async function getAllReportingTracks(keyword = '') {
  return await apiWrapper(
    () => apiService.searchWorksOrderProcessing(keyword),
    [],
    'getAllReportingTracks'
  );
}

/**
 * 🔍 搜尋子工單
 */
export async function searchWorksOrder(keyword = '') {
  return await apiWrapper(
    () => apiService.searchWorksOrder(keyword),
    [],
    'searchWorksOrder'
  );
}

/**
 * 🔍 搜尋工單製程
 */
export async function searchWorksOrderProcessing(keyword = '') {
  return await apiWrapper(
    () => apiService.searchWorksOrderProcessing(keyword),
    [],
    'searchWorksOrderProcessing'
  );
}

// 初始化消息
if (API_CONFIG.ENABLE_LOGS) {
  logger.success('通產 API 服務已初始化', { baseURL: API_CONFIG.BASE_URL });
  logger.info('API 整合模式: 真實 API (回退: 啟用)');
}

// 全局導出供調試使用
if (typeof window !== 'undefined') {
  window.TungsanAPI = {
    ...window.TungsanAPI,
    integration: {
      login,
      logout,
      getCurrentUser,
      getStatistics,
      getWorkOrdersList,
      getWorkOrderDetail,
      getAllEmployees,
      getAllMachines,
      getAllReportingTracks,
      searchWorksOrder,
      searchWorksOrderProcessing
    }
  };
}
