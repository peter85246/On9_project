/**
 * 檔案名稱：HomePage.jsx
 * 頁面用途：首頁
 * 主要功能：
 * 1. 顯示輪播橫幅（Hero Carousel）
 * 2. 顯示新品上市商品
 * 3. 顯示熱銷商品
 * 4. 顯示品牌理念
 * 5. 整合收藏功能
 */

import React from 'react';
import { Carousel, Row, Col, Button } from 'antd';
import { RightOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ProductCard from '../../components/common/ProductCard';
import { useFavorites } from '../../contexts/FavoritesContext';
import { mockProducts, mockBanners } from '../../data/mockData';
import '../../styles/pages/HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { isFavorite, toggleFavorite } = useFavorites();

  const newProducts = mockProducts.filter(p => p.isNew).slice(0, 4);
  const hotProducts = mockProducts.slice(0, 4);

  /**
   * 處理收藏切換
   * 使用 FavoritesContext 中的 toggleFavorite 方法
   */
  const handleFavoriteToggle = (productId) => {
    toggleFavorite(productId);
  };

  /**
   * 將收藏狀態添加到商品列表
   * @param {Array} products - 商品列表
   * @returns {Array} 附帶收藏狀態的商品列表
   */
  const productsWithFavorites = (products) =>
    products.map(p => ({
      ...p,
      isFavorite: isFavorite(p.id)
    }));

  return (
    <div className="home-page">
      {/* Hero Carousel */}
      <section className="hero-section">
        <Carousel autoplay effect="fade" dotPosition="bottom">
          {mockBanners.map(banner => (
            <div key={banner.id} className="hero-slide">
              <div
                className="hero-slide-image"
                style={{ backgroundImage: `url(${banner.image})` }}
              >
                <div className="hero-slide-overlay">
                  <div className="hero-slide-content container">
                    <h1 className="hero-title">{banner.title}</h1>
                    <p className="hero-subtitle">{banner.subtitle}</p>
                    <Button
                      type="primary"
                      size="large"
                      className="hero-btn"
                      onClick={() => navigate(banner.link)}
                    >
                      {t('home.hero.shopNow')}
                      <RightOutlined />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </section>

      {/* New Arrivals */}
      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('home.newArrivals')}</h2>
            <Button
              type="link"
              className="section-link"
              onClick={() => navigate('/products?filter=new')}
            >
              {t('common.viewAll')} <RightOutlined />
            </Button>
          </div>

          <Row gutter={[24, 24]}>
            {productsWithFavorites(newProducts).map(product => (
              <Col xs={12} sm={12} md={6} key={product.id}>
                <ProductCard
                  product={product}
                  onFavoriteToggle={handleFavoriteToggle}
                />
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Brand Story */}
      <section className="brand-story-section">
        <div className="container">
          <div className="brand-slogan-highlight">
            <h2 className="main-slogan">{t('header.slogan')}</h2>
            <p className="sub-slogan">{t('header.subSlogan')}</p>
          </div>
          <div className="brand-story-content">
            <div className="brand-story-text">
              <h2>{t('home.brandStory')}</h2>
              <p>
                {i18n.language.startsWith('zh')
                  ? 'On9.studio 致力於為現代都會女性打造舒適、時尚且實用的服飾。我們相信，每一件衣服都應該能夠陪伴妳度過生活中的每一個重要時刻。'
                  : 'On9.studio is dedicated to creating comfortable, stylish, and practical clothing for modern urban women. We believe that every piece of clothing should accompany you through every important moment in life.'}
              </p>
              <Button
                type="primary"
                size="large"
                onClick={() => navigate('/about')}
              >
                {t('common.about')}
              </Button>
            </div>
            <div className="brand-story-image">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600"
                alt="Brand Story"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hot Sales */}
      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('home.hotSales')}</h2>
            <Button
              type="link"
              className="section-link"
              onClick={() => navigate('/products?sort=popular')}
            >
              {t('common.viewAll')} <RightOutlined />
            </Button>
          </div>

          <Row gutter={[24, 24]}>
            {productsWithFavorites(hotProducts).map(product => (
              <Col xs={12} sm={12} md={6} key={product.id}>
                <ProductCard
                  product={product}
                  onFavoriteToggle={handleFavoriteToggle}
                />
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>
              {i18n.language.startsWith('zh')
                ? '立即加入會員，享更多優惠'
                : 'Join Now for More Benefits'}
            </h2>
            <p>
              {i18n.language.startsWith('zh')
                ? '註冊會員即享首購優惠，以及專屬會員活動通知'
                : 'Register now for first-time purchase discounts and exclusive member events'}
            </p>
            <Button
              type="primary"
              size="large"
              onClick={() => navigate('/register')}
            >
              {t('common.register')}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
