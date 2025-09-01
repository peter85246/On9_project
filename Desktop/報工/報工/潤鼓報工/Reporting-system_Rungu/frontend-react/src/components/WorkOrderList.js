import React, { useState, useEffect } from 'react';
import { getWorkOrdersList } from '../api/integration';  // 🔄 改用真實 API
import { WORK_ORDER_STATUS } from '../utils/constants';
import { logger } from '../api/config';

const WorkOrderList = ({ onWorkOrderClick }) => {
  const [workOrders, setWorkOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [activeFilter, setActiveFilter] = useState('全部');
  const [searchTerm, setSearchTerm] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    // 🚀 使用真實 API 載入工單資料
    const loadWorkOrders = async () => {
      try {
        const orders = await getWorkOrdersList();
        
        // 調試：檢查工單狀態
        console.log('載入的工單數據:', orders.map(order => ({
          工單編號: order.document_number || order.document_Number,
          狀態: order.status,
          產品: order.product_name
        })));
        
        // 🔍 顯示載入結果（關鍵操作）
        if (process.env.NODE_ENV === 'development') {
          const statusCount = {};
          orders.forEach(order => {
            const status = order.status;
            statusCount[status] = (statusCount[status] || 0) + 1;
          });
          
          console.log('📊 [工單載入] 後端返回數據:', {
            總數量: orders.length,
            狀態分布: statusCount
          });
          
          // 顯示前3個工單的詳細數據
          if (orders.length > 0) {
            console.log('📄 [工單數據示例] 前3個工單:');
            orders.slice(0, 3).forEach((order, index) => {
              console.log(`   工單 ${index + 1}:`, {
                工單編號: order.produce_code,
                產品名稱: order.product_name,
                狀態: order.status,
                目標數量: order.batch_quantity,
                完成數量: order.produced_quantity,
                客戶: order.customer_name
              });
            });
            if (orders.length > 3) {
              console.log(`   ... 還有 ${orders.length - 3} 個工單`);
            }
          }
        }
        
        // 使用 Set 來去除重複的工單
        const seen = new Set();
        const uniqueOrders = orders.filter(order => {
          const documentNumber = order.document_number || order.document_Number;
          const productCode = order.product_code || order.product_Code;
          const key = `${documentNumber}-${productCode}`;
          
          if (seen.has(key)) {
            return false;
          }
          
          seen.add(key);
          return true;
        });
        
        setWorkOrders(uniqueOrders);
        setFilteredOrders(uniqueOrders);
      } catch (error) {
        console.error('載入工單列表失敗:', error);
      }
    };

    loadWorkOrders();
  }, []);

  useEffect(() => {
    // 篩選和搜尋邏輯
    let filtered = workOrders;

    // 🔧 加強狀態篩選邏輯
    console.log('🔍 開始篩選，當前選擇:', activeFilter);
    console.log('📊 可用工單總數:', workOrders.length);
    
    if (activeFilter !== '全部') {
      filtered = filtered.filter(order => {
        // 確保狀態值完全匹配，去除可能的空白字符
        const orderStatus = (order.status || '').trim();
        const filterStatus = (activeFilter || '').trim();
        const isMatch = orderStatus === filterStatus;
        
        return isMatch;
      });
      
      // 🔧 改進調試信息：只在開發模式下顯示關鍵信息
      if (process.env.NODE_ENV === 'development') {
        console.log(`🎯 [篩選結果] "${activeFilter}": ${filtered.length} 個工單`);
        
        // 顯示篩選結果統計
        const statusDistribution = {};
        workOrders.forEach(order => {
          const status = (order.status || '').trim();
          statusDistribution[status] = (statusDistribution[status] || 0) + 1;
        });
        console.log('📈 [狀態分布]:', statusDistribution);
        
        // 如果篩選結果較少，顯示詳細信息
        if (filtered.length > 0 && filtered.length <= 10) {
          console.log('📄 [篩選通過的工單]:');
          filtered.forEach((order, index) => {
            console.log(`   ${index + 1}. ${order.document_number || order.document_Number} - ${order.product_name} (${order.status})`);
          });
        }
        
        // 如果沒有篩選結果，檢查是否有狀態不匹配的問題
        if (filtered.length === 0) {
          console.warn('⚠️ [篩選警告] 沒有找到匹配的工單，檢查狀態值:');
          const uniqueStatuses = [...new Set(workOrders.map(order => order.status))];
          console.log('   可用狀態:', uniqueStatuses);
          console.log('   篩選條件:', activeFilter);
        }
      }
    } else {
      // 顯示"全部"篩選的結果
      if (process.env.NODE_ENV === 'development') {
        console.log('📋 [顯示全部] 總共 ' + filtered.length + ' 個工單');
      }
    }

    // 搜尋篩選 - 支援多欄位搜尋
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(order =>
        ((order.document_number || order.document_Number || '').toLowerCase().includes(searchLower)) ||
        (order.product_name && order.product_name.toLowerCase().includes(searchLower)) ||
        (order.customer_name && order.customer_name.toLowerCase().includes(searchLower)) ||
        (order.status && order.status.toLowerCase().includes(searchLower)) ||
        (order.material1 && order.material1.toLowerCase().includes(searchLower)) ||
        (order.material2 && order.material2.toLowerCase().includes(searchLower))
      );
    }

    // 日期範圍篩選
    if (startDate || endDate) {
      filtered = filtered.filter(order => {
        // 使用訂單日期進行篩選
        const orderDate = order.order_Date;
        if (!orderDate) return false;
        
        const orderDateTime = new Date(orderDate);
        const start = startDate ? new Date(startDate) : null;
        const end = endDate ? new Date(endDate) : null;
        
        // 設定起始日期為當天的00:00:00
        if (start) {
          start.setHours(0, 0, 0, 0);
        }
        
        // 設定結束日期為當天的23:59:59
        if (end) {
          end.setHours(23, 59, 59, 999);
        }
        
        if (start && end) {
          return orderDateTime >= start && orderDateTime <= end;
        } else if (start) {
          return orderDateTime >= start;
        } else if (end) {
          return orderDateTime <= end;
        }
        
        return true;
      });
         }

    // 🔧 排序：已完成 → 進行中 → 待生產
    filtered.sort((a, b) => {
      const statusOrder = {
        '已完成': 1,
        '進行中': 2,
        '待生產': 3
      };
      
      const aOrder = statusOrder[a.status] || 4;
      const bOrder = statusOrder[b.status] || 4;
      
      if (aOrder !== bOrder) {
        return aOrder - bOrder;
      }
      
      // 同狀態按工單編號排序
      const aDocNum = a.document_number || a.document_Number || '';
      const bDocNum = b.document_number || b.document_Number || '';
      return aDocNum.localeCompare(bDocNum);
    });

    setFilteredOrders(filtered);
  }, [workOrders, activeFilter, searchTerm, startDate, endDate]);

  // 🔧 改進狀態徽章樣式函數 - 使用常數確保一致性
  const getStatusBadgeClass = (status) => {
    const normalizedStatus = (status || '').trim();
    switch (normalizedStatus) {
      case WORK_ORDER_STATUS.PENDING:
        return 'status-badge status-pending';
      case WORK_ORDER_STATUS.IN_PROGRESS:
        return 'status-badge status-in-progress';
      case WORK_ORDER_STATUS.COMPLETED:
        return 'status-badge status-completed';
      case WORK_ORDER_STATUS.CANCELLED:
        return 'status-badge status-cancelled';
      default:
        console.warn('⚠️ 未知的工單狀態:', status);
        return 'status-badge status-unknown';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'N/A';
      // 檢查是否為無效日期格式
      if (dateString.includes('0001-01-01') || date.getFullYear() < 1900) {
        return 'N/A';
      }
      return date.toLocaleDateString('zh-TW');
    } catch (error) {
      return 'N/A';
    }
  };

  // 🔧 定義篩選按鈕 - 使用常數確保一致性
  const filters = ['全部', WORK_ORDER_STATUS.PENDING, WORK_ORDER_STATUS.IN_PROGRESS, WORK_ORDER_STATUS.COMPLETED];
  
  // 🔧 計算每個狀態的工單數量，用於顯示在按鈕上
  const getStatusCount = (status) => {
    if (status === '全部') {
      return workOrders.length;
    }
    return workOrders.filter(order => (order.status || '').trim() === status.trim()).length;
  };
  
  // 清除日期篩選
  const clearDateFilter = () => {
    setStartDate('');
    setEndDate('');
  };

  if (workOrders.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📋</div>
        <h3 className="empty-state-title">載入中...</h3>
        <p className="empty-state-text">正在載入工單資料</p>
      </div>
    );
  }

  return (
    <div className="workorder-list-wrapper">
      <div className="dashboard-workorders-header">
        <div className="workorders-title-section">
          <span className="workorder-click-hint-inline">💡 點擊工單列查看詳細資訊</span>
        </div>
        <div className="dashboard-filters">
          <input
            type="text"
            placeholder="搜尋工單 (工單號/產品名稱/客戶/狀態/材質...)"
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          {/* 日期範圍篩選器 */}
          <div className="date-filter-section">
            <div className="date-inputs">
              <input
                type="date"
                className="date-input"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                placeholder="開始日期"
              />
              <span className="date-separator">至</span>
              <input
                type="date"
                className="date-input"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                placeholder="結束日期"
              />
              {(startDate || endDate) && (
                <button
                  className="clear-date-button"
                  onClick={clearDateFilter}
                  title="清除日期篩選"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
          
                     {filters.map(filter => {
               const count = getStatusCount(filter);
               return (
                 <button
                   key={filter}
                   className={`filter-button ${activeFilter === filter ? 'active' : ''}`}
                   onClick={() => {
                     console.log('🔘 [用戶點擊] 篩選按鈕:', filter);
                     logger.userAction('篩選工單', { 篩選器: filter, 工單數量: count });
                     setActiveFilter(filter);
                   }}
                   title={`顯示 ${filter} 狀態的工單（${count} 個）`}
                 >
                   {filter}
                   {count > 0 && (
                     <span className="filter-count" style={{
                       marginLeft: '8px',
                       backgroundColor: activeFilter === filter ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.1)',
                       borderRadius: '12px',
                       padding: '2px 6px',
                       fontSize: '12px',
                       fontWeight: 'bold'
                     }}>
                       {count}
                     </span>
                   )}
                 </button>
               );
             })}
        </div>
      </div>

      {/* 🔧 顯示篩選狀態摘要 */}
      {/* {filteredOrders.length > 0 && (
        <div className="filter-summary" style={{
          padding: '12px 16px',
          backgroundColor: '#f8f9fa',
          borderLeft: '4px solid #007bff',
          marginBottom: '16px',
          borderRadius: '4px'
        }}>
          <span style={{ fontWeight: '600', color: '#495057' }}>
            📊 篩選結果：顯示 <strong style={{color: '#007bff'}}>{activeFilter}</strong> 狀態的工單，
            共 <strong style={{color: '#28a745'}}>{filteredOrders.length}</strong> 個
            {searchTerm && <span style={{color: '#6c757d'}}> (搜尋: "{searchTerm}")</span>}
            {(startDate || endDate) && <span style={{color: '#6c757d'}}> (日期篩選已啟用)</span>}
          </span>
        </div>
      )} */}

      <div className="workorder-table-container">
        {filteredOrders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3 className="empty-state-title">沒有找到工單</h3>
            <p className="empty-state-text">
              {activeFilter !== '全部' 
                ? `沒有找到狀態為 "${activeFilter}" 的工單，嘗試選擇其他篩選條件` 
                : '嘗試調整搜尋條件或篩選器'}
            </p>
          </div>
        ) : (
          <table className="workorder-table">
            <thead>
              <tr>
                <th>工單編號</th>
                <th>產品名稱</th>
                <th>目標數量</th>
                <th>完成數量</th>
                <th>狀態</th>
                <th>開始生產時間</th>
                <th>達成率</th>
              </tr>
            </thead>
            <tbody>
                             {filteredOrders.map(order => (
                 <tr
                   key={`${order.document_number || order.document_Number}-${order.product_code || order.product_Code}`}
                   onClick={() => {
                     logger.userAction('點擊工單', {
                       工單編號: order.document_number || order.document_Number,
                       產品編號: order.product_code || order.product_Code,
                       工單ID: order.id,
                       狀態: order.status
                     });
                                          // 🔧 修復：使用 document_number 作為工單ID，這是後端 Purchase_Orders_Overview API 的主鍵
                    onWorkOrderClick(order.document_number || order.document_Number || order.id);
                   }}
                   style={{ cursor: 'pointer' }}
                   className="workorder-row-clickable"
                 >
                   <td title={`工單編號: ${order.document_number || order.document_Number}`}>
                     <code className="workorder-code">{order.document_number || order.document_Number}</code>
                   </td>
                   <td className="product-name" title={order.product_name}>{order.product_name}</td>
                                     <td style={{textAlign: 'center', fontWeight: '600', color: 'var(--text-primary)'}} title={`目標數量: ${order.batch_quantity}`}>
                     {order.batch_quantity}
                   </td>
                   <td style={{textAlign: 'center', fontWeight: '600', color: 'var(--success-color)'}} title={`完成數量: ${order.produced_quantity}`}>
                     <span className="produced-quantity-text">{order.produced_quantity}</span>
                   </td>
                   <td title={`狀態: ${order.status}`}>
                     <span className={getStatusBadgeClass(order.status)}>
                       {order.status}
                     </span>
                   </td>
                   <td style={{fontSize: '13px'}} title={(() => {
                     const startTime = order.start_time || order.start_Time || order.Start_Time;
                     if (!startTime || startTime === 'Invalid Date' || startTime === '0001-01-01T00:00:00' || startTime === 'N/A') {
                       return '開始時間: N/A';
                     }
                     try {
                       const date = new Date(startTime);
                       if (isNaN(date.getTime())) return '開始時間: N/A';
                       return `開始時間: ${date.toLocaleString('zh-TW')}`;
                     } catch {
                       return '開始時間: N/A';
                     }
                   })()}>
                     {(() => {
                       const startTime = order.start_time || order.start_Time || order.Start_Time;
                       if (!startTime || startTime === 'Invalid Date' || startTime === '0001-01-01T00:00:00' || startTime === 'N/A') {
                         return 'N/A';
                       }
                       try {
                         const date = new Date(startTime);
                         if (isNaN(date.getTime())) {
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
                         console.warn('時間格式錯誤:', order.start_time, error);
                         return 'N/A';
                       }
                     })()}
                   </td>
                   <td style={{textAlign: 'center'}} title={`達成率: ${order.progress}%`}>
                     <div className="achievement-rate">
                       <span className="achievement-rate-text" style={{
                         fontSize: '16px'
                       }}>
                         {order.progress}%
                       </span>
                     </div>
                   </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default WorkOrderList;
