import React from 'react';
import { Form, Input, Button, Card, Checkbox, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/pages/AuthPage.css';

const LoginPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    const result = await login(values.email, values.password);
    if (result.success) {
      message.success(t('auth.loginSuccess', '登入成功！'));
      navigate('/');
    } else {
      message.error(t('auth.loginFailed', '登入失敗，請檢查帳號密碼'));
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <Card className="auth-card">
          <div className="auth-logo">
            <img src="/logo.jpg" alt="On9.studio" />
            <h2>{t('auth.loginTitle')}</h2>
          </div>

          <Form
            form={form}
            name="login"
            onFinish={onFinish}
            layout="vertical"
            size="large"
          >
            <Form.Item
              name="email"
              rules={[
                { required: true, message: t('auth.emailRequired', '請輸入電子郵件') },
                { type: 'email', message: t('auth.emailInvalid', '請輸入有效的電子郵件') }
              ]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder={t('auth.email')}
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[{ required: true, message: t('auth.passwordRequired', '請輸入密碼') }]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder={t('auth.password')}
              />
            </Form.Item>

            <Form.Item>
              <div className="auth-options">
                <Checkbox>{t('auth.rememberMe')}</Checkbox>
                <Link to="/forgot-password">{t('auth.forgotPassword')}</Link>
              </div>
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" block>
                {t('auth.signIn')}
              </Button>
            </Form.Item>

            <div className="auth-footer">
              {t('auth.noAccount')} <Link to="/register">{t('auth.signUp')}</Link>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
