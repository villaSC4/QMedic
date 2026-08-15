import React, { useState } from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Send, Clock, User, MessageCircle, MessageSquare, Calendar, Sparkles, ExternalLink } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    reason: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappMessage = `Hola QMEDIC, mi nombre es *${formData.name}*.\nMi teléfono es: ${formData.phone}${formData.email ? `\nCorreo: ${formData.email}` : ''}\nMotivo de consulta: *${formData.reason}*\n${formData.message ? `Mensaje: ${formData.message}\n` : ''}\nDeseo agendar mi cita / primera atención en la Sede Surco Chacarilla.`;
    const whatsappUrl = `https://wa.me/51925602615?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <AnimatedSection id="contacto" className="py-24 bg-qmedic-surface relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full text-xs md:text-sm font-bold text-qmedic-primary mb-4 shadow-sm border border-qmedic-border uppercase tracking-wider">
            <Calendar size={16} />
            <span>Contacto y Agendamiento</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-qmedic-darkest mb-4">
            Estamos Listos para Atenderte
          </h2>
          <p className="text-qmedic-muted text-base md:text-lg">
            Agenda tu cita de evaluación en QMEDIC. Nuestro equipo especializado está listo para acompañarte en tu recuperación.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between"
          >
            <div className="bg-white border border-qmedic-border rounded-3xl p-8 shadow-md">
              <div className="flex items-center mb-6">
                <div className="w-3.5 h-3.5 bg-qmedic-primary rounded-full mr-3 animate-ping"></div>
                <h3 className="text-2xl font-extrabold text-qmedic-darkest">Sede Surco — Chacarilla</h3>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 text-qmedic-primary flex items-center justify-center mr-4 flex-shrink-0">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h5 className="font-bold text-qmedic-darkest text-sm mb-1">Dirección</h5>
                    <p className="text-sm text-gray-700 font-medium">Av. Primavera 120, Int. 302, Chacarilla, Surco, Lima</p>
                    <p className="text-xs text-qmedic-primary font-semibold mt-1">Ref: A 2 cuadras del Centro Comercial Chacarilla</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 text-qmedic-primary flex items-center justify-center mr-4 flex-shrink-0">
                    <Clock size={22} />
                  </div>
                  <div className="w-full">
                    <h5 className="font-bold text-qmedic-darkest text-sm mb-3">Horario Oficial de Atención</h5>
                    
                    <div className="bg-qmedic-surface rounded-xl p-3.5 mb-2.5 flex justify-between items-center text-sm border border-qmedic-border">
                       <div>
                         <p className="font-bold text-qmedic-darkest">Lunes a Sábado</p>
                         <p className="text-xs text-gray-500">Primer turno 9:00 am | Último turno: 5:00 pm</p>
                       </div>
                       <p className="font-extrabold text-qmedic-primary text-sm">9:00 am - 6:00 pm</p>
                    </div>
                    
                    <div className="bg-blue-50/70 rounded-xl p-3.5 mb-3 flex justify-between items-center text-sm border border-blue-100">
                       <div>
                         <p className="font-bold text-qmedic-darkest">Jueves (Horario Especial)</p>
                         <p className="text-xs text-gray-500">Último turno: 1:00 pm</p>
                       </div>
                       <p className="font-extrabold text-qmedic-primary text-sm">9:00 am - 2:00 pm</p>
                    </div>
                    
                    <p className="text-xs font-semibold text-gray-500">Domingos: Cerrado / Previa reserva</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-qmedic-border grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center mr-3 flex-shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-semibold">WhatsApp QMEDIC</p>
                      <a href="https://wa.me/51925602615" target="_blank" rel="noreferrer" className="text-sm font-bold text-gray-900 hover:text-green-600">
                        925 602 615
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-qmedic-primary flex items-center justify-center mr-3 flex-shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-semibold">Correo Electrónico</p>
                      <a href="mailto:qmedic2020@gmail.com" className="text-xs font-bold text-gray-900 hover:text-qmedic-primary break-all">
                        qmedic2020@gmail.com
                      </a>
                    </div>
                  </div>
                </div>

              </div>
              
              <div className="mt-8 pt-6 border-t border-qmedic-border">
                <motion.a 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="https://wa.me/51925602615?text=Hola,%20deseo%20agendar%20una%20cita%20de%20evaluación%20en%20QMEDIC" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 rounded-2xl flex items-center justify-center transition-all shadow-lg shadow-[#25D366]/30 text-sm md:text-base space-x-2"
                >
                  <MessageCircle size={22} />
                  <span>Escribir al WhatsApp: 925 602 615</span>
                </motion.a>
              </div>
            </div>

            <div className="bg-white border border-qmedic-border rounded-3xl p-6 shadow-md mt-6">
              <h4 className="text-sm font-bold uppercase tracking-wider text-qmedic-darkest mb-4">
                Redes Oficiales QMEDIC
              </h4>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <motion.a 
                  whileHover={{ y: -3 }}
                  href="https://www.instagram.com/qmedic.peru/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex flex-col items-center p-3 rounded-2xl bg-qmedic-surface hover:bg-pink-50 border border-qmedic-border hover:border-pink-200 transition-all text-center group"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                    <svg fill="currentColor" viewBox="0 0 24 24" className="w-3.5 h-3.5"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                  </div>
                  <span className="text-[11px] font-bold text-gray-700">Instagram</span>
                </motion.a>
                
                <motion.a 
                  whileHover={{ y: -3 }}
                  href="https://www.tiktok.com/@dr.columna?lang=es-419" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex flex-col items-center p-3 rounded-2xl bg-qmedic-surface hover:bg-gray-100 border border-qmedic-border hover:border-gray-300 transition-all text-center group"
                >
                  <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                    <svg fill="currentColor" viewBox="0 0 24 24" className="w-3.5 h-3.5"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                  </div>
                  <span className="text-[11px] font-bold text-gray-700">TikTok</span>
                </motion.a>

                <motion.a 
                  whileHover={{ y: -3 }}
                  href="https://www.facebook.com/Qmedic.pe/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex flex-col items-center p-3 rounded-2xl bg-qmedic-surface hover:bg-blue-50 border border-qmedic-border hover:border-blue-200 transition-all text-center group"
                >
                  <div className="w-8 h-8 rounded-full bg-[#1877F2] text-white flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                    <svg fill="currentColor" viewBox="0 0 24 24" className="w-3.5 h-3.5"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
                  </div>
                  <span className="text-[11px] font-bold text-gray-700">Facebook</span>
                </motion.a>

                <motion.a 
                  whileHover={{ y: -3 }}
                  href="https://www.youtube.com/@Qmedic-Peru" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex flex-col items-center p-3 rounded-2xl bg-qmedic-surface hover:bg-red-50 border border-qmedic-border hover:border-red-200 transition-all text-center group"
                >
                  <div className="w-8 h-8 rounded-full bg-[#FF0000] text-white flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                    <svg fill="currentColor" viewBox="0 0 24 24" className="w-3.5 h-3.5"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  </div>
                  <span className="text-[11px] font-bold text-gray-700">YouTube</span>
                </motion.a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="bg-white border border-qmedic-border rounded-3xl p-8 shadow-xl">
              <div className="flex items-center space-x-2 text-qmedic-primary text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles size={14} />
                <span>Formulario Directo</span>
              </div>
              <h3 className="text-2xl font-extrabold text-qmedic-darkest mb-2">Solicita tu Evaluación</h3>
              <p className="text-gray-500 text-sm mb-8">Completa tus datos y nos pondremos en contacto contigo de inmediato para coordinar tu turno.</p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                     <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                     <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Nombres y apellidos *" 
                      required
                      className="w-full bg-qmedic-surface border border-qmedic-border focus:bg-white focus:border-qmedic-primary focus:ring-2 focus:ring-qmedic-primary/20 rounded-2xl pl-12 pr-4 py-3.5 focus:outline-none transition-all text-sm font-medium text-qmedic-darkest" 
                    />
                  </div>
                  <div className="relative">
                     <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                     <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Correo electrónico" 
                      className="w-full bg-qmedic-surface border border-qmedic-border focus:bg-white focus:border-qmedic-primary focus:ring-2 focus:ring-qmedic-primary/20 rounded-2xl pl-12 pr-4 py-3.5 focus:outline-none transition-all text-sm font-medium text-qmedic-darkest" 
                    />
                  </div>
                </div>
                
                <div className="relative">
                   <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                   <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Teléfono / WhatsApp *" 
                    required
                    className="w-full bg-qmedic-surface border border-qmedic-border focus:bg-white focus:border-qmedic-primary focus:ring-2 focus:ring-qmedic-primary/20 rounded-2xl pl-12 pr-4 py-3.5 focus:outline-none transition-all text-sm font-medium text-qmedic-darkest" 
                  />
                </div>
                
                <div>
                   <select 
                    name="reason"
                    value={formData.reason}
                    onChange={handleChange}
                    required
                    className={`w-full bg-qmedic-surface border border-qmedic-border focus:bg-white focus:border-qmedic-primary focus:ring-2 focus:ring-qmedic-primary/20 rounded-2xl px-4 py-3.5 focus:outline-none transition-all text-sm font-medium ${formData.reason === '' ? 'text-gray-400' : 'text-qmedic-darkest'}`}
                  >
                     <option value="" disabled>¿Qué molestia o problema deseas tratar? *</option>
                     <option value="Dolor de espalda baja (Lumbar / Ciática)">Dolor de espalda baja (Lumbar / Ciática)</option>
                     <option value="Dolor de cuello y hombros (Cervical)">Dolor de cuello y hombros (Cervical)</option>
                     <option value="Hernia discal / Pinzamiento vertebral">Hernia discal / Pinzamiento vertebral</option>
                     <option value="Lesión deportiva o muscular">Lesión deportiva o muscular</option>
                     <option value="Corrección postural y estrés general">Corrección postural y estrés general</option>
                     <option value="Evaluación general preventiva">Evaluación general preventiva</option>
                   </select>
                </div>
                
                <div className="relative">
                   <MessageSquare className="absolute left-4 top-4 text-gray-400" size={18} />
                   <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Detalles adicionales de tu molestia o síntomas (opcional)" 
                    rows={4} 
                    className="w-full bg-qmedic-surface border border-qmedic-border focus:bg-white focus:border-qmedic-primary focus:ring-2 focus:ring-qmedic-primary/20 rounded-2xl pl-12 pr-4 py-3.5 focus:outline-none transition-all text-sm font-medium resize-none text-qmedic-darkest"
                  ></textarea>
                </div>
                
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit" 
                  className="w-full bg-qmedic-primary hover:bg-qmedic-dark text-white font-bold py-4 rounded-2xl flex items-center justify-center transition-all shadow-lg hover:shadow-qmedic-primary/40 text-base space-x-2"
                >
                  <Send size={18} />
                  <span>Enviar y Agendar por WhatsApp</span>
                </motion.button>
              </form>
              
              <p className="text-center text-xs text-gray-400 mt-5 font-medium">
                Atendemos de lunes a sábado previa cita en nuestra sede Surco Chacarilla.
              </p>
            </div>
          </motion.div>

        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mt-20 max-w-6xl mx-auto"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <MapPin className="text-qmedic-primary" size={24} />
              <h3 className="text-2xl font-extrabold text-qmedic-darkest">Ubicación de la Sede Surco — Chacarilla</h3>
            </div>
            <a 
              href="https://share.google/Y3KVTYHM7dyEEc8m8" 
              target="_blank" 
              rel="noreferrer"
              className="text-xs md:text-sm font-bold text-qmedic-primary hover:underline mt-2 sm:mt-0 inline-flex items-center"
            >
              <span>Abrir en Google Maps</span>
              <ExternalLink size={14} className="ml-1.5" />
            </a>
          </div>
          
          <div className="w-full h-[400px] md:h-[450px] rounded-3xl overflow-hidden shadow-xl border border-qmedic-border">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.077209772322!2d-76.9959666!3d-12.1068222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c7b3c200c2ab%3A0xd68d7168d6c75c80!2sAv.%20Primavera%20120%2C%20Santiago%20de%20Surco%2015038!5e0!3m2!1ses!2spe!4v1700000000000!5m2!1ses!2spe" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              title="Mapa Sede QMEDIC Surco"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </motion.div>

      </div>
    </AnimatedSection>
  );
};

export default Contact;
