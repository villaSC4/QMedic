import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Info, Award, Activity, ShieldCheck, ThumbsUp } from 'lucide-react';
import bgVideo from '../../assets/videos/Principal.mp4';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const cards = [
    {
      icon: <Award size={32} className="mb-3 text-white" strokeWidth={1.5} />,
      text: "Profesionales capacitados"
    },
    {
      icon: <Activity size={32} className="mb-3 text-white" strokeWidth={1.5} />,
      text: "Tratamientos no invasivos"
    },
    {
      icon: <ShieldCheck size={32} className="mb-3 text-white" strokeWidth={1.5} />,
      text: "Tecnología avanzada"
    },
    {
      icon: <ThumbsUp size={32} className="mb-3 text-white" strokeWidth={1.5} />,
      text: "Más de 27 años de experiencia"
    }
  ];

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover"
        >
          <source src={bgVideo} type="video/mp4" />
        </video>
        {/* Dark Teal Gradient Overlay similar to Spine */}
        <div className="absolute inset-0 bg-gradient-to-br from-qmedic-darkest/90 via-qmedic-dark/80 to-qmedic-primary/70 mix-blend-multiply"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center mt-20 mb-32">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          {/* Top Pill Badge */}
          <motion.div variants={itemVariants} className="inline-block bg-qmedic-darkest bg-opacity-90 backdrop-blur-sm text-white px-6 py-2 rounded font-bold text-sm md:text-base tracking-wider uppercase mb-8 shadow-lg border border-white/10">
            NUESTRA MÁQUINA DE EXPANSIÓN Y TRACCIÓN
          </motion.div>
          
          {/* Main Headline */}
          <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 drop-shadow-lg">
            Bienvenidos a QMEDIC
          </motion.h1>
          
          {/* Sub Headline */}
          <motion.h2 variants={itemVariants} className="text-xl md:text-2xl font-bold text-[#a9a9a9] mb-6 tracking-wide drop-shadow-md max-w-3xl">
            ESPECIALISTAS EN LA PREVENCIÓN Y CORRECCIÓN DE PROBLEMAS DE LA COLUMNA VERTEBRAL
          </motion.h2>
          
          {/* Small Paragraph */}
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-100 mb-12 max-w-2xl leading-relaxed drop-shadow">
            Somos un centro especializado en columna vertebral donde la ciencia, la tecnología no invasiva y más de 27 años de experiencia se unen para transformar vidas.
          </motion.p>
          
          {/* Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <a 
              href="https://wa.me/51925602615?text=Hola,%20deseo%20aprovechar%20la%20promoción%20de%20primera%20atención"
              target="_blank"
              rel="noreferrer"
              className="bg-qmedic-darkest hover:bg-qmedic-darker text-white px-8 py-4 rounded font-bold text-lg flex items-center justify-center transition-all shadow-xl hover:-translate-y-1 group border border-white/10"
            >
              <Calendar className="mr-3" size={20} />
              Agenda tu cita
            </a>
            <a 
              href="#nosotros" 
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded font-bold text-lg flex items-center justify-center hover:bg-white/10 backdrop-blur-sm transition-all group"
            >
              <Info className="mr-3" size={20} />
              Quiénes somos
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Info Cards Overlapping Bottom */}
      <div className="absolute bottom-0 left-0 w-full z-20 translate-y-1/2 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 max-w-6xl mx-auto">
            {cards.map((card, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ y: -10, scale: 1.03 }}
                transition={{ 
                  duration: 0.5, 
                  delay: idx * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                className="bg-[#666666] hover:bg-qmedic-primary transition-colors duration-300 rounded-xl p-6 md:p-8 flex flex-col items-center justify-center text-center shadow-xl hover:shadow-2xl hover:shadow-qmedic-primary/40 border border-white/10 cursor-pointer group"
              >
                <div className="transform group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-300">
                  {card.icon}
                </div>
                <h4 className="text-white font-bold text-sm md:text-base leading-tight">
                  {card.text}
                </h4>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
