import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#2C2C2C] text-white py-12 md:py-16 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Logo y descripción */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-1 mb-4">
              <div className="bg-[#D4735E] px-2 md:px-3 py-1 md:py-1.5 flex items-center justify-center rounded-lg">
                <span className="text-white font-bold text-xl md:text-2xl">4</span>
              </div>
              <span className="text-white font-bold text-base md:text-lg tracking-wide ml-1">STANCIAS</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Una nueva forma de habitar en Murcia con flexibilidad, comodidad y viviendas listas para entrar a vivir.
            </p>
          </div>

          {/* Alojamientos Column */}
          <div>
            <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6">Alojamientos</h3>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <Link to="/moreras" className="text-white/80 hover:text-white transition-colors cursor-pointer text-sm md:text-base">
                  Moreras 8
                </Link>
              </li>
              <li>
                <Link to="/moreras" className="text-white/80 hover:text-white transition-colors cursor-pointer text-sm md:text-base">
                  Moreras 12
                </Link>
              </li>
              <li>
                <Link to="/moreras" className="text-white/80 hover:text-white transition-colors cursor-pointer text-sm md:text-base">
                  Moreras 13
                </Link>
              </li>
              <li>
                <Link to="/casa-norias-22" className="text-white/80 hover:text-white transition-colors cursor-pointer text-sm md:text-base">
                  Casa Norias 22
                </Link>
              </li>
              <li>
                <Link to="/casa-boutique-casino" className="text-white/80 hover:text-white transition-colors cursor-pointer text-sm md:text-base">
                  Casa Boutique Casino
                </Link>
              </li>
            </ul>
          </div>

          {/* Información Column */}
          <div>
            <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6">Información</h3>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <a href="#flex-living" className="text-white/80 hover:text-white transition-colors cursor-pointer text-sm md:text-base">
                  Qué es Flex Living
                </a>
              </li>
              <li>
                <a href="#resenas" className="text-white/80 hover:text-white transition-colors cursor-pointer text-sm md:text-base">
                  ¿Qué dicen de nosotros?
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-white/80 hover:text-white transition-colors cursor-pointer text-sm md:text-base">
                  Contacto
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors cursor-pointer text-sm md:text-base">
                  Sobre nosotros
                </a>
              </li>
              <li>
                <Link to="/preguntas-frecuentes" className="text-white/80 hover:text-white transition-colors cursor-pointer text-sm md:text-base">
                  Preguntas frecuentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6">Mantente informado</h3>
            <p className="text-white/80 mb-4 text-sm md:text-base">Recibe noticias sobre nuevos alojamientos y ofertas especiales</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Tu email"
                className="flex-1 px-3 md:px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/50 text-sm"
              />
              <button 
                type="submit"
                className="w-10 h-10 bg-white text-[#D4735E] rounded-lg flex items-center justify-center hover:bg-white/90 transition-colors cursor-pointer whitespace-nowrap flex-shrink-0"
              >
                <i className="ri-mail-send-line"></i>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Contact Bar */}
      <div className="bg-[#B85E48] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-xs md:text-sm">
            <div className="flex items-center gap-2">
              <i className="ri-phone-line"></i>
              <span>+34 609 363 810</span>
            </div>
            <div className="hidden md:block w-px h-4 bg-white/30"></div>
            <div className="flex items-center gap-2">
              <i className="ri-mail-line"></i>
              <span>contact@4stancias.com</span>
            </div>
            <div className="hidden md:block w-px h-4 bg-white/30"></div>
            <div className="flex items-center gap-2">
              <i className="ri-map-pin-line"></i>
              <span>Murcia, España</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#2C2C2C]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs md:text-sm text-gray-400">
            <p>© 2025 4 STANCIAS. Todos los derechos reservados</p>
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              <Link to="/politica-de-privacidad" className="hover:text-white transition-colors cursor-pointer">
                Política de Privacidad
              </Link>
              <Link to="/aviso-legal" className="hover:text-white transition-colors cursor-pointer">
                Términos y Condiciones
              </Link>
              <Link to="/politica-de-cookies" className="hover:text-white transition-colors cursor-pointer">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
