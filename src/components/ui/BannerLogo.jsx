import React from 'react';

const BannerLogo = ({ width = 300, height = 'auto', className = '' }) => {
  return (
    <div className={className}>
      <img 
        src="/logo.png" 
        alt="Honi's Orchard" 
        style={{ width: width, height: height }}
        className="object-contain"
      />
    </div>
  );
};

export default BannerLogo;
