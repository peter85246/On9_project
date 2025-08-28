// 常數定義

// 工單狀態
export const WORK_ORDER_STATUS = {
  PENDING: '待生產',
  IN_PROGRESS: '進行中',
  COMPLETED: '已完成',
  CANCELLED: '已取消'
};

// 狀態顏色對應
export const STATUS_COLORS = {
  [WORK_ORDER_STATUS.PENDING]: '#f39c12',     // 黃色
  [WORK_ORDER_STATUS.IN_PROGRESS]: '#27ae60', // 綠色  
  [WORK_ORDER_STATUS.COMPLETED]: '#e74c3c',   // 紅色
  [WORK_ORDER_STATUS.CANCELLED]: '#95a5a6'    // 灰色
};

// 報工動作類型
export const ACTION_TYPES = {
  START: 'start',
  PAUSE: 'pause', 
  RESUME: 'resume',
  STOP: 'stop'
};

// 使用者權限
export const USER_PERMISSIONS = {
  ADMIN: 0,
  MANAGER: 1,
  OPERATOR: 2,
  VIEWER: 3
};

// API 端點 (預留給後端開發)
export const API_ENDPOINTS = {
  AUTH: '/api/auth',
  DASHBOARD: '/api/dashboard',
  WORK_ORDERS: '/api/workorders',
  EMPLOYEES: '/api/employees',
  MACHINES: '/api/machines'
};

// 日期格式
export const DATE_FORMAT = 'YYYY-MM-DD';
export const DATETIME_FORMAT = 'YYYY-MM-DD HH:mm:ss';

// 分頁設定
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100]
};
