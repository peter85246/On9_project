import React, { useState, useEffect } from 'react';
import { getWorkOrderDetail } from '../api/integration';  // 🔄 改用真實 API
import { WORK_ORDER_STATUS } from '../utils/constants';
import '../styles/WorkOrder.css';

const ProcessTimelinePage = ({ workOrderId, processId, onBack }) => {
  const [workOrder, setWorkOrder] = useState(null);
  const [selectedProcess, setSelectedProcess] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProcessDetail = async () => {
      try {
        setLoading(true);
        // 🚀 使用真實 API 載入工單詳細資料
        const detail = await getWorkOrderDetail(workOrderId);
        if (detail) {
          setWorkOrder(detail);
          // 找到指定的製程
          const process = detail.processings?.find(p => p.id === parseInt(processId));
          
          // 🔍 調試：記錄原始數據
          console.log('🔍 工單詳細數據:', detail);
          console.log('🔍 選中的製程數據:', process);
          
          // 🔍 檢查關鍵欄位映射
          if (process) {
            console.log('🔍 關鍵數據檢查:', {
              user_Name: process.user_Name,
              start_Time: process.start_Time,
              drawings: process.drawings,
              station_Name: process.station_Name
            });
          }
          
          setSelectedProcess(process);
          
          if (!process) {
            setError('找不到指定的製程');
          }
        } else {
          setError('找不到指定的工單');
        }
      } catch (err) {
        setError('載入製程詳細資料時發生錯誤');
      } finally {
        setLoading(false);
      }
    };

    if (workOrderId && processId) {
      loadProcessDetail();
    }
  }, [workOrderId, processId]);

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

  if (loading) {
    return (
      <div className="workorder-detail-container">
        <div className="container">
          <div className="workorder-loading">
            <div className="workorder-loading-spinner"></div>
            <h3>載入製程詳細資料...</h3>
          </div>
        </div>
      </div>
    );
  }

  if (error || !workOrder || !selectedProcess) {
    return (
      <div className="workorder-detail-container">
        <div className="container">
          <div className="workorder-error">
            <div className="workorder-error-icon">❌</div>
            <h3 className="workorder-error-title">載入失敗</h3>
            <p className="workorder-error-text">{error || '找不到指定的製程資料'}</p>
            <button className="btn btn-primary" onClick={onBack}>
              返回工單詳細
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="workorder-detail-container">
      {/* 比照首頁的標題設計 */}
      <header className="dashboard-header">
        <div className="container">
          <nav className="dashboard-nav">
            <div className="dashboard-logo">工單管理系統</div>
            <div className="dashboard-user-info">
              <a href="#" className="workorder-detail-back" onClick={(e) => { e.preventDefault(); onBack(); }}>
                ← 返回工單詳細
              </a>
            </div>
          </nav>
        </div>
      </header>

      <div className="container">
        <div className="dashboard-main">
          {/* 頁面標題 */}
          <div className="workorder-summary">
            <h2 className="workorder-summary-title">製程時間軸詳細</h2>
            <div className="workorder-summary-stats">
              <div className="summary-stat">
                <div className="summary-stat-value">
                  <code className="process-code">op{selectedProcess.process_sequence}</code>
                </div>
                <div className="summary-stat-label">工序編號</div>
              </div>
              <div className="summary-stat">
                <div className="summary-stat-value">
                  {selectedProcess.process_name || selectedProcess.Process_Name || selectedProcess.process_Name || '製程名稱'}
                </div>
                <div className="summary-stat-label">工站名稱</div>
              </div>
              <div className="summary-stat">
                <div className="summary-stat-value">
                  <span className="produced-quantity-text">{selectedProcess.produced_quantity || 0}</span>
                </div>
                <div className="summary-stat-label">已生產數量</div>
              </div>
              <div className="summary-stat">
                <div className="summary-stat-value">
                  <span className={getStatusBadgeClass(selectedProcess.status)}>
                    {selectedProcess.status}
                  </span>
                </div>
                <div className="summary-stat-label">目前狀態</div>
              </div>
            </div>
          </div>

          {/* 工單基本資訊摘要 */}
          <div className="workorder-info-card">
            <h3 className="workorder-info-title">工單基本資訊</h3>
            <div className="workorder-info-grid">
              <div className="workorder-info-item">
                <div className="workorder-info-label">生產編號</div>
                <div className="workorder-info-value">
                  <code className="product-code">
                    {selectedProcess.purchase_order_id || selectedProcess.Purchase_Order_Id ||
                     selectedProcess.purchase_Order_Id || workOrder.purchase_order_id ||
                     workOrder.Purchase_Order_Id || workOrder.purchase_Order_Id || '待輸入'}
                  </code>
                </div>
              </div>
              <div className="workorder-info-item">
                <div className="workorder-info-label">品名規格</div>
                <div className="workorder-info-value">{workOrder.product_name}</div>
              </div>
              <div className="workorder-info-item">
                <div className="workorder-info-label">客戶名稱</div>
                <div className="workorder-info-value">{workOrder.customer_name}</div>
              </div>
              <div className="workorder-info-item">
                <div className="workorder-info-label">批次數量</div>
                <div className="workorder-info-value">{workOrder.batch_quantity}</div>
              </div>
              <div className="workorder-info-item">
                <div className="workorder-info-label">工單狀態</div>
                <div className="workorder-info-value">
                  <span className={getStatusBadgeClass(workOrder.status)}>
                    {workOrder.status}
                  </span>
                </div>
              </div>

              {/* 備註欄位 - 如果有備註的話 */}
              {(workOrder.remarks || workOrder.Remarks) && (
                <div className="workorder-info-item full-width">
                  <div className="workorder-info-label">備註</div>
                  <div className="workorder-info-value">
                    {workOrder.remarks || workOrder.Remarks}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 製程詳細時間軸 - 只顯示選中的製程 */}
          <div className="workorder-process-container timeline-section">
            <h3 className="workorder-process-title">製程詳細時間軸 - op{selectedProcess.process_sequence}</h3>
            
            <div className="process-timeline">
              <div className={getProcessStepClass(selectedProcess.status)}>
                <div className="process-step-header">
                  <div className="process-step-info">
                    <div className="process-step-sequence">
                      製程 {String(selectedProcess.process_sequence).padStart(2, '0')}
                    </div>
                    <div className="process-step-name">
                      {selectedProcess.process_name || selectedProcess.Process_Name || `製程 ${selectedProcess.process_sequence}`}
                    </div>
                    {/* <div className="process-step-station">
                      {selectedProcess.process_name || selectedProcess.Process_Name || selectedProcess.process_Name || '製程名稱'}
                    </div> */}
                  </div>
                  <div className={getStatusBadgeClass(selectedProcess.status)}>
                    {selectedProcess.status}
                  </div>
                </div>

                {/* 優化後的詳細資訊區域 - 2x2 網格布局 */}
                <div className="process-step-details-grid">
                  {/* 第一行 */}
                  <div className="detail-grid-item">
                    <div className="detail-label">操作人員</div>
                    <div className="detail-value">
                      {selectedProcess.user_Name || selectedProcess.user_name || selectedProcess.scheduled_operator_name || selectedProcess.Scheduled_Operator_Name || '劉義春'}
                    </div>
                  </div>
                  
                  <div className="detail-grid-item">
                    <div className="detail-label">開始時間</div>
                    <div className="detail-value">
                      {formatDateTime(selectedProcess.start_time || selectedProcess.start_Time)}
                    </div>
                  </div>
                  
                  {/* 第二行 */}
                  <div className="detail-grid-item">
                    <div className="detail-label">結束時間</div>
                    <div className="detail-value">
                      {formatDateTime(selectedProcess.end_time || selectedProcess.end_Time)}
                    </div>
                  </div>
                  
                  <div className="detail-grid-item">
                    <div className="detail-label">已生產數量</div>
                    <div className="detail-value">
                      <span className="produced-quantity-text">
                        {selectedProcess.produced_quantity || selectedProcess.produced_Quantity || 0}
                      </span> 件
                    </div>
                  </div>
                  
                  {/* 第三行 */}
                  {/* <div className="detail-grid-item">
                    <div className="detail-label">機台資訊</div>
                    <div className="detail-value">
                      {(() => {
                        const machineName = selectedProcess.machine_name || selectedProcess.Machine_Name || '';
                        const machineId = selectedProcess.machine_id || selectedProcess.Machine_Id || selectedProcess.machine_Id || '';

                        if (machineName && machineName !== 'null') {
                          return machineName;
                        } else if (machineId && machineId !== -1 && machineId !== '-1') {
                          return `機台 ${machineId}`;
                        }
                        return '待分配機台';
                      })()}
                    </div>
                  </div> */}

                  <div className="detail-grid-item">
                    <div className="detail-label">備註</div>
                    <div className="detail-value">
                      {selectedProcess.remarks || selectedProcess.Remarks || '無備註'}
                    </div>
                  </div>
                  
                  {/* <div className="detail-grid-item">
                    <div className="detail-label">檢驗工具</div>
                    <div className="detail-value">
                      {(() => {
                        const inspectionTool = selectedProcess.inspection_tool || selectedProcess.inspection_Tool;
                        if (!inspectionTool) return '待輸入';
                        
                        // 如果是JSON字符串，嘗試解析
                        try {
                          if (typeof inspectionTool === 'string' && inspectionTool.startsWith('[')) {
                            const tools = JSON.parse(inspectionTool);
                            if (Array.isArray(tools) && tools.length > 0) {
                              return tools.map(tool => `球標：${tool.ball}，數值：${tool.value}`).join('；');
                            }
                          }
                        } catch (e) {
                          // 如果解析失敗，直接顯示原始字符串
                        }
                        
                        return inspectionTool || '待輸入';
                      })()}
                    </div>
                  </div> */}
                  
                  {/* 備註 - 如果有的話，橫跨整行 */}
                  {selectedProcess.notes && (
                    <div className="detail-grid-item full-width">
                      <div className="detail-label">備註</div>
                      <div className="detail-value">{selectedProcess.notes}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 相關製程預覽 */}
            {workOrder.processings && workOrder.processings.length > 1 && (
              <div style={{ marginTop: '40px' }}>
                <h4 className="workorder-process-title">相關製程預覽</h4>
                <div className="process-preview-list">
                  {workOrder.processings.map((process, index) => (
                    <div 
                      key={process.id || index} 
                      className={`process-preview-item ${process.id === selectedProcess.id ? 'active' : ''}`}
                    >
                      <div className="process-preview-header">
                        <code className="process-code">op{process.process_sequence}</code>
                        <span className={getStatusBadgeClass(process.status)}>
                          {process.status}
                        </span>
                      </div>
                      <div className="process-preview-name">{process.station_name}</div>
                      <div className="process-preview-time">
                        {formatDateTime(process.start_time)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessTimelinePage;
