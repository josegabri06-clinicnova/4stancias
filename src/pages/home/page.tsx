import Hero from './components/Hero';
import LoftStory from './components/LoftStory';
import { useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import FlexLivingIntro from './components/FlexLivingIntro';
import FlexLivingConcept from './components/FlexLivingConcept';
import Advantages from './components/Advantages';
import WhyMurcia from './components/WhyMurcia';
import TargetAudience from './components/TargetAudience';
import Accommodations from './components/Accommodations';
import Resenas from './components/Resenas';
import Contact from './components/Contact';
import Footer from '../../components/feature/Footer';
import {
  useSEO,
  generateOrganizationSchema,
  generateLocalBusinessSchema,
  generateWebSiteSchema,
  generateWebPageSchema,
  generateFAQSchema,
} from '../../utils/seo';

export default function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef);

  const faqSchema = generateFAQSchema([
    {
      question: '¿Qué es Flex Living?',
      answer: 'Flex Living es un concepto de alojamiento flexible que te permite alquilar viviendas totalmente equipadas por períodos de 1 a 11 meses, sin las complicaciones de un alquiler tradicional. Entras con muebles, electrodomésticos y wifi incluidos; la luz y el agua se pagan aparte.',
    },
    {
      question: '¿Cuánto tiempo puedo quedarme?',
      answer: 'Nuestros contratos son flexibles, desde 1 mes hasta 11 meses. Puedes elegir la duración que mejor se adapte a tus necesidades, ya seas estudiante, profesional en prácticas o nómada digital.',
    },
    {
      question: '¿Qué incluye el precio?',
      answer: 'El precio incluye la vivienda totalmente amueblada y equipada y el wifi de alta velocidad. Los suministros de luz y agua no están incluidos y se pagan aparte.',
    },
    {
      question: '¿Dónde están ubicados los alojamientos?',
      answer: 'Nuestros alojamientos están estratégicamente ubicados en Murcia: en Espinardo (cerca de UM y UCAM), San Antón y zonas cercanas al centro. Todos con excelente conexión de transporte público y servicios cercanos.',
    },
    {
      question: '¿Se admiten mascotas?',
      answer: 'Sí, somos PET FRIENDLY. Si decides traer a tu mascota, te pedimos que nos informes con antelación especificando el tipo y tamaño de la mascota.',
    },
  ]);

  const combinedSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      generateOrganizationSchema(),
      generateLocalBusinessSchema(),
      generateWebSiteSchema(),
      generateWebPageSchema(
        'Alquiler temporal en Murcia | 4 STANCIAS',
        'Descubre 4 STANCIAS, tu solución de alojamiento flexible en Murcia. Flex Living con contratos de 1 a 11 meses, viviendas totalmente equipadas y wifi incluido. Ideal para estudiantes, profesionales y nómadas digitales en Murcia.',
      ),
      faqSchema,
    ],
  };

  useSEO({
    title: 'Alquiler temporal en Murcia | 4 STANCIAS',
    description: 'Descubre 4 STANCIAS, tu solución de alojamiento flexible en Murcia. Flex Living con contratos de 1 a 11 meses, viviendas totalmente equipadas y wifi incluido. Ideal para estudiantes, profesionales y nómadas digitales en Murcia.',
    keywords: 'flex living murcia, alojamiento flexible murcia, alquiler temporal murcia, vivienda estudiantes murcia, alojamiento profesionales murcia',
    canonical: `${import.meta.env.VITE_SITE_URL || 'https://4stancias.com'}/`,
    schema: combinedSchema,
  });

  return (
    <div ref={pageRef}>
      <Hero />
      <LoftStory />
      <FlexLivingIntro />
      <FlexLivingConcept />
      <Advantages />
      <TargetAudience />
      <WhyMurcia />
      <Accommodations />
      <Resenas />
      <Contact />
      
      {/* Resumen visual: vivir en Murcia con alquiler flexible */}
      <section className="py-20 md:py-24 px-6 bg-[#FAFAF8] border-t border-gray-100" aria-label="Información sobre alquiler flexible en Murcia">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold tracking-[0.3em] text-[#D4735E] uppercase mb-3">De un vistazo</p>
            <h2 className="text-3xl md:text-5xl font-serif text-gray-800 mb-4">Alquiler flexible en Murcia</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Todo lo que necesitas saber, en un minuto.</p>
          </div>

          {/* Murcia en datos */}
          <h3 className="sr-only">Murcia: una ciudad ideal para vivir y estudiar</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
            {[
              { icon: 'ri-sun-line', value: '+300', label: 'días de sol al año' },
              { icon: 'ri-graduation-cap-line', value: '2', label: 'universidades: UM y UCAM' },
              { icon: 'ri-wallet-3-line', value: 'Más barata', label: 'que Madrid, Barcelona o Valencia' },
              { icon: 'ri-sailboat-line', value: 'Mar Menor', label: 'a un paso de la ciudad' },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#D4735E]/10 flex items-center justify-center">
                  <i className={`${s.icon} text-2xl text-[#D4735E]`}></i>
                </div>
                <p className="text-2xl md:text-3xl font-serif text-gray-800">{s.value}</p>
                <p className="text-sm text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Tradicional vs flexible */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden mb-14">
            <div className="px-6 md:px-10 pt-8 pb-4">
              <h3 className="text-2xl md:text-3xl font-serif text-gray-800">¿Por qué elegir alquiler flexible?</h3>
            </div>
            <div className="grid grid-cols-[1fr_1fr] md:grid-cols-[1.2fr_1fr_1fr] text-sm md:text-base">
              <div className="hidden md:block" />
              <div className="px-4 md:px-6 py-3 font-semibold text-gray-500 text-center bg-gray-50">Alquiler tradicional</div>
              <div className="px-4 md:px-6 py-3 font-semibold text-white text-center bg-[#D4735E]">4 STANCIAS</div>
              {[
                { k: 'Duración', a: 'Contratos largos', b: 'De 1 a 11 meses' },
                { k: 'Requisitos', a: 'Garantías y mucho papeleo', b: 'Trámites sencillos' },
                { k: 'Entrar a vivir', a: 'Semanas', b: 'En cuestión de días' },
                { k: 'Muebles y menaje', a: 'Los compras tú', b: 'Incluidos' },
                { k: 'Wifi', a: 'Lo contratas tú', b: 'Incluido' },
                { k: 'Ropa de cama y toallas', a: 'Las traes tú', b: 'Incluidas' },
                { k: 'Mascotas', a: 'Muchas veces no', b: 'Pet friendly' },
              ].map((r) => (
                <div key={r.k} className="contents">
                  <div className="col-span-2 md:col-span-1 px-4 md:px-10 pt-4 md:py-4 font-semibold text-gray-800 md:border-t border-gray-100">{r.k}</div>
                  <div className="px-4 md:px-6 py-3 md:py-4 text-gray-500 text-center border-b md:border-b-0 md:border-t border-gray-100 flex items-center justify-center gap-2">
                    <i className="ri-close-circle-line text-gray-400"></i>{r.a}
                  </div>
                  <div className="px-4 md:px-6 py-3 md:py-4 text-gray-800 font-medium text-center border-b md:border-b-0 md:border-t border-gray-100 bg-[#D4735E]/5 flex items-center justify-center gap-2">
                    <i className="ri-checkbox-circle-fill text-[#D4735E]"></i>{r.b}
                  </div>
                </div>
              ))}
            </div>
            <p className="px-6 md:px-10 py-5 text-sm text-gray-600 bg-gray-50 flex items-start gap-2">
              <i className="ri-information-line text-[#D4735E] text-lg leading-none"></i>
              <span>La luz y el agua no están incluidas y se pagan aparte.</span>
            </p>
          </div>

          {/* Zonas */}
          <h3 className="text-2xl md:text-3xl font-serif text-gray-800 mb-6 text-center">Nuestras zonas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            {[
              {
                name: 'Espinardo',
                tag: 'Barrio universitario',
                color: 'bg-[#7F9C76]',
                points: ['Campus principal de la Universidad de Murcia', 'Tranvía directo al centro', 'Súper, farmacias, bares y zonas deportivas'],
              },
              {
                name: 'San Antón',
                tag: 'Tranquilidad junto al centro',
                color: 'bg-[#D4735E]',
                points: ['10 minutos andando a la Catedral', 'Zonas ajardinadas y comercio de barrio', 'Buen transporte público'],
              },
            ].map((z) => (
              <div key={z.name} className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <span className={`w-11 h-11 rounded-full ${z.color} text-white flex items-center justify-center`}>
                    <i className="ri-map-pin-2-line text-xl"></i>
                  </span>
                  <div>
                    <p className="text-xl font-bold text-gray-800 leading-tight">{z.name}</p>
                    <p className="text-sm text-gray-500">{z.tag}</p>
                  </div>
                </div>
                <ul className="space-y-2.5">
                  {z.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-gray-700">
                      <i className="ri-check-line text-[#D4735E] mt-0.5"></i>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Promesa */}
          <div className="rounded-3xl bg-gradient-to-r from-[#D4735E] to-[#C26550] text-white p-8 md:p-10 text-center shadow-lg">
            <p className="text-2xl md:text-3xl font-serif mb-5">4 STANCIAS: cuatro estancias, una sola promesa</p>
            <div className="flex flex-wrap justify-center gap-2 md:gap-3">
              {['Alojamientos de calidad', 'Contratos transparentes', 'Atención personalizada', 'Pet friendly'].map((c) => (
                <span key={c} className="px-4 py-2 rounded-full bg-white/15 border border-white/25 text-sm md:text-base">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
