import React from 'react';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';

const Community = () => {
  const offerings = [
    {
      title: 'Agro-Tourism',
      description: 'Experience the rhythms of farm life through seasonal tours, harvest celebrations, and immersive workshops that connect you to the source of your food.',
    },
    {
      title: 'Ecological Tourism',
      description: 'Explore our diverse ecosystems through guided nature walks, bird watching, and educational experiences that reveal the intricate beauty of agroforestry.',
    },
    {
      title: 'Education Programs',
      description: 'From school groups to aspiring farmers, we offer hands-on learning opportunities in regenerative agriculture, soil health, and ecological stewardship.',
    },
    {
      title: 'Local Engagement',
      description: 'Join our community of practice through volunteer days, skill-shares, and collaborative projects that strengthen our regional food system.',
    },
  ];

  return (
    <section id="community" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle 
          title="Community & Tourism" 
          subtitle="Building connections through shared experiences on the land"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {offerings.map((offering, index) => (
            <div key={index} className="border-l-2 border-accent pl-6">
              <h3 className="font-serif text-2xl text-primary mb-3">{offering.title}</h3>
              <p className="text-text/80 leading-relaxed">{offering.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white border border-accent/20 p-12 text-center max-w-4xl mx-auto">
          <h3 className="font-serif text-3xl text-primary mb-4">Visit Us</h3>
          <p className="text-text/70 leading-relaxed mb-8 max-w-2xl mx-auto">
            Whether you're seeking inspiration, education, or simply a peaceful retreat into nature, 
            Honi's Orchard welcomes you. Come walk our trails, taste our harvests, and discover 
            what regenerative agriculture looks like in practice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary">Schedule a Visit</Button>
            <Button variant="secondary">Learn More</Button>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-primary/5 border border-primary/10 px-8 py-6 rounded">
            <p className="text-sm uppercase tracking-widest text-primary/60 mb-2">Location</p>
            <p className="text-xl font-serif text-primary">Warsaw, Ontario, Canada</p>
            <p className="text-text/60 mt-1">Kawartha Region</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
