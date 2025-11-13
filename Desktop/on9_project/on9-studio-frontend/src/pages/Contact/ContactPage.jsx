import React from 'react';
import { Form, Input, Button, Card, Row, Col, message } from 'antd';
import { MailOutlined, PhoneOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import '../../styles/pages/ContactPage.css';

const { TextArea } = Input;

const ContactPage = () => {
  const { t } = useTranslation();

  const onFinish = (values) => {
    console.log('Contact form:', values);
    message.success(t('contact.success', '訊息已送出，我們會盡快回覆您！'));
  };

  return (
    <div className="contact-page">
      <div className="container">
        <h1 className="page-title">{t('common.contact')}</h1>

        <Row gutter={[48, 48]}>
          <Col xs={24} md={12}>
            <Card className="contact-info-card">
              <h2>聯絡資訊</h2>

              <div className="contact-item">
                <PhoneOutlined className="contact-icon" />
                <div>
                  <h4>電話</h4>
                  <p>+886-2-1234-5678</p>
                  <p className="contact-hours">週一至週五 10:00 - 20:00</p>
                </div>
              </div>

              <div className="contact-item">
                <MailOutlined className="contact-icon" />
                <div>
                  <h4>電子郵件</h4>
                  <p>contact@On9.studio</p>
                  <p className="contact-hours">24小時內回覆</p>
                </div>
              </div>

              <div className="contact-item">
                <EnvironmentOutlined className="contact-icon" />
                <div>
                  <h4>地址</h4>
                  <p>台北市信義區信義路五段7號</p>
                  <p className="contact-hours">週一至週日 11:00 - 21:00</p>
                </div>
              </div>
            </Card>
          </Col>

          <Col xs={24} md={12}>
            <Card className="contact-form-card">
              <h2>聯絡表單</h2>
              <Form
                name="contact"
                layout="vertical"
                onFinish={onFinish}
                size="large"
              >
                <Form.Item
                  name="name"
                  label="姓名"
                  rules={[{ required: true, message: '請輸入姓名' }]}
                >
                  <Input placeholder="您的姓名" />
                </Form.Item>

                <Form.Item
                  name="email"
                  label="電子郵件"
                  rules={[
                    { required: true, message: '請輸入電子郵件' },
                    { type: 'email', message: '請輸入有效的電子郵件' }
                  ]}
                >
                  <Input placeholder="your@email.com" />
                </Form.Item>

                <Form.Item
                  name="phone"
                  label="電話"
                >
                  <Input placeholder="您的電話（選填）" />
                </Form.Item>

                <Form.Item
                  name="message"
                  label="訊息"
                  rules={[{ required: true, message: '請輸入訊息內容' }]}
                >
                  <TextArea
                    rows={6}
                    placeholder="請輸入您的問題或建議..."
                  />
                </Form.Item>

                <Form.Item>
                  <Button type="primary" htmlType="submit" block size="large">
                    送出訊息
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default ContactPage;
