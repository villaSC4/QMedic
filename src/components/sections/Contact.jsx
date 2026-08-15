import React, { useState } from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import { MapPin, Mail, Phone, Send, Clock, User, MessageCircle, MessageSquare } from 'lucide-react';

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
    const whatsappMessage = `Hola, mi nombre es *${formData.name}*.\nMi teléfono es: ${formData.phone}\nMotivo de consulta: *${formData.reason}*\n\nMensaje: ${formData.message}\n\nDeseo agendar una cita.`;
    const whatsappUrl = `https://wa.me/51925602615?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <AnimatedSection id="contacto" className="py-24 bg-[#FAFAFA]">
      <div className="container mx-auto px-6">
        
        {/* Title Area */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-qmedic-darkest mb-4">
            Estamos para Atenderte
          </h2>
          <p className="text-qmedic-charcoal text-lg max-w-3xl mx-auto">
            Escríbenos, llámanos o visítanos. Nuestro equipo está listo para acompañarte en tu bienestar.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          {/* Left Side: Info Card */}
          <div>
            <h3 className="text-2xl font-extrabold text-qmedic-darkest mb-6">Escríbenos a</h3>
            
            <div className="bg-white border border-gray-100 rounded-[2rem] p-8 shadow-md">
              <div className="flex items-center mb-6">
                <div className="w-3 h-3 bg-qmedic-primary rounded-full mr-3"></div>
                <h4 className="text-xl font-bold text-qmedic-darkest">Sede Surco Chacarilla</h4>
              </div>
              
              <div className="space-y-6">
                {/* Dirección */}
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-qmedic-primary flex items-center justify-center mr-4 flex-shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-qmedic-darkest text-sm mb-1">Dirección</h5>
                    <p className="text-sm text-gray-600">Av. Primavera 120, Int. 302, Chacarilla, Surco, Lima</p>
                    <p className="text-xs text-qmedic-primary font-medium mt-1">Ref: A 2 cuadras del Centro Comercial Chacarilla</p>
                  </div>
                </div>
                
                {/* Horario */}
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-qmedic-primary flex items-center justify-center mr-4 flex-shrink-0">
                    <Clock size={20} />
                  </div>
                  <div className="w-full">
                    <h5 className="font-bold text-qmedic-darkest text-sm mb-3">Horario de Atención</h5>
                    
                    <div className="bg-gray-50 rounded-lg p-3 mb-2 flex justify-between items-center text-sm border border-gray-100">
                       <div>
                         <p className="font-bold text-qmedic-charcoal">Lunes a Sábado</p>
                         <p className="text-xs text-gray-500">Último turno: 5:00 pm</p>
                       </div>
                       <p className="font-bold text-qmedic-darkest">9:00 am - 6:00 pm</p>
                    </div>
                    
                    <div className="bg-blue-50 rounded-lg p-3 mb-3 flex justify-between items-center text-sm border border-blue-100">
                       <div>
                         <p className="font-bold text-qmedic-charcoal">Jueves (Especial)</p>
                         <p className="text-xs text-gray-500">Último turno: 1:00 pm</p>
                       </div>
                       <p className="font-bold text-qmedic-darkest">9:00 am - 2:00 pm</p>
                    </div>
                    
                    <p className="text-xs font-semibold text-qmedic-primary">Domingos: Cerrado / Previa reserva</p>
                  </div>
                </div>
              </div>
              
              {/* WhatsApp Action */}
              <div className="mt-8 pt-8 border-t border-gray-100">
                 <div className="flex items-center mb-4">
                   <div className="w-10 h-10 rounded-full bg-[#E5F7ED] text-[#25D366] flex items-center justify-center mr-4 flex-shrink-0">
                     <MessageCircle size={20} />
                   </div>
                   <div>
                     <h5 className="font-bold text-qmedic-darkest text-sm">WhatsApp</h5>
                     <p className="text-[#25D366] font-bold">912 680 658</p>
                   </div>
                 </div>
                 
                 <a href="https://wa.me/51925602615" target="_blank" rel="noreferrer" className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3.5 rounded-xl flex items-center justify-center transition-colors shadow-lg shadow-[#25D366]/30">
                   <MessageCircle size={20} className="mr-2" />
                   Escribir a 912 680 658
                 </a>
              </div>
            </div>

            {/* Redes Sociales Card */}
            <div className="bg-white border border-gray-100 rounded-[2rem] p-8 shadow-md mt-8">
              <h4 className="text-xl font-bold text-qmedic-darkest mb-6">Redes Sociales</h4>
              
              <div className="space-y-4">
                <a href="https://www.instagram.com/qmedic.pe/" target="_blank" rel="noreferrer" className="flex items-center p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white flex items-center justify-center mr-4 flex-shrink-0 group-hover:scale-110 transition-transform">
                    <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                  </div>
                  <span className="text-sm font-semibold text-gray-700">@qmedic.pe</span>
                </a>
                
                <a href="https://www.facebook.com/Qmedic.pe/" target="_blank" rel="noreferrer" className="flex items-center p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group">
                  <div className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center mr-4 flex-shrink-0 group-hover:scale-110 transition-transform">
                    <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
                  </div>
                  <span className="text-sm font-semibold text-gray-700">QMEDIC - Centro Especializado</span>
                </a>

                <a href="https://www.tiktok.com/@qmedic.pe" target="_blank" rel="noreferrer" className="flex items-center p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group">
                  <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center mr-4 flex-shrink-0 group-hover:scale-110 transition-transform">
                    <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                  </div>
                  <span className="text-sm font-semibold text-gray-700">@qmedic.pe</span>
                </a>

                <a href="mailto:qmedic2020@gmail.com" className="flex items-center p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group">
                  <div className="w-10 h-10 rounded-full bg-red-100 text-red-500 flex items-center justify-center mr-4 flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Mail size={18} />
                  </div>
                  <span className="text-sm font-semibold text-gray-700">qmedic2020@gmail.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div>
            <div className="bg-white border border-gray-100 rounded-[2rem] p-8 shadow-xl shadow-gray-200/50">
              <h3 className="text-2xl font-extrabold text-qmedic-darkest mb-2">Déjanos tus datos</h3>
              <p className="text-gray-500 text-sm mb-8">Nos comunicaremos contigo a la brevedad.</p>
              
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="relative">
                     <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                     <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Nombres y apellidos" 
                      required
                      className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-qmedic-primary focus:ring-2 focus:ring-qmedic-primary/20 rounded-xl pl-12 pr-4 py-3.5 focus:outline-none transition-all text-sm font-medium" 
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
                      className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-qmedic-primary focus:ring-2 focus:ring-qmedic-primary/20 rounded-xl pl-12 pr-4 py-3.5 focus:outline-none transition-all text-sm font-medium" 
                    />
                  </div>
                </div>
                
                <div className="relative mb-4">
                   <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                   <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Teléfono / Celular" 
                    required
                    className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-qmedic-primary focus:ring-2 focus:ring-qmedic-primary/20 rounded-xl pl-12 pr-4 py-3.5 focus:outline-none transition-all text-sm font-medium" 
                  />
                </div>
                
                <div className="mb-4">
                   <select 
                    name="reason"
                    value={formData.reason}
                    onChange={handleChange}
                    required
                    className={`w-full bg-gray-50 border border-transparent focus:bg-white focus:border-qmedic-primary focus:ring-2 focus:ring-qmedic-primary/20 rounded-xl px-4 py-3.5 focus:outline-none transition-all text-sm font-medium appearance-none ${formData.reason === '' ? 'text-gray-400' : 'text-black'}`}
                  >
                     <option value="" disabled>¿Qué problema quieres tratar?</option>
                     <option value="Dolor de espalda baja (Lumbar)">Dolor de espalda baja (Lumbar)</option>
                     <option value="Dolor de cuello (Cervical)">Dolor de cuello (Cervical)</option>
                     <option value="Lesión deportiva">Lesión deportiva</option>
                     <option value="Estrés / Tensión general">Estrés / Tensión general</option>
                     <option value="Evaluación general preventiva">Evaluación general preventiva</option>
                   </select>
                </div>
                
                <div className="relative mb-6">
                   <MessageSquare className="absolute left-4 top-4 text-gray-400" size={18} />
                   <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Mensaje / Consulta" 
                    rows={4} 
                    className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-qmedic-primary focus:ring-2 focus:ring-qmedic-primary/20 rounded-xl pl-12 pr-4 py-3.5 focus:outline-none transition-all text-sm font-medium resize-none"
                  ></textarea>
                </div>
                
                <button type="submit" className="w-full bg-qmedic-darkest hover:bg-qmedic-primary text-white font-bold py-4 rounded-xl flex items-center justify-center transition-colors shadow-lg hover:shadow-qmedic-primary/40">
                  <Send size={18} className="mr-2" />
                  Enviar datos
                </button>
              </form>
              
              <p className="text-center text-xs text-gray-400 mt-6 font-medium">
                O si prefieres, también puedes <a href="https://wa.me/51925602615" target="_blank" rel="noreferrer" className="text-qmedic-primary underline font-bold hover:text-qmedic-dark">escribirnos directo al WhatsApp</a>
              </p>
            </div>
          </div>

        </div>

        {/* Google Maps Section */}
        <div className="mt-20">
          <div className="flex items-center justify-center mb-8">
            <MapPin className="text-qmedic-primary mr-2" size={24} />
            <h3 className="text-2xl font-extrabold text-qmedic-darkest">Cómo Llegar — Sede Surco Chacarilla</h3>
          </div>
          
          <div className="w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-lg border border-gray-200">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.077209772322!2d-76.9959666!3d-12.1068222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c7b3c200c2ab%3A0xd68d7168d6c75c80!2sAv.%20Primavera%20120%2C%20Santiago%20de%20Surco%2015038!5e0!3m2!1ses!2spe!4v1700000000000!5m2!1ses!2spe" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

      </div>
    </AnimatedSection>
  );
};

export default Contact;
