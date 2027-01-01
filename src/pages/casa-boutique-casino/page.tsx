import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../components/feature/Footer';
import AvailabilityModal from '../../components/feature/AvailabilityModal';
import { useSEO, generateRealEstateListingSchema, generateWebPageSchema } from '../../utils/seo';

const CASINO_ID = '6f585db7-7f23-4d02-be25-bd4950a5a0a2';

export default function CasaBoutiqueCasinoPage() {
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

  const features = [
    {
      icon: 'ri-door-open-line',
      title: 'HABITACIONES INDIVIDUALES',
      description: 'Espacios privados diseñados para tu comodidad y estudio'
    },
    {
      icon: 'ri-community-line',
      title: 'ESPACIOS COMPARTIDOS',
      description: 'Zonas comunes para socializar y crear comunidad'
    },
    {
      icon: 'ri-price-tag-3-line',
      title: 'PRECIO CLARO',
      description: 'Wifi incluido. Luz y agua aparte'
    },
    {
      icon: 'ri-restaurant-line',
      title: 'COCINA EQUIPADA',
      description: 'Cocina completa con todos los electrodomésticos'
    }
  ];

  const nearbyServices = [
    { icon: 'ri-cup-line', name: 'Bares y cafeterías' },
    { icon: 'ri-restaurant-line', name: 'Restaurantes' },
    { icon: 'ri-shopping-cart-line', name: 'Supermercados' },
    { icon: 'ri-store-line', name: 'Mercado semanal' },
    { icon: 'ri-t-shirt-line', name: 'Lavandería industrial' },
    { icon: 'ri-cake-line', name: 'Pastelerías' },
    { icon: 'ri-medicine-bottle-line', name: 'Farmacias' },
    { icon: 'ri-hospital-line', name: 'Centro médico' },
    { icon: 'ri-police-car-line', name: 'Policía local' },
    { icon: 'ri-bus-line', name: 'Parada de tranvía' }
  ];

  const propertySchema = generateRealEstateListingSchema({
    name: 'Casa Boutique Casino',
    description: 'Selecta casa de estudiantes en Espinardo, Murcia. Habitaciones individuales, espacios compartidos, patio interior. Ideal para estudiantes de UM y UCAM.',
    price: 'Consultar',
    address: 'Espinardo, Murcia',
    latitude: '38.0250',
    longitude: '-1.1650'
  });

  const webPageSchema = generateWebPageSchema(
    'Casa Boutique Casino - Residencia Estudiantes Espinardo Murcia',
    'Casa Boutique Casino en Espinardo, Murcia. Residencia para estudiantes disponible a partir de febrero 2027. Habitaciones individuales, espacios compartidos, patio interior, cerca UM y UCAM.'
  );

  const combinedSchema = {
    '@context': 'https://schema.org',
    '@graph': [propertySchema, webPageSchema]
  };

  useSEO({
    title: 'Espinardo Residencia Estudiantes Murcia Casa Boutique Casino | 4 STANCIAS',
    description: 'Casa Boutique Casino en Espinardo, Murcia. Residencia para estudiantes disponible a partir de febrero 2027. Habitaciones individuales, espacios compartidos, patio interior, cerca UM y UCAM. Wifi incluido.',
    keywords: 'residencia estudiantes murcia, casa estudiantes espinardo, alojamiento universitario murcia, habitacion estudiante murcia 2025, cerca universidad murcia',
    canonical: `${import.meta.env.VITE_SITE_URL || 'https://4stancias.com'}/casa-boutique-casino`,
    schema: combinedSchema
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
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-1 cursor-pointer">
              <div className="bg-[#D4735E] px-2 md:px-3 py-1 md:py-1.5 flex items-center justify-center rounded-lg">
                <span className={`font-bold text-xl md:text-2xl ${scrolled ? 'text-white' : 'text-white'}`}>4</span>
              </div>
              <span className={`font-bold text-base md:text-lg tracking-wide ml-1 ${scrolled ? 'text-gray-900' : 'text-white'}`}>
                STANCIAS
              </span>
            </Link>

            {/* Navigation Links - Desktop */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              <Link 
                to="/"
                className={`font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  scrolled ? 'text-gray-700 hover:text-[#D4735E]' : 'text-white hover:text-white/80'
                }`}
              >
                Inicio
              </Link>
              <a 
                href="#contacto"
                className={`px-4 md:px-6 py-2 md:py-2.5 rounded-full font-medium transition-all cursor-pointer whitespace-nowrap ${
                  scrolled 
                    ? 'bg-[#D4735E] text-white hover:bg-[#C26550]' 
                    : 'bg-white text-[#D4735E] hover:bg-white/90'
                }`}
              >
                Contacto
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden cursor-pointer"
            >
              <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl ${scrolled ? 'text-gray-900' : 'text-white'}`}></i>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className={`md:hidden mt-4 pb-4 ${scrolled ? 'bg-white' : 'bg-black/90 rounded-lg'}`}>
              <div className="flex flex-col gap-4">
                <Link 
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-medium transition-colors cursor-pointer whitespace-nowrap px-4 py-2 ${
                    scrolled ? 'text-gray-700 hover:text-[#D4735E]' : 'text-white hover:text-white/80'
                  }`}
                >
                  Inicio
                </Link>
                <a 
                  href="#contacto"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`mx-4 px-6 py-2.5 rounded-full font-medium transition-all cursor-pointer whitespace-nowrap text-center ${
                    scrolled 
                      ? 'bg-[#D4735E] text-white hover:bg-[#C26550]' 
                      : 'bg-white text-[#D4735E] hover:bg-white/90'
                  }`}
                >
                  Contacto
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://readdy.ai/api/search-image?query=Elegant%20Spanish%20traditional%20house%20exterior%20facade%20in%20Espinardo%20Murcia%20Spain%2C%20beautiful%20Mediterranean%20architecture%20with%20warm%20terracotta%20and%20cream%20colors%2C%20charming%20entrance%20door%2C%20traditional%20windows%20with%20shutters%2C%20bright%20sunny%20day%2C%20architectural%20photography%2C%20welcoming%20student%20residence%20building%2C%20clean%20simple%20background%20highlighting%20the%20building&width=1920&height=1080&seq=casino-hero-facade-2025&orientation=landscape"
            alt="Casa Boutique Casino"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>
        </div>

        <div className="absolute top-24 inset-x-4 flex justify-center md:inset-x-auto md:right-8">
          <span className="px-5 py-2.5 md:px-6 md:py-3 bg-[#FFC107] text-gray-800 rounded-2xl md:rounded-full text-xs md:text-sm font-bold shadow-lg text-center leading-snug">
            PRÓXIMAMENTE · DISPONIBLE A PARTIR DE FEBRERO 2027
          </span>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-7xl font-serif text-white mb-6">CASA BOUTIQUE CASINO</h1>
          <p className="text-3xl text-white/90 font-light">
            Una experiencia de alojamiento diferente para estudiantes
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-2xl text-gray-700 leading-relaxed mb-8">
            Te presentamos CASA BOUTIQUE CASINO. Una selecta casa de estudiantes que estará disponible a partir de febrero de 2027.
          </p>
          <p className="text-xl text-gray-600 leading-relaxed">
            CASA BOUTIQUE CASINO es una vivienda "diferente" diseñada para ofrecer a los estudiantes una experiencia de alojamiento cómoda, moderna y sin complicaciones.
          </p>
        </div>
      </section>

      {/* Why Different Section */}
      <section className="py-32 px-6 bg-[#F5E6D3]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-serif text-gray-800 mb-6">¿Y por qué es diferente?</h2>
            <p className="text-xl text-gray-600">
              Porque las características del inmueble hacen que sea muy especial y distinta a lo habitual
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#D4735E] to-[#B85E48] rounded-2xl flex items-center justify-center mb-6">
                  <i className={`${feature.icon} text-3xl text-white`}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-[#D4735E] to-[#C26550] rounded-3xl p-16 text-center shadow-2xl">
            <p className="text-3xl font-serif text-white leading-relaxed mb-8">
              Nuestro principal propósito es que el estudiante se sienta como en su propia casa. Queremos trasladar el confort de su hogar al nuestro.
            </p>
            <p className="text-xl text-white/90">
              Para ello vamos a crear un espacio moderno y funcional a la vez que confortable y acogedor donde tendrán todo lo que necesitan para estudiar y disfrutar.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#F5E6D3] rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Convivencia reducida</h3>
              <p className="text-gray-700 leading-relaxed">
                La convivencia será entre un número muy reducido de estudiantes, creando un ambiente familiar y tranquilo ideal para el estudio.
              </p>
            </div>
            <div className="bg-[#F5E6D3] rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Atención personalizada</h3>
              <p className="text-gray-700 leading-relaxed">
                La atención que recibirán será muy personalizada, asegurándonos de que cada estudiante tenga todo lo que necesita.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Spaces Section */}
      <section className="py-32 px-6 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-serif text-gray-800 mb-16 text-center">Espacios y servicios</h2>

          <div className="space-y-16">
            {/* Individual Rooms */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="h-96 rounded-3xl overflow-hidden shadow-xl">
                <img 
                  src="https://readdy.ai/api/search-image?query=Modern%20student%20bedroom%20with%20desk%2C%20comfortable%20bed%2C%20study%20lamp%2C%20organized%20storage%2C%20bright%20natural%20light%2C%20minimalist%20contemporary%20design%2C%20cozy%20atmosphere%20for%20studying&width=800&height=600&seq=casino-room&orientation=landscape"
                  alt="Habitación individual"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-800 mb-4">Habitaciones Individuales</h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Cada DNI del inquilino está diseñada pensando en las necesidades del estudiante: espacio de estudio, almacenamiento amplio, iluminación natural y un ambiente tranquilo que favorece la concentración.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-gray-700">
                    <i className="ri-checkbox-circle-fill text-[#D4735E] text-xl"></i>
                    <span>Cama individual de calidad</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-700">
                    <i className="ri-checkbox-circle-fill text-[#D4735E] text-xl"></i>
                    <span>Escritorio amplio con silla ergonómica</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-700">
                    <i className="ri-checkbox-circle-fill text-[#D4735E] text-xl"></i>
                    <span>Armario espacioso</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-700">
                    <i className="ri-checkbox-circle-fill text-[#D4735E] text-xl"></i>
                    <span>Iluminación natural y artificial</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Shared Spaces */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <h3 className="text-3xl font-bold text-gray-800 mb-4">Espacios Compartidos</h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Las zonas comunes están pensadas para fomentar la convivencia y el intercambio entre estudiantes, creando un ambiente de comunidad que enriquece la experiencia universitaria.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-gray-700">
                    <i className="ri-checkbox-circle-fill text-[#D4735E] text-xl"></i>
                    <span>Cocina totalmente equipada</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-700">
                    <i className="ri-checkbox-circle-fill text-[#D4735E] text-xl"></i>
                    <span>Sala de estar confortable</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-700">
                    <i className="ri-checkbox-circle-fill text-[#D4735E] text-xl"></i>
                    <span>Patio interior privado</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-700">
                    <i className="ri-checkbox-circle-fill text-[#D4735E] text-xl"></i>
                    <span>Zona de estudio común</span>
                  </li>
                </ul>
              </div>
              <div className="h-96 rounded-3xl overflow-hidden shadow-xl order-1 lg:order-2">
                <img 
                  src="https://readdy.ai/api/search-image?query=Modern%20shared%20living%20space%20for%20students%2C%20comfortable%20common%20area%20with%20sofa%2C%20study%20tables%2C%20bright%20natural%20light%2C%20contemporary%20design%2C%20welcoming%20atmosphere%20for%20socializing&width=800&height=600&seq=casino-common&orientation=landscape"
                  alt="Espacios compartidos"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Patio */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="h-96 rounded-3xl overflow-hidden shadow-xl">
                <img 
                  src="https://readdy.ai/api/search-image?query=Beautiful%20interior%20courtyard%20patio%20in%20Spanish%20house%2C%20traditional%20architecture%2C%20plants%20and%20greenery%2C%20outdoor%20seating%20area%2C%20natural%20light%2C%20peaceful%20atmosphere%2C%20Mediterranean%20style&width=800&height=600&seq=casino-patio&orientation=landscape"
                  alt="Patio interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-800 mb-4">Precioso Patio Interior</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Un espacio único que hace de esta casa algo especial. El patio interior es perfecto para desconectar entre clases, tomar el sol, leer o simplemente relajarte al aire libre sin salir de casa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif text-gray-800 mb-6">UBICACIÓN ESTRATÉGICA</h2>
            <p className="text-xl text-gray-600">
              En la calle mayor de la pedanía de Espinardo, junto al antiguo casino de la localidad
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="bg-[#F5E6D3] rounded-3xl p-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Perfecta para estudiantes</h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Esta ubicación es ideal para los estudiantes que estén matriculados ya sea en la Universidad pública de Murcia (UM) o en la Universidad privada (UCAM).
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#D4735E] rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-walk-line text-white text-xl"></i>
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">5 minutos andando</p>
                    <p className="text-gray-600">A la parada del tranvía</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#D4735E] rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-train-line text-white text-xl"></i>
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">10 minutos en tranvía</p>
                    <p className="text-gray-600">A la universidad</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#D4735E] rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-building-line text-white text-xl"></i>
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">5 minutos en tranvía</p>
                    <p className="text-gray-600">Al centro de la ciudad</p>
                  </div>
                </div>
              </div>
              <p className="mt-8 text-gray-700 italic">
                En definitiva es un hogar ubicado cerca de la ciudad pero sin el bullicio de vivir en el centro.
              </p>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-xl h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3144.2!2d-1.1647!3d38.0252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd6381e1c8c8c8c8%3A0x1234567890!2sCalle%20Mayor%2C%20Espinardo%2C%2030100%20Murcia!5e0!3m2!1ses!2ses!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Casa Boutique Casino - Calle Mayor, Espinardo, entre Croquetería y Casino Cultural"
              ></iframe>
            </div>
          </div>

          {/* Nearby Services */}
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">Servicios próximos</h3>
            <p className="text-lg text-gray-600 text-center mb-12">
              Todo lo que nuestros estudiantes necesitan a pocos metros de CASA BOUTIQUE CASINO
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {nearbyServices.map((service, index) => (
                <div 
                  key={index}
                  className="bg-white border-2 border-[#F5E6D3] rounded-2xl p-6 text-center hover:border-[#D4735E] hover:shadow-lg transition-all duration-300"
                >
                  <i className={`${service.icon} text-4xl text-[#D4735E] mb-3`}></i>
                  <p className="text-sm text-gray-700 font-medium">{service.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contacto" className="py-32 px-6 bg-gradient-to-r from-[#D4735E] to-[#C26550]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-serif text-white mb-6">¿Te interesa reservar a partir de febrero de 2027?</h2>
          <p className="text-xl text-white/90 mb-12">
            Contacta con nosotros para más información y reserva tu plaza
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setAvailabilityOpen(true)}
              className="px-10 py-5 bg-white text-[#D4735E] rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 hover:shadow-2xl whitespace-nowrap cursor-pointer"
            >
              <i className="ri-calendar-check-line mr-2"></i>
              Consultar disponibilidad
            </button>
            <Link 
              to="/#contacto"
              className="px-10 py-5 bg-white/20 text-white rounded-full font-bold text-lg hover:bg-white/30 transition-all duration-300 hover:shadow-2xl whitespace-nowrap cursor-pointer border-2 border-white/50"
            >
              Solicitar información
            </Link>
          </div>
        </div>
      </section>

      {/* SEO-rich content section - Texto descriptivo adicional sobre Espinardo y vida universitaria */}
      <section className="py-24 px-6 bg-white" aria-label="Información sobre Espinardo y vida universitaria en Murcia">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-gray-800 mb-4">Espinardo: el corazón universitario de Murcia</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descubre por qué miles de estudiantes eligen esta pedanía como su hogar durante sus años universitarios
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                <strong>Espinardo</strong> es mucho más que una pedanía de Murcia: es el verdadero pulmón universitario de la ciudad. Con una población de más de 12.000 habitantes, la mayoría vinculados de alguna forma a la vida académica, Espinardo ofrece una atmósfera joven, dinámica y cosmopolita que difícilmente encontrarás en otros barrios de la ciudad. Aquí, la vida gira en torno a los campus universitarios, las bibliotecas, los bares de estudiantes y las actividades culturales que organizan tanto la Universidad de Murcia como la UCAM.
              </p>
              <p>
                La <strong>Universidad de Murcia (UM)</strong>, fundada en 1915, es una de las universidades más antiguas y prestigiosas de España. Su campus de Espinardo alberga las facultades de Medicina, Derecho, Economía, Ciencias, Educación y Humanidades, entre muchas otras, y recibe anualmente a más de 20.000 estudiantes de toda España y del extranjero. Por su parte, la <strong>Universidad Católica San Antonio de Murcia (UCAM)</strong>, situada en los alrededores de Espinardo, es una de las universidades privadas de mayor prestigio internacional, especialmente reconocida por sus programas de deporte, medicina y negocios.
              </p>
              <p>
                Vivir en Espinardo significa despertar cada mañana con la energía de una comunidad que vive intensamente la etapa universitaria. Desde el clásico café con tostada en los bares de la calle Mayor hasta las tardes de estudio en el Parque de la Fica, pasando por las noches de tapas en el centro de Murcia a apenas diez minutos en tranvía, Espinardo ofrece una experiencia de vida completa y equilibrada que combina estudio, ocio y bienestar.
              </p>
            </div>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                La <strong>Calle Mayor de Espinardo</strong> es la arteria principal de la pedanía, donde se concentran los comercios de barrio, los supermercados, las cafeterías y los restaurantes que dan vida cotidiana al vecindario. El mercado semanal, que se celebra cada martes, ofrece productos frescos de la huerta murciana a precios muy asequibles. Las farmacias, el centro médico, la policía local y los servicios públicos están a pocos minutos a pie de cualquier punto de la pedanía, lo que hace que la vida diaria sea extremadamente cómoda.
              </p>
              <p>
                La <strong>conexión con el centro de Murcia</strong> es excelente gracias a la línea de tranvía, que recorre la ciudad en apenas diez minutos. Esto permite disfrutar de la tranquilidad de vivir en Espinardo sin renunciar a la oferta cultural, gastronómica y de ocio del centro histórico. El Teatro Romea, el Auditorio Víctor Villegas, la Catedral de Murcia, el Casino y las numerosas plazas y terrazas del centro están al alcance de un paseo en tranvía.
              </p>
              <p>
                Casa Boutique Casino se encuentra en una <strong>ubicación privilegiada dentro de Espinardo</strong>, en la calle Mayor, junto al antiguo casino cultural de la localidad. Esta posición estratégica permite acceder a pie a todos los servicios esenciales, a la parada del tranvía en cinco minutos, y a los campus universitarios en quince. Es, sin duda, una de las mejores ubicaciones para estudiantes que buscan comodidad, cercanía y un ambiente universitario auténtico en Murcia.
              </p>
            </div>
          </div>

          <div className="bg-[#F5E6D3] rounded-3xl p-10">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Ventajas de vivir en Casa Boutique Casino como estudiante</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6">
                <h4 className="font-bold text-gray-800 mb-2">Ahorro de tiempo y transporte</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Olvídate de largos desplazamientos en autobús o coche. Desde Casa Boutique Casino puedes llegar a la UM y a la UCAM en minutos, lo que te permite dormir más, estudiar más y disfrutar más de tu tiempo libre. El dinero ahorrado en transporte se convierte en experiencias, viajes o simplemente en tranquilidad económica.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6">
                <h4 className="font-bold text-gray-800 mb-2">Ambiente de estudio y concentración</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  A diferencia de las residencias masivas con cientos de estudiantes, Casa Boutique Casino ofrece una convivencia reducida y selecta. Esto garantiza un ambiente tranquilo y propicio para el estudio, donde podrás concentrarte en tus exámenes sin distracciones innecesarias, sin renunciar a la compañía de compañeros de vivienda.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6">
                <h4 className="font-bold text-gray-800 mb-2">Amueblada y con wifi, sin sorpresas</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  El precio mensual incluye la vivienda amueblada y el wifi. La luz y el agua se pagan aparte. No tienes que comprar muebles ni contratar internet. Llegas, dejas tu maleta y empiezas a vivir. Eso es el verdadero alquiler flexible.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6">
                <h4 className="font-bold text-gray-800 mb-2">Patio interior para desconectar</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  El precioso patio interior es uno de los tesoros de Casa Boutique Casino. En una ciudad donde el sol brilla la mayor parte del año, contar con un espacio al aire libre privado para estudiar, leer, tomar el sol o simplemente relajarte es un lujo que pocos alojamientos estudiantiles pueden ofrecer. Es tu oasis particular en el corazón de Espinardo.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6">
                <h4 className="font-bold text-gray-800 mb-2">Atención personalizada y cercana</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  En 4 STANCIAS no eres un número. Nuestro equipo te conoce por tu nombre, responde tus dudas en menos de 24 horas y se preocupa por que tu experiencia de vivienda sea positiva. Desde la primera visita hasta el último día de estancia, cuentas con un soporte humano real que entiende las necesidades de un estudiante lejos de casa.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6">
                <h4 className="font-bold text-gray-800 mb-2">Contrato flexible sin complicaciones</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  No necesitas aval bancario, nómina ni referencias familiares. Nuestros contratos se adaptan a la duración real de tu estancia, ya sea un semestre, un curso completo o un intercambio de meses. Sin permanencias forzosas, sin cláusulas abusivas, sin sorpresas. La transparencia es la base de nuestra relación contigo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Availability Modal */}
      <AvailabilityModal
        alojamientoId={CASINO_ID}
        alojamientoName="Casa Boutique Casino"
        isOpen={availabilityOpen}
        onClose={() => setAvailabilityOpen(false)}
      />
    </div>
  );
}
