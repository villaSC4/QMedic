import React from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import { motion } from 'framer-motion';
import { ActivitySquare, Leaf, Bone, ArrowUpDown, MoveVertical, Check } from 'lucide-react';

const therapies = [
  {
    id: 1,
    title: "Fisioterapia",
    desc: "Mejorar movilidad y funcionalidad, aliviar el dolor y facilitar la recuperación muscular/articular.",
    icon: <ActivitySquare size={32} />,
    benefits: ["Alivia el dolor", "Mejora fuerza muscular", "Mayor flexibilidad"],
  },
  {
    id: 2,
    title: "Acupuntura",
    desc: "Equilibrar el flujo energético, reducir inflamación y potenciar la autocuración.",
    icon: <Leaf size={32} />,
    benefits: ["Controla estrés y ansiedad", "Apoya en lesiones", "Desinflama"],
  },
  {
    id: 3,
    title: "Quiropráctica",
    desc: "Restaurar el alineamiento vertebral y optimizar el sistema nervioso.",
    icon: <Bone size={32} />,
    benefits: ["Libera presión en nervios", "Corrige postura", "Restaura movilidad"],
  },
  {
    id: 4,
    title: "Tracción Lumbar",
    desc: "Aumentar el espacio intervertebral para descomprimir nervios y discos lumbares.",
    icon: <ArrowUpDown size={32} />,
    benefits: ["Reduce presión de discos", "Disminuye rigidez", "Mejora postura"],
  },
  {
    id: 5,
    title: "Tracción Cervical",
    desc: "Tracción controlada para aliviar sobrecarga y compresión en la zona cervical.",
    icon: <MoveVertical size={32} />,
    benefits: ["Reduce presión", "Disminuye tensión", "Alivia pesadez"],
  }
];

const Services = () => {
  return (
    <AnimatedSection id="servicios" className="py-24 bg-qmedic-surface">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full text-sm font-bold text-qmedic-primary mb-6 shadow-sm border border-qmedic-border uppercase tracking-wider">
            <span>Nuestras Terapias</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-qmedic-darkest mb-6">
            Un modelo de atención integral sin costo por terapia individual
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {therapies.map((therapy) => (
            <motion.div
              key={therapy.id}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl hover:shadow-qmedic-primary/10 transition-all border border-qmedic-border relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-qmedic-primary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
              
              <div className="w-16 h-16 bg-qmedic-surface text-qmedic-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-qmedic-primary group-hover:text-white transition-colors duration-300">
                {therapy.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-qmedic-darkest mb-4">{therapy.title}</h3>
              <p className="text-qmedic-muted mb-6 h-20">
                {therapy.desc}
              </p>
              
              <div className="pt-6 border-t border-qmedic-border">
                <ul className="space-y-3">
                  {therapy.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start text-sm text-qmedic-charcoal font-medium">
                      <Check size={16} className="text-qmedic-primary mr-2 mt-0.5 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Services;
