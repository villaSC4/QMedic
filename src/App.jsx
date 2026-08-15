import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, useLocation, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Code splitting using React.lazy for pages
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

// Loader component for Suspense fallback
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen bg-white">
    <div className="w-12 h-12 border-4 border-qmedic-primary border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/nosotros" element={<AboutPage />} />
              <Route path="/servicios" element={<ServicesPage />} />
              <Route path="/tarifas" element={<PricingPage />} />
              <Route path="/experiencia" element={<ExperiencePage />} />
              <Route path="/contacto" element={<ContactPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        
        <a 
          href="https://wa.me/51925602615" 
          target="_blank" 
          rel="noreferrer"
          className="fixed bottom-8 right-8 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center text-3xl shadow-xl hover:scale-110 transition-transform z-50 hover:shadow-[#25D366]/50 animate-pulse"
        >
          <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zM223.9 413.6c-33.6 0-66.5-9-95.2-26.1l-6.8-4-70.8 18.6 18.9-69-4.4-7.1c-18.8-30.1-28.7-65-28.7-100.9 0-101.4 82.5-184 184-184 53.6 0 104 20.9 141.8 58.8 37.9 37.9 58.7 88.3 58.7 141.9 0 101.5-82.6 183.8-184.1 183.8zM315.6 304.7c-5-2.5-29.8-14.7-34.4-16.4-4.6-1.6-8-2.5-11.4 2.5-3.4 5-13 16.4-16 19.8-2.9 3.4-5.9 3.8-10.9 1.3-5-2.5-21.3-7.9-40.6-25.1-15-13.4-25.2-29.9-28.2-34.9-2.9-5-.3-7.7 2.2-10.2 2.1-2.1 5-5 7.6-7.6 2.5-2.5 3.4-4.2 5-7.2 1.7-2.9.8-5.5-.4-7.9-1.3-2.5-11.4-27.5-15.6-37.7-4.1-9.9-8.3-8.6-11.4-8.7-2.9-.1-6.3-.1-9.6-.1-3.4 0-8.8 1.3-13.4 6.3-4.6 5-17.6 17.2-17.6 42 0 24.8 18.1 48.8 20.6 52.1 2.5 3.4 35.6 54.3 86.3 76.1 12 5.2 21.4 8.2 28.7 10.6 12.1 3.8 23.1 3.3 31.8 2 9.5-1.4 29.8-12.2 34-24 4.1-11.8 4.1-21.9 2.9-24-.9-2.2-3.4-3.5-8.4-6z"></path></svg>
        </a>
      </div>
    </BrowserRouter>
  );
}

export default App;
