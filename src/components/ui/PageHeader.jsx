import React from 'react';
import bgImage from '../../assets/img/FOTO-4-CONSUL-1-scaled.jpg';

const PageHeader = ({ title, badge = "Más de 27 años de experiencia" }) => {
  return (
    <div className="relative pt-32 pb-24 md:pt-40 md:pb-32 flex items-center justify-center text-center overflow-hidden mt-[80px] lg:mt-0">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={bgImage} alt="Fondo QMEDIC" className="w-full h-full object-cover grayscale-[20%]" />
        <div className="absolute inset-0 bg-qmedic-darkest/70"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center">
        {badge && (
          <div className="bg-qmedic-primary text-white text-sm md:text-base font-bold py-1.5 px-4 mb-6 shadow-md tracking-wider">
            {badge}
          </div>
        )}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white drop-shadow-lg tracking-tight">
          {title}
        </h1>
      </div>
    </div>
  );
};

export default PageHeader;
