import React from 'react';
import PageHeader from '../components/ui/PageHeader';
import Experience from '../components/sections/Experience';

const ExperiencePage = () => {
  return (
    <div>
      <PageHeader title="Experiencia" badge="Nuestro Método & Testimonios" />
      <Experience />
    </div>
  );
};

export default ExperiencePage;
