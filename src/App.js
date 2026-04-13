import React, { useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Mission from './components/sections/Mission';
import Vision from './components/sections/Vision';
import Philosophy from './components/sections/Philosophy';
import Agroforestry from './components/sections/Agroforestry';
import Community from './components/sections/Community';
import Contact from './components/sections/Contact';
import PreFooter from './components/sections/PreFooter';
import CursorGlow from './components/CursorGlow';

function App() {
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }, []);

  return (
    <div className="App">
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <Vision />
        <Philosophy />
        <Agroforestry />
        <Community />
        <Contact />
      </main>
      <PreFooter />
      <Footer />
    </div>
  );
}

export default App;
