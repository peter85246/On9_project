import React, { useState } from 'react';
import { Layout, Menu, Badge, Dropdown, Button, Drawer } from 'antd';
import {
  ShoppingCartOutlined,
  UserOutlined,
  GlobalOutlined,
  MenuOutlined,
  SearchOutlined
} from '@ant-design/icons';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/layout/Header.css';

const { Header: AntHeader } = Layout;

const AppHeader = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { getCartCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const languageItems = [
    {
      key: 'zh-TW',
      label: '繁體中文',
      onClick: () => changeLanguage('zh-TW')
    },
    {
      key: 'zh-CN',
      label: '简体中文',
      onClick: () => changeLanguage('zh-CN')
    },
    {
      key: 'en',
      label: 'English',
      onClick: () => changeLanguage('en')
    },
    {
      key: 'ja',
      label: '日本語',
      onClick: () => changeLanguage('ja')
    }
  ];

  const userMenuItems = isAuthenticated ? [
    {
      key: 'account',
      label: t('common.myAccount'),
      onClick: () => navigate('/account')
    },
    {
      key: 'orders',
      label: t('common.orders'),
      onClick: () => navigate('/account/orders')
    },
    {
      key: 'favorites',
      label: t('common.favorites'),
      onClick: () => navigate('/account/favorites')
    },
    { type: 'divider' },
    {
      key: 'logout',
      label: t('common.logout'),
      onClick: () => {
        logout();
        navigate('/');
      }
    }
  ] : [
    {
      key: 'login',
      label: t('common.login'),
      onClick: () => navigate('/login')
    },
    {
      key: 'register',
      label: t('common.register'),
      onClick: () => navigate('/register')
    }
  ];

  const menuItems = [
    {
      key: '/',
      label: <Link to="/">{t('common.home')}</Link>
    },
    {
      key: '/products',
      label: <Link to="/products">{t('common.products')}</Link>
    },
    {
      key: '/about',
      label: <Link to="/about">{t('common.about')}</Link>
    },
    {
      key: '/faq',
      label: <Link to="/faq">{t('common.faq')}</Link>
    },
    {
      key: '/contact',
      label: <Link to="/contact">{t('common.contact')}</Link>
    }
  ];

  return (
    <>
      <AntHeader className="app-header">
        <div className="header-container">
          {/* Logo */}
          <div className="header-logo" onClick={() => navigate('/')}>
            <img src="/logo.jpg" alt="On9.studio" />
            <span className="header-logo-text">On9.studio</span>
          </div>

          {/* Desktop Navigation */}
          <Menu
            mode="horizontal"
            selectedKeys={[location.pathname]}
            items={menuItems}
            className="header-menu desktop-menu"
          />

          {/* Right Actions */}
          <div className="header-actions">
            <Button
              type="text"
              icon={<SearchOutlined />}
              className="header-action-btn"
              onClick={() => navigate('/search')}
            />

            <Dropdown menu={{ items: languageItems }} placement="bottomRight">
              <Button
                type="text"
                icon={<GlobalOutlined />}
                className="header-action-btn"
              />
            </Dropdown>

            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <Button
                type="text"
                icon={<UserOutlined />}
                className="header-action-btn"
              >
                {isAuthenticated && <span className="desktop-only">{user?.name}</span>}
              </Button>
            </Dropdown>

            <Badge count={getCartCount()} offset={[-2, 2]}>
              <Button
                type="text"
                icon={<ShoppingCartOutlined />}
                className="header-action-btn"
                onClick={() => navigate('/cart')}
              />
            </Badge>

            {/* Mobile Menu Button */}
            <Button
              type="text"
              icon={<MenuOutlined />}
              className="header-action-btn mobile-menu-btn"
              onClick={() => setMobileMenuVisible(true)}
            />
          </div>
        </div>

        {/* Brand Slogan */}
        <div className="header-slogan">
          <p>{t('header.slogan')}</p>
        </div>
      </AntHeader>

      {/* Mobile Drawer Menu */}
      <Drawer
        title="on9.studio"
        placement="right"
        onClose={() => setMobileMenuVisible(false)}
        open={mobileMenuVisible}
        className="mobile-drawer"
      >
        <Menu
          mode="vertical"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={() => setMobileMenuVisible(false)}
        />
      </Drawer>
    </>
  );
};

export default AppHeader;
