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
      answer: 'Flex Living es un concepto de alojamiento flexible que te permite alquilar viviendas totalmente equipadas por períodos de 1 a 11 meses, sin las complicaciones de un alquiler tradicional. Todo está incluido: muebles, electrodomésticos, wifi, suministros y mantenimiento.',
    },
    {
      question: '¿Cuánto tiempo puedo quedarme?',
      answer: 'Nuestros contratos son flexibles, desde 1 mes hasta 11 meses. Puedes elegir la duración que mejor se adapte a tus necesidades, ya seas estudiante, profesional en prácticas o nómada digital.',
    },
    {
      question: '¿Qué incluye el precio?',
      answer: 'El precio incluye todo: vivienda totalmente amueblada y equipada, wifi de alta velocidad, todos los suministros (agua, luz, gas), mantenimiento y limpieza de zonas comunes. Sin sorpresas ni gastos adicionales.',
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
        'Descubre 4 STANCIAS, tu solución de alojamiento flexible en Murcia. Flex Living con contratos de 1 a 11 meses, viviendas totalmente equipadas, servicios incluidos. Ideal para estudiantes, profesionales y nómadas digitales en Murcia.',
      ),
      faqSchema,
    ],
  };

  useSEO({
    title: 'Alquiler temporal en Murcia | 4 STANCIAS',
    description: 'Descubre 4 STANCIAS, tu solución de alojamiento flexible en Murcia. Flex Living con contratos de 1 a 11 meses, viviendas totalmente equipadas, servicios incluidos. Ideal para estudiantes, profesionales y nómadas digitales en Murcia.',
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
      
      {/* SEO-rich content section - Texto descriptivo adicional para mejorar ratio texto/HTML */}
      <section className="py-20 px-6 bg-white border-t border-gray-100" aria-label="Información sobre alquiler flexible en Murcia">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-serif text-gray-800 mb-6">
                Murcia: una ciudad ideal para vivir y estudiar
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Murcia es una de las ciudades más atractivas del sureste español para estudiantes, profesionales y nómadas digitales. Con más de 300 días de sol al año, un clima mediterráneo excepcional y una calidad de vida envidiable, la ciudad ofrece el equilibrio perfecto entre tradición histórica y modernidad. Su centro histórico alberga joyas arquitectónicas como la Catedral, el Palacio Episcopal y el Teatro Romea, mientras que sus barrios periféricos como Espinardo y San Antón combinan tranquilidad residencial con excelente conectividad.
                </p>
                <p>
                  La presencia de dos universidades de prestigio —la Universidad de Murcia (UM) y la Universidad Católica San Antonio de Murcia (UCAM)— convierte a la ciudad en un polo universitario de referencia nacional. Miles de estudiantes llegan cada año desde todas las regiones de España y desde el extranjero, buscando alojamiento cómodo, bien ubicado y asequible. La demanda de vivienda flexible ha crecido exponencialmente, y 4 STANCIAS responde a esta necesidad con un modelo de alquiler temporal que elimina las barreras del alquiler tradicional.
                </p>
                <p>
                  El coste de vida en Murcia es significativamente menor que en Madrid, Barcelona o Valencia, lo que permite disfrutar de una mayor calidad de vida con un presupuesto ajustado. Los alimentos frescos del mercado, la gastronomía murciana reconocida internacionalmente, las zonas verdes como el Jardín de Floridablanca y el Parque de las Tres Copas, y la cercanía a la costa del Mar Menor hacen de Murcia un destino irresistible para quienes buscan un cambio de aires sin sacrificar comodidades.
                </p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-serif text-gray-800 mb-6">
                ¿Por qué elegir alquiler flexible en Murcia?
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  El alquiler flexible, también conocido como flex living, es la revolución del sector inmobiliario para perfiles no permanentes. A diferencia del alquiler tradicional, que exige fianzas elevadas, contratos de larga duración, garantías bancarias y papeleo interminable, el alquiler flexible de 4 STANCIAS te permite entrar a vivir en cuestión de días con un contrato adaptado a tus necesidades reales. Desde una estancia mínima de un mes hasta casi un año completo, nuestros contratos se ajustan a tu calendario académico, profesional o personal.
                </p>
                <p>
                  Nuestros alojamientos están totalmente equipados: no necesitas comprar muebles, electrodomésticos ni utensilios de cocina. El wifi de alta velocidad, los suministros de agua, luz y gas, la ropa de cama y las toallas están incluidos en el precio mensual. No hay gastos ocultos, no hay sorpresas al final del mes. Solo traes tu maleta y comienzas a disfrutar de tu nueva vida en Murcia desde el primer día.
                </p>
                <p>
                  Además, somos pet friendly. Entendemos que tu mascota es parte de tu familia, y la mayoría de nuestros alojamientos admiten perros y gatos previa comunicación. Nuestro equipo de atención personalizada está disponible para resolver cualquier duda antes, durante y después de tu estancia, garantizando una experiencia sin preocupaciones desde el primer contacto hasta la entrega de llaves.
                </p>
              </div>
            </div>
          </div>
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-3">Espinardo: barrio universitario por excelencia</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Espinardo es la pedanía más poblada de Murcia y el epicentro universitario de la ciudad. Alberga el campus principal de la Universidad de Murcia y está perfectamente conectado mediante tranvía con el centro de la ciudad. La zona ofrece una gran variedad de servicios: supermercados, farmacias, bares, restaurantes, librerías y zonas deportivas. Es el lugar ideal para estudiantes que buscan vivir cerca de la universidad sin renunciar a la comodidad de la ciudad.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-3">San Antón: tranquilidad cerca del centro</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                El barrio de San Antón combina la tranquilidad de un entorno residencial con la proximidad al centro histórico de Murcia. A solo diez minutos andando de la Catedral, la Plaza de las Flores y el casco antiguo, este barrio ofrece zonas ajardinadas, comercios de barrio, excelentes conexiones de transporte público y una calidad de vida superior. Es la elección perfecta para quienes buscan un entorno tranquilo sin perder acceso a la vibrante vida urbana murciana.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-3">El concepto 4 STANCIAS: cuatro estancias, una sola promesa</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Nuestro nombre, 4 STANCIAS, representa la diversidad de alojamientos que ofrecemos y la flexibilidad de nuestras estancias. Cuatro propiedades distintas, cada una con su propia personalidad y encanto, pero todas compartiendo una misma promesa: alojamiento de calidad, contratos transparentes, servicios incluidos y atención personalizada. Ya seas estudiante, profesor, profesional en prácticas o nómada digital, en 4 STANCIAS encontrarás tu lugar en Murcia.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
