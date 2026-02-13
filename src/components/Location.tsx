import React from 'react';

const Location: React.FC = () => {
  return (
    <section className="py-20 bg-white dark:bg-slate-900/50" id="ubicacion">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8 items-stretch">
          {/* Text / SEO Info */}
          <div className="w-full md:w-1/3 flex flex-col justify-center">
            <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-4">
              Cobertura Local en <span className="text-primary">Corralillo</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Estamos estratégicamente ubicados para servir a toda la comunidad de Corralillo y zonas aledañas de Cartago.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <span className="material-icons-round text-primary mr-3 mt-1">location_on</span>
                <div>
                  <strong className="block text-slate-900 dark:text-white">Dirección Taller:</strong>
                  <span className="text-slate-600 dark:text-slate-400 text-sm">Contiguo al Supermercado Central, Corralillo, Cartago, Costa Rica.</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="material-icons-round text-primary mr-3 mt-1">local_shipping</span>
                <div>
                  <strong className="block text-slate-900 dark:text-white">Zonas de Servicio:</strong>
                  <span className="text-slate-600 dark:text-slate-400 text-sm">Corralillo, San Juan de Tobosi, Quebradilla.</span>
                </div>
              </li>
            </ul>
            <a className="inline-flex items-center text-primary font-bold hover:underline" href="https://maps.google.com" target="_blank" rel="noreferrer">
              Abrir en Google Maps <span className="material-icons-round ml-1 text-sm">open_in_new</span>
            </a>
          </div>

          {/* Map Visualization */}
          <div className="w-full md:w-2/3 h-80 md:h-auto min-h-[400px] rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-800 relative bg-slate-100">
            {/* Static Map Image Placeholder for design fidelity (Google Maps embeds can be heavy/blocked) */}
            <img
              alt="Map of Corralillo area showing location pin"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiwFwOiYVgjxuUGgxZ7a7lVrcU5p2FO277_gIJln0UYO9znJJ5YN4Jr6odMXRiHUbYWB2MtPDUUKtLtaA7tdGSTX-Fevsf1Ihb0WpdwlEyPwAntN4J1dA9RQS94l1talJOdG4e3hDFZmja7X2Gr8AUbFOUpvHZY8ou9EpN08A4bzalz9kht8XQi0TAI2JeSSGJP9ihCBKJXFlXmJBWqaX4Z5pPdQMwrZEPdgbxs1n2qTxsue447Zim5iswvpz0KV3KrCZZeFhbOxY"
            />
            {/* Overlay Card on Map */}
            <div className="absolute bottom-4 left-4 right-4 md:right-auto md:w-64 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 backdrop-blur-sm bg-opacity-95">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <span className="material-icons-round">storefront</span>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold">Ubicación Actual</p>
                  <p className="font-bold text-slate-900 dark:text-white">Clínica de Ropa Noah</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
