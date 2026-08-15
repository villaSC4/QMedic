import React from 'react';
import PageHeader from '../components/ui/PageHeader';
import Services from '../components/sections/Services';

const ServicesPage = () => {
  return (
    <div>
      <PageHeader title="Servicios" badge="Tratamientos Especializados" />
      <Services />
    </div>
  );
};

export default ServicesPage;
