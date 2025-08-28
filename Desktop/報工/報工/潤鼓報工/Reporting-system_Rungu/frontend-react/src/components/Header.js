import React from 'react';
import { logout, getCurrentUser } from '../utils/auth';

const Header = ({ onLogout }) => {
  const user = getCurrentUser();

  const handleLogout = async () => {
    await logout();
    if (onLogout) {
      onLogout(); // 調用回調函數來導航到登入頁
    }
  };

  return (
    <header className="dashboard-header">
      <div className="container">
        <nav className="dashboard-nav">
          <div className="dashboard-logo">工單管理系統</div>
          
          <ul className="dashboard-nav-menu">
            <li className="dashboard-nav-item">
              <a href="#" className="dashboard-nav-link active">首頁</a>
            </li>
            <li className="dashboard-nav-item">
              <a href="#" className="dashboard-nav-link">用戶</a>
            </li>
            <li className="dashboard-nav-item">
              <a href="#" className="dashboard-nav-link">工單</a>
            </li>
            <li className="dashboard-nav-item">
              <a href="#" className="dashboard-nav-link">線台</a>
            </li>
          </ul>

          <div className="dashboard-user-info">
            <div className="dashboard-user-avatar">
              {user?.user_name?.charAt(0) || 'U'}
            </div>
            <span className="dashboard-user-name">
              您好，"{user?.user_name || 'User'}"
            </span>
            <button className="dashboard-logout" onClick={handleLogout}>
              登出
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
