import React from 'react';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';

const Agroforestry = () => {
  const systems = [
    {
      title: 'Alley Cropping',
      description: 'Rows of trees or shrubs planted alongside agricultural crops, creating productive corridors that enhance yields, protect soil, and provide diverse harvests throughout the seasons.',
      icon: '/Alley Cropping.png',
    },
    {
      title: 'Silvopasture',
      description: 'The intentional integration of trees, forage, and livestock—a harmonious system where animals graze beneath the canopy, benefiting from shade while enriching the land.',
      icon: '/Silvopasture.png',
    },
    {
      title: 'Forest Farming',
      description: 'Cultivating specialty crops beneath the forest canopy—mushrooms, medicinal herbs, and shade-loving plants that thrive in the dappled light of woodland spaces.',
      icon: '/Forest Farming.png',
    },
    {
      title: 'Woody Polyculture',
      description: 'Diverse plantings of trees, shrubs, and perennials designed to mimic natural forest ecosystems—layered, resilient, and abundantly productive across multiple strata.',
      icon: '/Woody Polyculture.png',
    },
  ];

  return (
    <section className="py-24 bg-primary text-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-background mb-4">
            Agroforestry Systems
          </h2>
          <div className="w-24 h-px bg-accent mx-auto my-6"></div>
          <p className="text-lg text-background/70 max-w-2xl mx-auto leading-relaxed">
            Integrating trees and agriculture to create resilient, productive landscapes
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {systems.map((system, index) => (
            <div 
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-accent/30 p-8 text-center transition-all duration-500 hover:bg-white/10 hover:border-accent/50 hover:-translate-y-2 hover:scale-105 hover:shadow-2xl animate-fadeInUp"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="mb-4 flex justify-center">
                <div className="w-24 h-24 flex items-center justify-center">
                  {typeof system.icon === 'string' ? (
                    <img src={system.icon} alt={system.title} className="w-full h-full object-contain" />
                  ) : (
                    <div className="text-accent">{system.icon}</div>
                  )}
                </div>
              </div>
              <h3 className="text-xl font-serif text-background mb-3">{system.title}</h3>
              <p className="text-background/70 leading-relaxed text-sm">{system.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-background/60 italic max-w-3xl mx-auto leading-relaxed">
            Each system is carefully designed to work with nature's patterns, creating landscapes 
            that are productive, beautiful, and ecologically sound.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Agroforestry;
