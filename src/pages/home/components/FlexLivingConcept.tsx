export default function FlexLivingConcept() {
  return (
    <section id="flex-living-concept" className="py-12 md:py-20 px-4 md:px-6 bg-gradient-to-br from-[#F5E6D3] to-[#E8D4C0]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-5xl font-serif text-gray-800 mb-3 md:mb-4">
            Una nueva forma de vivir
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
            En <span className="inline-flex items-center gap-1">
              <span className="bg-[#D4735E] px-2 py-0.5 flex items-center justify-center rounded">
                <span className="text-white font-bold text-base md:text-lg">4</span>
              </span>
              <span className="font-bold text-gray-800 tracking-wide">STANCIAS</span>
            </span> desarrollamos un concepto revolucionario que combina la flexibilidad del alquiler con la comodidad de un hogar completamente equipado
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-start">
          {/* Left Column - Image */}
          <div className="rounded-2xl md:rounded-3xl overflow-hidden shadow-lg h-[350px] md:h-[450px] lg:h-[550px]">
            <div className="relative w-full h-full">
              <img 
                src="https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/8a5892b78b7ab12b374ed7765aad7e12.jpeg"
                alt="Flex Living Interior"
                data-parallax
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 md:p-6">
                <p className="text-white text-base md:text-lg font-medium">Espacios diseñados para tu comodidad</p>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="flex flex-col">
            {/* Main Text Block */}
            <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-lg">
              <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-5">
                El concepto de <strong>FLEX LIVING</strong> es relativamente nuevo, pero su crecimiento ha sido vertiginoso al cubrir una carencia importante en el sector del alquiler. Los nuevos hábitos de vida, trabajo y consumo han impulsado una transformación en el sector residencial demandando una forma de alquiler "flexible".
              </p>
              
              <h3 className="text-xl md:text-2xl font-bold text-[#D4735E] mb-4">¿Qué es el Flex Living?</h3>
              
              <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                Es un nuevo modelo de alquiler que combina:
              </p>
              
              <ul className="space-y-3 text-gray-700 text-sm md:text-base">
                <li className="flex items-start gap-3">
                  <i className="ri-checkbox-circle-fill text-[#D4735E] text-xl mt-0.5 flex-shrink-0"></i>
                  <span><strong>Contratos flexibles</strong> con estancias desde 1 mes hasta 11 meses</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="ri-checkbox-circle-fill text-[#D4735E] text-xl mt-0.5 flex-shrink-0"></i>
                  <span><strong>Viviendas totalmente amuebladas</strong> y equipadas</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="ri-checkbox-circle-fill text-[#D4735E] text-xl mt-0.5 flex-shrink-0"></i>
                  <span><strong>Servicios incluidos</strong> en el precio (wifi, mantenimiento, suministros)</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="ri-checkbox-circle-fill text-[#D4735E] text-xl mt-0.5 flex-shrink-0"></i>
                  <span><strong>Gestión profesional</strong> y atención personalizada</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
