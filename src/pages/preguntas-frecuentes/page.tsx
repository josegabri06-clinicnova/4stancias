import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../components/feature/Footer';
import { useSEO, generateWebPageSchema, generateFAQSchema } from '../../utils/seo';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQItem[] = [
  // Contratos y estancias
  {
    category: 'Contratos y estancias',
    question: '¿Cuánto tiempo mínimo puedo quedarme?',
    answer: 'El mínimo de estancia es de 1 mes. Nuestros contratos son flexibles y van desde 1 hasta 11 meses, adaptándose a tus necesidades sin las complicaciones de un alquiler tradicional.'
  },
  {
    category: 'Contratos y estancias',
    question: '¿Puedo prorrogar mi estancia?',
    answer: 'Sí, siempre que el alojamiento esté disponible puedes prorrogar tu estancia. Te recomendamos comunicárnoslo con al menos 15 días de antelación para garantizar la disponibilidad.'
  },
  {
    category: 'Contratos y estancias',
    question: '¿Qué documentación necesito para firmar el contrato?',
    answer: 'Necesitarás tu DNI o pasaporte en vigor, y deberás indicarnos el motivo de tu estancia (que deberá ser diferente al turístico: trabajo, estudios, prácticas, etc.). No se requieren nóminas ni avales.'
  },
  {
    category: 'Contratos y estancias',
    question: '¿Se requiere fianza?',
    answer: 'Sí, se solicita una fianza equivalente a una mensualidad, que se devuelve íntegramente al finalizar la estancia siempre que el alojamiento se entregue en las mismas condiciones.'
  },
  // Precios e incluidos
  {
    category: 'Precios e incluidos',
    question: '¿Qué incluye el precio mensual?',
    answer: 'El precio incluye todo: vivienda totalmente amueblada y equipada, wifi de alta velocidad, todos los suministros (agua, luz, gas), mantenimiento y limpieza de zonas comunes. Sin sorpresas ni gastos adicionales al final del mes.'
  },
  {
    category: 'Precios e incluidos',
    question: '¿Hay descuentos por estancias largas?',
    answer: 'Sí. Para estancias superiores a un mes contamos con precios especiales. Cuanto más larga sea tu estancia, mejor precio podrás obtener. Consúltanos directamente para recibir una oferta personalizada.'
  },
  {
    category: 'Precios e incluidos',
    question: '¿Cómo se realiza el pago?',
    answer: 'El pago se realiza mensualmente por adelantado, generalmente mediante transferencia bancaria. El primer mes incluye también el importe de la fianza.'
  },
  {
    category: 'Precios e incluidos',
    question: '¿Hay gastos de gestión o comisión de agencia?',
    answer: 'No. Al tratarse de alquileres directos con el propietario, no hay comisiones de agencia ni gastos de gestión adicionales.'
  },
  // Alojamientos y equipamiento
  {
    category: 'Alojamientos y equipamiento',
    question: '¿Los alojamientos están totalmente equipados?',
    answer: 'Sí, todos nuestros alojamientos están completamente equipados: muebles, electrodomésticos (nevera, lavadora, microondas, vitrocerámica), ropa de cama, toallas, utensilios de cocina y wifi. Solo tienes que traer tu maleta.'
  },
  {
    category: 'Alojamientos y equipamiento',
    question: '¿Dónde están ubicados los alojamientos?',
    answer: 'Contamos con alojamientos en varias zonas de Murcia: Moreras (Espinardo, a 5 minutos del centro en tranvía), Casa Norias 22 y Casa Boutique Casino (en el centro histórico). Todos con excelente conexión de transporte público y servicios cercanos.'
  },
  {
    category: 'Alojamientos y equipamiento',
    question: '¿Hay parking disponible?',
    answer: 'Depende del alojamiento. Algunos disponen de plaza de parking o zona de aparcamiento cercana. Consúltanos al hacer tu reserva y te informaremos de las opciones disponibles.'
  },
  {
    category: 'Alojamientos y equipamiento',
    question: '¿Se realizan limpiezas periódicas?',
    answer: 'Se realiza limpieza de zonas comunes de forma regular. La limpieza del interior del alojamiento es responsabilidad del inquilino durante su estancia. Al finalizar el contrato se realiza una limpieza general.'
  },
  // Mascotas
  {
    category: 'Mascotas',
    question: '¿Se admiten mascotas?',
    answer: 'Sí, somos PET FRIENDLY. Si decides traer a tu mascota, te pedimos que nos informes con antelación especificando el tipo y tamaño de la mascota. Puede aplicarse un depósito adicional.'
  },
  {
    category: 'Mascotas',
    question: '¿Qué tipo de mascotas se aceptan?',
    answer: 'Aceptamos perros y gatos principalmente. Para otro tipo de animales, consúltanos directamente. Las mascotas deben estar correctamente vacunadas y no causar molestias a los vecinos.'
  },
  // Proceso de reserva
  {
    category: 'Proceso de reserva',
    question: '¿Cómo puedo reservar un alojamiento?',
    answer: 'Puedes contactarnos a través del formulario de nuestra web, por WhatsApp o por teléfono. Te responderemos en menos de 24 horas para confirmar disponibilidad y darte todos los detalles.'
  },
  {
    category: 'Proceso de reserva',
    question: '¿Puedo visitar el alojamiento antes de reservar?',
    answer: 'Por supuesto. Puedes solicitar una visita presencial o una videollamada para ver el alojamiento antes de tomar tu decisión. Estaremos encantados de mostrártelo.'
  },
  {
    category: 'Proceso de reserva',
    question: '¿Con cuánta antelación debo reservar?',
    answer: 'Recomendamos reservar con al menos 2 semanas de antelación para asegurar disponibilidad, especialmente en temporada alta (septiembre-octubre con el inicio del curso universitario).'
  },
];

