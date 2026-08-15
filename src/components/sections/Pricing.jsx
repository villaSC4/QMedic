import React from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle2, ShieldCheck, Tag } from 'lucide-react';

const Pricing = () => {
  return (
    <AnimatedSection id="tarifas" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-qmedic-primary/10 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-100/50 blur-3xl rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center space-x-2 bg-qmedic-surface px-4 py-2 rounded-full text-xs md:text-sm font-bold text-qmedic-primary mb-6 uppercase tracking-wider border border-qmedic-border shadow-sm">
              <Tag size={16} />
              <span>Tarifas Claras & Transparentes</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight text-qmedic-darkest">
              Modelo de Atención y Tarifas de QMEDIC
            </h2>
            
            <p className="text-base md:text-lg text-qmedic-charcoal mb-8 leading-relaxed font-medium">
              En QMEDIC creemos en una atención accesible, transparente y verdaderamente integral. No pagas por cada técnica individual: pagas por tu recuperación completa.
            </p>
            
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="bg-qmedic-surface border-l-4 border-yellow-400 p-6 md:p-8 rounded-r-3xl mb-8 shadow-md border-y border-r border-qmedic-border"
            >
              <div className="flex items-center mb-3">
                <Sparkles className="text-yellow-500 mr-3 flex-shrink-0 animate-spin" size={28} />
                <h3 className="text-xl md:text-2xl font-black text-qmedic-darkest tracking-wide uppercase">
                  Regla de Oro QMEDIC
                </h3>
              </div>
              <p className="text-sm md:text-base text-qmedic-muted font-medium leading-relaxed">
                <strong className="text-yellow-600 font-extrabold">NO SE COBRA POR TERAPIA INDIVIDUAL.</strong> Cada sesión consiste en una combinación de terapias personalizadas (quiropráctica, fisioterapia, tracción y acupuntura) adaptadas a la necesidad de tu cuerpo.
              </p>
            </motion.div>

            <div className="space-y-3.5">
              {[
                "Sin costos sorpresa ni cobros extras por técnica empleada.",
                "Evaluación clínica exhaustiva previa al tratamiento.",
                "Tratamiento aplicado por profesionales de más de 27 años de experiencia."
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: 0.1 + idx * 0.1 }}
                  className="flex items-center text-sm md:text-base text-qmedic-charcoal font-medium"
                >
                  <CheckCircle2 size={20} className="text-qmedic-primary mr-3 flex-shrink-0" />
                  <span>{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 35 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-[2.5rem] p-8 md:p-12 text-qmedic-charcoal shadow-2xl relative border border-gray-100"
          >
            <motion.div 
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="absolute -top-5 right-6 md:right-8 bg-gradient-to-r from-red-500 to-rose-600 text-white px-5 py-2.5 rounded-full font-black text-xs md:text-sm uppercase tracking-wider shadow-xl shadow-red-500/40 flex items-center space-x-1.5"
            >
              <span>🔥</span>
              <span>50% DSCTO. 1ra ATENCIÓN</span>
            </motion.div>

            <h3 className="text-2xl md:text-3xl font-black text-center mb-8 text-qmedic-darkest">
              Tarifas de Atención
            </h3>

            <div className="space-y-5 mb-8">
              <div className="flex justify-between items-center pb-4 border-b border-qmedic-border border-dashed">
                <div>
                  <h4 className="text-base md:text-lg font-bold text-qmedic-darkest">Evaluación Especializada</h4>
                  <p className="text-xs text-qmedic-muted">Diagnóstico clínico de columna y postura</p>
                </div>
                <span className="text-xl md:text-2xl font-black text-qmedic-darkest">S/ 60</span>
              </div>

              <div className="flex justify-between items-center pb-4 border-b border-qmedic-border border-dashed">
                <div>
                  <h4 className="text-base md:text-lg font-bold text-qmedic-darkest">Sesión Integral de Terapias</h4>
                  <p className="text-xs text-qmedic-muted">Combinación personalizada de terapias</p>
                </div>
                <span className="text-xl md:text-2xl font-black text-qmedic-darkest">S/ 120</span>
              </div>
            </div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-blue-50/70 via-qmedic-surface to-blue-50/70 rounded-2xl p-6 text-center mb-8 border border-qmedic-primary/20 shadow-inner"
            >
              <span className="inline-block bg-qmedic-primary text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest mb-3 shadow">
                Promoción Especial de Primera Atención
              </span>
              
              <div className="flex items-center justify-center space-x-4 mb-2">
                <span className="text-xl md:text-2xl text-gray-400 line-through font-semibold">S/ 180</span>
                <span className="text-5xl md:text-6xl font-black text-qmedic-primary drop-shadow-sm">S/ 120</span>
              </div>
              
              <p className="text-xs md:text-sm text-qmedic-charcoal font-bold">
                Incluye: Consulta / Evaluación + Sesión Completa de Terapias
              </p>
              <p className="text-xs text-qmedic-muted mt-1 font-medium">
                (Ahorro directo de S/ 60 en tu primera visita)
              </p>
            </motion.div>

            <motion.a 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="https://wa.me/51925602615?text=Hola,%20deseo%20aprovechar%20la%20promoción%20de%20primera%20atención%20(Consulta%20+%20Sesión%20completa)%20por%20S/%20120"
              target="_blank"
              rel="noreferrer"
              className="w-full bg-qmedic-primary hover:bg-qmedic-dark text-white text-base md:text-lg font-bold py-4 rounded-2xl flex items-center justify-center transition-all shadow-xl hover:shadow-qmedic-primary/40 group"
            >
              <span>Agendar Promoción por WhatsApp</span>
              <ArrowRight className="ml-2 group-hover:translate-x-1.5 transition-transform" size={20} />
            </motion.a>

            <div className="mt-4 flex items-center justify-center text-xs text-qmedic-muted font-medium">
              <ShieldCheck size={16} className="text-green-600 mr-1.5" />
              <span>Sin compromisos ni cobros ocultos</span>
            </div>
          </motion.div>

        </div>
      </div>
    </AnimatedSection>
  );
};

export default Pricing;
