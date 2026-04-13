import React from 'react';

const CircularLogo = ({ size = 192, className = '' }) => {
  return (
    <div className={className}>
      <img 
        src="/logo.png" 
        alt="Honi's Orchard Logo" 
        style={{ width: size, height: size }}
        className="object-contain"
      />
    </div>
  );
};

export default CircularLogo;
