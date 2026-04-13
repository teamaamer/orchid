import React from 'react';

const SectionTitle = ({ title, subtitle, centered = true, className = '' }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''} ${className}`}>
      <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">
        {title}
      </h2>
      {subtitle && (
        <>
          <div className="w-24 h-px bg-accent mx-auto my-6"></div>
          <p className="text-lg text-text/70 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </>
      )}
    </div>
  );
};

export default SectionTitle;
