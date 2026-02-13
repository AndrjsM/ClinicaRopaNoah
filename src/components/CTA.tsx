import React from 'react';

const CTA: React.FC = () => {
  return (
    <section className="bg-petroleum text-white py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500 opacity-5 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">¿Tu ropa necesita una segunda oportunidad?</h2>
        <p className="text-emerald-100/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          No tires esa prenda que tanto te gusta. Tráela a Clínica de Ropa Noah en Corralillo y déjala como nueva.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <a className="w-full sm:w-auto px-8 py-5 bg-primary text-slate-900 rounded-full font-bold text-lg hover:bg-white hover:text-primary transition-all duration-300 shadow-lg shadow-black/20 flex items-center justify-center" href="https://wa.me/50600000000">
            <span className="material-icons-round mr-2 text-2xl">whatsapp</span>
            Hablar con un sastre
          </a>
          <div className="flex items-center text-emerald-100/60 text-sm font-medium">
            <span className="material-icons-round mr-2">timer</span> Respuesta rápida
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
