import React from 'react';
import { Layout, Row, Col } from 'antd';
import {
  FacebookOutlined,
  InstagramOutlined,
  TwitterOutlined,
  YoutubeOutlined,
  MailOutlined,
  PhoneOutlined
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import '../../styles/layout/Footer.css';

const { Footer: AntFooter } = Layout;

const AppFooter = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <AntFooter className="app-footer">
      <div className="footer-container">
        <Row gutter={[32, 32]}>
          {/* Brand Section */}
          <Col xs={24} sm={24} md={8}>
            <div className="footer-brand">
              <div className="footer-logo">
                <img src="/logo.jpg" alt="On9.studio" />
                <h3>On9.studio</h3>
              </div>
              <p className="footer-slogan">{t('header.slogan')}</p>
              <p className="footer-sub-slogan">{t('header.subSlogan')}</p>

              <div className="footer-social">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                  <FacebookOutlined />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  <InstagramOutlined />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                  <TwitterOutlined />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                  <YoutubeOutlined />
                </a>
              </div>
            </div>
          </Col>

          {/* Customer Service */}
          <Col xs={24} sm={12} md={5}>
            <div className="footer-section">
              <h4>{t('footer.customerService')}</h4>
              <ul className="footer-links">
                <li><Link to="/about">{t('common.about')}</Link></li>
                <li><Link to="/contact">{t('common.contact')}</Link></li>
                <li><Link to="/faq">{t('common.faq')}</Link></li>
                <li><Link to="/shipping">{t('footer.shoppingGuide')}</Link></li>
              </ul>
            </div>
          </Col>

          {/* Product Links */}
          <Col xs={24} sm={12} md={5}>
            <div className="footer-section">
              <h4>{t('common.products')}</h4>
              <ul className="footer-links">
                <li><Link to="/products?category=tops">{t('products.tops')}</Link></li>
                <li><Link to="/products?category=bottoms">{t('products.bottoms')}</Link></li>
                <li><Link to="/products?category=dresses">{t('products.dresses')}</Link></li>
                <li><Link to="/products?category=outerwear">{t('products.outerwear')}</Link></li>
                <li><Link to="/products?category=accessories">{t('products.accessories')}</Link></li>
              </ul>
            </div>
          </Col>

          {/* Contact Info */}
          <Col xs={24} sm={24} md={6}>
            <div className="footer-section">
              <h4>{t('common.contact')}</h4>
              <ul className="footer-contact">
                <li>
                  <PhoneOutlined /> <span>+886-2-1234-5678</span>
                </li>
                <li>
                  <MailOutlined /> <span>contact@On9.studio</span>
                </li>
              </ul>
              <div className="footer-business-hours">
                <p><strong>{t('common.businessHours', '營業時間')}</strong></p>
                <p>{t('common.weekdays', '週一至週五')} 10:00 - 20:00</p>
                <p>{t('common.weekend', '週末假日')} 11:00 - 21:00</p>
              </div>
            </div>
          </Col>
        </Row>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-links">
            <Link to="/privacy">{t('footer.privacyPolicy')}</Link>
            <span className="footer-divider">|</span>
            <Link to="/terms">{t('footer.termsOfService')}</Link>
          </div>
          <p className="footer-copyright">
            © {currentYear} On9.studio {t('footer.copyright', '版權所有')}
          </p>
        </div>
      </div>
    </AntFooter>
  );
};

export default AppFooter;
