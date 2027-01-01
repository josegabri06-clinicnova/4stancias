import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../components/feature/Footer';
import AvailabilityModal from '../../components/feature/AvailabilityModal';
import { useSEO, generateRealEstateListingSchema, generateWebPageSchema, generateOrganizationSchema } from '../../utils/seo';

const NORIAS_22_ID = '083d8384-f676-47ed-a031-31cff06b039a';

export default function CasaNorias22Page() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackButton, setShowBackButton] = useState(false);
  const [availabilityOpen, setAvailabilityOpen] = useState(false);

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowBackButton(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const images = [
    'https://readdy.ai/api/search-image?query=Charming%20renovated%20apartment%20living%20room%20in%20San%20Anton%20Murcia%2C%20cozy%20modern%20interior%2C%20comfortable%20sofa%2C%20bright%20natural%20light%2C%20traditional%20Spanish%20architecture%20with%20contemporary%20design%2C%20warm%20welcoming%20atmosphere&width=1000&height=700&seq=norias-living&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Modern%20equipped%20kitchen%20in%20renovated%20Spanish%20apartment%2C%20clean%20contemporary%20design%2C%20bright%20lighting%2C%20functional%20space%2C%20warm%20tones&width=600&height=400&seq=norias-kitchen&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Comfortable%20bedroom%20in%20renovated%20apartment%2C%20quality%20bedding%2C%20cozy%20atmosphere%2C%20natural%20light%2C%20modern%20decor&width=600&height=400&seq=norias-bedroom&orientation=landscape',
    'https://readdy.ai/api/search-image?query=Clean%20modern%20bathroom%20in%20Spanish%20apartment%2C%20contemporary%20fixtures%2C%20bright%20tiles%2C%20quality%20finishes&width=600&height=400&seq=norias-bathroom&orientation=landscape',
    'https://readdy.ai/api/search-image?query=San%20Anton%20neighborhood%20Murcia%20Spain%2C%20charming%20residential%20area%20with%20gardens%2C%20local%20shops%2C%20traditional%20architecture%2C%20sunny%20day&width=600&height=400&seq=norias-neighborhood&orientation=landscape'
  ];

  const amenities = [
    'Cocina totalmente equipada',
    'Electrodomésticos grandes y pequeños',
    'Secador de pelo',
    'Plancha y tabla de planchar',
    'Ropa de cama de calidad',
    'Toallas incluidas',
    'Wifi de alta velocidad',
    'Calefacción y aire acondicionado',
    'Utensilios de cocina completos',
    'Cafetera y menaje',
    'Smart TV',
    'Zona de trabajo'
  ];

  const nearbyServices = [
    'Supermercados',
    'Bares y cafeterías',
    'Restaurantes',
    'Farmacias',
    'Centro médico',
    'Transporte público',
    'Zonas ajardinadas',
    'Comercios locales'
  ];

  const propertySchema = generateRealEstateListingSchema({
    name: 'Casa Norias 22 - Alojamiento San Antón Murcia',
    description: 'Bonita vivienda ideal para una o dos personas en el barrio de San Antón, Murcia. Reformada recientemente y totalmente equipada. Alquiler temporal de media estancia.',
    price: 'Consultar',
    address: 'Barrio de San Antón, Murcia',
    latitude: '37.9922',
    longitude: '-1.1307',
    images,
  });

  const combinedSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      generateOrganizationSchema(),
      generateWebPageSchema(
        'San Antón Alquiler Temporal Murcia Casa Norias 22 | 4 STANCIAS',
        'Casa Norias 22 en San Antón, Murcia. Apartamento reformado para 1-2 personas, totalmente equipado, a 10 minutos del centro. Alquiler temporal de 1 a 11 meses. Reserva en Idealista o contacta directamente.'
      ),
      propertySchema,
    ],
  };

  useSEO({
    title: 'San Antón Alquiler Temporal Murcia Casa Norias 22 | 4 STANCIAS',
    description: 'Casa Norias 22 en San Antón, Murcia. Apartamento reformado para 1-2 personas, totalmente equipado, a 10 minutos del centro. Alquiler temporal de 1 a 11 meses. Reserva en Idealista o contacta directamente.',
    keywords: 'casa norias 22 murcia, alojamiento san anton murcia, alquiler temporal murcia, media estancia murcia, idealista murcia',
    canonical: `${import.meta.env.VITE_SITE_URL || 'https://4stancias.com'}/casa-norias-22`,
    schema: combinedSchema,
  });

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      {/* Back to Accommodations Button */}
      {showBackButton && (
        <a
          href="/#alojamientos"
          onClick={(e) => {
            e.preventDefault();
            window.location.href = '/#alojamientos';
            setTimeout(() => {
              const element = document.getElementById('alojamientos');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }, 100);
          }}
          className="fixed left-6 bottom-6 z-40 flex items-center gap-2 px-5 py-3 border-2 border-[#D4735E] text-[#D4735E] rounded-full font-medium hover:bg-[#D4735E] hover:text-white transition-all duration-300 shadow-lg backdrop-blur-sm bg-white/90 cursor-pointer whitespace-nowrap group"
        >
          <i className="ri-arrow-left-line text-lg group-hover:-translate-x-1 transition-transform"></i>
          <span>Volver a alojamientos</span>
        </a>
      )}

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-1 cursor-pointer">
              <div className="bg-[#D4735E] px-2 md:px-3 py-1 md:py-1.5 flex items-center justify-center rounded-lg">
                <span className="font-bold text-xl md:text-2xl text-white">4</span>
              </div>
              <span className="font-bold text-base md:text-lg tracking-wide ml-1 text-gray-900">
                STANCIAS
              </span>
            </Link>

            {/* Navigation Links - Desktop */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              <Link 
                to="/"
                className="font-medium transition-colors cursor-pointer whitespace-nowrap text-gray-700 hover:text-[#D4735E]"
              >
                Inicio
              </Link>
              <a 
                href="#contacto"
                className="px-4 md:px-6 py-2 md:py-2.5 rounded-full font-medium transition-all cursor-pointer whitespace-nowrap bg-[#D4735E] text-white hover:bg-[#C26550]"
              >
                Contacto
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden cursor-pointer"
            >
              <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl text-gray-900`}></i>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 bg-white">
              <div className="flex flex-col gap-4">
                <Link 
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-medium transition-colors cursor-pointer whitespace-nowrap px-4 py-2 text-gray-700 hover:text-[#D4735E]"
                >
                  Inicio
                </Link>
                <a 
                  href="#contacto"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mx-4 px-6 py-2.5 rounded-full font-medium transition-all cursor-pointer whitespace-nowrap text-center bg-[#D4735E] text-white hover:bg-[#C26550]"
                >
                  Contacto
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      <div className="pt-24">
        {/* Gallery Hero */}
        <section className="px-6 mb-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 h-[600px]">
              {/* Main Image */}
              <div className="lg:row-span-2 rounded-3xl overflow-hidden shadow-xl">
                <img 
                  src={images[0]}
                  alt="Casa Norias 22"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Grid of smaller images */}
              <div className="grid grid-cols-2 gap-3">
                {images.slice(1).map((img, index) => (
                  <div key={index} className="rounded-2xl overflow-hidden shadow-lg h-[290px]">
                    <img 
                      src={img}
                      alt={`Casa Norias 22 - ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="px-6 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Left Column - Main Info */}
              <div className="lg:col-span-2">
                <div className="mb-8">
                  <h1 className="text-5xl font-serif text-gray-800 mb-4">CASA NORIAS 22</h1>
                  <div className="flex items-center gap-2 text-gray-600 mb-6">
                    <i className="ri-map-pin-line text-[#D4735E]"></i>
                    <span className="text-lg">Barrio de San Antón, Murcia</span>
                  </div>

                  {/* Quick Info */}
                  <div className="flex items-center gap-8 mb-8">
                    <div className="flex items-center gap-2">
                      <i className="ri-user-line text-2xl text-[#D4735E]"></i>
                      <span className="text-gray-700">1-2 personas</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <i className="ri-hotel-bed-line text-2xl text-[#D4735E]"></i>
                      <span className="text-gray-700">1 dormitorio</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <i className="ri-drop-line text-2xl text-[#D4735E]"></i>
                      <span className="text-gray-700">1 baño</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-12">
                  <h2 className="text-3xl font-serif text-gray-800 mb-6">Sobre este alojamiento</h2>
                  <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                    <p>
                      Esta bonita vivienda es ideal para una o dos personas. Ubicada en el barrio de San Antón, está rodeada de zonas ajardinadas, comercios, bares y restaurantes y a solo 10 minutos andando del centro histórico de la ciudad.
                    </p>
                    <p>
                      Todo esto hace que sea la vivienda ideal para venir a conectar o desconectar según te apetezca.
                    </p>
                    <p>
                      Reformada recientemente y amueblada en su totalidad de una manera moderna y funcional en ella vas a encontrar todo lo que necesitas para pasar unos días sin echar en falta nada: útiles de cocina, pequeños y grandes electrodomésticos, secador de pelo, plancha, ropa de cama, toallas… y cualquier cosa que hará que tu estancia sea inolvidable.
                    </p>
                    <p className="font-medium text-[#D4735E]">
                      Porque a Murcia se viene a disfrutar, en CASA NORIAS 22 nosotros te lo vamos a facilitar.
                    </p>
                  </div>
                </div>

                {/* Amenities */}
                <div className="mb-12">
                  <h2 className="text-3xl font-serif text-gray-800 mb-6">Qué incluye</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <i className="ri-checkbox-circle-fill text-[#D4735E] text-xl"></i>
                        <span className="text-gray-700">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div className="mb-12">
                  <h2 className="text-3xl font-serif text-gray-800 mb-6">Ubicación</h2>
                  <div className="rounded-2xl overflow-hidden shadow-lg mb-6 h-96">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3145.7!2d-1.1306!3d37.9922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDU5JzMyLjAiTiAxwrAwNyc1MC4yIlc!5e0!3m2!1ses!2ses!4v1234567890"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Ubicación Casa Norias 22"
                    ></iframe>
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-4">Servicios cercanos</h3>
                  <div className="flex flex-wrap gap-3">
                    {nearbyServices.map((service, index) => (
                      <span 
                        key={index}
                        className="px-4 py-2 bg-[#F5E6D3] text-gray-700 rounded-full text-sm"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column - Booking Card */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 bg-white rounded-3xl shadow-xl p-8">
                  <div className="mb-6">
                    <p className="text-sm text-gray-600 mb-2">Alquiler temporal · 1 a 11 meses</p>
                    <p className="text-4xl font-bold text-[#D4735E]">Consultar</p>
                  </div>

                  <button
                    onClick={() => setAvailabilityOpen(true)}
                    className="w-full px-6 py-4 bg-[#D4735E] text-white rounded-xl font-medium hover:bg-[#C26550] transition-all duration-300 text-center mb-4 whitespace-nowrap cursor-pointer"
                  >
                    <i className="ri-calendar-check-line mr-2"></i>
                    Consultar disponibilidad
                  </button>

                  <div className="mb-6 p-4 bg-[#F5E6D3] rounded-xl">
                    <p className="text-sm text-gray-700">
                      <i className="ri-information-line text-[#D4735E] mr-2"></i>
                      Alquiler de media estancia. Solo te pediremos el motivo de tu estancia, que deberá ser diferente al turístico (trabajo, estudios, prácticas…).
                    </p>
                  </div>

                  <a
                    href="https://www.idealista.com/inmueble/110913833/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full px-6 py-4 bg-[#D4735E] text-white rounded-xl font-medium hover:bg-[#C26550] transition-all duration-300 text-center mb-4 whitespace-nowrap cursor-pointer"
                  >
                    Ver en Idealista
                  </a>

                  <a
                    href="#contacto"
                    className="block w-full px-6 py-4 border-2 border-[#D4735E] text-[#D4735E] rounded-xl font-medium hover:bg-[#D4735E] hover:text-white transition-all duration-300 text-center whitespace-nowrap cursor-pointer"
                  >
                    Contactar directamente
                  </a>

                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <h4 className="font-bold text-gray-800 mb-4">Por qué elegir Casa Norias 22</h4>
                    <ul className="space-y-3 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <i className="ri-check-line text-[#D4735E] mt-1"></i>
                        <span>A 10 minutos del centro histórico</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <i className="ri-check-line text-[#D4735E] mt-1"></i>
                        <span>Totalmente equipada y reformada</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <i className="ri-check-line text-[#D4735E] mt-1"></i>
                        <span>Barrio tranquilo con todos los servicios</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <i className="ri-check-line text-[#D4735E] mt-1"></i>
                        <span>Ideal para 1-2 personas</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contacto" className="py-20 px-6 bg-[#F5E6D3]">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-serif text-gray-800 mb-6">¿Tienes alguna pregunta?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Estamos aquí para ayudarte con cualquier consulta sobre Casa Norias 22
            </p>
            <Link 
              to="/#contacto"
              className="inline-block px-8 py-4 bg-[#D4735E] text-white rounded-full font-medium hover:bg-[#C26550] transition-all duration-300 hover:shadow-lg whitespace-nowrap cursor-pointer"
            >
              Contactar con nosotros
            </Link>
          </div>
        </section>

        {/* SEO-rich content section - Texto descriptivo sobre San Antón y el centro de Murcia */}
        <section className="py-24 px-6 bg-white" aria-label="Información sobre San Antón y el centro de Murcia">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif text-gray-800 mb-4">San Antón: tu refugio a pasos del centro histórico</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Descubre el encanto de uno de los barrios más auténticos de Murcia, donde la tranquilidad residencial se encuentra con la vibrante vida del centro
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  El <strong>barrio de San Antón</strong> es uno de los secretos mejor guardados de Murcia para quienes buscan un equilibrio perfecto entre tranquilidad y proximidad al centro. Ubicado estratégicamente a apenas diez minutos a pie del casco histórico, San Antón ofrece una atmósfera residencial serena y familiar que contrasta gratamente con el bullicio del centro, pero sin renunciar a ninguna de sus comodidades. Es el barrio ideal para profesionales, docentes, nómadas digitales y viajeros que valoran la calidad de vida por encima de todo.
                </p>
                <p>
                  <strong>Casa Norias 22</strong> está enclavada en el corazón de San Antón, rodeada de zonas ajardinadas, comercios de barrio de toda la vida, bares y restaurantes donde se sirve la auténtica gastronomía murciana, y todos los servicios que hacen la vida diaria cómoda y sin complicaciones. Desde el supermercado de la esquina hasta la farmacia de confianza, pasando por las cafeterías donde los vecinos se saludan por su nombre, San Antón conserva ese espíritu de comunidad que tantos barrios modernos han perdido.
                </p>
                <p>
                  La <strong>Calle Norias</strong>, que da nombre a nuestra propiedad, es una de las calles más representativas del barrio, con edificios que conservan la arquitectura tradicional murciana y un ambiente que invita a pasear. A pocos metros se encuentra el <strong>Parque de la Fica</strong>, uno de los espacios verdes más queridos de la zona, perfecto para correr, pasear al perro o simplemente disfrutar del sol murciano en una mañana de domingo.
                </p>
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Desde San Antón, el <strong>centro histórico de Murcia</strong> se abre ante ti como un escenario de historia, cultura y gastronomía. En apenas diez minutos a pie llegarás a la <strong>Plaza de las Flores</strong>, un espacio emblemático rodeado de terrazas donde se sirven las mejores tapas de la ciudad. A pocos pasos más se alza la imponente <strong>Catedral de Murcia</strong>, joya del barroco español que domina el skyline de la ciudad con su torre de 93 metros. El <strong>Casino de Murcia</strong>, el <strong>Palacio Episcopal</strong>, el <strong>Teatro Romea</strong> y el <strong>Mercado de Verónicas</strong> son solo algunos de los tesoros que podrás descubrir a diario si eliges Casa Norias 22 como tu base en la ciudad.
                </p>
                <p>
                  La <strong>gastronomía murciana</strong> es uno de los grandes atractivos de la ciudad, y desde San Antón tienes acceso directo a los mejores establecimientos. El zarangollo, el pastel de carne, las migas, la ensalada murciana y la marinera son solo algunas de las delicias que podrás degustar en los restaurantes del centro. Además, el mercado de abastos cercano ofrece productos frescos de la huerta murciana, reconocida como una de las más productivas y diversas de toda España.
                </p>
                <p>
                  Para quienes llegan a Murcia por <strong>trabajo, estudios o turismo</strong>, Casa Norias 22 representa una opción de alojamiento superior a los hoteles tradicionales. Con más espacio, más privacidad, cocina propia y un precio competitivo, nuestro apartamento ofrece la comodidad de un hogar con la flexibilidad de un alquiler temporal. Ya sea para una estancia de una semana, un mes o varios, Casa Norias 22 se adapta a tu calendario y a tus necesidades.
                </p>
              </div>
            </div>

            <div className="bg-[#F5E6D3] rounded-3xl p-10">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">¿Por qué elegir Casa Norias 22 para tu estancia en Murcia?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl p-6">
                  <h4 className="font-bold text-gray-800 mb-2">Ubicación inmejorable</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    A diez minutos a pie del centro histórico, con todos los servicios del barrio de San Antón a tu alcance. No necesitas coche para vivir la experiencia completa de Murcia. El transporte público, el tranvía y las conexiones con el aeropuerto de Corvera están al alcance de la mano.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6">
                  <h4 className="font-bold text-gray-800 mb-2">Vivienda totalmente reformada y equipada</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Casa Norias 22 ha sido reformada recientemente con un diseño moderno y funcional que maximiza el espacio y la luz natural. Cada detalle ha sido pensado para que tu estancia sea cómoda: desde los electrodomésticos de calidad hasta la ropa de cama, pasando por el wifi de alta velocidad y la calefacción.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6">
                  <h4 className="font-bold text-gray-800 mb-2">Ideal para una o dos personas</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Con un dormitorio, un baño, cocina completa y salón, Casa Norias 22 es el tamaño perfecto para parejas, profesionales en viaje de trabajo o pequeñas familias. El espacio está optimizado para ofrecer la máxima funcionalidad sin renunciar a la sensación de amplitud.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6">
                  <h4 className="font-bold text-gray-800 mb-2">Entorno tranquilo y seguro</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    San Antón es un barrio residencial con bajo índice de delincuencia y una comunidad vecinal activa y solidaria. Las calles están bien iluminadas, el parque cercano es seguro para pasear, y la sensación de seguridad es palpable a cualquier hora del día. Es un entorno donde relajarse y sentirse como en casa es natural.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6">
                  <h4 className="font-bold text-gray-800 mb-2">Flexibilidad de estancia</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    A diferencia de un contrato de alquiler tradicional, Casa Norias 22 se adapta a tu duración real. Estancias de días, semanas o meses son posibles, sin permanencias forzosas ni cláusulas abusivas. Perfecto para proyectos de trabajo temporales, rotaciones médicas, cursos de formación o simplemente descubrir Murcia a tu ritmo.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6">
                  <h4 className="font-bold text-gray-800 mb-2">Reserva fácil y atención directa</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Puedes consultar disponibilidad y reservar directamente a través de Idealista o contactando con nosotros por teléfono o WhatsApp. Respondemos en menos de 24 horas y te ayudamos en todo el proceso: desde la primera pregunta hasta la entrega de llaves. Sin intermediarios, sin comisiones ocultas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />

      {/* Availability Modal */}
      <AvailabilityModal
        alojamientoId={NORIAS_22_ID}
        alojamientoName="Casa Norias 22"
        isOpen={availabilityOpen}
        onClose={() => setAvailabilityOpen(false)}
      />
    </div>
  );
}
