import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background-light dark:bg-background-dark border-t border-gray-200 dark:border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-slate-900">
                <span className="material-icons-round text-lg">checkroom</span>
              </div>
              <span className="font-display font-bold text-lg text-slate-900 dark:text-white">Clínica de Ropa Noah</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
              Servicios profesionales de costura y sastrería en la zona de Corralillo de Cartago. Calidad y confianza en cada puntada.
            </p>
            <div className="flex space-x-4">
              <a className="text-slate-400 hover:text-primary transition-colors" href="#"><span className="material-icons-round">facebook</span></a>
              <a className="text-slate-400 hover:text-primary transition-colors" href="#"><span className="material-icons-round">photo_camera</span></a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-6">Contacto</h3>
            <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
              <li className="flex items-center">
                <span className="material-icons-round text-primary mr-3 text-lg">call</span>
                <span>+506 8888-8888</span>
              </li>
              <li className="flex items-center">
                <span className="material-icons-round text-primary mr-3 text-lg">email</span>
                <span>info@clinicaderopanoah.com</span>
              </li>
              <li className="flex items-start">
                <span className="material-icons-round text-primary mr-3 text-lg mt-0.5">location_on</span>
                <span>Corralillo, Cartago, Costa Rica</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-6">Horario</h3>
            <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
              <li className="flex justify-between border-b border-gray-100 dark:border-gray-800 pb-2">
                <span>Lunes - Viernes</span>
                <span className="font-medium text-slate-700 dark:text-slate-200">8:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-gray-100 dark:border-gray-800 pb-2">
                <span>Sábado</span>
                <span className="font-medium text-slate-700 dark:text-slate-200">9:00 AM - 2:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Domingo</span>
                <span className="text-red-400">Cerrado</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400">
          <p>© 2023 Clínica de Ropa Noah. Todos los derechos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a className="hover:text-slate-600 dark:hover:text-slate-200" href="#">Privacidad</a>
            <a className="hover:text-slate-600 dark:hover:text-slate-200" href="#">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
