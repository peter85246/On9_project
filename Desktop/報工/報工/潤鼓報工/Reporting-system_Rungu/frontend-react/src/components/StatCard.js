import React from 'react';

const StatCard = ({ title, value, subtitle, icon, type }) => {
  const getIconClass = () => {
    switch (type) {
      case 'in-progress':
        return 'stat-card-icon in-progress';
      case 'completed':
        return 'stat-card-icon completed';
      case 'pending':
        return 'stat-card-icon pending';
      case 'machines':
        return 'stat-card-icon machines';
      case 'employees':
        return 'stat-card-icon employees';
      case 'orders':
        return 'stat-card-icon orders';
      case 'products':
        return 'stat-card-icon products';
      case 'active-machines':
        return 'stat-card-icon active-machines';
      case 'total-orders':
        return 'stat-card-icon total-orders';
      case 'incomplete':
        return 'stat-card-icon incomplete';
      default:
        return 'stat-card-icon';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'in-progress':
        return '⚡';
      case 'completed':
        return '✓';
      case 'pending':
        return '⏸️';
      case 'machines':
        return '🏭';
      case 'employees':
        return '👥';
      case 'orders':
        return '📋';
      case 'products':
        return '📦';
      case 'active-machines':
        return '✅';
      case 'total-orders':
        return '📊';
      case 'incomplete':
        return '⏳';
      default:
        return icon || '📈';
    }
  };

  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <div className="stat-card-title">{title}</div>
        <div className={getIconClass()}>
          {getIcon()}
        </div>
      </div>
      <div className="stat-card-value">{value}</div>
      {subtitle && (
        <div className="stat-card-subtitle">{subtitle}</div>
      )}
    </div>
  );
};

export default StatCard;
