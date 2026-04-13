import React from 'react';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <SectionTitle 
          title="Get in Touch" 
          subtitle="We'd love to hear from you"
        />
        
        <div className="bg-background border border-accent/20 p-12">
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm uppercase tracking-wider text-primary mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-accent/30 bg-white focus:outline-none focus:border-accent transition-colors"
                  placeholder="Your first name"
                />
              </div>
              <div>
                <label className="block text-sm uppercase tracking-wider text-primary mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-accent/30 bg-white focus:outline-none focus:border-accent transition-colors"
                  placeholder="Your last name"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm uppercase tracking-wider text-primary mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 border border-accent/30 bg-white focus:outline-none focus:border-accent transition-colors"
                placeholder="your.email@example.com"
              />
            </div>
            
            <div>
              <label className="block text-sm uppercase tracking-wider text-primary mb-2">
                Message
              </label>
              <textarea
                rows="6"
                className="w-full px-4 py-3 border border-accent/30 bg-white focus:outline-none focus:border-accent transition-colors resize-none"
                placeholder="Tell us about your interest in Honi's Orchard..."
              ></textarea>
            </div>
            
            <div className="text-center pt-4">
              <Button variant="primary" type="submit">Send Message</Button>
            </div>
          </form>
        </div>

        <div className="mt-12 text-center text-text/60 text-sm">
          <p>Or reach us directly at</p>
          <p className="text-primary font-serif text-lg mt-2">hello@honisorchard.ca</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
