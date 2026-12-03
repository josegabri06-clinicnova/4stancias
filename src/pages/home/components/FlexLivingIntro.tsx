import React from 'react';

export default function FlexLivingIntro() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="flex-living" className="py-20 md:py-32 px-4 md:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Left Column */}
          <div className="flex flex-col justify-center">
            <p className="text-2xl md:text-4xl font-serif text-gray-800 leading-relaxed">
              Desde <span className="inline-flex items-center gap-1">
                <span className="bg-[#D4735E] px-2 py-0.5 flex items-center justify-center rounded">
                  <span className="text-white font-bold text-xl md:text-2xl">4</span>
                </span>
                <span className="font-bold text-gray-800 tracking-wide">STANCIAS</span>
              </span> te presentamos el concepto de "FLEX LIVING", donde descubrirás una nueva dimensión de comodidad y flexibilidad a la hora de alquilar
            </p>
          </div>

          {/* Right Column */}
          <div className="space-y-6 flex flex-col justify-center">
            <a 
              href="#flex-living-concept"
              onClick={(e) => scrollToSection(e, 'flex-living-concept')}
              className="block group cursor-pointer"
            >
              <div className="bg-gradient-to-r from-[#F5E6D3] to-[#D4735E] rounded-2xl md:rounded-3xl p-8 md:p-10 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-800">Qué es FLEX LIVING</h3>
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0 ml-4">
                    <i className="ri-arrow-right-line text-[#D4735E] text-xl"></i>
                  </div>
                </div>
              </div>
            </a>

            <a 
              href="#alojamientos"
              onClick={(e) => scrollToSection(e, 'alojamientos')}
              className="block group cursor-pointer"
            >
              <div className="bg-gradient-to-r from-[#D4735E] to-[#C26550] rounded-2xl md:rounded-3xl p-8 md:p-10 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl md:text-3xl font-bold text-white">NUESTROS ALOJAMIENTOS</h3>
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0 ml-4">
                    <i className="ri-arrow-right-line text-[#D4735E] text-xl"></i>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Quote Section */}
        <div className="mt-20 md:mt-32 text-center max-w-4xl mx-auto">
          <p className="text-xl md:text-2xl font-serif text-gray-700 italic leading-relaxed">
            "Detrás de <span className="inline-flex items-center gap-1">
              <span className="bg-[#D4735E] px-2 py-0.5 flex items-center justify-center rounded">
                <span className="text-white font-bold text-lg md:text-xl">4</span>
              </span>
              <span className="font-bold text-gray-700 tracking-wide">STANCIAS</span>
            </span> hay un equipo humano comprometido con su labor que está dispuesto a escucharte, entenderte y atenderte. Ese es nuestro compromiso"
          </p>
        </div>
      </div>
    </section>
  );
}
