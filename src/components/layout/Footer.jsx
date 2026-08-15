import React from 'react';
import { MapPin, Clock, Mail, ShieldCheck, Phone, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../../assets/img/qmedic_logo.png';

const Footer = () => {
  return (
    <footer className="bg-qmedic-darkest pt-16 pb-8 border-t border-white/10 text-white relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 mb-12">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left md:pl-4 lg:pl-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center p-1 shadow-lg overflow-hidden border border-white/20">
                <img src={logoImg} alt="QMEDIC Logo" loading="lazy" decoding="async" className="w-full h-full object-contain scale-110" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white tracking-wider">QMEDIC</h3>
                <p className="text-xs font-bold text-cyan-300 uppercase tracking-widest">Salud & Columna Vertebral</p>
              </div>
            </div>
            
            <p className="text-gray-300 text-sm mb-6 max-w-sm leading-relaxed">
              Centro especializado en columna vertebral donde la ciencia y la tecnología no invasiva se unen para transformar vidas. Respaldado por más de 27 años de trayectoria médica y quiropráctica en Lima.
            </p>
            
            <div className="flex items-center text-yellow-400 font-bold text-xs mb-6 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
              <ShieldCheck size={18} className="mr-2 flex-shrink-0" />
              <span>Garantía & Respaldo Médico QMEDIC</span>
            </div>
            
            <div className="w-full flex flex-col items-center md:items-start">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Síguenos en Redes:</p>
              <div className="flex space-x-3">
                <a 
                  href="https://www.facebook.com/Qmedic.pe/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-qmedic-primary transition-all hover:scale-105"
                  aria-label="Facebook QMEDIC"
                >
                  <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
                </a>
                <a 
                  href="https://www.instagram.com/qmedic.peru/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-pink-600 transition-all hover:scale-105"
                  aria-label="Instagram QMEDIC"
                >
                  <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                </a>
                <a 
                  href="https://www.tiktok.com/@dr.columna?lang=es-419" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-black transition-all hover:scale-105"
                  aria-label="TikTok QMEDIC"
                >
                  <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                </a>
                <a 
                  href="https://www.youtube.com/@Qmedic-Peru" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-red-600 transition-all hover:scale-105"
                  aria-label="YouTube QMEDIC"
                >
                  <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start text-left lg:px-4">
            <h4 className="text-white font-black text-xs tracking-widest uppercase mb-6 pb-2 border-b border-white/10 w-full">
              Contacto & Sede
            </h4>
            
            <div className="space-y-5 w-full">
              <div className="flex items-start">
                <MapPin className="text-cyan-400 mr-3 mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-white font-bold text-sm">Sede Surco — Chacarilla</p>
                  <p className="text-gray-300 text-xs mt-0.5">Av. Primavera 120, Int. 302, Surco, Lima</p>
                  <p className="text-[11px] text-cyan-300 mt-0.5">Ref: A 2 cuadras del C.C. Chacarilla</p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="text-green-400 mr-3 mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-white font-bold text-sm">WhatsApp de Atención</p>
                  <a href="https://wa.me/51925602615" target="_blank" rel="noreferrer" className="text-green-400 text-xs font-extrabold hover:text-green-300">
                    925 602 615
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="text-cyan-400 mr-3 mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-white font-bold text-sm">Horario de Atención</p>
                  <p className="text-gray-300 text-xs leading-relaxed mt-0.5">
                    Lun a Sáb: 9:00 am - 6:00 pm (Último turno 5:00 pm)<br/>
                    Jueves: 9:00 am - 2:00 pm (Último turno 1:00 pm)<br/>
                    Dom: Cerrado / Previa reserva
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <Mail className="text-cyan-400 mr-3 flex-shrink-0" size={18} />
                <a href="mailto:qmedic2020@gmail.com" className="text-gray-300 text-xs hover:text-white transition-colors">
                  qmedic2020@gmail.com
                </a>
              </div>
            </div>

            <a 
              href="https://wa.me/51925602615?text=Hola,%20deseo%20reservar%20una%20cita%20en%20QMEDIC"
              target="_blank"
              rel="noreferrer"
              className="mt-6 w-full bg-qmedic-primary hover:bg-qmedic-dark text-white text-center py-3.5 rounded-2xl font-bold text-sm transition-all shadow-lg hover:shadow-qmedic-primary/40 flex items-center justify-center space-x-2"
            >
              <span>Reservar una Cita Ahora</span>
              <ChevronRight size={16} />
            </a>
          </div>

          <div className="flex flex-col items-start text-left lg:pl-6">
            <h4 className="text-white font-black text-xs tracking-widest uppercase mb-6 pb-2 border-b border-white/10 w-full">
              Terapias QMEDIC
            </h4>
            
            <ul className="space-y-3 text-gray-300 text-xs md:text-sm w-full mb-6">
              {[
                { name: "Fisioterapia Especializada", href: "/servicios" },
                { name: "Acupuntura Tradicional", href: "/servicios" },
                { name: "Quiropráctica & Alineamiento", href: "/servicios" },
                { name: "Expansión de Columna (Tracción Lumbar)", href: "/servicios" },
                { name: "Estiramiento de Cuello (Tracción Cervical)", href: "/servicios" }
              ].map((service, idx) => (
                <li key={idx}>
                  <Link to={service.href} className="flex items-center hover:text-cyan-300 transition-colors py-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-qmedic-primary mr-2.5"></div>
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs text-gray-300">
              <p className="font-bold text-white mb-1">Principio de Atención:</p>
              <p className="text-[11px] text-gray-400">
                No cobramos por terapia individual. Tratamiento integral y personalizado en cada visita.
              </p>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p className="mb-3 md:mb-0 text-center md:text-left">
            &copy; {new Date().getFullYear()} QMEDIC. Todos los derechos reservados. Sede Surco Chacarilla, Lima - Perú.
          </p>
          <p className="text-center md:text-right text-[11px] text-gray-500 max-w-md">
            * Los tratamientos quiroprácticos y terapias complementarias son aplicados por especialistas certificados.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
