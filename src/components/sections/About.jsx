import React from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import { CheckCircle2 } from 'lucide-react';
import aboutVideo from '../../assets/videos/QuienesSomos.mp4';
const About = () => {
  return (
    <AnimatedSection id="nosotros" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Video Container (Moved to right on desktop) */}
          <div className="order-1 lg:order-2 relative">
            <div className="absolute inset-0 bg-qmedic-primary/10 rounded-[2rem] transform translate-x-4 translate-y-4"></div>
            <div className="relative bg-qmedic-surface rounded-[2rem] w-full aspect-video flex items-center justify-center overflow-hidden border border-qmedic-border shadow-md">
              <video 
                autoPlay 
                loop 
                controls
                playsInline 
                className="w-full h-full object-cover"
              >
                <source src={aboutVideo} type="video/mp4" />
              </video>
            </div>
            

          </div>

          {/* Content (Moved to left on desktop) */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center space-x-2 bg-qmedic-surface px-4 py-2 rounded-full text-sm font-bold text-qmedic-primary mb-6 uppercase tracking-wider">
              <span>Sobre Nosotros</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-qmedic-darkest leading-tight mb-6">
              Combinamos ciencia, experiencia y tecnología.
            </h2>
            <p className="text-lg text-qmedic-muted mb-6 leading-relaxed">
              En QMEDIC nos dedicamos a mejorar la salud y el bienestar a través de la quiropráctica y terapias complementarias. No creemos en tratamientos genéricos: combinamos ciencia, experiencia y tecnología para tratar la causa raíz de tu dolor.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                "Tratamiento de la causa raíz, no solo los síntomas.",
                "Enfoque integral y multidisciplinario.",
                "Especialistas altamente certificados."
              ].map((item, idx) => (
                <div key={idx} className="flex items-start">
                  <CheckCircle2 className="text-qmedic-primary mt-1 mr-3 flex-shrink-0" size={20} />
                  <span className="text-qmedic-charcoal font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-6 mt-8">
              <a href="#contacto" className="inline-block bg-qmedic-darkest text-white px-8 py-4 rounded-full font-bold hover:bg-qmedic-primary transition-colors text-center shadow-lg hover:shadow-xl">
                Conoce Más de Nuestro Método
              </a>
              
              {/* Badge moved from video to inline content */}
              <div className="flex items-center space-x-4 bg-qmedic-surface/50 border border-qmedic-border rounded-2xl p-3 pr-6">
                <div className="bg-white text-qmedic-primary p-3 rounded-xl font-extrabold text-3xl shadow-sm">
                  27+
                </div>
                <div className="text-sm font-bold text-qmedic-darkest leading-tight">
                  Años Restaurando<br/><span className="text-qmedic-primary">Salud</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default About;
