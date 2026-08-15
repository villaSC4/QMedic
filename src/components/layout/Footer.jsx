import React from 'react';
import { MapPin, Clock, Mail, ShieldCheck } from 'lucide-react';
import logoImg from '../../assets/img/qmedic_logo.png';

const Footer = () => {
  return (
    <footer className="bg-qmedic-darkest pt-16 pb-8 border-t border-white/10 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Column 1: Brand & Description */}
          <div className="flex flex-col items-center text-center">
            <div className="flex flex-col items-center mb-6">
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center p-2 mb-4 shadow-lg overflow-hidden border-2 border-white/10">
                <img src={logoImg} alt="QMEDIC Logo" className="w-full h-full object-contain scale-110" />
              </div>
              <h3 className="text-3xl font-extrabold text-white tracking-widest uppercase">QMEDIC</h3>
            </div>
            
            <p className="text-qmedic-lighter text-sm mb-6 max-w-sm">
              Un centro especializado en columna vertebral donde la ciencia y tecnología no invasiva se unen para transformar vidas. Respaldado por más de 27 años de experiencia médica y quiropráctica en Lima.
            </p>
            
            <div className="flex items-center justify-center text-yellow-500 font-bold text-sm mb-8">
              <ShieldCheck size={18} className="mr-2" />
              Garantía & Respaldo Médico Qmedic
            </div>
            
            <div className="w-full flex flex-col items-center">
              <p className="text-xs font-bold text-qmedic-lighter uppercase tracking-widest mb-4">Síguenos en:</p>
              <div className="flex space-x-4 justify-center">
                {/* Facebook */}
                <a href="https://www.facebook.com/Qmedic.pe/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-qmedic-primary hover:border-qmedic-primary transition-all">
                  <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
                </a>
                {/* Instagram */}
                <a href="https://www.instagram.com/qmedic.peru/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-qmedic-primary hover:border-qmedic-primary transition-all">
                  <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                </a>
                {/* TikTok */}
                <a href="https://www.tiktok.com/@dr.columna?lang=es-419" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-qmedic-primary hover:border-qmedic-primary transition-all">
                  <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                </a>
                {/* Youtube */}
                <a href="https://www.youtube.com/@Qmedic-Peru" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-qmedic-primary hover:border-qmedic-primary transition-all">
                  <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Contact Info */}
          <div className="flex flex-col items-start text-left lg:px-6">
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6 pb-2 border-b border-white/10 w-full">Contáctanos</h4>
            
            <div className="space-y-6 w-full">
              <div className="flex items-start">
                <MapPin className="text-white/60 mr-3 mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-white font-bold text-sm mb-1">Sede Lima</p>
                  <p className="text-qmedic-lighter text-xs mb-1">Av. Principal 123, Distrito, Lima</p>
                  <a href="https://wa.me/51925602615" target="_blank" rel="noreferrer" className="text-green-400 text-xs font-bold hover:text-green-300 flex items-center mt-1">
                    WhatsApp: 925 602 615
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="text-white/60 mr-3 mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-white font-bold text-sm mb-1">Horario de Atención</p>
                  <p className="text-qmedic-lighter text-xs leading-relaxed">
                    Lun - Sáb: 8:00 am - 8:00 pm<br/>
                    Dom: Cerrado / Previa reserva
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <Mail className="text-white/60 mr-3 flex-shrink-0" size={18} />
                <a href="mailto:contacto@qmedic.pe" className="text-qmedic-lighter text-xs hover:text-white transition-colors">contacto@qmedic.pe</a>
              </div>
            </div>

            <a 
              href="https://wa.me/51925602615"
              target="_blank"
              rel="noreferrer"
              className="mt-8 w-full bg-[#C29375] hover:bg-[#A37B62] text-white text-center py-3 rounded-full font-bold text-sm transition-all shadow-md"
            >
              Reservar una Cita Ahora
            </a>
          </div>

          {/* Column 3: Services */}
          <div className="flex flex-col items-start text-left lg:pl-10">
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6 pb-2 border-b border-white/10 w-full">Nuestros Servicios</h4>
            
            <ul className="space-y-4 text-qmedic-lighter text-sm w-full">
              {[
                "Fisioterapia Especializada",
                "Quiropráctica",
                "Acupuntura Tradicional",
                "Tracción Lumbar",
                "Tracción Cervical",
                "Ondas de Choque"
              ].map((service, idx) => (
                <li key={idx} className="flex items-center hover:text-white transition-colors cursor-pointer border-b border-white/5 pb-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-qmedic-primary mr-3"></div>
                  {service}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 pb-6 flex flex-col md:flex-row justify-between items-center text-xs text-qmedic-lighter/60">
          <p className="mb-4 md:mb-0 text-center md:text-left">
            &copy; {new Date().getFullYear()} QMEDIC. Todos los derechos reservados. Diseñado para tu bienestar.
          </p>
          <p className="text-center md:text-right max-w-lg">
            * Los tratamientos complementan el cuidado de la salud. Para diagnósticos de columna o dolor crónico, consulte con nuestro equipo Qmedic.
          </p>
        </div>

      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/51925602615" 
        target="_blank" 
        rel="noreferrer" 
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_14px_0_rgba(37,211,102,0.39)] hover:scale-110 transition-transform z-50 flex items-center justify-center hover:animate-none animate-bounce"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
        </svg>
      </a>
    </footer>
  );
};

export default Footer;
