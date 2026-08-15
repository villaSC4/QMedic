import React, { useRef, useEffect } from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Award, ArrowRight } from 'lucide-react';
import aboutVideo from '../../assets/videos/QuienesSomos.mp4';

const About = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Attempt to play when in view
            if (videoRef.current) {
              videoRef.current.play().catch((err) => {
                console.warn("Navegador bloqueó el autoplay con sonido:", err);
              });
            }
          } else {
            // Pause when out of view
            if (videoRef.current) {
              videoRef.current.pause();
            }
          }
        });
      },
      { threshold: 0.5 } // Trigger when 50% of video is visible
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  return (
    <AnimatedSection id="nosotros" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 -left-20 w-72 h-72 bg-qmedic-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-50/70 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center space-x-2 bg-qmedic-surface px-4 py-2 rounded-full text-xs md:text-sm font-bold text-qmedic-primary mb-6 uppercase tracking-wider border border-qmedic-border shadow-sm">
              <ShieldCheck size={16} />
              <span>¿Quiénes Somos? — QMEDIC</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-extrabold text-qmedic-darkest leading-tight mb-6">
              Más de 27 años dedicados a tu salud y bienestar vertebral
            </h2>
            
            <p className="text-base md:text-lg text-qmedic-charcoal mb-4 leading-relaxed font-medium">
              <strong>Qmedic</strong> es un centro médico especializado dedicado a mejorar la salud y el bienestar de nuestros pacientes a través de la quiropráctica y terapias complementarias de vanguardia.
            </p>
            
            <p className="text-sm md:text-base text-qmedic-muted mb-8 leading-relaxed">
              Con más de 27 años de experiencia en Lima, nos enorgullece ofrecer tratamientos integrales y personalizados que alivian el dolor, corrigen la postura y promueven la salud óptima tratando la causa raíz de tu molestia.
            </p>
            
            <div className="space-y-4 mb-10">
              {[
                {
                  title: "Tratamiento de la causa raíz, no solo los síntomas.",
                  desc: "Evaluamos integralmente la columna para solucionar el origen mecánico y nervioso del dolor."
                },
                {
                  title: "Enfoque integral y multidisciplinario.",
                  desc: "Combinamos quiropráctica, fisioterapia, tracción y acupuntura sin costo por terapia individual."
                },
                {
                  title: "Especialistas altamente certificados.",
                  desc: "Equipo clínico con décadas de experiencia y actualización continua en salud vertebral."
                }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  whileHover={{ x: 6 }}
                  className="flex items-start bg-qmedic-surface/70 hover:bg-qmedic-surface p-4 rounded-2xl border border-qmedic-border transition-all duration-300 shadow-sm"
                >
                  <CheckCircle2 className="text-qmedic-primary mt-1 mr-3.5 flex-shrink-0" size={22} />
                  <div>
                    <h4 className="text-sm md:text-base font-extrabold text-qmedic-darkest">{item.title}</h4>
                    <p className="text-xs md:text-sm text-qmedic-muted mt-0.5">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <motion.a 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="https://wa.me/51925602615?text=Hola,%20deseo%20conocer%20más%20sobre%20el%20método%20QMEDIC%20y%20agendar%20una%20cita"
                target="_blank"
                rel="noreferrer"
                className="bg-qmedic-darkest hover:bg-qmedic-primary text-white px-8 py-4 rounded-2xl font-bold text-sm md:text-base transition-all duration-300 text-center shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
              >
                <span>Conoce Nuestro Método</span>
                <ArrowRight size={18} />
              </motion.a>
              
              <motion.div 
                whileHover={{ y: -4 }}
                className="flex items-center space-x-4 bg-qmedic-surface border border-qmedic-border rounded-2xl p-3 pr-6 shadow-sm"
              >
                <div className="bg-qmedic-primary text-white p-3 rounded-xl font-black text-2xl md:text-3xl shadow-sm">
                  27+
                </div>
                <div className="text-xs md:text-sm font-bold text-qmedic-darkest leading-snug">
                  Años Restaurando<br/><span className="text-qmedic-primary font-black">Salud & Movilidad</span>
                </div>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-6 flex items-center space-x-4 bg-white border border-qmedic-border rounded-2xl p-4 shadow-sm inline-flex"
            >
              <div className="w-12 h-12 rounded-xl bg-yellow-100 text-yellow-600 flex items-center justify-center font-bold">
                <Award size={28} />
              </div>
              <div>
                <p className="text-xs font-black text-qmedic-darkest uppercase tracking-wider">Calidad Garantizada</p>
                <p className="text-xs text-qmedic-muted">Técnicas 100% no invasivas</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-qmedic-primary/20 via-cyan-300/20 to-qmedic-light/20 rounded-[2.5rem] transform -rotate-1 filter blur-md"></div>
            
            <div className="relative bg-black rounded-[2rem] w-full aspect-video flex items-center justify-center overflow-hidden border-2 border-white/30 shadow-2xl">
              <video 
                ref={videoRef}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-contain"
              >
                <source src={aboutVideo} type="video/mp4" />
              </video>
            </div>
            
          </motion.div>

        </div>
      </div>
    </AnimatedSection>
  );
};

export default About;
