import React from 'react';
import { Form, Input, Button, Card, message } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/pages/AuthPage.css';

const RegisterPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { register } = useAuth();

  const onFinish = async (values) => {
    const result = await register(values);
    if (result.success) {
      message.success(t('auth.registerSuccess', '註冊成功！'));
      navigate('/');
    } else {
      message.error(t('auth.registerFailed', '註冊失敗'));
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <Card className="auth-card">
          <div className="auth-logo">
            <img src="/logo.jpg" alt="On9.studio" />
            <h2>{t('auth.registerTitle')}</h2>
          </div>

          <Form name="register" onFinish={onFinish} layout="vertical" size="large">
            <Form.Item name="name" rules={[{ required: true, message: '請輸入姓名' }]}>
              <Input prefix={<UserOutlined />} placeholder={t('auth.name')} />
            </Form.Item>

            <Form.Item name="email" rules={[{ required: true, type: 'email', message: '請輸入有效的電子郵件' }]}>
              <Input prefix={<MailOutlined />} placeholder={t('auth.email')} />
            </Form.Item>

            <Form.Item name="phone">
              <Input prefix={<PhoneOutlined />} placeholder={t('auth.phone')} />
            </Form.Item>

            <Form.Item name="password" rules={[{ required: true, message: '請輸入密碼' }]}>
              <Input.Password prefix={<LockOutlined />} placeholder={t('auth.password')} />
            </Form.Item>

            <Form.Item name="confirmPassword" dependencies={['password']} rules={[
              { required: true, message: '請確認密碼' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) return Promise.resolve();
                  return Promise.reject(new Error('兩次輸入的密碼不一致'));
                },
              }),
            ]}>
              <Input.Password prefix={<LockOutlined />} placeholder={t('auth.confirmPassword')} />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" block>{t('auth.signUp')}</Button>
            </Form.Item>

            <div className="auth-footer">
              {t('auth.hasAccount')} <Link to="/login">{t('auth.signIn')}</Link>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default RegisterPage;
