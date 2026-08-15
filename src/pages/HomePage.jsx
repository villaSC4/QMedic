import React from 'react';
import Hero from '../components/sections/Hero';

const HomePage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      {/* Spacer for overlapping cards from Hero */}
      <div className="h-32 bg-qmedic-surface w-full"></div>
    </div>
  );
};

export default HomePage;
