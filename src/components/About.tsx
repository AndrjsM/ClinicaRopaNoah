import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-background-light dark:bg-background-dark overflow-hidden" id="nosotros">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary rounded-full blur-2xl opacity-40"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
            <img
              alt="Tailor working on a garment with a sewing machine"
              className="relative rounded-2xl shadow-2xl w-full h-auto object-cover z-10 transform rotate-1 hover:rotate-0 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYqHkKMNDtW0ny-XHhqkLiW4eWrrpvSmMhCn4FueM_Y9tAELmmZpxp1fOc2HiIV5CJE0AGrMaoc59JFLoQ_jzQJY6tr1PZo3dFP6hcQkphG_U_20l1JeDXzKOLTmM6bQEpq0Fkou79buAr-3ti_eYjBLK0OZsp2ZCqDrwt-t_eDX_4xT5UmK42HmqzGMnlUl5DnDp5oJaql83Kpum0Fk0f_KZ35wuHhy4L3kYaQSQacLuJDmBRvj8iaY89GRGBqythS0g9W4nddxw"
            />
            {/* Experience Badge */}
            <div className="absolute -bottom-6 left-10 z-20 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 flex items-center gap-4">
              <div className="text-4xl font-extrabold text-primary">10+</div>
              <div className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-tight">
                Años de<br/>Experiencia
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Sobre Nosotros</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white mb-6">
              Pasión por el detalle y la <span className="text-emerald-600 dark:text-primary">costura perfecta</span>.
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
              En Clínica de Ropa Noah, entendemos que cada prenda cuenta una historia. Ya sea ese vestido favorito que necesita un ajuste o un uniforme nuevo para el colegio, tratamos cada tela con el máximo cuidado y profesionalismo.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
              Ubicados en el corazón de Corralillo, nos enorgullece ser la opción de confianza para las familias de Cartago que buscan calidad, rapidez y un trato amable.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <span className="material-icons-round text-primary text-3xl">verified</span>
                <h4 className="font-bold text-slate-900 dark:text-white">Garantía de Calidad</h4>
                <p className="text-sm text-slate-500">Acabados limpios y duraderos.</p>
              </div>
              <div className="flex flex-col gap-2">
                <span className="material-icons-round text-primary text-3xl">schedule</span>
                <h4 className="font-bold text-slate-900 dark:text-white">Entregas Puntuales</h4>
                <p className="text-sm text-slate-500">Respetamos tu tiempo siempre.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
