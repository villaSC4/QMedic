import React from 'react';
import PageHeader from '../components/ui/PageHeader';
import About from '../components/sections/About';

const AboutPage = () => {
  return (
    <div>
      <PageHeader title="Nosotros" badge="Más de 27 años de experiencia" />
      <About />
    </div>
  );
};

export default AboutPage;
