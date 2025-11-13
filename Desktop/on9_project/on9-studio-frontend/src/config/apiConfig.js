/**
 * API 配置文件
 * 自動根據當前環境和 IP 地址配置 API 端點
 */

// 獲取當前主機名（支援 localhost 和 IP）
const getHostname = () => {
  if (typeof window !== 'undefined') {
    return window.location.hostname;
  }
  return 'localhost';
};

// 獲取當前協議
const getProtocol = () => {
  if (typeof window !== 'undefined') {
    return window.location.protocol;
  }
  return 'http:';
};

// 開發環境 API 端口配置
const DEV_API_PORT = 5000; // 後端開發端口（可根據實際調整）

// 生產環境 API 配置
const PROD_API_URL = import.meta.env.VITE_API_URL || '';

/**
 * 根據環境自動配置 API Base URL
 */
const getApiBaseUrl = () => {
  const hostname = getHostname();
  const protocol = getProtocol();

  // 生產環境
  if (import.meta.env.PROD) {
    return PROD_API_URL || `${protocol}//${hostname}/api`;
  }

  // 開發環境
  // 如果是 IP 地址訪問，使用相同 IP 的後端
  if (/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname)) {
    return `${protocol}//${hostname}:${DEV_API_PORT}/api`;
  }

  // localhost 訪問
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return `http://localhost:${DEV_API_PORT}/api`;
  }

  // 其他情況（如域名）
  return `${protocol}//${hostname}:${DEV_API_PORT}/api`;
};

/**
 * API 配置對象
 */
const apiConfig = {
  // API 基礎 URL
  baseURL: getApiBaseUrl(),

  // 請求超時時間（毫秒）
  timeout: 30000,

  // 請求頭配置
  headers: {
    'Content-Type': 'application/json',
  },

  // 是否攜帶憑證（cookies）
  withCredentials: true,

  // 當前環境信息（用於調試）
  env: {
    mode: import.meta.env.MODE,
    isDev: import.meta.env.DEV,
    isProd: import.meta.env.PROD,
    hostname: getHostname(),
    protocol: getProtocol(),
  }
};

// 開發環境下打印配置信息
if (import.meta.env.DEV) {
  console.log('🔧 API Configuration:', {
    baseURL: apiConfig.baseURL,
    hostname: apiConfig.env.hostname,
    protocol: apiConfig.env.protocol,
    mode: apiConfig.env.mode
  });
}

export default apiConfig;

/**
 * 快速獲取完整的 API URL
 * @param {string} endpoint - API 端點路徑（例如：'/products'）
 * @returns {string} 完整的 API URL
 */
export const getApiUrl = (endpoint) => {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${apiConfig.baseURL}${cleanEndpoint}`;
};

/**
 * 獲取當前訪問的完整 URL（用於顯示）
 */
export const getCurrentUrl = () => {
  if (typeof window !== 'undefined') {
    return window.location.href;
  }
  return '';
};

/**
 * 獲取當前的本地網絡 IP（如果可用）
 */
export const getLocalNetworkUrl = () => {
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    const port = window.location.port;
    const protocol = window.location.protocol;

    if (/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname)) {
      return `${protocol}//${hostname}${port ? ':' + port : ''}`;
    }
  }
  return null;
};
