import React from 'react';

const Hero: React.FC = () => {
  return (
    <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Close up of sewing machine needle and thread on fabric"
          className="w-full h-full object-cover object-center opacity-20 dark:opacity-10"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfzN4JxhH0DojhgDoM9Q9To-P1vLMiNxsW_-2_xG7jzuy9n4iNUBpQNiwBc2GMYOdhE56oTMrZ3peEyJPcxwddAwE9Jp66o4eCmsnSfb8VaYxH8Jqd0qwpF-J4Ed3d-DM04r_jcPflWBIEM6FGhhORdodM0Lxb6laiitd1ikbOlrxEfCdJOqQRqRYS2vLcylPqF4KWcdGB1HYvWhB_CVzE29x0k9JtcNl64OBq_d-6tfWXuxVk17pA-EgmkvWHyNMkvMzWbqWehD4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background-light/80 via-background-light/50 to-background-light dark:from-background-dark/90 dark:via-background-dark/60 dark:to-background-dark"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block py-1 px-4 rounded-full bg-primary/10 border border-primary/20 text-green-700 dark:text-primary font-bold text-sm mb-6 tracking-wide uppercase">
          Expertos en costura local
        </span>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold text-slate-900 dark:text-white mb-8 tracking-tight leading-tight">
          Clínica de Ropa en <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-primary">Corralillo de Cartago</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600 dark:text-slate-300 mb-10 leading-relaxed">
          Devolvemos la vida a tus prendas favoritas. Expertos en ajustes, confección a medida y renovación de vestuario con acabados profesionales.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-full text-slate-900 bg-primary hover:bg-primary-dark transition-all transform hover:-translate-y-1 shadow-xl shadow-primary/30" href="https://wa.me/50600000000">
            <span className="material-icons-round mr-2">chat</span>
            Cotizar Arreglo Ahora
          </a>
          <a className="inline-flex items-center justify-center px-8 py-4 border-2 border-slate-200 dark:border-slate-700 text-lg font-bold rounded-full text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all" href="#servicios">
            Ver Servicios
          </a>
        </div>
      </div>
    </header>
  );
};

export default Hero;
