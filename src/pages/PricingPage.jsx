import React from 'react';
import PageHeader from '../components/ui/PageHeader';
import Pricing from '../components/sections/Pricing';

const PricingPage = () => {
  return (
    <div>
      <PageHeader title="Tarifas" badge="Inversión en tu Salud" />
      <Pricing />
    </div>
  );
};

export default PricingPage;
