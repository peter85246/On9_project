import React from 'react';
import { Card, Row, Col, Avatar, Button, Descriptions, message } from 'antd';
import {
  UserOutlined,
  ShoppingOutlined,
  HeartOutlined,
  SettingOutlined,
  LogoutOutlined,
  EditOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/pages/AccountPage.css';

const AccountPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    message.success(t('auth.logoutSuccess', '已成功登出'));
    navigate('/');
  };

  const quickActions = [
    {
      icon: <ShoppingOutlined />,
      title: t('common.orders', '我的訂單'),
      description: t('account.viewOrders', '查看訂單記錄'),
      onClick: () => navigate('/account/orders'),
      color: '#1890ff'
    },
    {
      icon: <HeartOutlined />,
      title: t('common.favorites', '我的收藏'),
      description: t('account.viewFavorites', '查看收藏商品'),
      onClick: () => navigate('/account/favorites'),
      color: '#ff4d4f'
    },
    {
      icon: <SettingOutlined />,
      title: t('account.settings', '帳號設定'),
      description: t('account.manageAccount', '管理個人資料'),
      onClick: () => navigate('/account/settings'),
      color: '#52c41a'
    }
  ];

  return (
    <div className="account-page">
      <div className="container">
        <h1 className="page-title">{t('common.myAccount', '會員中心')}</h1>

        <Row gutter={[24, 24]}>
          {/* User Profile Card */}
          <Col xs={24} lg={8}>
            <Card className="profile-card">
              <div className="profile-header">
                <Avatar size={80} icon={<UserOutlined />} className="profile-avatar" />
                <h2>{user?.name || t('account.member', '會員')}</h2>
                <p className="user-email">{user?.email}</p>
                <Button
                  type="primary"
                  icon={<EditOutlined />}
                  onClick={() => navigate('/account/settings')}
                  className="edit-profile-btn"
                >
                  {t('account.editProfile', '編輯個人資料')}
                </Button>
              </div>

              <div className="profile-info">
                <Descriptions column={1} size="small">
                  <Descriptions.Item label={t('auth.phone', '電話')}>
                    {user?.phone || t('account.notSet', '未設定')}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('account.memberSince', '加入時間')}>
                    {user?.joinDate || '2025-01-15'}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('account.memberLevel', '會員等級')}>
                    {t('account.regular', '一般會員')}
                  </Descriptions.Item>
                </Descriptions>
              </div>

              <Button
                danger
                icon={<LogoutOutlined />}
                onClick={handleLogout}
                block
                className="logout-btn"
              >
                {t('common.logout', '登出')}
              </Button>
            </Card>
          </Col>

          {/* Quick Actions */}
          <Col xs={24} lg={16}>
            <Row gutter={[24, 24]}>
              {quickActions.map((action, index) => (
                <Col xs={24} sm={12} md={8} key={index}>
                  <Card
                    className="action-card"
                    hoverable
                    onClick={action.onClick}
                  >
                    <div className="action-icon" style={{ color: action.color }}>
                      {action.icon}
                    </div>
                    <h3>{action.title}</h3>
                    <p>{action.description}</p>
                  </Card>
                </Col>
              ))}
            </Row>

            {/* Order Stats */}
            <Card className="stats-card" title={t('account.orderStats', '訂單統計')}>
              <Row gutter={16}>
                <Col span={6}>
                  <div className="stat-item">
                    <div className="stat-value">0</div>
                    <div className="stat-label">{t('account.pendingPayment', '待付款')}</div>
                  </div>
                </Col>
                <Col span={6}>
                  <div className="stat-item">
                    <div className="stat-value">0</div>
                    <div className="stat-label">{t('account.pendingShipment', '待出貨')}</div>
                  </div>
                </Col>
                <Col span={6}>
                  <div className="stat-item">
                    <div className="stat-value">0</div>
                    <div className="stat-label">{t('account.shipped', '已出貨')}</div>
                  </div>
                </Col>
                <Col span={6}>
                  <div className="stat-item">
                    <div className="stat-value">0</div>
                    <div className="stat-label">{t('account.completed', '已完成')}</div>
                  </div>
                </Col>
              </Row>
            </Card>

            {/* Recent Activity */}
            <Card className="activity-card" title={t('account.recentActivity', '最近活動')}>
              <div className="empty-state">
                <p>{t('account.noRecentActivity', '目前沒有最近活動')}</p>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default AccountPage;
