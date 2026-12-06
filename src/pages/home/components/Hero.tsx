import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Navbar */}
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
              <a 
                href="#flex-living"
                onClick={(e) => scrollToSection(e, 'flex-living')}
                className={`font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  scrolled ? 'text-gray-700 hover:text-[#D4735E]' : 'text-white hover:text-white/80'
                }`}
              >
                Qué es Flex Living
              </a>
              <a 
                href="#alojamientos"
                onClick={(e) => scrollToSection(e, 'alojamientos')}
                className={`font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  scrolled ? 'text-gray-700 hover:text-[#D4735E]' : 'text-white hover:text-white/80'
                }`}
              >
                Alojamientos
              </a>
              <Link
                to="/recorrido-3d"
                className={`font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  scrolled ? 'text-gray-700 hover:text-[#D4735E]' : 'text-white hover:text-white/80'
                }`}
              >
                Recorrido 3D
              </Link>
              <Link
                to="/preguntas-frecuentes"
                className={`font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  scrolled ? 'text-gray-700 hover:text-[#D4735E]' : 'text-white hover:text-white/80'
                }`}
              >
                Preguntas Frecuentes
              </Link>
              <a 
                href="#contacto"
                onClick={(e) => scrollToSection(e, 'contacto')}
                className={`px-4 md:px-6 py-2 md:py-2.5 rounded-full font-medium transition-all cursor-pointer whitespace-nowrap ${
                  scrolled 
                    ? 'bg-[#D4735E] text-white hover:bg-[#C26550]' 
                    : 'bg-white text-[#D4735E] hover:bg-white/90'
                }`}
              >
                Contacto
              </a>
              <Link 
                to="/admin"
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                  scrolled 
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
                title="Panel de administrador"
              >
                <i className="ri-user-line text-lg"></i>
              </Link>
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
                <a 
                  href="#flex-living"
                  onClick={(e) => scrollToSection(e, 'flex-living')}
                  className={`font-medium transition-colors cursor-pointer whitespace-nowrap px-4 py-2 ${
                    scrolled ? 'text-gray-700 hover:text-[#D4735E]' : 'text-white hover:text-white/80'
                  }`}
                >
                  Qué es Flex Living
                </a>
                <a 
                  href="#alojamientos"
                  onClick={(e) => scrollToSection(e, 'alojamientos')}
                  className={`font-medium transition-colors cursor-pointer whitespace-nowrap px-4 py-2 ${
                    scrolled ? 'text-gray-700 hover:text-[#D4735E]' : 'text-white hover:text-white/80'
                  }`}
                >
                  Alojamientos
                </a>
                <Link
                  to="/recorrido-3d"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-medium transition-colors cursor-pointer whitespace-nowrap px-4 py-2 ${
                    scrolled ? 'text-gray-700 hover:text-[#D4735E]' : 'text-white hover:text-white/80'
                  }`}
                >
                  Recorrido 3D
                </Link>
                <Link
                  to="/preguntas-frecuentes"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-medium transition-colors cursor-pointer whitespace-nowrap px-4 py-2 ${
                    scrolled ? 'text-gray-700 hover:text-[#D4735E]' : 'text-white hover:text-white/80'
                  }`}
                >
                  Preguntas Frecuentes
                </Link>
                <a 
                  href="#contacto"
                  onClick={(e) => scrollToSection(e, 'contacto')}
                  className={`mx-4 px-6 py-2.5 rounded-full font-medium transition-all cursor-pointer whitespace-nowrap text-center ${
                    scrolled 
                      ? 'bg-[#D4735E] text-white hover:bg-[#C26550]' 
                      : 'bg-white text-[#D4735E] hover:bg-white/90'
                  }`}
                >
                  Contacto
                </a>
                <Link 
                  to="/admin"
                  className={`mx-4 px-6 py-2.5 rounded-full font-medium transition-all cursor-pointer whitespace-nowrap text-center flex items-center justify-center gap-2 ${
                    scrolled 
                      ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  <i className="ri-user-line"></i>
                  <span>Administrador</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      <h1 className="sr-only">4 STANCIAS - Flex Living en Murcia</h1>
      <div className="absolute inset-0">
        <img 
          src="https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/941ee7a4e08c53ca0a731883fbc4272b.png"
          alt="4 STANCIAS - Flex Living en Murcia"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
      </div>

      <div className="relative z-10 text-center px-4 md:px-6 max-w-5xl w-full">
        <h2 className="text-4xl md:text-7xl font-serif text-white mb-4 md:mb-6 drop-shadow-2xl">
          Una nueva forma de vivir en Murcia
        </h2>
        <p className="text-lg md:text-2xl text-white mb-8 md:mb-12 font-light drop-shadow-lg">
          Alojamientos flexibles, totalmente equipados y sin complicaciones
        </p>
        <a 
          href="#flex-living"
          onClick={(e) => scrollToSection(e, 'flex-living')}
          className="inline-block px-6 md:px-10 py-3 md:py-4 bg-[#D4735E] text-white rounded-full font-medium text-sm md:text-base hover:bg-[#C26550] transition-all duration-300 hover:shadow-2xl whitespace-nowrap cursor-pointer"
        >
          Descubre el Flex Living
        </a>
      </div>
    </header>
  );
}
