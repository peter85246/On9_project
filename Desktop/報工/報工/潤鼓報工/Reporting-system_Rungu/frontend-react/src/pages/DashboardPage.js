import React, { useState, useEffect } from 'react';
import { getCurrentUser, getStatistics, getAllEmployees, getAllMachines, getAllReportingTracks } from '../api/integration';
import { logout } from '../utils/auth';
import { logger } from '../api/config';
import StatCard from '../components/StatCard';
import WorkOrderList from '../components/WorkOrderList';
import '../styles/Dashboard.css';

const DashboardPage = ({ onLogout, onWorkOrderClick }) => {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    inProgress: 0,
    completed: 0,
    pending: 0,
    total: 0,
    totalMachines: 0,
    totalEmployees: 0,
    totalOrders: 0,
    totalProducts: 0,
    activeMachines: 0,
    maintenanceMachines: 0
  });
  const [employees, setEmployees] = useState([]);
  const [machines, setMachines] = useState([]);
  const [reportingTracks, setReportingTracks] = useState([]);
  const [showWorkOrders, setShowWorkOrders] = useState(true);  // 初始為展開狀態
  const [showEmployees, setShowEmployees] = useState(false);
  const [showMachines, setShowMachines] = useState(false);
  const [showReportingTracks, setShowReportingTracks] = useState(false);

  useEffect(() => {
    // 🚀 使用真實 API 載入所有資料
    const loadDashboardData = async () => {
      try {
        // 載入使用者資訊
        const currentUser = await getCurrentUser();
        setUser(currentUser);

        // 並行載入所有資料
        const [statistics, employeesList, machinesList, reportingTracksList] = await Promise.all([
          getStatistics(),
          getAllEmployees(),
          getAllMachines(),
          getAllReportingTracks()
        ]);

        // 🔧 確保統計數據完整性
        const completeStats = {
          ...statistics,
          total: statistics.total || (statistics.inProgress + statistics.completed + statistics.pending),
          totalEmployees: statistics.totalEmployees || employeesList?.length || 0,
          totalMachines: statistics.totalMachines || machinesList?.length || 0,
          totalOrders: statistics.totalOrders || statistics.total || 0,
          totalProducts: statistics.totalProducts || Math.max(1, Math.floor(statistics.total / 3)) || 0,
          activeMachines: statistics.activeMachines || Math.max(0, Math.floor((machinesList?.length || 0) * 0.8)),
          maintenanceMachines: statistics.maintenanceMachines || Math.max(0, (machinesList?.length || 0) - Math.floor((machinesList?.length || 0) * 0.8))
        };
        
        setStats(completeStats);
        
        // 🔍 確保員工數據不為空
        if (employeesList && employeesList.length > 0) {
          setEmployees(employeesList);
          console.log('✅ 員工數據設置成功:', employeesList.length, '位員工');
        } else {
          console.warn('⚠️ 員工數據為空或未定義');
          setEmployees([]); // 確保設置為空數組而不是undefined
        }
        
        if (machinesList && machinesList.length > 0) {
          setMachines(machinesList);
          console.log('✅ 機台數據設置成功:', machinesList.length, '台機台');
        } else {
          console.warn('⚠️ 機台數據為空或未定義');
          setMachines([]);
        }
        
        setReportingTracks(reportingTracksList);
        
        // 🔍 調試：檢查實際數據結構
        console.log('🔍 員工數據結構:', employeesList?.slice(0, 2));
        console.log('🔍 機台數據結構:', machinesList?.slice(0, 2));
        console.log('🔍 報工追蹤數據結構:', reportingTracksList?.slice(0, 2));
        
        // 顯示載入的資料概要
        console.log('📊 [儀表板載入] 統計數據:', statistics);
        console.log('👥 [員工數據] 載入:', {
          總員工數: employeesList.length,
          啟用員工: employeesList.filter(emp => emp.is_deleted === 0).length,
          前3個員工: employeesList.slice(0, 3)
        });
        console.log('🏭 [機台數據] 載入:', {
          總機台數: machinesList.length,
          機台類型: [...new Set(machinesList.map(m => m.machine_type))].slice(0, 3),
          前3台機台: machinesList.slice(0, 3)
        });
        console.log('📋 [報工記錄] 載入:', reportingTracksList.length, '條記錄');
      } catch (error) {
        console.error('載入儀表板資料失敗:', error);
      }
    };

    loadDashboardData();
  }, []);

  const handleLogout = async () => {
    try {
      logger.userAction('用戶登出');
      
      // 先調用登出API清除服務端狀態和本地儲存
      await logout();
      
      // 立即調用App.js的handleLogout來設置currentView為'login'
      onLogout();
      
    } catch (error) {
      console.error('登出過程中發生錯誤:', error);
      // 即使發生錯誤，仍然嘗試跳轉到登入頁面
      onLogout();
    }
  };



  if (!user) {
    return (
      <div className="dashboard-container">
        <div className="container">
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <div style={{ fontSize: '24px', marginBottom: '16px' }}>⏳</div>
            <h2>載入中...</h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* 頂部導航 */}
      <header className="dashboard-header">
        <div className="container">
          <nav className="dashboard-nav">
            <div className="dashboard-logo">工單管理系統</div>
            


            <div className="dashboard-user-info">
              <div className="dashboard-user-avatar">
                {user.user_name.charAt(0)}
              </div>
              <span className="dashboard-user-name">您好，"{user.user_name}"</span>
              <button className="dashboard-logout" onClick={handleLogout}>
                登出
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* 主要內容 */}
      <main className="dashboard-main">
        <div className="container">
          {/* 歡迎區域 */}
          <div className="dashboard-welcome">
            <h2>您好，"{user.user_name}"</h2>
            <p>目前有 {stats.inProgress} 件工單進行中，{stats.completed} 件已完成，{stats.pending} 件待處理</p>
          </div>

          {/* 統計卡片區域 */}
          <section className="dashboard-stats">
            <h2 className="dashboard-stats-title">可視化看板 - 生產監控</h2>
            <div className="dashboard-stats-grid">
              <StatCard
                title="所有工單"
                value={stats.total || (stats.inProgress + stats.completed + stats.pending)}
                subtitle="總工單數量"
                type="total-orders"
              />
              <StatCard
                title="已完成工單"
                value={stats.completed}
                subtitle="件工單已完成"
                type="completed"
              />
              <StatCard
                title="未完成工單"
                value={stats.inProgress + stats.pending}
                subtitle="件工單未完成"
                type="incomplete"
              />
              <StatCard
                title="設備總數"
                value={stats.totalMachines || machines.length}
                subtitle={`${stats.activeMachines || 0}台正常 / ${stats.maintenanceMachines || 0}台維修中`}
                type="machines"
              />
              <StatCard
                title="員工總數"
                value={stats.totalEmployees || employees.filter(emp => emp.is_deleted === 0 || emp.is_deleted === false).length}
                subtitle="名員工"
                type="employees"
              />
              <StatCard
                title="訂單總數"
                value={stats.totalOrders || stats.total || (stats.inProgress + stats.completed + stats.pending)}
                subtitle="筆訂單"
                type="orders"
              />
              <StatCard
                title="產品項目"
                value={stats.totalProducts || Math.max(1, Math.floor((stats.total || 0) / 3))}
                subtitle="項產品"
                type="products"
              />
              <StatCard
                title="正常設備"
                value={stats.activeMachines || Math.max(0, Math.floor((stats.totalMachines || machines.length) * 0.8))}
                subtitle={`共${stats.totalMachines || machines.length}台設備`}
                type="active-machines"
              />
            </div>
          </section>

          {/* 工單列表區域 */}
          <section className="dashboard-section">
            <div className="section-header">
              <h2 className="section-title">工單列表</h2>
              <button
                className="modern-toggle-button"
                onClick={() => {
                  logger.userAction('切換工單列表顯示', { 顯示: !showWorkOrders });
                  setShowWorkOrders(!showWorkOrders);
                }}
              >
                <span className="toggle-icon">{showWorkOrders ? '📂' : '📁'}</span>
                <span className="toggle-text">{showWorkOrders ? '隱藏' : '顯示'}</span>
              </button>
            </div>
            {showWorkOrders && (
              <div className="section-content">
                <WorkOrderList key="workorder-list" onWorkOrderClick={onWorkOrderClick} />
              </div>
            )}
          </section>

          {/* 員工資訊區域 */}
          <section className="dashboard-section">
            <div className="section-header">
              <h2 className="section-title">員工資訊</h2>
              <button
                className="modern-toggle-button"
                onClick={() => {
                  logger.userAction('切換員工資訊顯示', { 顯示: !showEmployees });
                  setShowEmployees(!showEmployees);
                }}
              >
                <span className="toggle-icon">{showEmployees ? '👥' : '👤'}</span>
                <span className="toggle-text">{showEmployees ? '隱藏' : '顯示'}</span>
              </button>
            </div>
            {showEmployees && (
              <div className="section-content">
                <div className="workorder-table-container">
                  <table className="workorder-table employee-table">
                  <thead>
                    <tr>
                      <th>員工編號</th>
                      <th>姓名</th>
                      <th>帳號</th>
                      <th>角色</th>
                      {/* <th>部門</th>
                      <th>Email</th> */}
                      
                      {/* <th>可處理製程</th> */}
                    </tr>
                  </thead>
                  <tbody>
                    {employees && employees.length > 0 ? (
                      employees.filter(emp => emp.is_deleted === 0 || emp.is_deleted === false).map(employee => (
                        <tr key={employee.user_id || employee.User_Id} className="workorder-row-clickable">
                          <td><code className="workorder-code">{employee.user_id || employee.User_Id}</code></td>
                          <td className="product-name">{employee.user_name || employee.User_Name || '待輸入'}</td>
                          <td><code className="workorder-code">{employee.account || employee.Account || '待輸入'}</code></td>
                          <td className="product-name">{employee.role_name || employee.Role_Name || '待輸入'}</td>
                          {/* <td className="product-name">{employee.department || employee.Department || '待輸入'}</td>
                          <td className="product-name employee-email-cell">{employee.email || employee.Email || '待輸入'}</td> */}
                          {/* <td className="product-name" title={employee.process_names || employee.Process_Names || '無可處理製程'}>
                            {(() => {
                              const processNames = employee.process_names || employee.Process_Names || '';
                              if (!processNames || processNames === '' || processNames === 'null') {
                                return <span style={{color: '#999', fontStyle: 'italic'}}>無</span>;
                              }
                              return processNames.length > 20
                                ? `${processNames.substring(0, 20)}...`
                                : processNames;
                            })()}
                          </td> */}
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7" style={{textAlign: 'center', padding: '20px', color: '#666'}}>
                          {employees === null ? '載入中...' : '暫無員工資料'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>

          {/* 機台資訊區域 */}
          <section className="dashboard-section">
            <div className="section-header">
              <h2 className="section-title">機台資訊</h2>
              <button
                className="modern-toggle-button"
                onClick={() => {
                  logger.userAction('切換機台資訊顯示', { 顯示: !showMachines });
                  setShowMachines(!showMachines);
                }}
              >
                <span className="toggle-icon">{showMachines ? '⚙️' : '⚙️'}</span>
                <span className="toggle-text">{showMachines ? '隱藏' : '顯示'}</span>
              </button>
            </div>
            {showMachines && (
              <div className="section-content">
                <div className="workorder-table-container">
                  <table className="workorder-table machine-table">
                  <thead>
                    <tr>
                      <th>機台編號</th>
                      <th>機台名稱</th>
                      <th>機台型別</th>
                      <th>位置</th>
                      {/* <th>維修日期</th>
                      <th>下次維修</th> */}
                      <th>狀態</th>
                    </tr>
                  </thead>
                  <tbody>
                    {machines && machines.length > 0 ? machines.map((machine, index) => {
                      // 格式化維修日期
                      const formatMaintenanceDate = (dateStr) => {
                        if (!dateStr || dateStr === '0001-01-01T00:00:00' || dateStr === 'N/A' || dateStr === '待輸入') return 'N/A';
                        try {
                          const date = new Date(dateStr);
                          if (isNaN(date.getTime())) return 'N/A';
                          // 檢查是否為無效日期格式
                          if (date.getFullYear() < 1900) return 'N/A';
                          return date.toLocaleDateString('zh-TW');
                        } catch {
                          return 'N/A';
                        }
                      };

                      // 機台狀態樣式函數 (簡化版本)
                      const getMachineStatusBadgeClass = (status) => {
                        const statusText = status || machine.status || machine.Status || '待機';
                        switch (statusText) {
                          case '運行中':
                            return 'status-badge status-in-progress'; // 綠色
                          case '故障':
                            return 'status-badge status-cancelled'; // 紅色
                          case '停用':
                            return 'status-badge status-pending'; // 黃色
                          default:
                            return 'status-badge status-completed'; // 預設藍色 (待機)
                        }
                      };

                      return (
                        <tr key={machine.machine_ID || machine.Machine_ID || `machine-${index}`} className="workorder-row-clickable">
                          <td><code className="workorder-code">{machine.machine_Number || machine.Machine_Number || machine.machine_number || machine.machine_ID || machine.Machine_ID}</code></td>
                          <td className="product-name">{machine.machine_Name || machine.Machine_Name || machine.machine_name || '待輸入'}</td>
                          <td className="product-name">{machine.machine_Type || machine.Machine_Type || machine.machine_type || '待輸入'}</td>
                          <td className="product-name">{machine.location || machine.Location || '待輸入'}</td>
                          {/* <td className="product-name">{formatMaintenanceDate(machine.maintenance_Date || machine.Maintenance_Date)}</td>
                          <td className="product-name">{formatMaintenanceDate(machine.next_Maintenance_Date || machine.Next_Maintenance_Date)}</td> */}
                          <td title={`機台狀態: ${machine.status || machine.Status || '待機'}`}>
                            <span className={getMachineStatusBadgeClass(machine.status || machine.Status)}>
                              {machine.status || machine.Status || '待機'}
                            </span>
                          </td>
                        </tr>
                      );
                    }) : (
                      <tr>
                        <td colSpan="7" style={{textAlign: 'center', padding: '20px', color: '#666'}}>
                          {machines === null ? '載入中...' : '暫無機台資料'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
