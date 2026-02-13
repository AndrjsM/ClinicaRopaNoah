import React from 'react';

const Services: React.FC = () => {
  return (
    <section className="py-20 bg-white dark:bg-background-dark relative" id="servicios">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white mb-4">Nuestras Especialidades</h2>
          <div className="h-1 w-24 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">Soluciones rápidas y de calidad para todo tipo de textiles.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Card 1: Ajustes */}
          <div className="group bg-background-light dark:bg-slate-800/50 rounded-xl p-8 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border border-slate-100 dark:border-slate-800">
            <div className="w-16 h-16 bg-white dark:bg-slate-700 rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
              <span className="material-icons-round text-3xl text-primary">content_cut</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Ajustes y Arreglos</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              Desde subir bastillas hasta cambios de cierre. Ajustamos tus prendas para que te queden perfectas.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                <span className="material-icons-round text-primary text-base mr-2">check_circle</span> Ruedos originales
              </li>
              <li className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                <span className="material-icons-round text-primary text-base mr-2">check_circle</span> Cambio de zippers
              </li>
            </ul>
          </div>

          {/* Card 2: Confección */}
          <div className="group bg-background-light dark:bg-slate-800/50 rounded-xl p-8 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border border-slate-100 dark:border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-primary text-slate-900 text-xs font-bold px-3 py-1 rounded-bl-lg">Popular</div>
            <div className="w-16 h-16 bg-white dark:bg-slate-700 rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
              <span className="material-icons-round text-3xl text-primary">straighten</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Confección a Medida</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              Creamos prendas únicas desde cero. Trajes, vestidos y uniformes diseñados exclusivamente para ti.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                <span className="material-icons-round text-primary text-base mr-2">check_circle</span> Vestidos de fiesta
              </li>
              <li className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                <span className="material-icons-round text-primary text-base mr-2">check_circle</span> Uniformes escolares
              </li>
            </ul>
          </div>

          {/* Card 3: Mascotas */}
          <div className="group bg-background-light dark:bg-slate-800/50 rounded-xl p-8 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border border-slate-100 dark:border-slate-800">
            <div className="w-16 h-16 bg-white dark:bg-slate-700 rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
              <span className="material-icons-round text-3xl text-primary">pets</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Ropa para Mascotas</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              Consiente a tu peludito con ropa cómoda y a la medida. Diseños divertidos y funcionales.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                <span className="material-icons-round text-primary text-base mr-2">check_circle</span> Capas para lluvia
              </li>
              <li className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                <span className="material-icons-round text-primary text-base mr-2">check_circle</span> Disfraces personalizados
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
