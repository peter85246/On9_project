import React, { useState } from 'react';
import { Card, Form, Input, Button, message, Divider, Modal } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/pages/SettingsPage.css';

const SettingsPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, updateProfile } = useAuth();
  const [profileForm] = Form.useForm();
  const [passwordForm] = Form.useForm();
  const [isPasswordModalVisible, setIsPasswordModalVisible] = useState(false);

  // 初始化表單數據
  React.useEffect(() => {
    if (user) {
      profileForm.setFieldsValue({
        name: user.name,
        email: user.email,
        phone: user.phone
      });
    }
  }, [user, profileForm]);

  const handleProfileUpdate = async (values) => {
    const result = await updateProfile(values);
    if (result.success) {
      message.success(t('account.profileUpdated', '個人資料已更新'));
    } else {
      message.error(t('account.updateFailed', '更新失敗，請稍後再試'));
    }
  };

  const handlePasswordChange = async (values) => {
    // TODO: 接入後端 API
    console.log('Change password:', values);
    message.success(t('account.passwordChanged', '密碼已更新'));
    setIsPasswordModalVisible(false);
    passwordForm.resetFields();
  };

  return (
    <div className="settings-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">{t('account.settings', '帳號設定')}</h1>
          <Button onClick={() => navigate('/account')}>
            {t('common.back', '返回會員中心')}
          </Button>
        </div>

        <Card className="settings-card">
          <h2>{t('account.personalInfo', '個人資訊')}</h2>
          <Form
            form={profileForm}
            layout="vertical"
            onFinish={handleProfileUpdate}
            size="large"
          >
            <Form.Item
              name="name"
              label={t('auth.name', '姓名')}
              rules={[
                { required: true, message: t('auth.nameRequired', '請輸入姓名') },
                { min: 2, message: t('auth.nameMinLength', '姓名至少需要2個字元') },
                { max: 50, message: t('auth.nameMaxLength', '姓名不得超過50個字元') }
              ]}
            >
              <Input prefix={<UserOutlined />} placeholder={t('auth.name', '姓名')} />
            </Form.Item>

            <Form.Item
              name="email"
              label={t('auth.email', '電子郵件')}
              rules={[
                { required: true, message: t('auth.emailRequired', '請輸入電子郵件') },
                { type: 'email', message: t('auth.emailInvalid', '請輸入有效的電子郵件') }
              ]}
            >
              <Input prefix={<MailOutlined />} placeholder={t('auth.email', '電子郵件')} />
            </Form.Item>

            <Form.Item
              name="phone"
              label={t('auth.phone', '電話')}
              rules={[
                { pattern: /^09\d{8}$/, message: t('auth.phoneInvalid', '請輸入有效的手機號碼（格式：09xxxxxxxx）') }
              ]}
            >
              <Input prefix={<PhoneOutlined />} placeholder={t('auth.phone', '電話')} />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" size="large">
                {t('account.saveChanges', '儲存變更')}
              </Button>
            </Form.Item>
          </Form>

          <Divider />

          <h2>{t('account.security', '安全性設定')}</h2>
          <div className="security-section">
            <div className="security-item">
              <div>
                <h3>{t('account.password', '密碼')}</h3>
                <p className="security-desc">{t('account.passwordDesc', '定期更新密碼以保護您的帳號安全')}</p>
              </div>
              <Button onClick={() => setIsPasswordModalVisible(true)}>
                {t('account.changePassword', '變更密碼')}
              </Button>
            </div>
          </div>
        </Card>

        {/* 變更密碼 Modal */}
        <Modal
          title={t('account.changePassword', '變更密碼')}
          open={isPasswordModalVisible}
          onCancel={() => {
            setIsPasswordModalVisible(false);
            passwordForm.resetFields();
          }}
          footer={null}
        >
          <Form
            form={passwordForm}
            layout="vertical"
            onFinish={handlePasswordChange}
          >
            <Form.Item
              name="currentPassword"
              label={t('account.currentPassword', '目前密碼')}
              rules={[{ required: true, message: t('auth.passwordRequired', '請輸入密碼') }]}
            >
              <Input.Password prefix={<LockOutlined />} />
            </Form.Item>

            <Form.Item
              name="newPassword"
              label={t('account.newPassword', '新密碼')}
              rules={[
                { required: true, message: t('auth.passwordRequired', '請輸入密碼') },
                { min: 6, message: t('auth.passwordMinLength', '密碼至少需要6個字元') },
                { max: 20, message: t('auth.passwordMaxLength', '密碼不得超過20個字元') }
              ]}
            >
              <Input.Password prefix={<LockOutlined />} />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              label={t('auth.confirmPassword', '確認新密碼')}
              dependencies={['newPassword']}
              rules={[
                { required: true, message: t('auth.confirmPasswordRequired', '請確認密碼') },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('newPassword') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error(t('auth.passwordMismatch', '兩次輸入的密碼不一致')));
                  }
                })
              ]}
            >
              <Input.Password prefix={<LockOutlined />} />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" block>
                {t('account.updatePassword', '更新密碼')}
              </Button>
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </div>
  );
};

export default SettingsPage;
