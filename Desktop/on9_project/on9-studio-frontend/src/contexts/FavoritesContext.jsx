/**
 * 檔案名稱：FavoritesContext.jsx
 * 頁面用途：收藏商品全域狀態管理 Context
 * 主要功能：
 * 1. 提供收藏商品狀態管理
 * 2. 儲存和讀取 localStorage 中的收藏資料
 * 3. 提供添加/移除收藏的方法
 * 4. 檢查商品是否已收藏
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

/**
 * 自訂 Hook：使用收藏功能
 * @returns {Object} favorites, addToFavorites, removeFromFavorites, isFavorite, toggleFavorite
 */
export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites 必須在 FavoritesProvider 內使用');
  }
  return context;
};

/**
 * 收藏功能提供者組件
 * @param {Object} props - 組件屬性
 * @param {ReactNode} props.children - 子組件
 */
export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  // 初始化：從 localStorage 載入收藏資料
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (error) {
        console.error('載入收藏資料失敗:', error);
        setFavorites([]);
      }
    }
  }, []);

  // 當收藏列表變更時，儲存到 localStorage
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  /**
   * 添加商品到收藏
   * @param {number|string} productId - 商品 ID
   */
  const addToFavorites = (productId) => {
    setFavorites(prev => {
      if (prev.includes(productId)) {
        return prev;
      }
      return [...prev, productId];
    });
  };

  /**
   * 從收藏中移除商品
   * @param {number|string} productId - 商品 ID
   */
  const removeFromFavorites = (productId) => {
    setFavorites(prev => prev.filter(id => id !== productId));
  };

  /**
   * 檢查商品是否已收藏
   * @param {number|string} productId - 商品 ID
   * @returns {boolean} 是否已收藏
   */
  const isFavorite = (productId) => {
    return favorites.includes(productId);
  };

  /**
   * 切換收藏狀態（已收藏則移除，未收藏則添加）
   * @param {number|string} productId - 商品 ID
   */
  const toggleFavorite = (productId) => {
    if (isFavorite(productId)) {
      removeFromFavorites(productId);
    } else {
      addToFavorites(productId);
    }
  };

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    toggleFavorite
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};
