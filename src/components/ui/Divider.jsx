import React from 'react';

const Divider = ({ className = '', variant = 'default' }) => {
  if (variant === 'ornate') {
    return (
      <div className={`flex items-center justify-center my-8 ${className}`}>
        <svg width="200" height="30" viewBox="0 0 200 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,15 L70,15" stroke="#D4A469" strokeWidth="1" opacity="0.5"/>
          <path d="M130,15 L200,15" stroke="#D4A469" strokeWidth="1" opacity="0.5"/>
          
          <g transform="translate(100, 15)">
            <path d="M0,-8 L2,-5 L2,5 L0,8 L-2,5 L-2,-5 Z" fill="#D4A469"/>
            <circle cx="0" cy="0" r="3" fill="#04282B"/>
          </g>
          
          <path d="M75,15 Q80,10 85,15" stroke="#D4A469" strokeWidth="1.5" fill="none"/>
          <path d="M115,15 Q120,10 125,15" stroke="#D4A469" strokeWidth="1.5" fill="none"/>
        </svg>
      </div>
    );
  }
  
  return (
    <div className={`flex items-center justify-center my-8 ${className}`}>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent to-transparent max-w-md"></div>
      <div className="mx-4 text-accent text-xl">✦</div>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent to-transparent max-w-md"></div>
    </div>
  );
};

export default Divider;
