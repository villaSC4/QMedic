import React, { useState } from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  XCircle, 
  Play, 
  X, 
  Star, 
  Building2, 
  Sparkles, 
  Quote, 
  ShieldCheck,
  Volume2,
  Maximize2
} from 'lucide-react';

import espacioImg from '../../assets/img/Espacio.jpg';
import consul2Img from '../../assets/img/FOTO-2-CONSUL-2-scaled.jpg';
import consul1Img from '../../assets/img/FOTO-4-CONSUL-1-scaled.jpg';

import test1Video from '../../assets/videos/Testimonio-1-editado-1.mp4';
import test2Video from '../../assets/videos/Testimonio-2-editado.mp4';
import test3Video from '../../assets/videos/Testimonio-3-editado.mp4';

const testimonials = [
  {
    id: 1,
    name: "Paciente QMEDIC",
    condition: "Hernia Discal Lumbar & Ciática",
    title: "Alivio del dolor ciático y recuperación de movilidad",
    video: test1Video,
    badge: "Caso de Éxito",
    stars: 5,
    quote: "Llegué con un dolor lumbar intenso que no me dejaba caminar con normalidad. Gracias a la combinación de tracción y quiropráctica, el alivio fue inmediato desde las primeras sesiones."
  },
  {
    id: 2,
    name: "Paciente QMEDIC",
    condition: "Tensión Cervical Crónica",
    title: "Tratamiento de contracturas y rigidez de cuello",
    video: test2Video,
    badge: "Testimonio Real",
    stars: 5,
    quote: "El enfoque multidisciplinario hace toda la diferencia. No te cobran por terapia individual, sino que te aplican todo lo que tu columna necesita en una sola sesión."
  },
  {
    id: 3,
    name: "Paciente QMEDIC",
    condition: "Desalineamiento Vertebral",
    title: "Rehabilitación postural y bienestar general",
    video: test3Video,
    badge: "100% Recomendado",
    stars: 5,
    quote: "Más de 27 años de experiencia se notan en la calidad de atención de los especialistas y la tecnología avanzada de sus equipos de tracción computarizada."
  }
];

const facilities = [
  {
    title: "Consultorios Especializados",
    desc: "Ambientes clínicos equipados con tecnología de última generación para evaluación y tratamiento.",
    img: consul1Img,
    tag: "Consultorio Clínico",
    highlight: "Equipamiento Médico"
  },
  {
    title: "Área de Tracción y Quiropráctica",
    desc: "Equipamiento avanzado para descompresión lumbar y cervical no invasiva y corrección postural.",
    img: consul2Img,
    tag: "Tecnología Avanzada",
    highlight: "Tracción Computarizada"
  },
  {
    title: "Espacio de Bienestar y Confort",
    desc: "Sede diseñada para brindar tranquilidad, higiene, privacidad y la mejor atención en Surco Chacarilla.",
    img: espacioImg,
    tag: "Sede Surco Chacarilla",
    highlight: "Máximo Confort"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.05
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
  }
};

