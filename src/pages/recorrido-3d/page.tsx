import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Footer from '../../components/feature/Footer';
import { useSEO, generateWebPageSchema } from '../../utils/seo';
import TourViewer from './components/TourViewer';
import { getTour, listings, tours } from './tours';

export default function Recorrido3DPage() {
  const { casa } = useParams();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const tour = getTour(casa) ?? tours[0];

  useSEO({
    title: `Recorrido 3D ${tour.name} | Visita virtual | 4 STANCIAS`,
    description: `Recorre ${tour.name} desde casa: pincha en las puertas y muévete por cada estancia con fotos reales del alojamiento.`,
    keywords: 'visita virtual murcia, recorrido 3d piso murcia, tour virtual alojamiento media estancia',
    canonical: `${import.meta.env.VITE_SITE_URL || 'https://4stancias.com'}/recorrido-3d/${tour.slug}`,
    schema: generateWebPageSchema(
      `Recorrido 3D ${tour.name}`,
      `Visita virtual de ${tour.name}, alojamiento de media estancia en Murcia.`,
    ),
  });

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-1 cursor-pointer">
              <div className="bg-[#D4735E] px-2 md:px-3 py-1 md:py-1.5 flex items-center justify-center rounded-lg">
                <span className="font-bold text-xl md:text-2xl text-white">4</span>
              </div>
              <span className="font-bold text-base md:text-lg tracking-wide ml-1 text-gray-900">STANCIAS</span>
            </Link>
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              <Link to="/" className="font-medium text-gray-700 hover:text-[#D4735E] transition-colors whitespace-nowrap">Inicio</Link>
              <Link to="/moreras" className="font-medium text-gray-700 hover:text-[#D4735E] transition-colors whitespace-nowrap"><i className="ri-arrow-left-line mr-1"></i>Volver a Moreras</Link>
              <span className="font-medium text-[#D4735E] whitespace-nowrap">Recorrido 3D</span>
              <Link to="/#contacto" className="px-6 py-2.5 rounded-full font-medium bg-[#D4735E] text-white hover:bg-[#C26550] transition-all whitespace-nowrap">Contacto</Link>
            </div>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden cursor-pointer" aria-label="Menú">
              <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl text-gray-900`}></i>
            </button>
          </div>
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-2 flex flex-col gap-2">
              <Link to="/" className="font-medium px-4 py-2 text-gray-700">Inicio</Link>
              <Link to="/moreras" className="font-medium px-4 py-2 text-gray-700">Volver a Moreras</Link>
              <Link to="/#contacto" className="mx-4 px-6 py-2.5 rounded-full font-medium text-center bg-[#D4735E] text-white">Contacto</Link>
            </div>
          )}
        </div>
      </nav>

      <main className="pt-24 md:pt-28">
        {/* Intro */}
        <section className="px-4 md:px-6 pt-6 pb-6 md:pb-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-serif text-gray-800 mb-3">Recorrido 3D</h1>
              <p className="text-gray-600 text-base md:text-lg max-w-2xl">
                Entra en el alojamiento sin moverte de casa. Pincha en las puertas para pasar de una estancia a otra y arrastra la imagen para mirar alrededor.
              </p>
            </div>
            <label className="flex flex-col gap-1 text-sm text-gray-600 md:min-w-[260px]">
              Alojamiento
              <select
                id="recorrido-casa"
                value={tour.slug}
                onChange={(e) => navigate(`/recorrido-3d/${e.target.value}`)}
                className="h-12 px-4 rounded-xl border-2 border-[#F5E6D3] bg-white text-gray-800 text-base font-medium focus:border-[#D4735E] focus:outline-none cursor-pointer"
              >
                {listings.map((l) => (
                  <option key={l.slug} value={l.slug} disabled={!l.available}>
                    {l.name}{l.available ? '' : ' · próximamente'}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        {/* Visor */}
        <section className="px-2 md:px-6">
          <div className="max-w-7xl mx-auto h-[78svh] md:h-auto md:aspect-[16/9] md:max-h-[80vh]">
            <TourViewer tour={tour} />
          </div>
        </section>

        {/* Alojamientos */}
        <section className="px-4 md:px-6 py-12 md:py-16">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif text-gray-800 mb-6">Otros lofts de Moreras</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {listings.map((l) => {
                const t = getTour(l.slug);
                const active = l.slug === tour.slug;
                const cover = t?.scenes.find((s) => s.id === t.start)?.img;
                return l.available && t ? (
                  <Link
                    key={l.slug}
                    to={`/recorrido-3d/${l.slug}`}
                    className={`group rounded-2xl overflow-hidden bg-white border-2 transition-all ${active ? 'border-[#D4735E]' : 'border-transparent hover:border-[#F5E6D3]'}`}
                  >
                    <div className="h-32 overflow-hidden">
                      <img src={cover} alt={l.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="p-4">
                      <p className="font-bold text-gray-800">{l.name}</p>
                      <p className="text-sm text-gray-500">{l.area}</p>
                      <p className="text-sm text-[#D4735E] font-medium mt-2">{active ? 'Viendo ahora' : 'Ver recorrido →'}</p>
                    </div>
                  </Link>
                ) : (
                  <div key={l.slug} className="rounded-2xl bg-white border-2 border-dashed border-[#F5E6D3] p-4 flex flex-col justify-end min-h-[180px]">
                    <i className="ri-door-closed-line text-3xl text-[#D4735E]/60 mb-auto"></i>
                    <p className="font-bold text-gray-800">{l.name}</p>
                    <p className="text-sm text-gray-500">{l.area}</p>
                    <p className="text-sm text-gray-400 mt-2">Recorrido próximamente</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 rounded-2xl bg-[#F5E6D3] p-6 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-serif text-gray-800 mb-2">¿Te imaginas viviendo aquí?</h2>
                <p className="text-gray-600">Consulta disponibilidad o pídenos una visita, en persona o por videollamada.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/moreras" className="px-6 py-3 rounded-xl bg-[#D4735E] text-white font-medium text-center hover:bg-[#C26550] transition-all whitespace-nowrap">
                  <i className="ri-calendar-check-line mr-2"></i>Consultar disponibilidad
                </Link>
                {tour.idealista && (
                  <a href={tour.idealista} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-xl bg-white border-2 border-[#D4735E] text-[#D4735E] font-medium text-center hover:bg-[#D4735E] hover:text-white transition-all whitespace-nowrap">
                    <i className="ri-external-link-line mr-1"></i>Ver en Idealista
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
