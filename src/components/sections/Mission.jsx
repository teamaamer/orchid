import React, { useEffect, useRef, useState } from 'react';
import SectionTitle from '../ui/SectionTitle';

const Mission = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    const currentRef = sectionRef.current;
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section id="mission" className="py-24 bg-white relative overflow-hidden" ref={sectionRef}>
      <div className="absolute top-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className={`scroll-reveal ${isVisible ? 'visible' : ''}`}>
          <SectionTitle 
            title="Our Mission" 
            subtitle="A small working farm serving as a hub for agroforestry development"
          />
        </div>
        
        <p className={`text-lg md:text-xl text-text/80 leading-relaxed max-w-3xl mx-auto scroll-reveal ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
          Located in Warsaw, Ontario, Canada, Honi's Orchard stands as a living testament 
          to the power of regenerative agriculture in the Kawartha region. We are dedicated 
          to demonstrating that farming can be both ecologically sound and economically viable, 
          creating a model for sustainable land stewardship that honors the earth and serves the community.
        </p>
        
        <div className="mt-12 pt-12 border-t border-accent/20">
          <p className="text-lg text-text/70 leading-relaxed animate-fadeInUp animation-delay-400">
            We are dedicated to demonstrating that agriculture can be both productive and regenerative, 
            creating landscapes that nurture biodiversity, strengthen communities, and honor the wisdom 
            of the land.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Mission;