const categories = Array.from(new Set(faqs.map(f => f.category)));

export default function PreguntasFrecuentesPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const faqSchema = generateFAQSchema(
    faqs.map(f => ({ question: f.question, answer: f.answer }))
  );

  const combinedSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      generateWebPageSchema(
        'Preguntas Frecuentes sobre Alojamiento Flex Living Murcia | 4 STANCIAS',
        'Resuelve todas tus dudas sobre el alojamiento flexible en Murcia. Contratos, precios, mascotas, equipamiento y proceso de reserva en 4 STANCIAS.'
      ),
      faqSchema,
    ],
  };

  useSEO({
    title: 'Preguntas Frecuentes sobre Alojamiento Flex Living Murcia | 4 STANCIAS',
    description: 'Resuelve todas tus dudas sobre el alojamiento flexible en Murcia. Contratos, precios, mascotas, equipamiento y proceso de reserva en 4 STANCIAS.',
    keywords: 'preguntas frecuentes alojamiento murcia, FAQ flex living murcia, dudas alquiler temporal murcia',
    canonical: `${import.meta.env.VITE_SITE_URL || 'https://4stancias.com'}/preguntas-frecuentes`,
    schema: combinedSchema,
  });

  const filtered = activeCategory === 'Todos'
    ? faqs
    : faqs.filter(f => f.category === activeCategory);

  const toggle = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  const categoryIcons: Record<string, string> = {
    'Contratos y estancias': 'ri-file-text-line',
    'Precios e incluidos': 'ri-price-tag-3-line',
    'Alojamientos y equipamiento': 'ri-home-4-line',
    'Mascotas': 'ri-heart-line',
    'Proceso de reserva': 'ri-calendar-check-line',
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-1 cursor-pointer">
              <div className="bg-[#D4735E] px-2 md:px-3 py-1 md:py-1.5 flex items-center justify-center rounded-lg">
                <span className="font-bold text-xl md:text-2xl text-white">4</span>
              </div>
              <span className="font-bold text-base md:text-lg tracking-wide ml-1 text-gray-900">STANCIAS</span>
            </Link>

            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              <Link to="/" className="font-medium text-gray-700 hover:text-[#D4735E] transition-colors cursor-pointer whitespace-nowrap">
                Inicio
              </Link>
              <Link to="/#alojamientos" className="font-medium text-gray-700 hover:text-[#D4735E] transition-colors cursor-pointer whitespace-nowrap">
                Alojamientos
              </Link>
              <Link to="/#contacto" className="px-4 md:px-6 py-2 md:py-2.5 rounded-full font-medium bg-[#D4735E] text-white hover:bg-[#C26550] transition-all cursor-pointer whitespace-nowrap">
                Contacto
              </Link>
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden cursor-pointer">
              <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl text-gray-900`}></i>
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 bg-white">
              <div className="flex flex-col gap-4">
                <Link to="/" onClick={() => setMobileMenuOpen(false)} className="font-medium text-gray-700 hover:text-[#D4735E] px-4 py-2 cursor-pointer whitespace-nowrap">
                  Inicio
                </Link>
                <Link to="/#contacto" onClick={() => setMobileMenuOpen(false)} className="mx-4 px-6 py-2.5 rounded-full font-medium bg-[#D4735E] text-white hover:bg-[#C26550] text-center cursor-pointer whitespace-nowrap">
                  Contacto
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      <div className="pt-24">
        {/* Hero */}
        <section className="py-20 px-6 bg-gradient-to-b from-[#F5E6D3] to-white">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-[#D4735E]/10 text-[#D4735E] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <i className="ri-question-answer-line"></i>
              <span>Resolvemos tus dudas</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-serif text-gray-800 mb-6">Preguntas Frecuentes</h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Todo lo que necesitas saber sobre el alojamiento flexible en Murcia con <strong className="text-[#D4735E]">4 STANCIAS</strong>.
            </p>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 px-6 bg-white border-b border-gray-100 sticky top-[72px] z-40">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-wrap items-center gap-2 justify-center">
              <button
                onClick={() => { setActiveCategory('Todos'); setOpenIndex(null); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                  activeCategory === 'Todos'
                    ? 'bg-[#D4735E] text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-[#F5E6D3] hover:text-[#D4735E]'
                }`}
              >
                Todos
              </button>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setOpenIndex(null); }}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                    activeCategory === cat
                      ? 'bg-[#D4735E] text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-[#F5E6D3] hover:text-[#D4735E]'
                  }`}
                >
                  <i className={`${categoryIcons[cat] || 'ri-question-line'} text-sm`}></i>
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ List */}
        <section className="py-16 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="space-y-3">
              {filtered.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={index}
                    className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isOpen ? 'border-[#D4735E]/40 shadow-md' : 'border-gray-100 shadow-sm hover:border-[#D4735E]/20 hover:shadow-md'
                    }`}
                  >
                    <button
                      onClick={() => toggle(index)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 flex items-center justify-center rounded-full flex-shrink-0 mt-0.5 transition-colors ${
                          isOpen ? 'bg-[#D4735E] text-white' : 'bg-[#F5E6D3] text-[#D4735E]'
                        }`}>
                          <i className="ri-question-line text-sm"></i>
                        </div>
                        <span className={`font-semibold text-base leading-snug transition-colors ${
                          isOpen ? 'text-[#D4735E]' : 'text-gray-800'
                        }`}>
                          {faq.question}
                        </span>
                      </div>
                      <div className={`w-8 h-8 flex items-center justify-center flex-shrink-0 rounded-full transition-all duration-300 ${
                        isOpen ? 'bg-[#D4735E]/10 rotate-180' : 'bg-gray-100'
                      }`}>
                        <i className="ri-arrow-down-s-line text-lg text-gray-500"></i>
                      </div>
                    </button>

                    <div className={`transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    } overflow-hidden`}>
                      <div className="px-6 pb-6 pl-[68px]">
                        <p className="text-gray-600 leading-relaxed text-sm md:text-base">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="mt-16 bg-gradient-to-br from-[#F5E6D3] to-[#EDD9C5] rounded-3xl p-10 text-center">
              <div className="w-14 h-14 flex items-center justify-center bg-[#D4735E] rounded-full mx-auto mb-5">
                <i className="ri-chat-smile-2-line text-2xl text-white"></i>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">¿No encuentras tu respuesta?</h2>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Escríbenos directamente y te responderemos en menos de 24 horas.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="/#contacto"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4735E] text-white rounded-full font-medium hover:bg-[#C26550] transition-all cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-mail-send-line"></i>
                  Enviar mensaje
                </Link>
                <a
                  href="https://wa.me/34609363810"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-800 border border-gray-200 rounded-full font-medium hover:border-[#D4735E] hover:text-[#D4735E] transition-all cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-whatsapp-line text-green-500"></i>
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