const Experience = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const [activeTitle, setActiveTitle] = useState('');

  const openVideoModal = (video, title) => {
    setActiveVideo(video);
    setActiveTitle(title);
  };

  return (
    <div id="experiencia" className="relative overflow-hidden bg-white">
      <AnimatedSection className="py-20 lg:py-28 bg-white relative">
        <div className="absolute top-10 right-0 w-80 h-80 bg-qmedic-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-0 w-80 h-80 bg-cyan-100/40 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-flex items-center space-x-2 bg-qmedic-primary/10 text-qmedic-primary px-4 py-2 rounded-full text-xs md:text-sm font-bold mb-4 uppercase tracking-wider border border-qmedic-primary/20">
              <Building2 size={16} />
              <span>Sede Surco — Chacarilla</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-qmedic-darkest leading-tight mb-4">
              Instalaciones Diseñadas para tu Recuperación
            </h2>
            <p className="text-base md:text-lg text-qmedic-muted">
              Un espacio moderno, seguro y profesional donde la tecnología médica y la calidez humana se unen para devolverte la movilidad y el alivio.
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {facilities.map((fac, idx) => (
              <motion.div 
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="group rounded-3xl overflow-hidden bg-qmedic-surface border border-qmedic-border shadow-md hover:shadow-2xl hover:shadow-qmedic-primary/15 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-64 overflow-hidden bg-gray-200">
                  <img 
                    src={fac.img} 
                    alt={fac.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  
                  <div className="absolute top-4 left-4 bg-qmedic-darkest/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider border border-white/10 shadow-md">
                    {fac.tag}
                  </div>

                  <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md text-qmedic-primary text-[11px] font-extrabold px-3 py-1 rounded-full shadow">
                    {fac.highlight}
                  </div>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-extrabold text-qmedic-darkest mb-2.5 group-hover:text-qmedic-primary transition-colors">
                      {fac.title}
                    </h3>
                    <p className="text-sm text-qmedic-muted leading-relaxed">
                      {fac.desc}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-qmedic-border flex items-center justify-between text-xs font-bold text-qmedic-primary">
                    <span className="flex items-center">
                      <ShieldCheck size={16} className="mr-1.5 text-green-600" />
                      Protocolos Clínicos
                    </span>
                    <span className="text-gray-400 group-hover:text-qmedic-primary group-hover:translate-x-1 transition-all">
                      Surco, Lima →
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20 lg:py-24 bg-qmedic-surface border-y border-qmedic-border relative">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full text-xs md:text-sm font-bold text-qmedic-primary mb-4 shadow-sm border border-qmedic-border uppercase tracking-wider">
              <Sparkles size={16} />
              <span>Diferencial Clínico Exclusivo</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-qmedic-darkest mb-4">
              ¿Por qué elegir QMEDIC?
            </h2>
            <p className="text-base md:text-lg text-qmedic-muted">
              Nuestro modelo integral supera el sistema tradicional al brindar un tratamiento completo en cada cita sin costos ocultos por cada técnica aplicada.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              whileHover={{ y: -6 }}
              className="bg-white p-8 md:p-10 rounded-3xl border border-qmedic-border shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="inline-block bg-gray-100 text-gray-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                  Centros Tradicionales
                </div>
                <h3 className="text-2xl font-bold text-gray-700 mb-6">
                  Modelo Convencional
                </h3>
                <ul className="space-y-5">
                  {[
                    "Tratamientos aislados que solo atienden una terapia a la vez.",
                    "Cobros adicionales y tarifas separadas por cada técnica empleada.",
                    "Enfoque centrado en calmar el síntoma pasajero y no en la causa raíz.",
                    "Falta de seguimiento clínico multidisciplinario personalizado."
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <XCircle className="text-red-500 mr-3.5 mt-0.5 flex-shrink-0" size={22} />
                      <span className="text-sm md:text-base text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              whileHover={{ y: -6 }}
              className="bg-gradient-to-b from-blue-50/50 via-white to-qmedic-primary/5 p-8 md:p-10 rounded-3xl border-2 border-qmedic-primary relative shadow-xl flex flex-col justify-between"
            >
              <div className="absolute -top-4 right-6 md:right-8 bg-qmedic-primary text-white px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase shadow-md flex items-center space-x-1">
                <Sparkles size={14} className="mr-1 animate-spin" />
                <span>Atención Superior</span>
              </div>
              
              <div>
                <div className="inline-block bg-qmedic-primary text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 shadow-sm">
                  El Método QMEDIC
                </div>
                <h3 className="text-2xl font-extrabold text-qmedic-darkest mb-6">
                  Atención Integral & Multidisciplinaria
                </h3>
                
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <CheckCircle2 className="text-qmedic-primary mr-3.5 mt-0.5 flex-shrink-0" size={22} />
                    <span className="text-sm md:text-base text-qmedic-darkest font-semibold">
                      Diagnóstico personalizado y combinación de terapias en cada sesión.
                    </span>
                  </li>

                  <li className="flex items-start bg-yellow-100/70 p-3 rounded-2xl border border-yellow-300 shadow-sm">
                    <CheckCircle2 className="text-qmedic-darkest mr-3 mt-0.5 flex-shrink-0" size={22} />
                    <span className="text-sm md:text-base text-qmedic-darkest font-extrabold">
                      CERO costo por terapia individual: pagas una sola tarifa por sesión completa.
                    </span>
                  </li>

                  <li className="flex items-start">
                    <CheckCircle2 className="text-qmedic-primary mr-3.5 mt-0.5 flex-shrink-0" size={22} />
                    <span className="text-sm md:text-base text-qmedic-darkest font-semibold">
                      Tecnología propia de tracción y expansión computarizada no invasiva.
                    </span>
                  </li>

                  <li className="flex items-start">
                    <CheckCircle2 className="text-qmedic-primary mr-3.5 mt-0.5 flex-shrink-0" size={22} />
                    <span className="text-sm md:text-base text-qmedic-darkest font-semibold">
                      Más de 27 años de experiencia médica restaurando la salud vertebral.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-qmedic-primary/20 flex items-center justify-between">
                <span className="text-xs font-bold text-qmedic-darkest">Respaldado por 27+ años</span>
                <a 
                  href="https://wa.me/51925602615?text=Hola,%20deseo%20conocer%20más%20del%20Método%20QMEDIC"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-extrabold text-qmedic-primary hover:underline"
                >
                  Agendar Evaluación →
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20 lg:py-28 bg-white relative">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-flex items-center space-x-2 bg-qmedic-primary/10 text-qmedic-primary px-4 py-2 rounded-full text-xs md:text-sm font-bold mb-4 uppercase tracking-wider border border-qmedic-primary/20">
              <Quote size={16} />
              <span>Historias Reales de Recuperación</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-qmedic-darkest mb-4">
              Testimonios en Video de Pacientes
            </h2>
            <p className="text-base md:text-lg text-qmedic-muted">
              Los videos se reproducen en vista previa. <strong className="text-qmedic-primary">Haz clic en cualquier video para verlo en grande y escuchar con audio completo</strong>.
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {testimonials.map((test) => (
              <motion.div 
                key={test.id}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.35 }}
                className="bg-qmedic-surface rounded-3xl overflow-hidden border border-qmedic-border shadow-lg hover:shadow-2xl hover:shadow-qmedic-primary/20 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                onClick={() => openVideoModal(test.video, test.title)}
              >
                <div>
                  <div className="relative aspect-video bg-black overflow-hidden group">
                    <video 
                      src={test.video} 
                      autoPlay 
                      loop 
                      muted 
                      playsInline 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-center justify-center pointer-events-none">
                      <motion.div 
                        whileHover={{ scale: 1.15 }}
                        className="w-16 h-16 rounded-full bg-qmedic-primary/95 text-white flex items-center justify-center shadow-2xl border-2 border-white/40 group-hover:bg-qmedic-dark transition-all duration-300"
                      >
                        <Play size={28} className="ml-1 text-white" fill="currentColor" />
                      </motion.div>
                    </div>

                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-qmedic-darkest text-xs font-black px-3 py-1.5 rounded-full shadow-md">
                      {test.badge}
                    </div>

                    <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full flex items-center space-x-1.5 border border-white/20">
                      <Volume2 size={13} className="text-cyan-300 animate-pulse" />
                      <span>Clic para escuchar con audio</span>
                    </div>

                    <div className="absolute bottom-3 right-3 bg-qmedic-primary text-white p-1.5 rounded-full shadow">
                      <Maximize2 size={14} />
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-1 text-yellow-400">
                        {[...Array(test.stars)].map((_, i) => (
                          <Star key={i} size={15} fill="currentColor" />
                        ))}
                      </div>
                      <span className="text-xs font-extrabold text-qmedic-primary bg-blue-50 px-2.5 py-0.5 rounded-full">
                        {test.condition}
                      </span>
                    </div>

                    <h3 className="text-base md:text-lg font-bold text-qmedic-darkest mb-2.5 leading-snug group-hover:text-qmedic-primary transition-colors">
                      {test.title}
                    </h3>
                    
                    <p className="text-xs md:text-sm text-qmedic-charcoal italic leading-relaxed">
                      "{test.quote}"
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      openVideoModal(test.video, test.title);
                    }}
                    className="w-full py-3.5 bg-white group-hover:bg-qmedic-primary text-qmedic-darkest group-hover:text-white font-extrabold text-xs md:text-sm rounded-2xl border border-qmedic-border transition-all duration-300 flex items-center justify-center space-x-2 shadow-sm"
                  >
                    <Volume2 size={16} />
                    <span>Ver Video con Audio Completo</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatePresence>
        {activeVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl bg-gray-950 rounded-3xl overflow-hidden shadow-2xl border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 bg-gray-900/90 border-b border-white/10 text-white">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-xs md:text-sm font-bold text-gray-200 truncate max-w-md">
                    {activeTitle || 'Testimonio de Paciente QMEDIC'}
                  </span>
                </div>
                <button 
                  onClick={() => setActiveVideo(null)}
                  className="w-9 h-9 rounded-full bg-white/10 text-white hover:bg-white hover:text-black flex items-center justify-center transition-colors"
                  aria-label="Cerrar video"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="aspect-video w-full bg-black flex items-center justify-center">
                <video 
                  src={activeVideo} 
                  controls 
                  autoPlay 
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-4 bg-gray-900/90 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-300">
                <span>¿Deseas una evaluación para tu caso?</span>
                <a 
                  href="https://wa.me/51925602615?text=Hola,%20vi%20los%20testimonios%20de%20QMEDIC%20y%20deseo%20agendar%20mi%20evaluación"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-qmedic-primary hover:bg-qmedic-dark text-white font-bold px-5 py-2.5 rounded-xl transition-all shadow"
                >
                  Agendar por WhatsApp (925 602 615)
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Experience;
