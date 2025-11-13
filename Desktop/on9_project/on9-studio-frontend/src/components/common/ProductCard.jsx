import React from 'react';
import { Card } from 'antd';
import { ShoppingCartOutlined, HeartOutlined, HeartFilled } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useTranslation } from 'react-i18next';
import '../../styles/components/ProductCard.css';

const ProductCard = ({ product, onFavoriteToggle }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { t } = useTranslation();

  const handleCardClick = () => {
    navigate(`/products/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 1, product.sizes?.[0], product.colors?.[0]);
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onFavoriteToggle?.(product.id);
  };

  return (
    <Card
      hoverable
      className="product-card"
      cover={
        <div className="product-card-image-wrapper">
          <img
            alt={product.name}
            src={product.image}
            className="product-card-image"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x400?text=No+Image';
            }}
          />
          <div className="product-card-overlay">
            <button
              className="product-card-action-btn"
              onClick={handleAddToCart}
              title={t('common.addToCart')}
            >
              <ShoppingCartOutlined />
            </button>
            <button
              className="product-card-action-btn"
              onClick={handleFavoriteClick}
              title={t('common.favorites')}
            >
              {product.isFavorite ? <HeartFilled /> : <HeartOutlined />}
            </button>
          </div>
          {product.isNew && (
            <div className="product-card-badge new">NEW</div>
          )}
          {product.discount && (
            <div className="product-card-badge discount">-{product.discount}%</div>
          )}
        </div>
      }
      onClick={handleCardClick}
    >
      <div className="product-card-content">
        <h3 className="product-card-title">{product.name}</h3>
        <p className="product-card-category">{product.category}</p>
        <div className="product-card-price">
          {product.originalPrice && product.originalPrice > product.price ? (
            <>
              <span className="product-card-price-original">
                NT$ {product.originalPrice.toLocaleString()}
              </span>
              <span className="product-card-price-sale">
                NT$ {product.price.toLocaleString()}
              </span>
            </>
          ) : (
            <span className="product-card-price-current">
              NT$ {product.price.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;
