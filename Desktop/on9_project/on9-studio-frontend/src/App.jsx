import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from 'antd';
import { CartProvider } from './contexts/CartContext';
import { AuthProvider } from './contexts/AuthContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import AppHeader from './components/layout/Header';
import AppFooter from './components/layout/Footer';
import LoadingSpinner from './components/common/LoadingSpinner';
import ProtectedRoute from './components/common/ProtectedRoute';
import './i18n';
import './styles/global.css';

const { Content } = Layout;

// 懶加載頁面組件
const HomePage = lazy(() => import('./pages/Home/HomePage'));
const ProductsPage = lazy(() => import('./pages/Products/ProductsPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetail/ProductDetailPage'));
const CartPage = lazy(() => import('./pages/Cart/CartPage'));
const LoginPage = lazy(() => import('./pages/Auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/Auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('./pages/Auth/ForgotPasswordPage'));
const AboutPage = lazy(() => import('./pages/About/AboutPage'));
const FAQPage = lazy(() => import('./pages/FAQ/FAQPage'));
const ContactPage = lazy(() => import('./pages/Contact/ContactPage'));
const SearchPage = lazy(() => import('./pages/Search/SearchPage'));
const CheckoutPage = lazy(() => import('./pages/Checkout/CheckoutPage'));
const AccountPage = lazy(() => import('./pages/Account/AccountPage'));
const OrdersPage = lazy(() => import('./pages/Account/OrdersPage'));
const FavoritesPage = lazy(() => import('./pages/Account/FavoritesPage'));
const SettingsPage = lazy(() => import('./pages/Account/SettingsPage'));
const OrderDetailPage = lazy(() => import('./pages/Account/OrderDetailPage'));

// 臨時頁面組件（待開發）
const TempPage = ({ title }) => (
  <div style={{ padding: '48px 24px', minHeight: '60vh', textAlign: 'center' }}>
    <h1>{title}</h1>
    <p>此頁面正在開發中...</p>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <FavoritesProvider>
          <Router>
          <Layout className="app-layout">
            <AppHeader />
            <Content className="app-content">
              <Suspense fallback={<LoadingSpinner fullscreen tip="載入中..." />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/products" element={<ProductsPage />} />
                  <Route path="/products/:id" element={<ProductDetailPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/faq" element={<FAQPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/account" element={<ProtectedRoute><AccountPage /></ProtectedRoute>} />
                  <Route path="/account/orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
                  <Route path="/account/orders/:orderId" element={<ProtectedRoute><OrderDetailPage /></ProtectedRoute>} />
                  <Route path="/account/favorites" element={<ProtectedRoute><FavoritesPage /></ProtectedRoute>} />
                  <Route path="/account/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
                  <Route path="/shipping" element={<TempPage title="購物須知" />} />
                  <Route path="/privacy" element={<TempPage title="隱私權政策" />} />
                  <Route path="/terms" element={<TempPage title="服務條款" />} />
                  <Route path="*" element={<TempPage title="404 - 頁面不存在" />} />
                </Routes>
              </Suspense>
            </Content>
            <AppFooter />
          </Layout>
          </Router>
        </FavoritesProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
