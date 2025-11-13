/**
 * 檔案名稱：SearchPage.jsx
 * 頁面用途：商品搜尋頁面
 * 主要功能：
 * 1. 商品搜尋功能
 * 2. 搜尋歷史記錄（localStorage）
 * 3. 熱門搜尋關鍵字
 * 4. 推薦商品顯示
 * 5. 搜尋結果展示
 */

import React, { useState, useEffect } from 'react';
import { Input, Row, Col, Empty, Tag, Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ProductCard from '../../components/common/ProductCard';
import { useFavorites } from '../../contexts/FavoritesContext';
import { mockProducts } from '../../data/mockData';
import '../../styles/pages/SearchPage.css';

const SearchPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchText, setSearchText] = useState(searchParams.get('q') || '');
  const { isFavorite, toggleFavorite } = useFavorites();
  const [searchHistory, setSearchHistory] = useState([]);

  useEffect(() => {
    // 載入搜尋歷史
    const history = JSON.parse(localStorage.getItem('searchHistory') || '[]');
    setSearchHistory(history);
  }, []);

  const handleSearch = (value) => {
    if (value.trim()) {
      setSearchText(value);
      setSearchParams({ q: value });

      // 儲存搜尋歷史
      const history = JSON.parse(localStorage.getItem('searchHistory') || '[]');
      const newHistory = [value, ...history.filter(h => h !== value)].slice(0, 10);
      localStorage.setItem('searchHistory', JSON.stringify(newHistory));
      setSearchHistory(newHistory);
    }
  };

  const clearHistory = () => {
    localStorage.removeItem('searchHistory');
    setSearchHistory([]);
  };

  const removeHistoryItem = (item) => {
    const history = searchHistory.filter(h => h !== item);
    localStorage.setItem('searchHistory', JSON.stringify(history));
    setSearchHistory(history);
  };

  /**
   * 處理收藏切換
   * 使用 FavoritesContext 中的 toggleFavorite 方法
   */
  const handleFavoriteToggle = (productId) => {
    toggleFavorite(productId);
  };

  /**
   * 搜尋商品
   * 根據商品名稱（中英文）和分類進行模糊搜尋
   */
  const searchResults = searchText.trim()
    ? mockProducts.filter(p =>
        p.name.toLowerCase().includes(searchText.toLowerCase()) ||
        p.nameEn?.toLowerCase().includes(searchText.toLowerCase()) ||
        p.category.toLowerCase().includes(searchText.toLowerCase())
      )
    : [];

  // 將收藏狀態添加到搜尋結果
  const productsWithFavorites = searchResults.map(p => ({
    ...p,
    isFavorite: isFavorite(p.id)
  }));

  // 熱門搜尋關鍵字
  const hotKeywords = ['上衣', '洋裝', '針織', '外套', 'NEW'];

  return (
    <div className="search-page">
      <div className="container">
        <div className="search-header">
          <h1 className="page-title">
            <SearchOutlined /> {t('common.search', '搜尋')}
          </h1>

          <Input.Search
            size="large"
            placeholder={t('search.placeholder', '搜尋商品名稱、分類...')}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onSearch={handleSearch}
            className="search-input-large"
            enterButton
            allowClear
          />
        </div>

        {!searchText.trim() ? (
          <div className="search-suggestions">
            {/* 搜尋歷史 */}
            {searchHistory.length > 0 && (
              <div className="suggestion-section">
                <div className="section-header">
                  <h3>{t('search.history', '搜尋歷史')}</h3>
                  <Button type="link" size="small" onClick={clearHistory}>
                    {t('search.clearHistory', '清除歷史')}
                  </Button>
                </div>
                <div className="history-tags">
                  {searchHistory.map((item, index) => (
                    <Tag
                      key={index}
                      className="history-tag"
                      closable
                      onClose={() => removeHistoryItem(item)}
                      onClick={() => handleSearch(item)}
                    >
                      {item}
                    </Tag>
                  ))}
                </div>
              </div>
            )}

            {/* 熱門搜尋 */}
            <div className="suggestion-section">
              <h3>{t('search.hotKeywords', '熱門搜尋')}</h3>
              <div className="hot-keywords">
                {hotKeywords.map((keyword, index) => (
                  <Tag
                    key={index}
                    className="hot-tag"
                    onClick={() => handleSearch(keyword)}
                  >
                    {keyword}
                  </Tag>
                ))}
              </div>
            </div>

            {/* 推薦商品 */}
            <div className="suggestion-section">
              <h3>{t('search.recommended', '推薦商品')}</h3>
              <Row gutter={[24, 24]}>
                {mockProducts.filter(p => p.isNew).slice(0, 4).map(product => (
                  <Col xs={12} sm={12} md={6} key={product.id}>
                    <ProductCard
                      product={{ ...product, isFavorite: isFavorite(product.id) }}
                      onFavoriteToggle={handleFavoriteToggle}
                    />
                  </Col>
                ))}
              </Row>
            </div>
          </div>
        ) : (
          <div className="search-results">
            <div className="results-header">
              <h2>
                {t('search.resultsFor', '搜尋結果')} "{searchText}"
                <span className="results-count">
                  ({searchResults.length} {t('search.items', '件商品')})
                </span>
              </h2>
            </div>

            {searchResults.length > 0 ? (
              <Row gutter={[24, 24]}>
                {productsWithFavorites.map(product => (
                  <Col xs={12} sm={12} md={8} lg={6} key={product.id}>
                    <ProductCard
                      product={product}
                      onFavoriteToggle={handleFavoriteToggle}
                    />
                  </Col>
                ))}
              </Row>
            ) : (
              <Empty
                description={
                  <div>
                    <p>{t('search.noResults', '找不到符合的商品')}</p>
                    <p className="empty-subtitle">{t('search.tryOtherKeywords', '試試其他關鍵字或瀏覽所有商品')}</p>
                  </div>
                }
                style={{ padding: '80px 0' }}
              >
                <Button type="primary" onClick={() => navigate('/products')}>
                  {t('search.browseAll', '瀏覽所有商品')}
                </Button>
              </Empty>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
