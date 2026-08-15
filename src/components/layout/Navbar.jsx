import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoImg from '../../assets/img/qmedic_logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '/' },
    { name: 'Nosotros', href: '/nosotros' },
    { name: 'Servicios', href: '/servicios' },
    { name: 'Tarifas', href: '/tarifas' },
    { name: 'Experiencia', href: '/experiencia' },
    { name: 'Contacto', href: '/contacto' },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white shadow-md py-2.5 text-qmedic-charcoal' 
            : 'bg-transparent py-4 text-white'
        }`}
      >
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex justify-between items-center">
            
            <Link to="/" className="flex items-center">
              <div className={`bg-white shadow-md transition-all duration-300 hover:scale-105 flex items-center justify-center overflow-hidden rounded-full ${
                isScrolled 
                  ? 'w-12 h-12 p-1 border border-gray-100' 
                  : 'w-16 h-16 p-1.5 border-2 border-white/30'
              }`}>
                <img src={logoImg} alt="QMEDIC Logo" className="w-full h-full object-contain" />
              </div>
            </Link>

            <nav className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.href;
                return (
                  <Link 
                    key={link.name} 
                    to={link.href}
                    className={`font-semibold text-[15px] tracking-normal transition-colors duration-200 ${
                      isScrolled 
                        ? isActive 
                          ? 'text-qmedic-primary font-bold' 
                          : 'text-gray-700 hover:text-qmedic-primary' 
                        : isActive 
                          ? 'text-white font-bold underline underline-offset-8 decoration-2 decoration-cyan-300' 
                          : 'text-white/90 hover:text-white drop-shadow-sm'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              
              <a 
                href="https://wa.me/51925602615?text=Hola,%20deseo%20agendar%20una%20cita%20con%20la%20promoción%20de%20primera%20atención"
                target="_blank"
                rel="noreferrer"
                className={`whitespace-nowrap px-6 py-2.5 rounded-lg font-bold text-sm transition-all duration-200 border-2 ${
                  isScrolled 
                    ? 'bg-qmedic-primary border-qmedic-primary text-white hover:bg-qmedic-dark hover:border-qmedic-dark shadow-sm' 
                    : 'bg-transparent border-white text-white hover:bg-white hover:text-qmedic-primary backdrop-blur-sm'
                }`}
              >
                Agendar Cita
              </a>
            </nav>

            <button 
              className={`lg:hidden p-2 ${isScrolled ? 'text-qmedic-darkest' : 'text-white'}`}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Abrir menú"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-qmedic-border absolute w-full overflow-hidden shadow-xl"
            >
              <div className="flex flex-col px-6 py-4 space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-base font-bold text-qmedic-charcoal hover:text-qmedic-primary py-2 border-b border-qmedic-surface"
                  >
                    {link.name}
                  </Link>
                ))}
                <a 
                  href="https://wa.me/51925602615?text=Hola,%20deseo%20agendar%20una%20cita%20con%20la%20promoción%20de%20primera%20atención"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-qmedic-primary text-white text-center py-3 rounded-lg font-bold text-sm mt-3 shadow-md"
                >
                  Agendar Cita
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;
