import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 top-0 left-0 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-slate-900">
              <span className="material-icons-round text-2xl">checkroom</span>
            </div>
            <div>
              <span className="font-display font-bold text-xl tracking-tight text-slate-900 dark:text-white">Clínica de Ropa Noah</span>
            </div>
          </div>
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a className="text-slate-600 dark:text-slate-300 hover:text-primary font-medium transition-colors" href="#servicios">Servicios</a>
            <a className="text-slate-600 dark:text-slate-300 hover:text-primary font-medium transition-colors" href="#nosotros">Nosotros</a>
            <a className="text-slate-600 dark:text-slate-300 hover:text-primary font-medium transition-colors" href="#ubicacion">Ubicación</a>
            <a className="inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-sm font-bold rounded-full text-slate-900 bg-primary hover:bg-primary-dark transition-all transform hover:scale-105 shadow-lg shadow-primary/20" href="https://wa.me/50600000000" target="_blank" rel="noreferrer">
              <span className="material-icons-round mr-2 text-lg">whatsapp</span>
              Contactar
            </a>
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white focus:outline-none p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="material-icons-round text-3xl">{isMobileMenuOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-background-dark border-t border-gray-100 dark:border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a className="block px-3 py-2 rounded-md text-base font-medium text-slate-600 dark:text-slate-300 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800" href="#servicios" onClick={() => setIsMobileMenuOpen(false)}>Servicios</a>
            <a className="block px-3 py-2 rounded-md text-base font-medium text-slate-600 dark:text-slate-300 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800" href="#nosotros" onClick={() => setIsMobileMenuOpen(false)}>Nosotros</a>
            <a className="block px-3 py-2 rounded-md text-base font-medium text-slate-600 dark:text-slate-300 hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800" href="#ubicacion" onClick={() => setIsMobileMenuOpen(false)}>Ubicación</a>
            <a className="block w-full text-center px-6 py-3 mt-4 border border-transparent text-base font-bold rounded-full text-slate-900 bg-primary hover:bg-primary-dark transition-colors" href="https://wa.me/50600000000" target="_blank" rel="noreferrer" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="material-icons-round mr-2 align-middle">whatsapp</span>
              Contactar
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
