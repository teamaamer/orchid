import React, { useEffect, useRef, useState } from 'react';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';

const Vision = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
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
  const visionCategories = [
    {
      title: 'Innovative',
      description: 'Pioneering agroforestry techniques that blend traditional wisdom with modern ecological science.',
      icon: '/Innovative.png',
    },
    {
      title: 'Community-Oriented',
      description: 'Building connections through education, shared experiences, and collaborative stewardship of the land.',
      icon: '/Community-Oriented.png',
    },
    {
      title: 'Economically Sound',
      description: 'Creating sustainable livelihoods that prove ecological farming can be both profitable and principled.',
      icon: '/Economically Sound.png',
    },
    {
      title: 'Ecologically Sound',
      description: 'Nurturing biodiversity and soil health through regenerative practices that heal and enrich the ecosystem.',
      icon: '/Economically Sound.png',
    },
    {
      title: 'Justice-Oriented',
      description: 'Ensuring equitable access to healthy food, land stewardship knowledge, and agricultural opportunities.',
      icon: '/Justice-Oriented.png',
    },
    {
      title: 'Animal Welfare',
      description: 'Honoring the dignity of all creatures through ethical, humane practices and respectful coexistence.',
      icon: '/Animal Welfare.png',
    },
  ];

  return (
    <section id="vision" className="py-24 bg-background relative overflow-hidden" ref={sectionRef}>
      <div className="absolute top-20 right-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse-slow"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`scroll-reveal ${isVisible ? 'visible' : ''}`}>
          <SectionTitle 
            title="Our Vision" 
            subtitle="Six pillars guiding our journey toward a regenerative future"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visionCategories.map((category, index) => (
            <div 
              key={index}
              className={`scroll-reveal ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <Card
                icon={category.icon}
                title={category.title}
                description={category.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Vision;
