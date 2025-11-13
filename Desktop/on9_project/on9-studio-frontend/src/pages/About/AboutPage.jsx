import React from 'react';
import { Row, Col } from 'antd';
import { useTranslation } from 'react-i18next';
import '../../styles/pages/AboutPage.css';

const AboutPage = () => {
  const { t, i18n } = useTranslation();

  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="container">
          <h1>{t('about.title')}</h1>
          <p className="hero-subtitle">{t('header.slogan')}</p>
        </div>
      </div>

      <div className="container">
        <section className="about-section">
          <Row gutter={[48, 48]} align="middle">
            <Col xs={24} md={12}>
              <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600" alt="About" className="about-image" />
            </Col>
            <Col xs={24} md={12}>
              <h2>{t('about.brandStory')}</h2>
              <p>On9.studio 創立於2025年，致力於為現代都會女性打造舒適、時尚且實用的服飾。</p>
              <p>我們相信，每一件衣服都應該能夠陪伴妳度過生活中的每一個重要時刻。不只是穿搭，更是每天的小小心情。</p>
              <p>讓妳出門前少一點煩惱，是我們最大的心願。</p>
            </Col>
          </Row>
        </section>

        <section className="about-section">
          <Row gutter={[48, 48]} align="middle">
            <Col xs={24} md={12} order={2}>
              <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600" alt="Vision" className="about-image" />
            </Col>
            <Col xs={24} md={12} order={1}>
              <h2>{t('about.vision')}</h2>
              <p>成為亞洲最受歡迎的線上服飾品牌，提供高品質且平價的時尚選擇。</p>
              <p>我們追求永續發展，關注環保材質，為地球盡一份心力。</p>
            </Col>
          </Row>
        </section>

        <section className="about-section">
          <h2 className="text-center">{t('about.values')}</h2>
          <Row gutter={[32, 32]}>
            <Col xs={24} sm={12} md={6}>
              <div className="value-card">
                <h3>品質第一</h3>
                <p>嚴選優質材料，確保每件商品都達到最高標準。</p>
              </div>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <div className="value-card">
                <h3>顧客至上</h3>
                <p>以客戶需求為導向，提供最佳的購物體驗。</p>
              </div>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <div className="value-card">
                <h3>永續環保</h3>
                <p>關注環境保護，選用環保材質與包裝。</p>
              </div>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <div className="value-card">
                <h3>創新設計</h3>
                <p>不斷創新，提供獨特且時尚的設計。</p>
              </div>
            </Col>
          </Row>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
