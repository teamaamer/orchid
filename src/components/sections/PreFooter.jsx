import React, { useEffect, useState } from 'react';

const PreFooter = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="w-full py-20 md:py-32 relative overflow-hidden" style={{ backgroundColor: '#F3EEDD' }}>
      <div 
        className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/20 pointer-events-none transition-transform duration-300"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      ></div>
      <div className="absolute top-10 left-10 w-40 h-40 bg-accent/10 rounded-full blur-2xl animate-float"></div>
      <div className="absolute bottom-10 right-10 w-56 h-56 bg-primary/10 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex justify-center mb-12">
          <div className="w-48 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
        </div>
        
        <div className="flex justify-center">
          <div className="relative group w-full">
            <div className="absolute -inset-6 bg-gradient-to-r from-accent/10 via-accent/5 to-accent/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative bg-white/40 backdrop-blur-sm rounded-3xl p-12 md:p-16 shadow-2xl border border-white/60">
              <img 
                src="/pre-footer.png" 
                alt="Honi's Orchard - Heritage Agroforestry" 
                className="w-full max-w-5xl h-auto object-contain mx-auto transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
        
        <div className="flex justify-center mt-12">
          <div className="w-48 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
        </div>
        
        <div className="text-center mt-16">
          <p className="text-base md:text-lg font-serif italic text-primary/60 tracking-widest">
            Heritage · Agroforestry · Community
          </p>
        </div>
      </div>
    </section>
  );
};

export default PreFooter;
