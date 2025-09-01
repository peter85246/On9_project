import React, { useState, useEffect } from 'react';
import { isAuthenticated } from './utils/auth';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import WorkOrderPage from './pages/WorkOrderPage';
import ProcessTimelinePage from './pages/ProcessTimelinePage';
import './styles/Global.css';

const App = () => {
  const [currentView, setCurrentView] = useState('login'); // 'login', 'dashboard', 'workorder', 'process-timeline'
  const [selectedWorkOrderId, setSelectedWorkOrderId] = useState(null);
  const [selectedProcessId, setSelectedProcessId] = useState(null);

  useEffect(() => {
    // 檢查是否已經登入
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const currentUser = localStorage.getItem('currentUser');
    const authToken = localStorage.getItem('authToken');
    
    if (isLoggedIn && currentUser && authToken) {
      // 如果已經登入，顯示儀表板
      setCurrentView('dashboard');
    } else {
      // 沒有登入或認證過期，顯示登入頁面
      setCurrentView('login');
    }
    
    // 額外的 ResizeObserver 錯誤抑制
    const suppressResizeObserverError = () => {
      const resizeObserverError = window.ResizeObserver;
      if (resizeObserverError) {
        window.ResizeObserver = class extends resizeObserverError {
          constructor(callback) {
            const wrappedCallback = (...args) => {
              try {
                callback(...args);
              } catch (error) {
                if (error.message.includes('ResizeObserver loop') || 
                    error.message.includes('undelivered notifications')) {
                  // 靜默忽略此錯誤
                  return;
                }
                throw error;
              }
            };
            super(wrappedCallback);
          }
        };
      }
    };
    
    suppressResizeObserverError();
  }, []);

  const handleLoginSuccess = () => {
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setCurrentView('login');
    setSelectedWorkOrderId(null);
    setSelectedProcessId(null);
  };

  const handleWorkOrderClick = (workOrderId) => {
    setSelectedWorkOrderId(workOrderId);
    setCurrentView('workorder');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setSelectedWorkOrderId(null);
    setSelectedProcessId(null);
  };

  const handleProcessClick = (workOrderId, processId) => {
    setSelectedWorkOrderId(workOrderId);
    setSelectedProcessId(processId);
    setCurrentView('process-timeline');
  };

  const handleBackToWorkOrder = () => {
    setCurrentView('workorder');
    setSelectedProcessId(null);
  };

  // 渲染對應的頁面
  const renderCurrentView = () => {
    switch (currentView) {
      case 'login':
        return (
          <LoginPage onLoginSuccess={handleLoginSuccess} />
        );
      
      case 'dashboard':
        return (
          <DashboardPage 
            onLogout={handleLogout}
            onWorkOrderClick={handleWorkOrderClick}
          />
        );
      
      case 'workorder':
        return (
          <WorkOrderPage 
            workOrderId={selectedWorkOrderId}
            onBack={handleBackToDashboard}
            onProcessClick={handleProcessClick}
          />
        );

      case 'process-timeline':
        return (
          <ProcessTimelinePage 
            workOrderId={selectedWorkOrderId}
            processId={selectedProcessId}
            onBack={handleBackToWorkOrder}
          />
        );
      
      default:
        return (
          <LoginPage onLoginSuccess={handleLoginSuccess} />
        );
    }
  };

  return (
    <div className="App">
      {renderCurrentView()}
    </div>
  );
};

export default App;
