import React from 'react';

const Card = ({ icon, title, description, className = '' }) => {
  return (
    <div className={`group relative bg-white border border-accent/20 p-8 text-center transition-all duration-500 hover:shadow-2xl hover:border-accent/60 hover:-translate-y-2 hover:scale-105 overflow-hidden ${className}`}>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer pointer-events-none"></div>
      
      {icon && (
        <div className="mb-4 flex justify-center">
          <div className="w-24 h-24 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
            {typeof icon === 'string' ? (
              <img src={icon} alt={title} className="w-full h-full object-contain" />
            ) : (
              <div className="text-accent">{icon}</div>
            )}
          </div>
        </div>
      )}
      <h3 className="text-xl font-serif text-primary mb-3">{title}</h3>
      <p className="text-text/80 leading-relaxed text-sm">{description}</p>
    </div>
  );
};

export default Card;
