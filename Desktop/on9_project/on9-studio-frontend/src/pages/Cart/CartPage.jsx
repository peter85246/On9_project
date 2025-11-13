import React from 'react';
import { Row, Col, Button, InputNumber, Empty, Divider, Card, message } from 'antd';
import { DeleteOutlined, ShoppingOutlined, RightOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../../contexts/CartContext';
import '../../styles/pages/CartPage.css';

const CartPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

  const handleQuantityChange = (item, newQuantity) => {
    if (newQuantity > 0) {
      updateQuantity(item.id, item.selectedSize, item.selectedColor, newQuantity);
    }
  };

  const handleRemove = (item) => {
    removeFromCart(item.id, item.selectedSize, item.selectedColor);
    message.success(t('cart.removed', '商品已移除'));
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      message.warning(t('cart.empty'));
      return;
    }
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={t('cart.empty')}
            >
              <Button
                type="primary"
                size="large"
                icon={<ShoppingOutlined />}
                onClick={() => navigate('/products')}
              >
                {t('cart.continueShopping')}
              </Button>
            </Empty>
          </div>
        </div>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const shipping = subtotal >= 1000 ? 0 : 100;
  const total = subtotal + shipping;

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="page-title">{t('cart.title')}</h1>

        <Row gutter={[24, 24]}>
          {/* 左側購物車商品列表 */}
          <Col xs={24} lg={16}>
            <Card className="cart-items-card">
              {cartItems.map((item, index) => (
                <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}>
                  <div className="cart-item">
                    <div className="item-image" onClick={() => navigate(`/products/${item.id}`)}>
                      <img src={item.image} alt={item.name} />
                    </div>

                    <div className="item-details">
                      <h3 className="item-name" onClick={() => navigate(`/products/${item.id}`)}>
                        {item.name}
                      </h3>
                      <div className="item-specs">
                        <span>{t('common.size')}: {item.selectedSize}</span>
                        <span>{t('common.color')}: {item.selectedColor}</span>
                      </div>
                      <div className="item-price">
                        NT$ {item.price.toLocaleString()}
                      </div>
                    </div>

                    <div className="item-actions">
                      <InputNumber
                        min={1}
                        max={item.stock || 99}
                        value={item.quantity}
                        onChange={(value) => handleQuantityChange(item, value)}
                        className="quantity-input"
                      />
                      <div className="item-subtotal">
                        NT$ {(item.price * item.quantity).toLocaleString()}
                      </div>
                      <Button
                        type="text"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => handleRemove(item)}
                        className="remove-btn"
                      >
                        {t('cart.removeItem')}
                      </Button>
                    </div>
                  </div>
                  {index < cartItems.length - 1 && <Divider />}
                </div>
              ))}
            </Card>

            <Button
              type="link"
              icon={<ShoppingOutlined />}
              onClick={() => navigate('/products')}
              className="continue-shopping-link"
            >
              {t('cart.continueShopping')}
            </Button>
          </Col>

          {/* 右側結帳摘要 */}
          <Col xs={24} lg={8}>
            <Card className="checkout-card">
              <h2 className="checkout-title">{t('cart.orderSummary', '訂單摘要')}</h2>

              <div className="checkout-item">
                <span>{t('cart.subtotal')}</span>
                <span className="amount">NT$ {subtotal.toLocaleString()}</span>
              </div>

              <div className="checkout-item">
                <span>{t('cart.shipping')}</span>
                <span className="amount">
                  {shipping === 0 ? (
                    <span className="free-shipping">免運費</span>
                  ) : (
                    `NT$ ${shipping}`
                  )}
                </span>
              </div>

              {shipping > 0 && (
                <div className="shipping-notice">
                  再消費 NT$ {(1000 - subtotal).toLocaleString()} 即可免運費
                </div>
              )}

              <Divider />

              <div className="checkout-total">
                <span>{t('common.total')}</span>
                <span className="total-amount">NT$ {total.toLocaleString()}</span>
              </div>

              <Button
                type="primary"
                size="large"
                block
                onClick={handleCheckout}
                className="checkout-btn"
                icon={<RightOutlined />}
              >
                {t('common.checkout')}
              </Button>

              <div className="checkout-info">
                <p>• 支援多種付款方式</p>
                <p>• 7 天鑑賞期</p>
                <p>• 安全交易保障</p>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default CartPage;
