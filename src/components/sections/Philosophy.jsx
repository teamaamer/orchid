import React from 'react';
import SectionTitle from '../ui/SectionTitle';
import Divider from '../ui/Divider';

const Philosophy = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle 
          title="Our Philosophy" 
          subtitle="A commitment to the land, the community, and the future"
        />
        
        <div className="space-y-16">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="font-serif text-3xl text-primary mb-4">Connection to Land</h3>
              <p className="text-text/80 leading-relaxed">
                We believe that true stewardship begins with deep listening—to the soil beneath our feet, 
                the seasons that guide our work, and the intricate web of life that sustains us all. 
                Our practices honor the land not as a resource to be extracted, but as a living partner 
                in the journey toward abundance.
              </p>
            </div>
            <div className="bg-background p-8 border border-accent/20">
              <p className="text-lg font-serif text-primary/80 italic leading-relaxed">
                "The land is not merely soil and stone, but a tapestry of relationships—each thread 
                essential, each pattern sacred."
              </p>
            </div>
          </div>

          <Divider />

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="bg-background p-8 border border-accent/20 md:order-2">
              <p className="text-lg font-serif text-primary/80 italic leading-relaxed">
                "Biodiversity is not a luxury—it is the foundation of resilience, the insurance 
                of tomorrow's harvest."
              </p>
            </div>
            <div className="md:order-1">
              <h3 className="font-serif text-3xl text-primary mb-4">Ecological Responsibility</h3>
              <p className="text-text/80 leading-relaxed">
                Every decision we make is filtered through the lens of ecological integrity. 
                We cultivate biodiversity not as an afterthought, but as the very architecture of our farm. 
                From soil microbes to canopy dwellers, we create space for life in all its forms.
              </p>
            </div>
          </div>

          <Divider />

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="font-serif text-3xl text-primary mb-4">Community Impact</h3>
              <p className="text-text/80 leading-relaxed">
                Our orchard extends beyond its physical boundaries. We are woven into the fabric of the 
                Kawartha region, sharing knowledge, fostering connections, and building a community 
                of practice around regenerative agriculture. Together, we cultivate not just crops, 
                but culture.
              </p>
            </div>
            <div className="bg-background p-8 border border-accent/20">
              <p className="text-lg font-serif text-primary/80 italic leading-relaxed">
                "A farm is only as strong as the community it serves, and a community only as 
                nourished as the land it tends."
              </p>
            </div>
          </div>

          <Divider />

          <div className="text-center max-w-3xl mx-auto">
            <h3 className="font-serif text-3xl text-primary mb-6">Long-Term Sustainability</h3>
            <p className="text-text/80 leading-relaxed mb-6">
              We plant trees whose shade we may never sit beneath. We build soil for generations yet unborn. 
              Our work is measured not in seasons, but in decades—a patient investment in a future where 
              agriculture heals rather than harms, where abundance flows from diversity, and where the 
              land thrives alongside those who tend it.
            </p>
            <div className="w-32 h-px bg-accent mx-auto my-8"></div>
            <p className="text-lg font-serif text-primary/70 italic">
              This is our covenant with the earth: to leave it richer than we found it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
