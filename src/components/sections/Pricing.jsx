import React from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import { Sparkles, ArrowRight } from 'lucide-react';

const Pricing = () => {
  return (
    <AnimatedSection id="tarifas" className="py-24 bg-qmedic-darkest text-white relative overflow-hidden">
      {/* Background Decorators */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-qmedic-primary/20 blur-3xl rounded-full" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-qmedic-light/20 blur-3xl rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              Modelo de Atención y Tarifas Transparentes
            </h2>
            <p className="text-xl text-qmedic-lighter mb-10">
              A diferencia de otras clínicas, en QMEDIC te ofrecemos una atención verdaderamente integral.
            </p>
            
            <div className="bg-white/10 backdrop-blur-md border-l-4 border-qmedic-light p-8 rounded-r-2xl">
              <div className="flex items-center mb-3">
                <Sparkles className="text-yellow-400 mr-3" size={28} />
                <h3 className="text-2xl font-bold text-white tracking-wide">REGLA DE ORO</h3>
              </div>
              <p className="text-lg text-qmedic-surface font-medium leading-relaxed">
                <strong className="text-white">NO COBRAMOS POR TERAPIA INDIVIDUAL.</strong> Cada sesión integra una combinación de terapias personalizadas según el diagnóstico de tu cuerpo.
              </p>
            </div>
          </div>

          {/* Pricing Card */}
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 text-qmedic-charcoal shadow-2xl relative">
            <div className="absolute -top-6 right-8 bg-red-500 text-white px-6 py-2 rounded-full font-black text-sm uppercase tracking-wider shadow-lg shadow-red-500/30 transform rotate-3">
              🔥 50% DSCTO. 1ra SESIÓN
            </div>

            <h3 className="text-3xl font-extrabold text-center mb-10 text-qmedic-darkest">
              Invierte en tu Salud
            </h3>

            <div className="space-y-6 mb-8">
              <div className="flex justify-between items-center pb-6 border-b border-qmedic-border border-dashed">
                <span className="text-lg font-medium text-qmedic-muted">Evaluación Especializada</span>
                <span className="text-xl font-bold text-qmedic-darkest">S/ 60</span>
              </div>
              <div className="flex justify-between items-center pb-6 border-b border-qmedic-border border-dashed">
                <span className="text-lg font-medium text-qmedic-muted">Sesión Integral de Terapias</span>
                <span className="text-xl font-bold text-qmedic-darkest">S/ 120</span>
              </div>
            </div>

            <div className="bg-qmedic-surface rounded-2xl p-6 text-center mb-8 border border-qmedic-primary/10">
              <p className="text-sm font-bold text-qmedic-primary uppercase tracking-widest mb-2">Promoción Primera Atención</p>
              <div className="flex items-center justify-center space-x-4 mb-2">
                <span className="text-2xl text-qmedic-muted line-through font-medium">S/ 180</span>
                <span className="text-6xl font-black text-qmedic-darkest">S/ 120</span>
              </div>
              <p className="text-sm text-qmedic-muted font-medium">(Consulta + Sesión completa)</p>
            </div>

            <a 
              href="https://wa.me/51925602615?text=Hola,%20deseo%20aprovechar%20la%20promoción%20de%20primera%20atención%20(Consulta%20+%20Sesión)%20por%20S/%20120"
              target="_blank"
              rel="noreferrer"
              className="w-full bg-qmedic-primary hover:bg-qmedic-dark text-white text-xl font-bold py-5 rounded-2xl flex items-center justify-center transition-all shadow-xl hover:shadow-qmedic-primary/40 group"
            >
              Agendar Promoción
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

        </div>
      </div>
    </AnimatedSection>
  );
};

export default Pricing;
