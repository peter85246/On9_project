import React, { useState } from 'react';
import { Card, Empty, Tabs, Tag, Button, Image, Row, Col } from 'antd';
import { ClockCircleOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/pages/OrdersPage.css';

const { TabPane } = Tabs;

const OrdersPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('all');

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  // Mock orders data
  const mockOrders = [
    {
      id: 'ORD20250115001',
      date: '2025-01-15',
      status: 'completed',
      total: 2290,
      items: [
        {
          id: 3,
          name: '針織連身裙',
          image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
          price: 2290,
          quantity: 1,
          size: 'M',
          color: '黑色'
        }
      ]
    },
    {
      id: 'ORD20250110002',
      date: '2025-01-10',
      status: 'shipped',
      total: 2380,
      items: [
        {
          id: 1,
          name: '簡約純棉T恤',
          image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
          price: 890,
          quantity: 1,
          size: 'L',
          color: '白色'
        },
        {
          id: 2,
          name: '高腰寬褲',
          image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400',
          price: 1490,
          quantity: 1,
          size: 'M',
          color: '黑色'
        }
      ]
    }
  ];

  const getStatusTag = (status) => {
    const statusConfig = {
      pending: { color: 'gold', icon: <ClockCircleOutlined />, text: t('account.pendingPayment', '待付款') },
      processing: { color: 'blue', icon: <ClockCircleOutlined />, text: t('account.pendingShipment', '待出貨') },
      shipped: { color: 'cyan', icon: <CheckCircleOutlined />, text: t('account.shipped', '已出貨') },
      completed: { color: 'green', icon: <CheckCircleOutlined />, text: t('account.completed', '已完成') },
      cancelled: { color: 'red', icon: <CloseCircleOutlined />, text: t('account.cancelled', '已取消') }
    };

    const config = statusConfig[status] || statusConfig.pending;
    return (
      <Tag color={config.color} icon={config.icon}>
        {config.text}
      </Tag>
    );
  };

  const filteredOrders = activeTab === 'all'
    ? mockOrders
    : mockOrders.filter(order => order.status === activeTab);

  return (
    <div className="orders-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">{t('common.orders', '我的訂單')}</h1>
          <Button onClick={() => navigate('/account')}>
            {t('common.back', '返回會員中心')}
          </Button>
        </div>

        <Card className="orders-card">
          <Tabs activeKey={activeTab} onChange={setActiveTab}>
            <TabPane tab={t('account.allOrders', '全部訂單')} key="all" />
            <TabPane tab={t('account.pendingPayment', '待付款')} key="pending" />
            <TabPane tab={t('account.pendingShipment', '待出貨')} key="processing" />
            <TabPane tab={t('account.shipped', '已出貨')} key="shipped" />
            <TabPane tab={t('account.completed', '已完成')} key="completed" />
          </Tabs>

          <div className="orders-list">
            {filteredOrders.length === 0 ? (
              <Empty
                description={t('account.noOrders', '暫無訂單')}
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              />
            ) : (
              filteredOrders.map(order => (
                <Card key={order.id} className="order-item">
                  <div className="order-header">
                    <div>
                      <span className="order-number">{t('account.orderNumber', '訂單編號')}: {order.id}</span>
                      <span className="order-date">{order.date}</span>
                    </div>
                    {getStatusTag(order.status)}
                  </div>

                  <div className="order-items">
                    {order.items.map(item => (
                      <div key={item.id} className="order-item-detail">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={80}
                          height={80}
                          preview={false}
                          className="item-image"
                        />
                        <div className="item-info">
                          <h4>{item.name}</h4>
                          <p className="item-specs">
                            {t('common.size', '尺寸')}: {item.size} | {t('common.color', '顏色')}: {item.color}
                          </p>
                          <p className="item-price">NT$ {item.price.toLocaleString()}</p>
                        </div>
                        <div className="item-quantity">
                          x{item.quantity}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="order-footer">
                    <div className="order-total">
                      {t('common.total', '總計')}: <span className="total-amount">NT$ {order.total.toLocaleString()}</span>
                    </div>
                    <div className="order-actions">
                      <Button onClick={() => navigate(`/account/orders/${order.id}`)}>
                        {t('account.viewDetails', '查看詳情')}
                      </Button>
                      {order.status === 'completed' && (
                        <Button type="primary">
                          {t('account.buyAgain', '再次購買')}
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default OrdersPage;
