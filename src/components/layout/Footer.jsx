import React from 'react';
import CircularLogo from '../ui/CircularLogo';

const Footer = () => {
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#mission' },
    { name: 'Vision', href: '#vision' },
    { name: 'Community', href: '#community' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-primary text-cream py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <CircularLogo size={100} />
          </div>
          <h3 className="font-serif text-3xl mb-2 text-cream">Honi's Orchard</h3>
          <p className="text-cream/70 text-sm">Heritage Agroforestry</p>
        </div>

        <div className="w-24 h-px bg-accent/30 mx-auto my-8"></div>

        <div className="text-center mb-8">
          <p className="text-cream/80 mb-2">Warsaw, Ontario, Canada</p>
          <p className="text-cream/60 text-sm">Kawartha Region</p>
        </div>

        <div className="flex justify-center space-x-8 mb-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm uppercase tracking-wider text-cream/70 hover:text-accent transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="text-center text-cream/50 text-sm">
          <p>&copy; {new Date().getFullYear()} Honi's Orchard. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
