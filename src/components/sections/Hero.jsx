import React from 'react';

const Hero = () => {
  return (
    <section className="w-full min-h-screen flex items-center justify-center py-20 px-6" style={{ backgroundColor: '#F7F0D6' }}>
      <div className="w-full">
        
        <div className="bg-white/50 backdrop-blur-md rounded-[3rem] p-8 md:p-12 shadow-2xl mx-6 border border-white/60 animate-fadeIn">
          
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl group">
            <img 
              src="/farm.jpg" 
              alt="Honi's Orchard Farm" 
              className="w-full h-[500px] md:h-[600px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
            <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/70 to-primary/90 transition-opacity duration-500 group-hover:opacity-90"></div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-white/5 via-transparent to-white/10 pointer-events-none"></div>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 md:px-12">
              
              <div className="mb-6 animate-slideDown">
                <svg viewBox="0 0 300 60" className="w-64 md:w-80 mx-auto">
                  <path id="curve" d="M 30,40 Q 150,10 270,40" fill="transparent"/>
                  <text className="text-sm md:text-base tracking-[0.3em]" fill="#F7F0D6" fontFamily="serif" fontWeight="500">
                    <textPath href="#curve" startOffset="50%" textAnchor="middle">
                      HONI'S ORCHARD
                    </textPath>
                  </text>
                </svg>
              </div>

              <h1 className="font-serif text-5xl md:text-7xl text-[#F7F0D6] mb-4 leading-tight animate-fadeInUp drop-shadow-lg">
                Rooted in Story
              </h1>
              
              <p className="font-serif text-2xl md:text-3xl text-[#F7F0D6]/90 italic animate-fadeInUp animation-delay-200 drop-shadow-md">
                Grown with Purpose
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-6 px-4 animate-fadeInUp animation-delay-400">
            <div className="flex-shrink-0 mt-1 animate-pulse-slow">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
            </div>
            
            <p className="text-base md:text-lg leading-relaxed" style={{ color: '#8B7D6B' }}>
              This orchard cherishes the original joy from which it derives its name. Rooted in story and land, it offers a haven for nurturing biodiversity, cultivating community, and honoring the wisdom of agroforestry. The badge encircled here is the heart of a farm, uplifted and dignified, a promise to the earth and those who tend it with care.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
