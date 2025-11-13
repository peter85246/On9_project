import React from 'react';
import { Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import '../../styles/components/LoadingSpinner.css';

const LoadingSpinner = ({ size = 'default', tip, fullscreen = false }) => {
  const antIcon = <LoadingOutlined style={{ fontSize: size === 'large' ? 48 : 24 }} spin />;

  const spinner = (
    <div className={`loading-spinner ${fullscreen ? 'loading-spinner-fullscreen' : ''}`}>
      <Spin indicator={antIcon} tip={tip} size={size} />
    </div>
  );

  return spinner;
};

export default LoadingSpinner;
