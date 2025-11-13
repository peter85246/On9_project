/**
 * 檔案名稱：FavoritesPage.jsx
 * 頁面用途：我的收藏頁面
 * 主要功能：
 * 1. 顯示用戶收藏的所有商品
 * 2. 提供移除收藏功能
 * 3. 空狀態顯示（無收藏商品時）
 * 4. 導航到商品頁面和會員中心
 */

import React from 'react';
import { Row, Col, Empty, Button } from 'antd';
import { HeartOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import { useFavorites } from '../../contexts/FavoritesContext';
import ProductCard from '../../components/common/ProductCard';
import { mockProducts } from '../../data/mockData';
import '../../styles/pages/FavoritesPage.css';

const FavoritesPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  /**
   * 處理收藏切換
   * 使用 FavoritesContext 中的 toggleFavorite 方法
   */
  const handleFavoriteToggle = (productId) => {
    toggleFavorite(productId);
  };

  // 篩選出已收藏的商品
  const favoriteProducts = mockProducts
    .filter(product => favorites.includes(product.id))
    .map(product => ({
      ...product,
      isFavorite: true
    }));

  return (
    <div className="favorites-page">
      <div className="container">
        <div className="page-header">
          <div className="header-left">
            <HeartOutlined className="page-icon" />
            <h1 className="page-title">{t('common.favorites', '我的收藏')}</h1>
            {favoriteProducts.length > 0 && (
              <span className="favorites-count">
                ({favoriteProducts.length} {t('account.items', '件商品')})
              </span>
            )}
          </div>
          <Button onClick={() => navigate('/account')}>
            {t('common.back', '返回會員中心')}
          </Button>
        </div>

        {favoriteProducts.length === 0 ? (
          <div className="empty-favorites">
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={
                <div>
                  <p>{t('account.noFavorites', '尚無收藏商品')}</p>
                  <p className="empty-subtitle">
                    {t('account.startBrowsing', '開始逛逛，將喜歡的商品加入收藏吧！')}
                  </p>
                </div>
              }
            >
              <Button type="primary" onClick={() => navigate('/products')}>
                {t('common.startShopping', '開始購物')}
              </Button>
            </Empty>
          </div>
        ) : (
          <>
            <Row gutter={[24, 24]} className="favorites-grid">
              {favoriteProducts.map(product => (
                <Col xs={12} sm={12} md={8} lg={6} key={product.id}>
                  <ProductCard
                    product={product}
                    onFavoriteToggle={handleFavoriteToggle}
                  />
                </Col>
              ))}
            </Row>

            <div className="favorites-actions">
              <Button type="primary" size="large" onClick={() => navigate('/products')}>
                {t('account.continueShopping', '繼續購物')}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
