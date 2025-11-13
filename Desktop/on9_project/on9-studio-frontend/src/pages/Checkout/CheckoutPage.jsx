import React, { useState } from 'react';
import { Card, Form, Input, Radio, Button, Steps, message, Divider, Row, Col } from 'antd';
import { ShoppingOutlined, UserOutlined, CreditCardOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/pages/CheckoutPage.css';

const CheckoutPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [form] = Form.useForm();
  const [shippingMethod, setShippingMethod] = useState('home');
  const [paymentMethod, setPaymentMethod] = useState('credit');

  // 檢查是否登入
  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  // 檢查購物車是否為空
  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  const subtotal = getCartTotal();
  const shippingFee = subtotal >= 1000 || shippingMethod === 'store' ? 0 : 100;
  const total = subtotal + shippingFee;

  const handleSubmit = async (values) => {
    // TODO: 接入後端 API
    console.log('Order data:', {
      ...values,
      shippingMethod,
      paymentMethod,
      items: cartItems,
      total
    });

    // 模擬訂單提交
    setTimeout(() => {
      message.success(t('checkout.orderSuccess', '訂單已成立！'));
      clearCart();
      navigate('/account/orders');
    }, 1000);
  };

  const steps = [
    {
      title: t('checkout.shippingInfo', '配送資訊'),
      icon: <UserOutlined />
    },
    {
      title: t('checkout.paymentInfo', '付款方式'),
      icon: <CreditCardOutlined />
    },
    {
      title: t('checkout.confirmOrder', '確認訂單'),
      icon: <CheckCircleOutlined />
    }
  ];

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="page-title">
          <ShoppingOutlined /> {t('checkout.title', '結帳')}
        </h1>

        <Steps current={currentStep} items={steps} className="checkout-steps" />

        <Row gutter={[24, 24]}>
          <Col xs={24} lg={16}>
            <Card className="checkout-form-card">
              <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                initialValues={{
                  name: user?.name,
                  phone: user?.phone,
                  email: user?.email
                }}
              >
                {/* 配送資訊 */}
                <div className={currentStep === 0 ? 'step-content active' : 'step-content'}>
                  <h2>{t('checkout.shippingInfo', '配送資訊')}</h2>

                  <Form.Item
                    name="name"
                    label={t('auth.name', '姓名')}
                    rules={[{ required: true, message: t('auth.nameRequired', '請輸入姓名') }]}
                  >
                    <Input size="large" />
                  </Form.Item>

                  <Form.Item
                    name="phone"
                    label={t('auth.phone', '電話')}
                    rules={[
                      { required: true, message: t('auth.phoneRequired', '請輸入電話') },
                      { pattern: /^09\d{8}$/, message: t('auth.phoneInvalid', '請輸入有效的手機號碼') }
                    ]}
                  >
                    <Input size="large" placeholder="0912-345-678" />
                  </Form.Item>

                  <Form.Item
                    name="email"
                    label={t('auth.email', '電子郵件')}
                    rules={[
                      { required: true, message: t('auth.emailRequired', '請輸入電子郵件') },
                      { type: 'email', message: t('auth.emailInvalid', '請輸入有效的電子郵件') }
                    ]}
                  >
                    <Input size="large" />
                  </Form.Item>

                  <Form.Item label={t('checkout.shippingMethod', '配送方式')}>
                    <Radio.Group value={shippingMethod} onChange={(e) => setShippingMethod(e.target.value)} size="large">
                      <Radio value="home" className="shipping-radio">
                        <div className="radio-content">
                          <span className="radio-title">{t('checkout.homeDelivery', '宅配到府')}</span>
                          <span className="radio-desc">{t('checkout.homeDeliveryDesc', '3-5個工作天')}</span>
                          <span className="radio-price">{subtotal >= 1000 ? t('common.free', '免運費') : 'NT$ 100'}</span>
                        </div>
                      </Radio>
                      <Radio value="store" className="shipping-radio">
                        <div className="radio-content">
                          <span className="radio-title">{t('checkout.storePickup', '超商取貨')}</span>
                          <span className="radio-desc">{t('checkout.storePickupDesc', '2-4個工作天')}</span>
                          <span className="radio-price">{t('common.free', '免運費')}</span>
                        </div>
                      </Radio>
                    </Radio.Group>
                  </Form.Item>

                  {shippingMethod === 'home' && (
                    <>
                      <Form.Item
                        name="city"
                        label={t('checkout.city', '城市')}
                        rules={[{ required: true, message: t('checkout.cityRequired', '請選擇城市') }]}
                      >
                        <Input size="large" placeholder="台北市" />
                      </Form.Item>

                      <Form.Item
                        name="district"
                        label={t('checkout.district', '區域')}
                        rules={[{ required: true, message: t('checkout.districtRequired', '請選擇區域') }]}
                      >
                        <Input size="large" placeholder="信義區" />
                      </Form.Item>

                      <Form.Item
                        name="address"
                        label={t('checkout.address', '詳細地址')}
                        rules={[{ required: true, message: t('checkout.addressRequired', '請輸入地址') }]}
                      >
                        <Input.TextArea size="large" rows={3} placeholder="信義路五段7號" />
                      </Form.Item>
                    </>
                  )}

                  {shippingMethod === 'store' && (
                    <Form.Item
                      name="storeName"
                      label={t('checkout.selectStore', '選擇門市')}
                      rules={[{ required: true, message: t('checkout.storeRequired', '請選擇門市') }]}
                    >
                      <Input size="large" placeholder="7-11 信義門市" />
                    </Form.Item>
                  )}

                  <Button type="primary" size="large" block onClick={() => setCurrentStep(1)}>
                    {t('checkout.next', '下一步')}
                  </Button>
                </div>

                {/* 付款方式 */}
                <div className={currentStep === 1 ? 'step-content active' : 'step-content'}>
                  <h2>{t('checkout.paymentMethod', '付款方式')}</h2>

                  <Form.Item>
                    <Radio.Group value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} size="large">
                      <Radio value="credit" className="payment-radio">
                        <div className="radio-content">
                          <span className="radio-title">{t('checkout.creditCard', '信用卡')}</span>
                          <span className="radio-desc">{t('checkout.creditCardDesc', '支援 Visa、MasterCard、JCB')}</span>
                        </div>
                      </Radio>
                      <Radio value="atm" className="payment-radio">
                        <div className="radio-content">
                          <span className="radio-title">{t('checkout.atmTransfer', 'ATM轉帳')}</span>
                          <span className="radio-desc">{t('checkout.atmDesc', '3日內完成轉帳')}</span>
                        </div>
                      </Radio>
                      <Radio value="cod" className="payment-radio">
                        <div className="radio-content">
                          <span className="radio-title">{t('checkout.cashOnDelivery', '貨到付款')}</span>
                          <span className="radio-desc">{t('checkout.codDesc', '收到商品時付款')}</span>
                        </div>
                      </Radio>
                    </Radio.Group>
                  </Form.Item>

                  <div className="step-buttons">
                    <Button size="large" onClick={() => setCurrentStep(0)}>
                      {t('checkout.previous', '上一步')}
                    </Button>
                    <Button type="primary" size="large" onClick={() => setCurrentStep(2)}>
                      {t('checkout.next', '下一步')}
                    </Button>
                  </div>
                </div>

                {/* 確認訂單 */}
                <div className={currentStep === 2 ? 'step-content active' : 'step-content'}>
                  <h2>{t('checkout.confirmOrder', '確認訂單')}</h2>

                  <div className="order-review">
                    <p className="review-message">{t('checkout.reviewMessage', '請確認您的訂單資訊無誤後送出')}</p>
                  </div>

                  <div className="step-buttons">
                    <Button size="large" onClick={() => setCurrentStep(1)}>
                      {t('checkout.previous', '上一步')}
                    </Button>
                    <Button type="primary" size="large" htmlType="submit">
                      {t('checkout.submitOrder', '送出訂單')}
                    </Button>
                  </div>
                </div>
              </Form>
            </Card>
          </Col>

          {/* 訂單摘要 */}
          <Col xs={24} lg={8}>
            <Card className="order-summary-card" title={t('checkout.orderSummary', '訂單摘要')}>
              <div className="summary-items">
                {cartItems.map((item, index) => (
                  <div key={index} className="summary-item">
                    <img src={item.image} alt={item.name} />
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      <p>{item.size} / {item.color}</p>
                      <p>x{item.quantity}</p>
                    </div>
                    <span className="item-price">NT$ {(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <Divider />

              <div className="summary-totals">
                <div className="summary-row">
                  <span>{t('cart.subtotal', '小計')}</span>
                  <span>NT$ {subtotal.toLocaleString()}</span>
                </div>
                <div className="summary-row">
                  <span>{t('cart.shipping', '運費')}</span>
                  <span>{shippingFee === 0 ? t('common.free', '免運費') : `NT$ ${shippingFee}`}</span>
                </div>
                <Divider />
                <div className="summary-row total">
                  <span>{t('common.total', '總計')}</span>
                  <span className="total-amount">NT$ {total.toLocaleString()}</span>
                </div>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default CheckoutPage;
