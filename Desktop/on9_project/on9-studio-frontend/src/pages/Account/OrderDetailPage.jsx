import React from 'react';
import { Card, Steps, Descriptions, Image, Button, Tag, Timeline, Divider } from 'antd';
import { ClockCircleOutlined, CheckCircleOutlined, ShoppingOutlined, TruckOutlined } from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import '../../styles/pages/OrderDetailPage.css';

const OrderDetailPage = () => {
  const { t } = useTranslation();
  const { orderId } = useParams();
  const navigate = useNavigate();

  // Mock 訂單數據
  const orderData = {
    id: orderId,
    date: '2025-01-15 14:30',
    status: 'shipped',
    statusText: '已出貨',
    paymentMethod: '信用卡',
    paymentStatus: 'paid',
    shippingMethod: '宅配',
    trackingNumber: '1234567890',
    subtotal: 2290,
    shipping: 0,
    total: 2290,
    recipient: {
      name: '王小明',
      phone: '0912-345-678',
      address: '台北市信義區信義路五段7號'
    },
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
    ],
    timeline: [
      { time: '2025-01-15 14:30', status: t('account.orderPlaced', '訂單成立'), icon: <ShoppingOutlined /> },
      { time: '2025-01-15 15:00', status: t('account.paymentConfirmed', '付款確認'), icon: <CheckCircleOutlined /> },
      { time: '2025-01-16 10:00', status: t('account.orderShipped', '商品已出貨'), icon: <TruckOutlined /> },
      { time: '', status: t('account.orderDelivered', '已送達'), icon: <CheckCircleOutlined />, pending: true }
    ]
  };

  const getStatusStep = (status) => {
    const statusMap = {
      pending: 0,
      processing: 1,
      shipped: 2,
      completed: 3
    };
    return statusMap[status] || 0;
  };

  const getStatusTag = (status) => {
    const statusConfig = {
      pending: { color: 'gold', text: t('account.pendingPayment', '待付款') },
      processing: { color: 'blue', text: t('account.pendingShipment', '待出貨') },
      shipped: { color: 'cyan', text: t('account.shipped', '已出貨') },
      completed: { color: 'green', text: t('account.completed', '已完成') }
    };
    const config = statusConfig[status] || statusConfig.pending;
    return <Tag color={config.color}>{config.text}</Tag>;
  };

  return (
    <div className="order-detail-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1 className="page-title">
              {t('account.orderDetail', '訂單詳情')}
            </h1>
            <p className="order-number">
              {t('account.orderNumber', '訂單編號')}: {orderData.id}
            </p>
          </div>
          <Button onClick={() => navigate('/account/orders')}>
            {t('common.back', '返回訂單列表')}
          </Button>
        </div>

        {/* 訂單狀態 Steps */}
        <Card className="status-card">
          <div className="status-header">
            <h2>{t('account.orderStatus', '訂單狀態')}</h2>
            {getStatusTag(orderData.status)}
          </div>
          <Steps
            current={getStatusStep(orderData.status)}
            items={[
              { title: t('account.orderPlaced', '訂單成立'), icon: <ShoppingOutlined /> },
              { title: t('account.pendingShipment', '待出貨'), icon: <ClockCircleOutlined /> },
              { title: t('account.shipped', '已出貨'), icon: <TruckOutlined /> },
              { title: t('account.completed', '已完成'), icon: <CheckCircleOutlined /> }
            ]}
          />
        </Card>

        {/* 訂單時間軸 */}
        <Card className="timeline-card" title={t('account.orderHistory', '訂單歷程')}>
          <Timeline
            items={orderData.timeline.map(item => ({
              color: item.pending ? 'gray' : 'green',
              dot: item.icon,
              children: (
                <div>
                  <p className="timeline-status">{item.status}</p>
                  {item.time && <p className="timeline-time">{item.time}</p>}
                </div>
              )
            }))}
          />
          {orderData.trackingNumber && (
            <div className="tracking-info">
              <p><strong>{t('account.trackingNumber', '追蹤編號')}:</strong> {orderData.trackingNumber}</p>
            </div>
          )}
        </Card>

        {/* 商品資訊 */}
        <Card className="items-card" title={t('account.orderItems', '訂單商品')}>
          {orderData.items.map(item => (
            <div key={item.id} className="order-item">
              <Image
                src={item.image}
                alt={item.name}
                width={100}
                height={100}
                preview={false}
                className="item-image"
              />
              <div className="item-info">
                <h3>{item.name}</h3>
                <p className="item-specs">
                  {t('common.size', '尺寸')}: {item.size} | {t('common.color', '顏色')}: {item.color}
                </p>
                <p className="item-price">NT$ {item.price.toLocaleString()}</p>
              </div>
              <div className="item-quantity">x{item.quantity}</div>
              <div className="item-total">
                NT$ {(item.price * item.quantity).toLocaleString()}
              </div>
            </div>
          ))}

          <Divider />

          <div className="order-summary">
            <div className="summary-row">
              <span>{t('cart.subtotal', '小計')}</span>
              <span>NT$ {orderData.subtotal.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>{t('cart.shipping', '運費')}</span>
              <span>NT$ {orderData.shipping.toLocaleString()}</span>
            </div>
            <div className="summary-row total">
              <span>{t('common.total', '總計')}</span>
              <span className="total-amount">NT$ {orderData.total.toLocaleString()}</span>
            </div>
          </div>
        </Card>

        {/* 收件資訊 */}
        <Card className="info-card" title={t('account.shippingInfo', '配送資訊')}>
          <Descriptions column={1}>
            <Descriptions.Item label={t('account.recipient', '收件人')}>
              {orderData.recipient.name}
            </Descriptions.Item>
            <Descriptions.Item label={t('account.phone', '聯絡電話')}>
              {orderData.recipient.phone}
            </Descriptions.Item>
            <Descriptions.Item label={t('account.address', '配送地址')}>
              {orderData.recipient.address}
            </Descriptions.Item>
            <Descriptions.Item label={t('account.shippingMethod', '配送方式')}>
              {orderData.shippingMethod}
            </Descriptions.Item>
          </Descriptions>
        </Card>

        {/* 付款資訊 */}
        <Card className="info-card" title={t('account.paymentInfo', '付款資訊')}>
          <Descriptions column={1}>
            <Descriptions.Item label={t('account.paymentMethod', '付款方式')}>
              {orderData.paymentMethod}
            </Descriptions.Item>
            <Descriptions.Item label={t('account.paymentStatus', '付款狀態')}>
              <Tag color="green">{t('account.paid', '已付款')}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label={t('account.orderDate', '訂單日期')}>
              {orderData.date}
            </Descriptions.Item>
          </Descriptions>
        </Card>

        {/* 操作按鈕 */}
        <div className="action-buttons">
          {orderData.status === 'completed' && (
            <Button type="primary" size="large">
              {t('account.buyAgain', '再次購買')}
            </Button>
          )}
          <Button size="large" onClick={() => navigate('/contact')}>
            {t('account.contactSupport', '聯絡客服')}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
