/**
 * 檔案名稱：ProductsPage.jsx
 * 頁面用途：商品列表頁面
 * 主要功能：
 * 1. 顯示所有商品列表
 * 2. 提供分類、價格、顏色、尺寸等篩選功能
 * 3. 提供排序功能（價格、最新、熱門）
 * 4. 商品搜尋功能
 * 5. 收藏商品功能整合
 */

import React, { useState, useMemo } from 'react';
import { Row, Col, Select, Input, Button, Slider, Checkbox, Empty } from 'antd';
import { SearchOutlined, FilterOutlined, ClearOutlined } from '@ant-design/icons';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ProductCard from '../../components/common/ProductCard';
import { useFavorites } from '../../contexts/FavoritesContext';
import { mockProducts } from '../../data/mockData';
import '../../styles/pages/ProductsPage.css';

const { Option } = Select;

const ProductsPage = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  // 篩選狀態
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'newest');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [searchText, setSearchText] = useState('');
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);

  // 分類選項
  const categories = [
    { value: 'all', label: t('products.all') },
    { value: 'tops', label: t('products.tops') },
    { value: 'bottoms', label: t('products.bottoms') },
    { value: 'dresses', label: t('products.dresses') },
    { value: 'outerwear', label: t('products.outerwear') },
    { value: 'accessories', label: t('products.accessories') }
  ];

  // 排序選項
  const sortOptions = [
    { value: 'newest', label: t('products.newest') },
    { value: 'popular', label: t('products.popular') },
    { value: 'priceAsc', label: t('products.priceAsc') },
    { value: 'priceDesc', label: t('products.priceDesc') }
  ];

  // 顏色選項
  const colorOptions = ['黑色', '白色', '灰色', '米色', '卡其', '深藍', '駝色', '酒紅', '粉色花卉', '藍色花卉', '棕色', '藍白條紋', '黑白條紋', '淺藍'];

  // 尺寸選項
  const sizeOptions = ['S', 'M', 'L', 'XL', 'ONE SIZE'];

  /**
   * 篩選和排序商品
   * 根據選擇的分類、價格範圍、搜尋文字、顏色、尺寸進行篩選
   * 並根據排序方式排序商品
   */
  const filteredProducts = useMemo(() => {
    let filtered = [...mockProducts];

    // 分類篩選
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // 價格範圍篩選
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // 搜尋文字篩選
    if (searchText) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchText.toLowerCase()) ||
        p.nameEn?.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    // 顏色篩選
    if (selectedColors.length > 0) {
      filtered = filtered.filter(p =>
        p.colors?.some(color => selectedColors.includes(color))
      );
    }

    // 尺寸篩選
    if (selectedSizes.length > 0) {
      filtered = filtered.filter(p =>
        p.sizes?.some(size => selectedSizes.includes(size))
      );
    }

    // 排序
    switch (sortBy) {
      case 'priceAsc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'priceDesc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'popular':
        filtered.sort((a, b) => (b.discount || 0) - (a.discount || 0));
        break;
      default:
        break;
    }

    return filtered;
  }, [selectedCategory, sortBy, priceRange, searchText, selectedColors, selectedSizes]);

  /**
   * 重置所有篩選條件
   */
  const handleReset = () => {
    setSelectedCategory('all');
    setSortBy('newest');
    setPriceRange([0, 5000]);
    setSearchText('');
    setSelectedColors([]);
    setSelectedSizes([]);
    setSearchParams({});
  };

  /**
   * 處理收藏切換
   * 使用 FavoritesContext 中的 toggleFavorite 方法
   */
  const handleFavoriteToggle = (productId) => {
    toggleFavorite(productId);
  };

  // 將收藏狀態添加到商品列表
  const productsWithFavorites = filteredProducts.map(p => ({
    ...p,
    isFavorite: isFavorite(p.id)
  }));

  return (
    <div className="products-page">
      <div className="container">
        {/* 頁面標題 */}
        <div className="page-header">
          <h1 className="page-title">{t('common.products')}</h1>
          <p className="page-subtitle">
            {filteredProducts.length} {t('products.all', '件商品')}
          </p>
        </div>

        {/* 搜尋和排序欄 */}
        <div className="products-toolbar">
          <Input
            size="large"
            placeholder={t('common.search')}
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="search-input"
            allowClear
          />
          <Select
            size="large"
            value={sortBy}
            onChange={setSortBy}
            className="sort-select"
          >
            {sortOptions.map(opt => (
              <Option key={opt.value} value={opt.value}>{opt.label}</Option>
            ))}
          </Select>
        </div>

        <Row gutter={[24, 24]}>
          {/* 左側篩選器 */}
          <Col xs={24} md={6}>
            <div className="filter-sidebar">
              <div className="filter-header">
                <h3>
                  <FilterOutlined /> {t('products.filter')}
                </h3>
                <Button
                  type="link"
                  icon={<ClearOutlined />}
                  onClick={handleReset}
                >
                  {t('products.reset')}
                </Button>
              </div>

              {/* 分類篩選 */}
              <div className="filter-section">
                <h4>{t('products.all', '分類')}</h4>
                <div className="category-filters">
                  {categories.map(cat => (
                    <Button
                      key={cat.value}
                      type={selectedCategory === cat.value ? 'primary' : 'default'}
                      onClick={() => setSelectedCategory(cat.value)}
                      block
                      className="category-btn"
                    >
                      {cat.label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* 價格範圍 */}
              <div className="filter-section">
                <h4>{t('common.price')}</h4>
                <Slider
                  range
                  min={0}
                  max={5000}
                  step={100}
                  value={priceRange}
                  onChange={setPriceRange}
                  tooltip={{
                    formatter: (value) => `NT$ ${value}`
                  }}
                />
                <div className="price-range-display">
                  NT$ {priceRange[0]} - NT$ {priceRange[1]}
                </div>
              </div>

              {/* 顏色篩選 */}
              <div className="filter-section">
                <h4>{t('common.color')}</h4>
                <Checkbox.Group
                  options={colorOptions}
                  value={selectedColors}
                  onChange={setSelectedColors}
                  className="checkbox-group"
                />
              </div>

              {/* 尺寸篩選 */}
              <div className="filter-section">
                <h4>{t('common.size')}</h4>
                <Checkbox.Group
                  options={sizeOptions}
                  value={selectedSizes}
                  onChange={setSelectedSizes}
                  className="checkbox-group"
                />
              </div>
            </div>
          </Col>

          {/* 右側商品列表 */}
          <Col xs={24} md={18}>
            {productsWithFavorites.length > 0 ? (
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
                description={t('products.noResults', '沒有找到符合的商品')}
                style={{ padding: '48px 0' }}
              />
            )}
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default ProductsPage;
