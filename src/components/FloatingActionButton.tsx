import React from 'react';

const FloatingActionButton: React.FC = () => {
  return (
    <a
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-primary rounded-full shadow-xl shadow-primary/40 flex items-center justify-center hover:scale-110 transition-transform duration-300 group"
      href="https://wa.me/50600000000"
      target="_blank"
      rel="noreferrer"
    >
      <span className="material-icons-round text-slate-900 text-3xl">whatsapp</span>
      <span className="absolute right-16 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        ¡Contáctanos!
      </span>
    </a>
  );
};

export default FloatingActionButton;
