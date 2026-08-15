import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Clock, MapPin, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoImg from '../../assets/img/qmedic_logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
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
      {/* Main Navbar */}
      <header 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'top-0 bg-white shadow-md py-3 text-qmedic-charcoal' 
            : 'top-auto bg-transparent py-5 text-white'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <div className={`bg-white shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center overflow-hidden rounded-full ${isScrolled ? 'w-16 h-16 p-1 border border-gray-100' : 'w-20 h-20 p-2 border-2 border-white/20'}`}>
                <img src={logoImg} alt="QMEDIC Logo" className="w-full h-full object-contain scale-110" />
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.href}
                  className={`font-semibold hover:text-qmedic-primary transition-colors ${isScrolled ? 'text-qmedic-charcoal' : 'text-white drop-shadow-md'}`}
                >
                  {link.name}
                </Link>
              ))}
              <a 
                href="https://wa.me/51925602615?text=Hola,%20deseo%20agendar%20una%20evaluación%20con%20el%2050%25%20de%20descuento"
                target="_blank"
                rel="noreferrer"
                className={`px-6 py-2.5 rounded-md font-bold transition-all border-2 ${
                  isScrolled 
                    ? 'bg-qmedic-primary border-qmedic-primary text-white hover:bg-qmedic-dark' 
                    : 'bg-transparent border-white text-white hover:bg-white hover:text-qmedic-primary backdrop-blur-sm'
                }`}
              >
                Agendar Cita
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className={`lg:hidden p-2 ${isScrolled ? 'text-qmedic-darker' : 'text-white'}`}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-qmedic-border absolute w-full overflow-hidden shadow-xl"
            >
              <div className="flex flex-col px-6 py-4 space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-bold text-qmedic-charcoal hover:text-qmedic-primary py-2 border-b border-qmedic-surface"
                  >
                    {link.name}
                  </Link>
                ))}
                <a 
                  href="https://wa.me/51925602615?text=Hola,%20deseo%20agendar%20una%20evaluación%20con%20el%2050%25%20de%20descuento"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-qmedic-primary text-white text-center px-6 py-3 rounded-xl font-bold mt-4"
                >
                  Agendar Evaluación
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
