import React from 'react';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Services from '../components/sections/Services';
import Experience from '../components/sections/Experience';
import Pricing from '../components/sections/Pricing';
import Contact from '../components/sections/Contact';

const HomePage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <About />
      <Services />
      <Experience />
      <Pricing />
      <Contact />
    </div>
  );
};

export default HomePage;
