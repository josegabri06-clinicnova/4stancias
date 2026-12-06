import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../components/feature/Footer';
import AvailabilityModal from '../../components/feature/AvailabilityModal';
import { useSEO, generateApartmentComplexSchema, generateWebPageSchema } from '../../utils/seo';

const MORERAS_IDS: Record<string, string> = {
  'MORERAS 8': 'b09f1e0f-893d-4e87-9c42-72dd612c63e6',
  'MORERAS 12': '045bf4d2-1706-452d-bd43-b1c55cd5b0bd',
  'MORERAS 13': 'da54fcf2-0a3b-47d4-ad01-fc67ecf6dda4',
};

export default function MorerasPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackButton, setShowBackButton] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [availabilityOpen, setAvailabilityOpen] = useState(false);
  const [availabilityId, setAvailabilityId] = useState('');
  const [availabilityName, setAvailabilityName] = useState('');

  const openLightbox = (images: string[], index: number) => {
    setLightboxImages(images);
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  };

  const goNext = useCallback(() => {
    setLightboxIndex((prev) => (prev + 1) % lightboxImages.length);
  }, [lightboxImages.length]);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length);
  }, [lightboxImages.length]);

  const openAvailability = (name: string) => {
    const id = MORERAS_IDS[name];
    if (id) {
      setAvailabilityId(id);
      setAvailabilityName(name);
      setAvailabilityOpen(true);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, goNext, goPrev]);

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

  const properties = [
    {
      name: 'MORERAS 8',
      tour: 'moreras-8',
      images: [
        'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/e8b28b1ee173ea8b3985d711e666b95f.jpeg',
        'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/5c77d6f5e61af9bb83719c3769d10790.jpeg',
        'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/1fea9f1246986b7e4e3c8372a81de441.jpeg',
        'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/55331b0600f847620bab55aa25d1ce7a.jpeg'
      ],
      size: '42m²',
      rooms: '1',
      bathrooms: '1',
      price: 'Desde 870€/mes',
      url: 'https://www.idealista.com/inmueble/109136174/?utm_medium=socialmedia&utm_campaign=private_sendadtofriend&utm_source=notifications'
    },
    {
      name: 'MORERAS 12',
      images: [
        'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/21377f01c9c1108037fd1c983fd87dc3.jpeg',
        'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/c8057d3a33ada90bbb13ef0fcb003389.jpeg',
        'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/b97136cb13020afb1c20668020942d5b.jpeg',
        'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/bea865e42dad3d4f70583f4ed46f8a6d.jpeg'
      ],
      size: '40m²',
      rooms: '1',
      bathrooms: '1',
      price: 'Desde 820€/mes',
      url: 'https://www.idealista.com/inmueble/109140761/?utm_medium=socialmedia&utm_campaign=private_sendadtofriend&utm_source=notifications'
    },
    {
      name: 'MORERAS 13',
      images: [
        'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/4581d7ec3eb35abe3e2048031189a4eb.jpeg',
        'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/b4c553df8c4d6ca48cd9a075a6403b67.jpeg',
        'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/fe2eefa3691e5ca44f313f0b951aecc5.jpeg',
        'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/00dbde3b36610482cedad92127dfb4c5.jpeg'
      ],
      size: '40m²',
      rooms: '1',
      bathrooms: '1',
      price: 'Desde 820€/mes',
      url: 'https://www.idealista.com/inmueble/109141144/?utm_medium=socialmedia&utm_campaign=private_sendadtofriend&utm_source=notifications'
    }
  ];

  const apartmentSchema = generateApartmentComplexSchema(properties);

  const webPageSchema = generateWebPageSchema(
    'Moreras - Alojamientos Media Estancia Murcia',
    'Lofts de media estancia en Murcia. Alquiler flexible de 1 a 12 meses, totalmente equipados, pet friendly. Moreras 8, 12 y 13. Ideal para nómadas digitales, estudiantes y profesionales.'
  );

  const combinedSchema = {
    '@context': 'https://schema.org',
    '@graph': [apartmentSchema, webPageSchema]
  };

  useSEO({
    title: 'Murcia Lofts Media Estancia 1-12 Meses Moreras | 4 STANCIAS',
    description: 'Lofts de media estancia en Murcia. Alquiler flexible de 1 a 12 meses, totalmente equipados, pet friendly. Moreras 8, 12 y 13. Ideal para nómadas digitales, estudiantes y profesionales en Murcia.',
    keywords: 'lofts murcia, alquiler media estancia murcia, moreras murcia, alojamiento pet friendly murcia, loft equipado murcia',
    canonical: `${import.meta.env.VITE_SITE_URL || 'https://4stancias.com'}/moreras`,
    schema: combinedSchema
  });

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button 
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-all cursor-pointer z-10"
          >
            <i className="ri-close-line text-2xl text-white"></i>
          </button>

          {/* Counter */}
          <div className="absolute top-6 left-6 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
            <span className="text-white text-sm font-medium">{lightboxIndex + 1} / {lightboxImages.length}</span>
          </div>

          {/* Previous Button */}
          <button 
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            className="absolute left-4 md:left-8 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-all cursor-pointer z-10"
          >
            <i className="ri-arrow-left-s-line text-2xl text-white"></i>
          </button>

          {/* Image */}
          <div 
            className="max-w-[90vw] max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={lightboxImages[lightboxIndex]}
              alt={`Foto ${lightboxIndex + 1}`}
              className="max-w-full max-h-[85vh] object-contain rounded-lg select-none"
            />
          </div>

          {/* Next Button */}
          <button 
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            className="absolute right-4 md:right-8 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-all cursor-pointer z-10"
          >
            <i className="ri-arrow-right-s-line text-2xl text-white"></i>
          </button>

          {/* Thumbnails */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {lightboxImages.map((img, idx) => (
              <button
                key={idx}
                onClick={(e) => { e.stopPropagation(); setLightboxIndex(idx); }}
                className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                  idx === lightboxIndex ? 'border-white opacity-100 scale-110' : 'border-transparent opacity-50 hover:opacity-80'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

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
        {/* Hero Section */}
        <section className="py-20 px-6 bg-gradient-to-b from-[#F5E6D3] to-white">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-6xl font-serif text-gray-800 mb-6">ALOJAMIENTOS DE MEDIA ESTANCIA</h1>
            <p className="text-2xl text-gray-600 mb-4">1 A 11 MESES</p>
            <div className="w-24 h-1 bg-[#D4735E] mx-auto"></div>
          </div>
        </section>

        {/* Description Section */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            {/* Main Description */}
            <div className="text-center mb-16">
              <p className="text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
                Lofts de media estancia con el concepto <strong className="text-[#D4735E]">FLEX LIVING</strong>. 
                Perfectos para nómadas digitales, estudiantes y profesionales. 
                Todo incluido, solo trae tu maleta.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="bg-gradient-to-br from-[#F5E6D3] to-[#E8D4BE] rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-[#D4735E] rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-home-smile-line text-3xl text-white"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Todo Incluido</h3>
                <p className="text-gray-600">Totalmente equipado y listo para entrar a vivir</p>
              </div>

              <div className="bg-gradient-to-br from-[#F5E6D3] to-[#E8D4BE] rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-[#D4735E] rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-map-pin-line text-3xl text-white"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Ubicación Ideal</h3>
                <p className="text-gray-600">A 5 minutos del centro en tranvía o coche</p>
              </div>

              <div className="bg-gradient-to-br from-[#F5E6D3] to-[#E8D4BE] rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-[#D4735E] rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-plant-line text-3xl text-white"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Entorno Natural</h3>
                <p className="text-gray-600">Rodeado de huerta murciana y tranquilidad</p>
              </div>
            </div>

            {/* Important Info */}
            <div className="bg-[#F5E6D3] rounded-2xl p-8 mb-16">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Información importante</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <i className="ri-information-line text-[#D4735E] text-xl mt-1"></i>
                  <span>Nuestros alquileres de media estancia ofrecen flexibilidad adaptándose a las necesidades específicas de cada caso.</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="ri-information-line text-[#D4735E] text-xl mt-1"></i>
                  <span>Para cumplir con la normativa vigente tan solo te pediremos que nos indiques el motivo de tu estancia, que deberá ser diferente al turístico.</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="ri-information-line text-[#D4735E] text-xl mt-1"></i>
                  <span>Somos PET FRIENDLY. Si decides traer a tu mascota te pediremos que nos informes con antelación especificando su tipo.</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="ri-information-line text-[#D4735E] text-xl mt-1"></i>
                  <span>Para estancias superiores a un mes pregúntanos por nuestros precios especiales.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Properties Grid */}
        <section className="py-20 px-6 bg-[#FAFAF8]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {properties.map((property, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                >
                  {/* Main Image */}
                  <div 
                    className="h-64 overflow-hidden cursor-pointer relative group"
                    onClick={() => openLightbox(property.images, 0)}
                  >
                    <img 
                      src={property.images[0]}
                      alt={property.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 flex items-center justify-center bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                        <i className="ri-zoom-in-line text-xl text-gray-800"></i>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">{property.name}</h3>

                    {/* Thumbnail Gallery */}
                    <div className="grid grid-cols-4 gap-2 mb-6">
                      {property.images.slice(1).map((img, imgIndex) => (
                        <div 
                          key={imgIndex} 
                          className="h-16 rounded-lg overflow-hidden cursor-pointer relative group"
                          onClick={() => openLightbox(property.images, imgIndex + 1)}
                        >
                          <img 
                            src={img}
                            alt={`${property.name} ${imgIndex + 1}`}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                        </div>
                      ))}
                    </div>

                    {/* Info */}
                    <div className="bg-[#F5E6D3] rounded-xl p-4 mb-6">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <i className="ri-ruler-line text-2xl text-[#D4735E] mb-1"></i>
                          <p className="text-sm text-gray-600">{property.size}</p>
                        </div>
                        <div>
                          <i className="ri-hotel-bed-line text-2xl text-[#D4735E] mb-1"></i>
                          <p className="text-sm text-gray-600">{property.rooms} hab.</p>
                        </div>
                        <div>
                          <i className="ri-drop-line text-2xl text-[#D4735E] mb-1"></i>
                          <p className="text-sm text-gray-600">{property.bathrooms} baño</p>
                        </div>
                      </div>
                    </div>

                    <p className="text-2xl font-bold text-[#D4735E] mb-4">{property.price}</p>

                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => openAvailability(property.name)}
                        className="w-full px-6 py-3 bg-[#D4735E] text-white rounded-xl font-medium hover:bg-[#C26550] transition-all duration-300 text-center whitespace-nowrap cursor-pointer"
                      >
                        <i className="ri-calendar-check-line mr-2"></i>
                        Consultar disponibilidad
                      </button>
                      {property.tour && (
                        <Link
                          to={`/recorrido-3d/${property.tour}`}
                          className="w-full px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-all duration-300 text-center whitespace-nowrap cursor-pointer"
                        >
                          <i className="ri-door-open-line mr-2"></i>
                          Recorrido 3D
                        </Link>
                      )}
                      <a 
                        href={property.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full px-6 py-3 bg-white border-2 border-[#D4735E] text-[#D4735E] rounded-xl font-medium hover:bg-[#D4735E] hover:text-white transition-all duration-300 text-center whitespace-nowrap cursor-pointer text-sm"
                      >
                        <i className="ri-external-link-line mr-1"></i>
                        Ver en Idealista
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contacto" className="py-20 px-6 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-serif text-gray-800 mb-6">¿Interesado?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Contacta con nosotros para más información sobre disponibilidad y precios
            </p>
            <Link 
              to="/#contacto"
              className="inline-block px-8 py-4 bg-[#D4735E] text-white rounded-full font-medium hover:bg-[#C26550] transition-all duration-300 hover:shadow-lg whitespace-nowrap cursor-pointer"
            >
              Ir al formulario de contacto
            </Link>
          </div>
        </section>

        {/* SEO-rich content section - Texto descriptivo sobre los lofts y la zona de Espinardo */}
        <section className="py-24 px-6 bg-[#FAFAF8]" aria-label="Información sobre los lofts de media estancia en Espinardo">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif text-gray-800 mb-4">Lofts de media estancia en Murcia: el futuro del alojamiento flexible</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Descubre por qué los profesionales, estudiantes y nómadas digitales eligen los lofts de Moreras como su base en Murcia
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  El concepto de <strong>loft de media estancia</strong> ha revolucionado la forma en que vivimos las ciudades. A diferencia de los apartamentos tradicionales, diseñados para familias permanentes, los lofts están pensados para perfiles dinámicos que necesitan un espacio funcional, moderno y sin complicaciones durante períodos de transición. Ya sea para un proyecto de trabajo de tres meses, un semestre de estudios, una rotación profesional o simplemente una temporada de descubrimiento en una nueva ciudad, los lofts de Moreras ofrecen la solución perfecta.
                </p>
                <p>
                  <strong>Moreras 8, 12 y 13</strong> son tres lofts independientes ubicados en la zona de Espinardo, uno de los entornos más demandados de Murcia para quienes buscan proximidad a la universidad y a la naturaleza. Con superficies de 40-42 metros cuadrados, cada loft está diseñado para maximizar la funcionalidad en un espacio compacto: cocina abierta, salón-comedor, dormitorio integrado y baño completo, todo en una distribución inteligente que aprovecha cada centímetro.
                </p>
                <p>
                  La <strong>zona de Espinardo</strong> es mucho más que un barrio universitario. Es una pedanía con identidad propia, rodeada de huerta murciana, donde el aire es más puro, el ritmo de vida más tranquilo y el entorno más natural que en el centro de la ciudad. A cinco minutos en tranvía del centro, Espinardo permite disfrutar de lo mejor de ambos mundos: la serenidad de la huerta y la energía de la ciudad. Los lofts de Moreras están estratégicamente situados para aprovechar esta dualidad.
                </p>
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  El <strong>alquiler de media estancia</strong> (de 1 a 11 meses) es la modalidad de alojamiento que más ha crecido en España en los últimos años. Profesionales en prácticas, nómadas digitales, investigadores en estancias breves, profesores de intercambio, deportistas de alto rendimiento y emprendedores en aceleradoras son solo algunos de los perfiles que demandan esta flexibilidad. En Murcia, donde el coste de vida es significativamente menor que en otras grandes ciudades españolas, el alquiler flexible se convierte en una opción aún más atractiva.
                </p>
                <p>
                  Los lofts de Moreras están <strong>completamente equipados y listos para entrar a vivir</strong>. Cada loft incluye muebles de diseño moderno, electrodomésticos de calidad (nevera, lavadora, microondas, vitrocerámica), wifi de alta velocidad, ropa de cama, toallas, utensilios de cocina completos y calefacción. No hay que comprar nada, no hay que montar nada, no hay que esperar a que llegue el técnico de internet. Solo traes tu maleta y tu vida en Murcia comienza.
                </p>
                <p>
                  Además, somos <strong>pet friendly</strong>. Sabemos que para muchos inquilinos, la mascota es parte indispensable de la familia, y por eso la mayoría de nuestros lofts admiten perros y gatos previa comunicación. Murcia es una ciudad ideal para mascotas: parques, paseos por la huerta, clima templado durante la mayor parte del año y una cultura de respeto hacia los animales que se nota en cada esquina.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">¿Es un loft de Moreras lo que necesitas? Descúbrelo</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-[#FAFAF8] rounded-xl p-6">
                  <h4 className="font-bold text-gray-800 mb-2">Nómadas digitales y teletrabajadores</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Si trabajas de forma remota y buscas un cambio de escenario, Murcia es un destino emergente para nómadas digitales. El clima excepcional, el coste de vida asequible, la comunidad internacional creciente y la conectividad wifi de alta velocidad en los lofts hacen de Moreras un base perfecta para combinar trabajo y vida. El café con vistas a la huerta puede ser tu nueva oficina.
                  </p>
                </div>
                <div className="bg-[#FAFAF8] rounded-xl p-6">
                  <h4 className="font-bold text-gray-800 mb-2">Profesionales en proyectos temporales</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Médicos en rotación, ingenieros en obras, consultores en asignaciones breves, profesores en intercambios... todos necesitan un alojamiento que se adapte a la duración real de su proyecto, sin permanencias forzosas ni fianzas confiscatorias. Los lofts de Moreras ofrecen exactamente eso: flexibilidad real, contratos transparentes y precios competitivos.
                  </p>
                </div>
                <div className="bg-[#FAFAF8] rounded-xl p-6">
                  <h4 className="font-bold text-gray-800 mb-2">Estudiantes de postgrado y doctorado</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Si vienes a Murcia para un máster, un doctorado o una estancia de investigación, no necesitas un piso de tres habitaciones ni un contrato de cinco años. Necesitas un espacio cómodo, bien ubicado, bien equipado y sin complicaciones. Moreras ofrece exactamente eso, con la tranquilidad de saber que tu alojamiento está resuelto desde el primer día.
                  </p>
                </div>
                <div className="bg-[#FAFAF8] rounded-xl p-6">
                  <h4 className="font-bold text-gray-800 mb-2">Deportistas y equipos en concentración</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Murcia es un polo deportivo de primer nivel, especialmente en tenis, golf, natación y triatlón. La UCAM y la ciudad acogen anualmente numerosos campus, concentraciones y competiciones internacionales. Los lofts de Moreras son una alternativa superior a los hoteles para estancias de semanas o meses, ofreciendo espacio, privacidad y la comodidad de un hogar.
                  </p>
                </div>
                <div className="bg-[#FAFAF8] rounded-xl p-6">
                  <h4 className="font-bold text-gray-800 mb-2">Emprendedores y startups en aceleradoras</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    El ecosistema emprendedor de Murcia está en crecimiento, con aceleradoras, incubadoras y espacios de coworking que atraen talento de toda España. Si vienes a participar en un programa de aceleración o a desarrollar tu proyecto en Murcia, un loft de Moreras te da la base estable que necesitas para enfocarte en tu negocio sin preocuparte por el alojamiento.
                  </p>
                </div>
                <div className="bg-[#FAFAF8] rounded-xl p-6">
                  <h4 className="font-bold text-gray-800 mb-2">Familias en transición o reformas</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Si estás reformando tu vivienda habitual, esperando la entrega de una nueva casa o en cualquier proceso de transición residencial, un loft de media estancia puede ser la solución perfecta. Sin contratos de larga duración, sin necesidad de comprar muebles, con todos los servicios incluidos y la flexibilidad de ampliar o acortar la estancia según tus necesidades.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-16 text-center">
              <p className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto">
                Los lofts de Moreras representan la <strong>evolución natural del alojamiento urbano</strong>: espacios bien diseñados, contratos flexibles, servicios incluidos y una ubicación estratégica que conecta la tranquilidad de la huerta murciana con la energía del centro de la ciudad. Si tu vida es flexible, tu alojamiento también debería serlo. En 4 STANCIAS, lo hacemos posible.
              </p>
            </div>
          </div>
        </section>
      </div>

      <Footer />

      {/* Availability Modal */}
      <AvailabilityModal
        alojamientoId={availabilityId}
        alojamientoName={availabilityName}
        isOpen={availabilityOpen}
        onClose={() => setAvailabilityOpen(false)}
      />
    </div>
  );
}
