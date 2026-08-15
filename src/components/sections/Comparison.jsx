import React from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import { XCircle, CheckCircle2 } from 'lucide-react';

const Comparison = () => {
  return (
    <AnimatedSection id="experiencia" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-qmedic-darkest mb-6">
            ¿Por qué elegir QMEDIC?
          </h2>
          <p className="text-xl text-qmedic-muted">
            Nuestro enfoque se distingue por ser completo, personalizado y enfocado en resultados reales a largo plazo, superando el modelo tradicional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Competitor / Traditional */}
          <div className="bg-qmedic-surface p-10 rounded-[2rem] border border-qmedic-border">
            <h3 className="text-2xl font-bold text-qmedic-muted text-center mb-8">
              Otros Centros Tradicionales
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start">
                <XCircle className="text-red-500 mr-4 flex-shrink-0" size={24} />
                <span className="text-lg text-qmedic-charcoal">Tratamientos aislados por terapia.</span>
              </li>
              <li className="flex items-start">
                <XCircle className="text-red-500 mr-4 flex-shrink-0" size={24} />
                <span className="text-lg text-qmedic-charcoal">Cobros adicionales por cada técnica empleada.</span>
              </li>
              <li className="flex items-start">
                <XCircle className="text-red-500 mr-4 flex-shrink-0" size={24} />
                <span className="text-lg text-qmedic-charcoal">Menor personalización integral del paciente.</span>
              </li>
            </ul>
          </div>

          {/* QMEDIC */}
          <div className="bg-qmedic-primary/5 p-10 rounded-[2rem] border-2 border-qmedic-primary relative shadow-lg">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-qmedic-primary text-white px-4 py-1 rounded-full text-sm font-bold tracking-widest uppercase shadow-md">
              El Método QMEDIC
            </div>
            <h3 className="text-2xl font-extrabold text-qmedic-primary text-center mb-8 mt-2">
              Atención Superior
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start">
                <CheckCircle2 className="text-qmedic-primary mr-4 flex-shrink-0" size={24} />
                <span className="text-lg text-qmedic-darkest font-medium">Diagnóstico y enfoque multidisciplinario.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-qmedic-primary mr-4 flex-shrink-0" size={24} />
                <span className="text-lg text-qmedic-darkest font-bold bg-yellow-100 px-2 rounded">Cero costo por terapia individual.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-qmedic-primary mr-4 flex-shrink-0" size={24} />
                <span className="text-lg text-qmedic-darkest font-medium">Tecnología propia de tracción computarizada.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-qmedic-primary mr-4 flex-shrink-0" size={24} />
                <span className="text-lg text-qmedic-darkest font-medium">Seguimiento exhaustivo post-sesión.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Comparison;
