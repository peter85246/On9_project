/**
 * 檔案名稱：ProductDetailPage.jsx
 * 頁面用途：商品詳情頁面
 * 主要功能：
 * 1. 顯示商品完整資訊（圖片、名稱、價格、描述）
 * 2. 商品規格選擇（尺寸、顏色）
 * 3. 數量調整
 * 4. 加入購物車功能
 * 5. 立即購買功能
 * 6. 收藏功能
 * 7. 顯示相關商品推薦
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Row, Col, Button, InputNumber, Radio, Breadcrumb, Tabs, message, Divider } from 'antd';
import { ShoppingCartOutlined, HeartOutlined, HeartFilled, HomeOutlined, ShopOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { useCart } from '../../contexts/CartContext';
import { useFavorites } from '../../contexts/FavoritesContext';
import ProductCard from '../../components/common/ProductCard';
import { mockProducts } from '../../data/mockData';
import '../../styles/pages/ProductDetailPage.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const product = mockProducts.find(p => p.id === parseInt(id));
  const relatedProducts = mockProducts.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  // 檢查當前商品是否已收藏
  const isProductFavorite = product ? isFavorite(product.id) : false;

  if (!product) {
    return (
      <div className="container" style={{ padding: '48px 0', textAlign: 'center' }}>
        <h2>商品不存在</h2>
        <Button type="primary" onClick={() => navigate('/products')}>
          返回商品列表
        </Button>
      </div>
    );
  }

  const images = product.images || [product.image];

  /**
   * 處理加入購物車
   * 驗證是否已選擇尺寸和顏色後加入購物車
   */
  const handleAddToCart = () => {
    if (!selectedSize) {
      message.warning(t('productDetail.selectSize', '請選擇尺寸'));
      return;
    }
    if (!selectedColor) {
      message.warning(t('productDetail.selectColor', '請選擇顏色'));
      return;
    }

    addToCart(product, quantity, selectedSize, selectedColor);
    message.success(t('productDetail.addedToCart', '已加入購物車'));
  };

  /**
   * 處理立即購買
   * 驗證規格選擇後加入購物車並導航到購物車頁面
   */
  const handleBuyNow = () => {
    if (!selectedSize || !selectedColor) {
      message.warning(t('productDetail.selectOptions', '請選擇商品規格'));
      return;
    }

    addToCart(product, quantity, selectedSize, selectedColor);
    navigate('/cart');
  };

  const tabItems = [
    {
      key: 'description',
      label: t('productDetail.description'),
      children: (
        <div className="tab-content">
          <p>{product.description}</p>
          <p>這是一件高品質的商品，採用優質材料製作，適合各種場合穿著。</p>
          <p>我們注重每一個細節，確保您獲得最佳的穿著體驗。</p>
        </div>
      )
    },
    {
      key: 'specifications',
      label: t('productDetail.specifications'),
      children: (
        <div className="tab-content">
          <ul className="specifications-list">
            <li><strong>材質：</strong>100% 優質材料</li>
            <li><strong>產地：</strong>台灣</li>
            <li><strong>洗滌方式：</strong>建議手洗或機洗冷水</li>
            <li><strong>庫存：</strong>{product.stock} 件</li>
          </ul>
        </div>
      )
    },
    {
      key: 'shipping',
      label: t('productDetail.shippingInfo'),
      children: (
        <div className="tab-content">
          <h4>配送方式</h4>
          <ul>
            <li>宅配到府：3-5 個工作天</li>
            <li>超商取貨：2-4 個工作天</li>
            <li>滿 NT$ 1000 免運費</li>
          </ul>
        </div>
      )
    },
    {
      key: 'return',
      label: t('productDetail.returnPolicy'),
      children: (
        <div className="tab-content">
          <h4>退換貨政策</h4>
          <ul>
            <li>商品收到 7 天內可辦理退換貨</li>
            <li>商品須保持全新狀態，含完整包裝、吊牌</li>
            <li>退貨運費由買家負擔</li>
          </ul>
        </div>
      )
    }
  ];

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* 麵包屑導航 */}
        <Breadcrumb className="breadcrumb">
          <Breadcrumb.Item>
            <HomeOutlined onClick={() => navigate('/')} style={{ cursor: 'pointer' }} />
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <ShopOutlined onClick={() => navigate('/products')} style={{ cursor: 'pointer' }} />
            {t('common.products')}
          </Breadcrumb.Item>
          <Breadcrumb.Item>{product.name}</Breadcrumb.Item>
        </Breadcrumb>

        <Row gutter={[48, 48]}>
          {/* 左側圖片區 */}
          <Col xs={24} md={12}>
            <div className="product-images">
              <div className="main-image">
                <img src={images[selectedImage]} alt={product.name} />
                {product.isNew && (
                  <div className="product-badge new">NEW</div>
                )}
                {product.discount && (
                  <div className="product-badge discount">-{product.discount}%</div>
                )}
              </div>
              {images.length > 1 && (
                <div className="thumbnail-images">
                  {images.map((img, index) => (
                    <div
                      key={index}
                      className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                      onClick={() => setSelectedImage(index)}
                    >
                      <img src={img} alt={`${product.name} ${index + 1}`} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Col>

          {/* 右側資訊區 */}
          <Col xs={24} md={12}>
            <div className="product-info">
              <h1 className="product-title">{product.name}</h1>

              <div className="product-price">
                {product.originalPrice && product.originalPrice > product.price ? (
                  <>
                    <span className="original-price">NT$ {product.originalPrice.toLocaleString()}</span>
                    <span className="sale-price">NT$ {product.price.toLocaleString()}</span>
                    <span className="discount-badge">省 NT$ {(product.originalPrice - product.price).toLocaleString()}</span>
                  </>
                ) : (
                  <span className="current-price">NT$ {product.price.toLocaleString()}</span>
                )}
              </div>

              <Divider />

              <div className="product-description">
                <p>{product.description}</p>
              </div>

              <Divider />

              {/* 尺寸選擇 */}
              <div className="option-section">
                <h3>{t('common.size')}</h3>
                <Radio.Group
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="size-options"
                >
                  {product.sizes?.map(size => (
                    <Radio.Button key={size} value={size} className="size-btn">
                      {size}
                    </Radio.Button>
                  ))}
                </Radio.Group>
              </div>

              {/* 顏色選擇 */}
              <div className="option-section">
                <h3>{t('common.color')}</h3>
                <Radio.Group
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="color-options"
                >
                  {product.colors?.map(color => (
                    <Radio.Button key={color} value={color} className="color-btn">
                      {color}
                    </Radio.Button>
                  ))}
                </Radio.Group>
              </div>

              {/* 數量選擇 */}
              <div className="option-section">
                <h3>{t('common.quantity')}</h3>
                <InputNumber
                  min={1}
                  max={product.stock}
                  value={quantity}
                  onChange={setQuantity}
                  size="large"
                  className="quantity-input"
                />
                <span className="stock-info">庫存：{product.stock} 件</span>
              </div>

              <Divider />

              {/* 操作按鈕 */}
              <div className="action-buttons">
                <Button
                  type="default"
                  size="large"
                  icon={<ShoppingCartOutlined />}
                  onClick={handleAddToCart}
                  className="add-to-cart-btn"
                >
                  {t('common.addToCart')}
                </Button>
                <Button
                  type="primary"
                  size="large"
                  onClick={handleBuyNow}
                  className="buy-now-btn"
                >
                  {t('common.buyNow')}
                </Button>
                <Button
                  type="default"
                  size="large"
                  icon={isProductFavorite ? <HeartFilled style={{ color: '#FF4D4F' }} /> : <HeartOutlined />}
                  onClick={() => {
                    toggleFavorite(product.id);
                    message.success(isProductFavorite ? '已取消收藏' : '已加入收藏');
                  }}
                  className="favorite-btn"
                />
              </div>
            </div>
          </Col>
        </Row>

        {/* 詳細資訊標籤頁 */}
        <div className="product-details-tabs">
          <Tabs items={tabItems} defaultActiveKey="description" />
        </div>

        {/* 相關商品 */}
        {relatedProducts.length > 0 && (
          <div className="related-products">
            <h2 className="section-title">{t('productDetail.relatedProducts')}</h2>
            <Row gutter={[24, 24]}>
              {relatedProducts.map(p => (
                <Col xs={12} sm={12} md={6} key={p.id}>
                  <ProductCard
                    product={{ ...p, isFavorite: isFavorite(p.id) }}
                    onFavoriteToggle={toggleFavorite}
                  />
                </Col>
              ))}
            </Row>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
