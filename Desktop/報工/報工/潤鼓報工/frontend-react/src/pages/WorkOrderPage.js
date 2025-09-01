import React, { useState, useEffect } from 'react';
import { getWorkOrderDetail } from '../api/integration';  // 🔄 改用真實 API
import { WORK_ORDER_STATUS } from '../utils/constants';
import '../styles/WorkOrder.css';

const WorkOrderPage = ({ workOrderId, onBack, onProcessClick }) => {
  const [workOrder, setWorkOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadWorkOrderDetail = async () => {
      try {
        setLoading(true);
        setError(null); // 重置錯誤狀態

        console.log('🔍 載入工單詳細資料:', workOrderId);

        // 🚀 使用真實 API 載入工單詳細資料
        const detail = await getWorkOrderDetail(workOrderId);
        if (detail) {
          setWorkOrder(detail);

          console.log('✅ 工單詳細資料載入成功:', {
            工單編號: detail.document_number || detail.produce_code,
            產品名稱: detail.product_name,
            狀態: detail.status,
            製程數量: detail.processings?.length || 0,
            製程詳細: detail.processings?.slice(0, 2) // 顯示前2個製程的詳細信息
          });



          // 檢查是否為簡化的工單詳細信息
          if (detail.isSimplified || detail.isPlaceholder) {
            setError(detail.errorMessage || '工單資料不完整，但已載入可用資訊');
          }
        } else {
          setError('找不到指定的工單，請確認工單編號是否正確');
        }
      } catch (err) {
        const errorMessage = `載入工單詳細資料時發生錯誤: ${err.message || '未知錯誤'}`;
        setError(errorMessage);
        console.error('❌ 載入工單詳細失敗:', {
          工單ID: workOrderId,
          錯誤: err.message,
          完整錯誤: err
        });
      } finally {
        setLoading(false);
      }
    };

    if (workOrderId) {
      loadWorkOrderDetail();
    } else {
      setError('未提供工單ID');
      setLoading(false);
    }
  }, [workOrderId]);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case WORK_ORDER_STATUS.PENDING:
        return 'process-step-status status-pending';
      case WORK_ORDER_STATUS.IN_PROGRESS:
        return 'process-step-status status-in-progress';
      case WORK_ORDER_STATUS.COMPLETED:
        return 'process-step-status status-completed';
      default:
        return 'process-step-status';
    }
  };

  const getProcessStepClass = (status) => {
    switch (status) {
      case WORK_ORDER_STATUS.COMPLETED:
        return 'process-step completed';
      case WORK_ORDER_STATUS.IN_PROGRESS:
        return 'process-step in-progress';
      default:
        return 'process-step pending';
    }
  };

  const formatDateTime = (dateString) => {
    if (!dateString || dateString === 'N/A' || dateString === '待輸入') return 'N/A';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'N/A';
      // 檢查是否為無效日期格式
      if (dateString.includes('0001-01-01') || date.getFullYear() < 2020) {
        return 'N/A';
      }
      return date.toLocaleString('zh-TW');
    } catch (error) {
      return 'N/A';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString || dateString === 'N/A' || dateString === '待輸入') return 'N/A';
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

  const calculateOverallProgress = () => {
    if (!workOrder || !workOrder.processings || workOrder.processings.length === 0) return 0;
    
    const completedCount = workOrder.processings.filter(p => p.status === WORK_ORDER_STATUS.COMPLETED).length;
    return Math.round((completedCount / workOrder.processings.length) * 100);
  };

  if (loading) {
    return (
      <div className="workorder-detail-container">
        <div className="container">
          <div className="workorder-loading">
            <div className="workorder-loading-spinner"></div>
            <h3>載入工單詳細資料...</h3>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="workorder-detail-container">
        <div className="container">
          <div className="workorder-error">
            <div className="workorder-error-icon">❌</div>
            <h3 className="workorder-error-title">載入失敗</h3>
            <p className="workorder-error-text">{error}</p>
            <button className="btn btn-primary" onClick={onBack}>
              返回列表
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!workOrder) {
    return (
      <div className="workorder-detail-container">
        <div className="container">
          <div className="workorder-error">
            <div className="workorder-error-icon">📋</div>
            <h3 className="workorder-error-title">工單不存在</h3>
            <p className="workorder-error-text">找不到指定的工單資料</p>
            <button className="btn btn-primary" onClick={onBack}>
              返回列表
            </button>
          </div>
        </div>
      </div>
    );
  }

  const overallProgress = calculateOverallProgress();

  return (
    <div className="workorder-detail-container">
      {/* 比照首頁的標題設計 */}
      <header className="dashboard-header">
        <div className="container">
          <nav className="dashboard-nav">
            <div className="dashboard-logo">工單管理系統</div>
            <div className="dashboard-user-info">
              <a href="#" className="workorder-detail-back" onClick={(e) => { e.preventDefault(); onBack(); }}>
                ← 返回列表
              </a>
            </div>
          </nav>
        </div>
      </header>

      <div className="container">
        <div className="dashboard-main">{/* 頁面標題 */}

        {/* 進度統計 */}
        <div className="workorder-summary">
          <h2 className="workorder-summary-title">工單進度總覽</h2>
          <div className="workorder-summary-stats">
            <div className="summary-stat">
              <div className="summary-stat-value">{overallProgress}%</div>
              <div className="summary-stat-label">總進度</div>
            </div>
            <div className="summary-stat">
              <div className="summary-stat-value">{workOrder.batch_quantity || workOrder.quantity || workOrder.Quantity || 0}</div>
              <div className="summary-stat-label">目標數量</div>
            </div>
            <div className="summary-stat">
              <div className="summary-stat-value">
                <span className="produced-quantity-text">{workOrder.produced_quantity}</span>
              </div>
              <div className="summary-stat-label">已生產數量</div>
            </div>
            <div className="summary-stat">
              <div className="summary-stat-value">{workOrder.processings?.length || 0}</div>
              <div className="summary-stat-label">製程工站</div>
            </div>
          </div>
        </div>

        <div className="workorder-detail-content">
          {/* 基本資訊 */}
          <div className="workorder-info-card">
            <h3 className="workorder-info-title">訂單基本資訊</h3>
            <div className="workorder-info-grid">
              <div className="workorder-info-item">
                <div className="workorder-info-label">客戶名稱</div>
                <div className="workorder-info-value">{workOrder.customer_name || workOrder.Customer_Name || '客戶名稱'}</div>
              </div>
              <div className="workorder-info-item">
                <div className="workorder-info-label">訂購日期</div>
                <div className="workorder-info-value">{formatDate(workOrder.order_date || workOrder.Order_Date || workOrder.order_Date)}</div>
              </div>
              <div className="workorder-info-item">
                <div className="workorder-info-label">交貨日期</div>
                <div className="workorder-info-value">{formatDate(workOrder.delivery_date || workOrder.Delivery_Date)}</div>
              </div>
              <div className="workorder-info-item">
                <div className="workorder-info-label">工單狀態</div>
                <div className="workorder-info-value">
                  <span className={getStatusBadgeClass(workOrder.status || workOrder.Status)}>
                    {workOrder.status || workOrder.Status || '已完成'}
                  </span>
                </div>
              </div>

              
              <div className="workorder-info-item">
                <div className="workorder-info-label">客戶編號</div>
                <div className="workorder-info-value">{workOrder.customer_number || workOrder.Customer_Number || '未設定'}</div>
              </div>
              <div className="workorder-info-item">
                <div className="workorder-info-label">客戶代碼</div>
                <div className="workorder-info-value">{workOrder.customer_code || workOrder.Customer_Code || '未設定'}</div>
              </div>
            </div>
          </div>

          {/* 產品資訊 */}
          <div className="workorder-info-card">
            <h3 className="workorder-info-title">產品資訊</h3>
            <div className="workorder-info-grid">
              <div className="workorder-info-item">
                <div className="workorder-info-label">生產編號</div>
                <div className="workorder-info-value">
                  <code className="product-code">{workOrder.purchase_order_id || workOrder.Purchase_Order_Id || workOrder.purchase_Order_Id || 'CNC001'}</code>
                </div>
              </div>
              <div className="workorder-info-item">
                <div className="workorder-info-label">產品編號</div>
                <div className="workorder-info-value">
                  <code className="product-code">{workOrder.product_code || workOrder.Product_Code || '產品名稱'}</code>
                </div>
              </div>
              <div className="workorder-info-item" style={{ gridColumn: '1 / -1' }}>
                <div className="workorder-info-label">品名規格</div>
                <div className="workorder-info-value large">{workOrder.product_name || workOrder.Product_Name || '品名規格'}</div>
              </div>


              {/* <div className="workorder-info-item">
                <div className="workorder-info-label">數量</div>
                <div className="workorder-info-value">{workOrder.quantity || workOrder.Quantity || workOrder.batch_quantity || workOrder.Batch_Quantity || 1}</div>
              </div> */}

              {/* <div className="workorder-info-item" style={{ gridColumn: '1 / -1' }}>
                <div className="workorder-info-label">備註</div>
                <div className="workorder-info-value">
                  {workOrder.remarks || workOrder.Remarks || workOrder.notes || '無備註'}
                </div>
              </div> */}
            </div>
          </div>
        </div>

        {/* 工序列表 (對應PPT第二張圖) */}
        <div className="workorder-process-container">
          <div className="workorder-process-header">
            <h3 className="workorder-process-title">工序詳細 - {workOrder.document_number}</h3>
            <span className="process-click-hint-inline">💡 點擊工序列查看詳細時間軸</span>
          </div>
          
          {workOrder.processings && workOrder.processings.length > 0 ? (
            <div className="process-table-container" style={{marginBottom: '10px'}}>
              {/* <div style={{marginBottom: '10px', fontSize: '12px', color: '#666'}}>
                📊 找到 {workOrder.processings.length} 個工序
              </div> */}
              <table className="process-table">
                <thead>
                  <tr>
                    <th>工序</th>
                    <th>目標數量</th>
                    <th>完成數量</th>
                    <th>狀態</th>
                    <th>開始生產時間</th>
                    <th>達成率</th>
                  </tr>
                </thead>
                <tbody>
                  {workOrder.processings.map((process, index) => {
                    const producedQty = process.produced_quantity || process.Produced_Quantity || 1;
                    const batchQty = workOrder.batch_quantity || workOrder.Batch_Quantity || 1;
                    const achievementRate = producedQty > 0 && batchQty > 0
                      ? Math.round((producedQty / batchQty) * 100)
                      : 100;
                    
                    return (
                      <tr 
                        key={process.id || index}
                        onClick={() => onProcessClick && onProcessClick(workOrderId, process.id)}
                        style={{ cursor: 'pointer' }}
                        className="process-row-clickable"
                      >
                        <td>
                          <code className="process-code">op{process.process_sequence || process.Process_Sequence || (index + 111)}</code>
                        </td>
                        <td style={{textAlign: 'center', fontWeight: '600'}}>
                          {workOrder.batch_quantity || workOrder.Batch_Quantity || 1}
                        </td>
                        <td style={{textAlign: 'center', fontWeight: '600'}}>
                          <span className="produced-quantity-text">{process.produced_quantity || process.Produced_Quantity || 1}</span>
                        </td>
                        <td>
                          <span className={getStatusBadgeClass(process.status || process.Status)}>
                            {process.status || process.Status || '已完成'}
                          </span>
                        </td>
                        <td style={{fontSize: '13px'}}>
                          {(() => {
                            const startTime = process.start_time || process.Start_Time;
                            if (!startTime) return 'N/A';
                            try {
                              const date = new Date(startTime);
                              if (isNaN(date.getTime())) return 'N/A';
                              // 檢查是否為無效日期格式
                              if (startTime.includes && startTime.includes('0001-01-01') || date.getFullYear() < 2020) {
                                return 'N/A';
                              }
                              return date.toLocaleString('zh-TW', {
                                year: 'numeric',
                                month: '2-digit',
                                day: '2-digit',
                                hour: '2-digit',
                                minute: '2-digit',
                                second: '2-digit',
                                hour12: false
                              });
                            } catch (error) {
                              return 'N/A';
                            }
                          })()}
                        </td>
                        <td style={{textAlign: 'center'}}>
                          <span className="process-achievement-rate achievement-rate-text" style={{
                            fontSize: '16px'
                          }}>
                            {achievementRate}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">🔧</div>
              <h3 className="empty-state-title">暫無工序資料</h3>
              <p className="empty-state-text">
                此工單尚未設定工序流程
                {workOrder && (
                  <div style={{fontSize: '12px', marginTop: '10px', color: '#666'}}>
                    🔍 調試信息：工單ID = {workOrderId}, 製程數組長度 = {workOrder.processings?.length || 0}
                  </div>
                )}
              </p>
            </div>
          )}
        </div>
        </div>
      </div>
    </div>
  );
};

export default WorkOrderPage;
