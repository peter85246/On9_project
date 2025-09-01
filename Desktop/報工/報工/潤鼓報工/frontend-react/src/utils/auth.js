// 認證相關工具函數
import { login as apiLogin, logout as apiLogout } from '../api/integration';

// 🔄 使用真實API登入
export const login = async (account, password) => {
  try {
    const result = await apiLogin(account, password);
    
    if (result.success && result.user) {
      // 儲存到 localStorage
      localStorage.setItem('currentUser', JSON.stringify(result.user));
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('authToken', result.token || '');
      
      return { success: true, user: result.user };
    }
    
    return { success: false, message: result.message || '登入失敗' };
  } catch (error) {
    console.error('登入錯誤:', error);
    return { success: false, message: '登入時發生錯誤' };
  }
};

// 🔄 使用真實API登出
export const logout = async () => {
  try {
    await apiLogout();
  } catch (error) {
    console.error('登出API錯誤:', error);
    // 忽略API錯誤，繼續清除本地數據
  } finally {
    // 無論API是否成功，都清除本地數據
    localStorage.removeItem('currentUser');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('authToken');
  }
};

// 檢查是否已登入
export const isAuthenticated = () => {
  return localStorage.getItem('isLoggedIn') === 'true';
};

// 取得目前使用者
export const getCurrentUser = () => {
  const userStr = localStorage.getItem('currentUser');
  return userStr ? JSON.parse(userStr) : null;
};

// 受保護的路由檢查
export const requireAuth = () => {
  if (!isAuthenticated()) {
    window.location.href = '/';
    return false;
  }
  return true;
};
