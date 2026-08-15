import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Info, Award, Activity, ShieldCheck, ThumbsUp, ArrowRight } from 'lucide-react';
import bgVideo from '../../assets/videos/Principal.mp4';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const cards = [
    {
      icon: <Award size={32} className="text-white" strokeWidth={1.75} />,
      title: "Profesionales Capacitados",
      desc: "Especialistas certificados en quiropráctica y terapias de columna."
    },
    {
      icon: <Activity size={32} className="text-white" strokeWidth={1.75} />,
      title: "Tratamientos No Invasivos",
      desc: "Técnicas seguras, sin cirugías ni fármacos invasivos."
    },
    {
      icon: <ShieldCheck size={32} className="text-white" strokeWidth={1.75} />,
      title: "Tecnología Avanzada",
      desc: "Máquinas computarizadas de expansión y tracción vertebral."
    },
    {
      icon: <ThumbsUp size={32} className="text-white" strokeWidth={1.75} />,
      title: "Más de 27 Años",
      desc: "Trayectoria y respaldo médico en el cuidado de la salud en Lima."
    }
  ];

  return (
    <section id="inicio" className="relative min-h-screen flex flex-col justify-center items-center text-center pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover scale-105"
        >
          <source src={bgVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-qmedic-darkest/90 via-qmedic-darker/80 to-qmedic-darkest/95 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-black/35"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center justify-center text-center my-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center"
        >
          <motion.div 
            variants={itemVariants} 
            className="inline-flex items-center justify-center space-x-2 bg-qmedic-primary/20 backdrop-blur-md text-white px-6 py-2 rounded-full font-bold text-xs md:text-sm tracking-wider uppercase mb-6 shadow-lg border border-white/20"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-300 animate-ping mr-1"></span>
            <span>NUESTRA MÁQUINA DE EXPANSIÓN Y TRACCIÓN</span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants} 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-5 drop-shadow-2xl text-center"
          >
            Bienvenidos a <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-qmedic-light">QMEDIC</span>
          </motion.h1>
          
          <motion.h2 
            variants={itemVariants} 
            className="text-sm sm:text-base md:text-xl lg:text-2xl font-extrabold text-cyan-100 mb-6 tracking-wide drop-shadow max-w-3xl uppercase text-center mx-auto"
          >
            ESPECIALISTAS EN LA PREVENCIÓN Y CORRECCIÓN DE PROBLEMAS DE LA COLUMNA VERTEBRAL
          </motion.h2>
          
          <motion.p 
            variants={itemVariants} 
            className="text-sm sm:text-base md:text-lg text-gray-200 mb-10 max-w-2xl leading-relaxed drop-shadow text-center mx-auto"
          >
            Somos un centro especializado en columna vertebral donde la ciencia, la tecnología no invasiva y más de 27 años de experiencia se unen para transformar vidas.
          </motion.p>
          
          <motion.div 
            variants={itemVariants} 
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-5 w-full sm:w-auto mx-auto"
          >
            <motion.a 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              href="https://wa.me/51925602615?text=Hola,%20deseo%20aprovechar%20la%20promoción%20de%20primera%20atención%20(Consulta%20+%20Sesión)%20en%20QMEDIC"
              target="_blank"
              rel="noreferrer"
              className="bg-qmedic-primary hover:bg-qmedic-dark text-white px-8 py-4 rounded-2xl font-bold text-base md:text-lg flex items-center justify-center transition-all shadow-xl hover:shadow-qmedic-primary/40 group border border-white/20 w-full sm:w-auto"
            >
              <Calendar className="mr-3" size={20} />
              Agenda tu cita
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1.5 transition-transform" />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              href="#nosotros" 
              className="bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 px-8 py-4 rounded-2xl font-bold text-base md:text-lg flex items-center justify-center backdrop-blur-md transition-all group w-full sm:w-auto"
            >
              <Info className="mr-3" size={20} />
              Quiénes somos
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      <div className="w-full max-w-6xl mx-auto px-6 relative z-10 mt-12 lg:mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 justify-center items-stretch mx-auto">
          {cards.map((card, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              animate={{
                y: [0, -8, 0],
                scale: [1, 1.025, 1],
                boxShadow: [
                  "0 10px 25px -5px rgba(0, 0, 0, 0.3)",
                  "0 20px 30px -5px rgba(1, 124, 194, 0.4)",
                  "0 10px 25px -5px rgba(0, 0, 0, 0.3)"
                ],
                borderColor: [
                  "rgba(255, 255, 255, 0.15)",
                  "rgba(1, 124, 194, 0.6)",
                  "rgba(255, 255, 255, 0.15)"
                ]
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
                delay: idx * 0.45
              }}
              whileHover={{ 
                y: -12, 
                scale: 1.06, 
                transition: { duration: 0.25 } 
              }}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md transition-colors duration-300 rounded-2xl p-6 flex flex-col items-center text-center shadow-xl border border-white/20 text-white group cursor-pointer justify-between"
            >
              <div className="flex flex-col items-center">
                <motion.div 
                  animate={{
                    scale: [1, 1.15, 1],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: idx * 0.45
                  }}
                  className="mb-3.5 p-3 rounded-2xl bg-white/10 group-hover:bg-qmedic-primary group-hover:text-white transition-all duration-300 shadow-md"
                >
                  {card.icon}
                </motion.div>
                <h4 className="font-extrabold text-sm md:text-base leading-snug mb-1.5 group-hover:text-cyan-200 transition-colors">
                  {card.title}
                </h4>
                <p className="text-xs text-gray-200 leading-relaxed font-normal">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
