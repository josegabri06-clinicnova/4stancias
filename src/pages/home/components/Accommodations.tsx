import { useState } from 'react';
import { Link } from 'react-router-dom';
import AvailabilityModal from '@/components/feature/AvailabilityModal';

const MORERAS_IDS: Record<string, string> = {
  'MORERAS 8': 'b09f1e0f-893d-4e87-9c42-72dd612c63e6',
  'MORERAS 12': '045bf4d2-1706-452d-bd43-b1c55cd5b0bd',
  'MORERAS 13': 'da54fcf2-0a3b-47d4-ad01-fc67ecf6dda4',
};

const NORIAS_22_ID = '083d8384-f676-47ed-a031-31cff06b039a';
const CASINO_ID = '6f585db7-7f23-4d02-be25-bd4950a5a0a2';

export default function Accommodations() {
  const [availabilityOpen, setAvailabilityOpen] = useState(false);
  const [availabilityId, setAvailabilityId] = useState('');
  const [availabilityName, setAvailabilityName] = useState('');

  const openAvailability = (name: string) => {
    let id = MORERAS_IDS[name];
    if (!id) {
      if (name === 'CASA NORIAS 22') id = NORIAS_22_ID;
      else if (name === 'CASA BOUTIQUE CASINO') id = CASINO_ID;
    }
    if (id) {
      setAvailabilityId(id);
      setAvailabilityName(name);
      setAvailabilityOpen(true);
    }
  };

  const morerasProperties = [
    {
      name: 'MORERAS 8',
      url: 'https://www.idealista.com/inmueble/109141144/?utm_medium=socialmedia&utm_campaign=private_sendadtofriend&utm_source=notifications',
      image: 'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/c893ea8acb909ab3c0445b9e1b837563.jpeg',
      size: '42m²',
      rooms: '1',
      price: 'Desde 850€/mes'
    },
    {
      name: 'MORERAS 12',
      url: 'https://www.idealista.com/inmueble/109140761/?utm_medium=socialmedia&utm_campaign=private_sendadtofriend&utm_source=notifications',
      image: 'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/21377f01c9c1108037fd1c983fd87dc3.jpeg',
      size: '40m²',
      rooms: '1',
      price: 'Desde 900€/mes'
    },
    {
      name: 'MORERAS 13',
      url: 'https://www.idealista.com/inmueble/109136174/?utm_medium=socialmedia&utm_campaign=private_sendadtofriend&utm_source=notifications',
      image: 'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/e83f0a78f3fc43e3b31e6971abb2c921.jpeg',
      size: '40m²',
      rooms: '1',
      price: 'Desde 875€/mes'
    }
  ];

  return (
    <section id="alojamientos" className="py-16 md:py-32 px-4 md:px-6 bg-gradient-to-b from-white to-[#FAFAF8]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-4xl md:text-6xl font-serif text-gray-800 mb-4 md:mb-6">NUESTROS ALOJAMIENTOS</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">Encuentra el espacio perfecto para tu estancia en Murcia</p>
          <div className="w-24 h-1 bg-[#D4735E] mx-auto mt-6"></div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
          {/* Media Estancia - Large Block */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-[#D4735E] to-[#B85E48] rounded-3xl p-8 md:p-12 h-full shadow-2xl relative overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <i className="ri-home-4-line text-2xl text-white"></i>
                  </div>
                  <div>
                    <p className="text-white/80 text-sm font-medium">ALOJAMIENTOS DE</p>
                    <h3 className="text-2xl md:text-3xl font-bold text-white">MEDIA ESTANCIA</h3>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <i className="ri-calendar-line text-white"></i>
                    <span className="text-white font-medium text-sm">1 A 11 MESES</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <i className="ri-shield-check-line text-white"></i>
                    <span className="text-white font-medium text-sm">PET FRIENDLY</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                  {morerasProperties.map((property, index) => (
                    <div key={index} className="relative">
                      <Link 
                        to="/moreras"
                        className="group cursor-pointer block"
                      >
                        <div className="bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105">
                          <div className="relative h-48 overflow-hidden">
                            <img 
                              src={property.image}
                              alt={property.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                            <div className="absolute bottom-3 left-3 right-3">
                              <h4 className="text-xl font-bold text-white mb-1">{property.name}</h4>
                            </div>
                          </div>
                          <div className="p-4 bg-white">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-3 text-sm text-gray-600">
                                <div className="flex items-center gap-1">
                                  <i className="ri-ruler-line text-[#D4735E]"></i>
                                  <span>{property.size}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <i className="ri-hotel-bed-line text-[#D4735E]"></i>
                                  <span>{property.rooms} hab</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center text-[#D4735E] text-sm font-medium group-hover:gap-2 transition-all">
                                <span>Ver más</span>
                                <i className="ri-arrow-right-line"></i>
                              </div>
                              {/* Spacer to keep layout – real button sits outside the Link */}
                              <div className="w-[90px]"></div>
                            </div>
                          </div>
                        </div>
                      </Link>
                      {/* Availability button – outside the React Router Link */}
                      <button
                        onClick={() => openAvailability(property.name)}
                        className="absolute bottom-4 right-4 z-20 flex items-center gap-1 text-[#D4735E] text-xs font-medium hover:text-[#C26550] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <i className="ri-calendar-check-line"></i>
                        <span>Disponibilidad</span>
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-center">
                  <Link 
                    to="/moreras"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#D4735E] rounded-full font-medium hover:bg-white/90 transition-all duration-300 hover:shadow-lg whitespace-nowrap cursor-pointer"
                  >
                    <span>Ver todos los detalles</span>
                    <i className="ri-arrow-right-line"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Casa Norias 22 - Media estancia */}
          <div className="lg:col-span-1">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-full min-h-[400px] md:min-h-[500px] bg-white hover:shadow-3xl transition-all duration-300">
              <a 
                href="https://www.idealista.com/inmueble/110913833/" 
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="block h-full group cursor-pointer"
              >
                <div className="h-3/5 overflow-hidden relative">
                  <img 
                    src="https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/f7879f8469bad7e4abf1bb65d402a1c7.jpeg"
                    alt="Casa Norias 22"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-2">
                      <i className="ri-calendar-check-line text-[#D4735E]"></i>
                      <span className="text-sm font-medium text-gray-800">1 a 11 meses</span>
                    </div>
                  </div>
                </div>
                <div className="h-2/5 bg-gradient-to-br from-[#F5E6D3] to-[#E8D4BE] p-6 md:p-8 flex flex-col justify-center relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#D4735E] to-[#B85E48]"></div>
                  <p className="text-[#D4735E] text-xs md:text-sm font-bold mb-2 uppercase tracking-wide">Media estancia</p>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3 md:mb-4">CASA NORIAS 22</h3>
                  <p className="text-sm text-gray-600 mb-4">Alquiler temporal en el corazón de Murcia</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-[#D4735E] font-medium group-hover:gap-2 transition-all">
                      <span className="text-sm md:text-base">Descubrir</span>
                      <i className="ri-arrow-right-line ml-2"></i>
                    </div>
                    {/* Spacer for button area – button sits outside the anchor */}
                    <div className="w-[110px] hidden md:block"></div>
                  </div>
                </div>
              </a>
              {/* Availability button – outside the Idealista link so it never navigates */}
              <button
                onClick={() => openAvailability('CASA NORIAS 22')}
                className="absolute bottom-6 right-6 md:bottom-8 md:right-8 z-20 flex items-center gap-1 text-[#D4735E] text-xs font-medium hover:text-[#C26550] transition-colors cursor-pointer whitespace-nowrap bg-white/60 hover:bg-white px-3 py-1.5 rounded-full"
              >
                <i className="ri-calendar-check-line"></i>
                <span>Disponibilidad</span>
              </button>
            </div>
          </div>
        </div>

        {/* Estudiantes - Full Width Block */}
        <div className="lg:col-span-3 relative">
          <Link to="/casa-boutique-casino" className="block group cursor-pointer">
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
                <div className="lg:col-span-2 h-64 md:h-80 lg:h-auto relative overflow-hidden">
                  <img 
                    src="https://readdy.ai/api/search-image?query=Beautiful%20Spanish%20traditional%20house%20exterior%20in%20Espinardo%20Murcia%2C%20charming%20Mediterranean%20architecture%20with%20warm%20terracotta%20tones%2C%20elegant%20facade%2C%20welcoming%20entrance%2C%20bright%20natural%20daylight%2C%20architectural%20photography%20style%2C%20inviting%20student%20residence%20atmosphere&width=800&height=1000&seq=casino-exterior-home&orientation=portrait"
                    alt="Casa Boutique Casino"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Modern overlay with "Coming Soon" */}
                  <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-transparent flex items-center justify-center">
                    <div className="text-center transform group-hover:scale-105 transition-transform duration-300">
                      <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-4 mx-auto border-4 border-white/30 shadow-2xl">
                        <i className="ri-time-line text-5xl text-white"></i>
                      </div>
                      <div className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-2xl border border-white/20">
                        <p className="text-4xl font-bold text-white mb-1">PRÓXIMAMENTE</p>
                        <p className="text-lg text-white/90 font-medium">Disponible a partir de febrero 2027</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-3 p-8 md:p-12 flex flex-col justify-center bg-gradient-to-br from-[#F5E6D3] to-[#E8D4BE]">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-[#D4735E]/20 rounded-full flex items-center justify-center">
                      <i className="ri-graduation-cap-line text-2xl text-[#D4735E]"></i>
                    </div>
                    <p className="text-[#D4735E] font-bold text-sm uppercase tracking-wide">Alojamiento para estudiantes</p>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3 md:mb-4">CASA BOUTIQUE CASINO</h3>
                  <p className="text-xl md:text-2xl text-[#D4735E] font-semibold mb-4 md:mb-6">DISPONIBLE A PARTIR DE FEBRERO 2027</p>
                  <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6 md:mb-8 max-w-2xl">
                    Una selecta casa de estudiantes diseñada para ofrecer una experiencia de alojamiento cómoda, moderna y sin complicaciones en el corazón de Espinardo.
                  </p>
                  
                  {/* Features */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <i className="ri-wifi-line text-[#D4735E]"></i>
                      <span>WiFi incluido</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <i className="ri-community-line text-[#D4735E]"></i>
                      <span>Zonas comunes</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <i className="ri-sofa-line text-[#D4735E]"></i>
                      <span>Amueblado</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <i className="ri-map-pin-line text-[#D4735E]"></i>
                      <span>Cerca campus</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center text-[#D4735E] font-medium group-hover:gap-3 transition-all">
                      <span className="text-base md:text-lg">Más información</span>
                      <i className="ri-arrow-right-line ml-2 text-xl"></i>
                    </div>
                    <div className="w-[180px]"></div>
                  </div>
                </div>
              </div>
            </div>
            </Link>
            <button
              onClick={() => openAvailability('CASA BOUTIQUE CASINO')}
              className="absolute bottom-8 right-8 md:bottom-12 md:right-12 z-20 flex items-center gap-1.5 bg-[#D4735E]/10 text-[#D4735E] px-4 py-2 rounded-full text-sm font-medium hover:bg-[#D4735E]/20 transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-calendar-check-line"></i>
              <span>Consultar disponibilidad</span>
            </button>
          </div>
      </div>

      {/* Availability Modal */}
      <AvailabilityModal
        alojamientoId={availabilityId}
        alojamientoName={availabilityName}
        isOpen={availabilityOpen}
        onClose={() => setAvailabilityOpen(false)}
      />
    </section>
  );
}
