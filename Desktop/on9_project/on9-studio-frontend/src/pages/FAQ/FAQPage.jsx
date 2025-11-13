import React from 'react';
import { Collapse } from 'antd';
import { useTranslation } from 'react-i18next';
import { mockFAQs } from '../../data/mockData';
import '../../styles/pages/FAQPage.css';

const FAQPage = () => {
  const { t, i18n } = useTranslation();

  const faqsByCategory = {
    order: mockFAQs.filter(f => f.category === 'order'),
    shipping: mockFAQs.filter(f => f.category === 'shipping'),
    return: mockFAQs.filter(f => f.category === 'return'),
    payment: mockFAQs.filter(f => f.category === 'payment')
  };

  const renderFAQItems = (faqs) => {
    return faqs.map(faq => ({
      key: faq.id.toString(),
      label: i18n.language.startsWith('zh') ? faq.question : faq.questionEn,
      children: <p>{faq.answer}</p>
    }));
  };

  return (
    <div className="faq-page">
      <div className="container">
        <h1 className="page-title">{t('faq.title')}</h1>

        <div className="faq-section">
          <h2 className="faq-category-title">{t('faq.orderTitle')}</h2>
          <Collapse items={renderFAQItems(faqsByCategory.order)} defaultActiveKey={['1']} />
        </div>

        <div className="faq-section">
          <h2 className="faq-category-title">{t('faq.shippingTitle')}</h2>
          <Collapse items={renderFAQItems(faqsByCategory.shipping)} />
        </div>

        <div className="faq-section">
          <h2 className="faq-category-title">{t('faq.returnTitle')}</h2>
          <Collapse items={renderFAQItems(faqsByCategory.return)} />
        </div>

        <div className="faq-section">
          <h2 className="faq-category-title">{t('faq.paymentTitle')}</h2>
          <Collapse items={renderFAQItems(faqsByCategory.payment)} />
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
