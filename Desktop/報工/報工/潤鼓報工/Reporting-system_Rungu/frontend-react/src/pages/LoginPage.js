import React, { useState, useEffect } from 'react';
import { login, isAuthenticated } from '../utils/auth';
import { logger } from '../api/config';
import '../styles/Login.css';

const LoginPage = ({ onLoginSuccess }) => {
  const [formData, setFormData] = useState({
    account: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // 檢查是否已經登入
  useEffect(() => {
    if (isAuthenticated()) {
      onLoginSuccess();
    }
  }, [onLoginSuccess]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // 清除錯誤訊息
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 基本驗證
    if (!formData.account || !formData.password) {
      setError('請輸入帳號和密碼');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      logger.userAction('嘗試登入', { account: formData.account });
      
      // 🚀 使用真實 API 登入，並確保最少2秒載入時間
      const [result] = await Promise.all([
        login(formData.account, formData.password),
        new Promise(resolve => setTimeout(resolve, 2000)) // 最少2秒
      ]);
      
      if (result.success) {
        logger.userAction('登入成功', { user: result.user?.user_name });
        setSuccess('登入成功！正在跳轉...');
        setTimeout(() => {
          onLoginSuccess();
        }, 1000);
      } else {
        logger.userAction('登入失敗', { reason: result.message });
        setError(result.message);
      }
    } catch (err) {
      logger.userAction('登入錯誤', { error: err.message });
      setError('登入時發生錯誤，請稍後再試');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="user-icon">🏭</div>
          <h1 className="login-title">工單管理系統</h1>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {error && <div className="login-error">{error}</div>}
          {success && <div className="login-success">{success}</div>}

          <div className="login-form-group">
            <label htmlFor="account" className="login-label">
              帳號
            </label>
            <input
              type="text"
              id="account"
              name="account"
              className="login-input"
              placeholder="請輸入您的帳號"
              value={formData.account}
              onChange={handleInputChange}
              disabled={isLoading}
              autoComplete="username"
            />
          </div>

          <div className="login-form-group">
            <label htmlFor="password" className="login-label">
              密碼
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="login-input"
              placeholder="請輸入您的密碼"
              value={formData.password}
              onChange={handleInputChange}
              disabled={isLoading}
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="login-button"
            disabled={isLoading}
          >
            {isLoading && <span className="login-loading"></span>}
            {isLoading ? '登入中...' : '登入'}
          </button>
        </form>

        {/* <div className="login-footer">
          <div className="login-info">
            <strong>測試帳號：</strong><br />
            帳號：admin<br />
            密碼：123456
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default LoginPage;
