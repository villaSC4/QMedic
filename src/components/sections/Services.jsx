import React, { useState } from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ActivitySquare, 
  Leaf, 
  Bone, 
  ArrowUpDown, 
  MoveVertical, 
  Check, 
  Play, 
  X, 
  AlertCircle,
  Sparkles,
  Volume2
} from 'lucide-react';

import fisioImg from '../../assets/img/fisioterapia-pacientes-covid-19.jpg';
import acupunturaImg from '../../assets/img/Acopunturaa-06.jpg';
import quiroImg from '../../assets/img/Quiropractica.png';
import traccionLumbarImg from '../../assets/img/Expancion-de-columna-06.jpg';

import acupunturaVideo from '../../assets/videos/Acupuntura.mp4';
import quiroVideo from '../../assets/videos/QuiroPractica.mp4';
import traccionLumbarVideo from '../../assets/videos/TraccionLumbar.mp4';
import traccionCervicalVideo from '../../assets/videos/TraccionCervical.mp4';

const therapies = [
  {
    id: 1,
    title: "Fisioterapia",
    subtitle: "Rehabilitación Funcional & Movilidad",
    desc: "El principal objetivo de la fisioterapia es mejorar la movilidad y funcionalidad del paciente, aliviando el dolor y facilitando la recuperación de lesiones para mejorar la calidad de vida.",
    icon: <ActivitySquare size={28} />,
    image: fisioImg,
    video: null,
    benefits: [
      "Alivia el dolor y desinflama articulaciones",
      "Mejora la fuerza y tono muscular",
      "Restaura la flexibilidad y el rango de movimiento"
    ]
  },
  {
    id: 2,
    title: "Acupuntura",
    subtitle: "Equilibrio Energético & Desinflamación",
    desc: "El principal objetivo de la acupuntura es equilibrar el flujo de energía en el cuerpo para aliviar el dolor y promover la salud y el bienestar general.",
    icon: <Leaf size={28} />,
    image: acupunturaImg,
    video: acupunturaVideo,
    benefits: [
      "Controla el estrés y la ansiedad muscular",
      "Apoya eficazmente en la recuperación de lesiones",
      "Desinflama y produce analgesia natural"
    ]
  },
  {
    id: 3,
    title: "Quiropráctica",
    subtitle: "Alineamiento Vertebral & Sistema Nervioso",
    desc: "El principal objetivo de la quiropráctica es restaurar y mantener el alineamiento adecuado de la columna vertebral para optimizar la función del sistema nervioso y mejorar la salud general.",
    icon: <Bone size={28} />,
    image: quiroImg,
    video: quiroVideo,
    benefits: [
      "Libera la presión sobre los nervios (alivia el dolor)",
      "Corrige la postura y balance corporal",
      "Restaura la movilidad de las vértebras"
    ]
  },
  {
    id: 4,
    title: "Expansión de Columna (Tracción Lumbar)",
    subtitle: "Descompresión Discal Lumbar Computarizada",
    desc: "El principal objetivo de la expansión de columna es aumentar el espacio entre las vértebras para liberar la presión sobre los nervios y así aliviar el dolor y mejorar la movilidad.",
    icon: <ArrowUpDown size={28} />,
    image: traccionLumbarImg,
    video: traccionLumbarVideo,
    benefits: [
      "Reduce la presión de los discos intervertebrales",
      "Disminuye la rigidez y contractura muscular",
      "Mejora notablemente la postura lumbar"
    ]
  },
  {
    id: 5,
    title: "Estiramiento de Cuello (Tracción Cervical)",
    subtitle: "Alivio y Descompresión de la Zona Cervical",
    desc: "El principal objetivo de la tracción cervical es generar un estiramiento suave y controlado de la zona del cuello para disminuir la presión sobre las estructuras cervicales, aliviar molestias y favorecer una mejor movilidad.",
    icon: <MoveVertical size={28} />,
    image: null,
    video: traccionCervicalVideo,
    benefits: [
      "Reduce la presión sobre los discos cervicales",
      "Disminuye la tensión y rigidez muscular del cuello",
      "Alivia molestias y sensación de presión en el cuello",
      "Mejora la movilidad cervical y postura"
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.96 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } 
  }
};

