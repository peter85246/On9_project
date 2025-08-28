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
        
        // 🔧 去重邏輯：基於 produce_code 去重
        const uniqueOrders = [];
        const seenProduceCodes = new Set();
        
        orders.forEach(order => {
          const key = order.produce_code || order.id;
          if (!seenProduceCodes.has(key)) {
            seenProduceCodes.add(key);
            uniqueOrders.push(order);
          }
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

    // 狀態篩選 (🔧 加強篩選精確度)
    if (activeFilter !== '全部') {
      filtered = filtered.filter(order => {
        // 確保狀態值完全匹配，去除可能的空白字符
        const orderStatus = (order.status || '').trim();
        const filterStatus = (activeFilter || '').trim();
        const matches = orderStatus === filterStatus;
        
        return matches;
      });
      
      // 顯示篩選結果（關鍵操作）
      if (process.env.NODE_ENV === 'development') {
        console.log(`🔍 [篩選結果] "${activeFilter}": ${filtered.length} 個工單`);
        if (activeFilter !== '全部' && filtered.length > 0 && filtered.length <= 5) {
          console.log('📄 [篩選通過的工單]:');
          filtered.forEach((order, index) => {
            console.log(`   ${index + 1}. ${order.produce_code} - ${order.product_name} (${order.status})`);
          });
        }
      }
    }

    // 搜尋篩選 - 支援多欄位搜尋
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(order =>
        (order.purchase_order_id && order.purchase_order_id.toLowerCase().includes(searchLower)) ||
        (order.produce_code && order.produce_code.toLowerCase().includes(searchLower)) ||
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
        // 使用開始生產時間進行篩選，如果沒有則使用訂單日期
        const orderDate = order.start_time || order.order_date;
        if (!orderDate) return false;
        
        const orderDateTime = new Date(orderDate);
        const start = startDate ? new Date(startDate) : null;
        const end = endDate ? new Date(endDate) : null;
        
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
      return (a.produce_code || '').localeCompare(b.produce_code || '');
    });

    setFilteredOrders(filtered);
  }, [workOrders, activeFilter, searchTerm, startDate, endDate]);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case WORK_ORDER_STATUS.PENDING:
        return 'status-badge status-pending';
      case WORK_ORDER_STATUS.IN_PROGRESS:
        return 'status-badge status-in-progress';
      case WORK_ORDER_STATUS.COMPLETED:
        return 'status-badge status-completed';
      default:
        return 'status-badge';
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

  const filters = ['全部', WORK_ORDER_STATUS.PENDING, WORK_ORDER_STATUS.IN_PROGRESS, WORK_ORDER_STATUS.COMPLETED];
  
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
          
                     {filters.map(filter => (
             <button
               key={filter}
               className={`filter-button ${activeFilter === filter ? 'active' : ''}`}
               onClick={() => {
                 logger.userAction('篩選工單', { 篩選器: filter });
                 setActiveFilter(filter);
               }}
             >
               {filter}
             </button>
           ))}
        </div>
      </div>

      <div className="workorder-table-container">
        {filteredOrders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3 className="empty-state-title">沒有找到工單</h3>
            <p className="empty-state-text">嘗試調整搜尋條件或篩選器</p>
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
                   key={`${order.id}-${order.document_number || order.document_Number}-${order.purchase_order_id}`}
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
                   <td title={order.document_number || order.document_Number || order.produce_code}>
                     <code className="workorder-code">{order.document_number || order.document_Number || order.produce_code}</code>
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
