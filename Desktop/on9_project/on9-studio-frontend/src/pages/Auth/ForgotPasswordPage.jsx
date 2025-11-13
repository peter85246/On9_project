import React, { useState } from 'react';
import { Form, Input, Button, Card, message, Result } from 'antd';
import { MailOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import '../../styles/pages/AuthPage.css';

const ForgotPasswordPage = () => {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  const onFinish = async (values) => {
    // TODO: 接入後端 API
    console.log('Reset password for:', values.email);
    setEmail(values.email);
    setSubmitted(true);
    message.success(t('auth.resetEmailSent', '重設密碼連結已發送至您的信箱'));
  };

  if (submitted) {
    return (
      <div className="auth-page">
        <div className="auth-container">
          <Card className="auth-card">
            <Result
              status="success"
              title={t('auth.emailSent', '郵件已發送')}
              subTitle={
                <>
                  <p>{t('auth.checkEmail', '我們已將重設密碼連結發送至')}</p>
                  <p><strong>{email}</strong></p>
                  <p>{t('auth.emailInstructions', '請查看您的信箱並點擊連結重設密碼')}</p>
                </>
              }
              extra={[
                <Button type="primary" key="login" onClick={() => window.location.href = '/login'}>
                  {t('common.backToLogin', '返回登入')}
                </Button>,
                <Button key="resend" onClick={() => setSubmitted(false)}>
                  {t('auth.resendEmail', '重新發送')}
                </Button>
              ]}
            />
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <Card className="auth-card">
          <div className="auth-logo">
            <img src="/logo.jpg" alt="On9.studio" />
            <h2>{t('auth.forgotPassword', '忘記密碼')}</h2>
            <p className="auth-subtitle">
              {t('auth.forgotPasswordDesc', '請輸入您的電子郵件，我們將發送重設密碼連結給您')}
            </p>
          </div>

          <Form
            name="forgot-password"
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
                prefix={<MailOutlined />}
                placeholder={t('auth.email', '電子郵件')}
              />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" block>
                {t('auth.sendResetLink', '發送重設連結')}
              </Button>
            </Form.Item>

            <div className="auth-footer">
              <Link to="/login">
                <ArrowLeftOutlined /> {t('common.backToLogin', '返回登入')}
              </Link>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