const Services = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [videoTitle, setVideoTitle] = useState('');

  const openVideo = (video, title) => {
    setSelectedVideo(video);
    setVideoTitle(title);
  };

  return (
    <AnimatedSection id="servicios" className="py-24 bg-qmedic-surface relative overflow-hidden">
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-qmedic-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-40 w-96 h-96 bg-cyan-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full text-xs md:text-sm font-bold text-qmedic-primary mb-4 shadow-sm border border-qmedic-border uppercase tracking-wider">
            <Sparkles size={16} />
            <span>Nuestras Terapias Especializadas</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-qmedic-darkest leading-tight mb-4">
            Un modelo de atención integral sin costo por terapia individual
          </h2>
          <p className="text-base md:text-lg text-qmedic-muted">
            En QMEDIC combinamos múltiples disciplinas en cada sesión para atacar la causa real de tu dolor y restaurar la salud de tu columna.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 25 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="bg-gradient-to-r from-qmedic-darkest via-qmedic-darker to-qmedic-dark text-white p-6 md:p-8 rounded-3xl shadow-2xl border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group">
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-yellow-400/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 pointer-events-none" />
            
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-yellow-400 text-qmedic-darkest flex items-center justify-center flex-shrink-0 font-black shadow-lg">
                <AlertCircle size={32} />
              </div>
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-yellow-400 block mb-1">
                  Principio Fundamental QMEDIC
                </span>
                <h4 className="text-lg md:text-xl font-extrabold leading-snug">
                  NO SE COBRA POR TERAPIA INDIVIDUAL
                </h4>
                <p className="text-xs md:text-sm text-gray-200 mt-1 leading-relaxed">
                  Cada sesión integra una combinación de terapias personalizadas para el tratamiento específico de cada paciente.
                </p>
              </div>
            </div>
            
            <a 
              href="https://wa.me/51925602615?text=Hola,%20deseo%20conocer%20más%20sobre%20las%20terapias%20integrales%20de%20QMEDIC"
              target="_blank"
              rel="noreferrer"
              className="bg-white hover:bg-yellow-400 text-qmedic-darkest font-extrabold px-6 py-3.5 rounded-2xl text-sm transition-all shadow-md flex-shrink-0 text-center w-full md:w-auto hover:scale-105 active:scale-95"
            >
              Consultar Tratamiento
            </a>
          </div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {therapies.map((therapy) => (
            <motion.div
              key={therapy.id}
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.35 }}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-qmedic-primary/15 transition-all duration-300 border border-qmedic-border flex flex-col justify-between group"
            >
              <div>
                <div 
                  className="relative h-56 bg-qmedic-surface overflow-hidden cursor-pointer"
                  onClick={() => therapy.video && openVideo(therapy.video, therapy.title)}
                >
                  {therapy.video ? (
                    <div className="relative w-full h-full">
                      <video 
                        src={therapy.video} 
                        autoPlay 
                        loop 
                        muted 
                        playsInline 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                      />
                      <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full flex items-center space-x-1.5 border border-white/20">
                        <Volume2 size={12} className="text-cyan-300 animate-pulse" />
                        <span>Clic para ver con audio</span>
                      </div>
                      
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 flex items-center justify-center transition-colors">
                        <div className="w-13 h-13 rounded-full bg-qmedic-primary/95 text-white flex items-center justify-center shadow-xl group-hover:scale-115 transition-transform p-3">
                          <Play size={22} className="ml-0.5" fill="currentColor" />
                        </div>
                      </div>
                    </div>
                  ) : therapy.image ? (
                    <img 
                      src={therapy.image} 
                      alt={therapy.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-qmedic-darkest to-qmedic-primary flex items-center justify-center text-white">
                      {therapy.icon}
                    </div>
                  )}

                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-qmedic-darkest text-xs font-black px-3 py-1 rounded-full shadow border border-white/30">
                    0{therapy.id}. Terapia
                  </div>
                </div>

                <div className="p-7">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-qmedic-surface text-qmedic-primary rounded-2xl flex items-center justify-center group-hover:bg-qmedic-primary group-hover:text-white transition-colors duration-300 shadow-sm">
                      {therapy.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-qmedic-darkest leading-snug group-hover:text-qmedic-primary transition-colors">
                        {therapy.title}
                      </h3>
                      <p className="text-xs font-bold text-qmedic-primary">
                        {therapy.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs md:text-sm text-qmedic-muted leading-relaxed mb-6">
                    {therapy.desc}
                  </p>

                  <div className="pt-4 border-t border-qmedic-border">
                    <h5 className="text-xs font-extrabold uppercase tracking-wider text-qmedic-darkest mb-3">
                      Beneficios Clave:
                    </h5>
                    <ul className="space-y-2">
                      {therapy.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start text-xs md:text-sm text-qmedic-charcoal font-medium">
                          <Check size={16} className="text-qmedic-primary mr-2 mt-0.5 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-7 pt-0">
                {therapy.video ? (
                  <button 
                    onClick={() => openVideo(therapy.video, therapy.title)}
                    className="w-full py-3 bg-qmedic-surface hover:bg-qmedic-primary hover:text-white text-qmedic-darkest text-xs font-extrabold rounded-2xl transition-all duration-300 flex items-center justify-center space-x-2 border border-qmedic-border shadow-sm group-hover:border-qmedic-primary"
                  >
                    <Volume2 size={15} />
                    <span>Ver Demostración con Audio</span>
                  </button>
                ) : (
                  <a 
                    href="https://wa.me/51925602615?text=Hola,%20deseo%20consultar%20sobre%20la%20terapia%20de%20Fisioterapia%20en%20QMEDIC"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 bg-qmedic-surface hover:bg-qmedic-primary hover:text-white text-qmedic-darkest text-xs font-extrabold rounded-2xl transition-all duration-300 flex items-center justify-center space-x-2 border border-qmedic-border text-center"
                  >
                    <span>Consultar por esta terapia →</span>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>

      <AnimatePresence>
        {selectedVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl bg-gray-950 rounded-3xl overflow-hidden shadow-2xl border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 bg-gray-900 border-b border-white/10 text-white">
                <span className="text-sm font-bold text-gray-200">
                  {videoTitle || 'Demostración de Terapia QMEDIC'}
                </span>
                <button 
                  onClick={() => setSelectedVideo(null)}
                  className="w-9 h-9 rounded-full bg-white/10 text-white hover:bg-white hover:text-black flex items-center justify-center transition-colors"
                  aria-label="Cerrar video"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="aspect-video w-full bg-black flex items-center justify-center">
                <video 
                  src={selectedVideo} 
                  controls 
                  autoPlay 
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-4 bg-gray-900 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-300">
                <span>¿Deseas incluir esta terapia en tu sesión integral?</span>
                <a 
                  href="https://wa.me/51925602615?text=Hola,%20deseo%20agendar%20mi%20sesión%20integral%20en%20QMEDIC"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-qmedic-primary hover:bg-qmedic-dark text-white font-bold px-5 py-2.5 rounded-xl transition-all shadow"
                >
                  Agendar Evaluación por WhatsApp
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatedSection>
  );
};

export default Services;
