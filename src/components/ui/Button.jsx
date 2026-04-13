import React, { useState } from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const [ripples, setRipples] = useState([]);
  
  const baseStyles = "relative overflow-hidden px-8 py-3 font-sans text-sm uppercase tracking-wider transition-all duration-500 border-2 hover:scale-105 hover:-translate-y-1 active:scale-95";
  
  const variants = {
    primary: "bg-primary text-background border-primary hover:bg-primary/90 hover:shadow-2xl hover:border-accent animate-glow",
    secondary: "bg-transparent text-primary border-primary hover:bg-primary hover:text-background hover:shadow-2xl hover:border-accent",
    accent: "bg-accent text-primary border-accent hover:bg-primary hover:text-background hover:border-primary",
  };

  const createRipple = (e) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    const newRipple = { x, y, size, id: Date.now() };
    setRipples([...ripples, newRipple]);
    
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={createRipple}
      {...props}
    >
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute bg-white/30 rounded-full animate-ping"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
          }}
        />
      ))}
      <span className="relative z-10">{children}</span>
    </button>
  );
};

export default Button;
