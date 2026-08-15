import React from 'react';
import PageHeader from '../components/ui/PageHeader';
import Contact from '../components/sections/Contact';

const ContactPage = () => {
  return (
    <div>
      <PageHeader title="Contacto" badge="Estamos para ayudarte" />
      <Contact />
    </div>
  );
};

export default ContactPage;
