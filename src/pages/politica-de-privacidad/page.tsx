import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../components/feature/Footer';
import { useSEO, generateWebPageSchema } from '../../utils/seo';

export default function PoliticaPrivacidadPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      generateWebPageSchema(
        'Política de Privacidad | 4 STANCIAS',
        'Política de privacidad y protección de datos personales de 4 STANCIAS conforme al RGPD y LOPDGDD.'
      ),
    ],
  };

  useSEO({
    title: 'Política de Privacidad | 4 STANCIAS',
    description: 'Política de privacidad y protección de datos personales de 4 STANCIAS conforme al RGPD y LOPDGDD.',
    keywords: 'política de privacidad, protección de datos, RGPD, LOPDGDD, 4 stancias murcia',
    canonical: `${import.meta.env.VITE_SITE_URL || 'https://4stancias.com'}/politica-de-privacidad`,
    schema,
  });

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
        <section className="py-16 px-6 bg-gradient-to-b from-[#F5E6D3] to-white">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-[#D4735E]/10 text-[#D4735E] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <i className="ri-shield-check-line"></i>
              <span>Protección de Datos</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">Política de Privacidad</h1>
            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
              En <strong className="text-[#D4735E]">4 STANCIAS</strong> protegemos tu privacidad conforme al RGPD y la LOPDGDD.
            </p>
            <p className="text-sm text-gray-500 mt-4">Última actualización: {new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12 space-y-10">
              
              {/* 1. Responsable del tratamiento */}
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#D4735E]/10 rounded-lg flex-shrink-0">
                    <i className="ri-building-line text-[#D4735E] text-lg"></i>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mt-1">1. Responsable del Tratamiento</h2>
                </div>
                <div className="pl-13 space-y-3 text-gray-600 leading-relaxed">
                  <p>El responsable del tratamiento de tus datos personales es:</p>
                  <ul className="list-none space-y-2 ml-4">
                    <li><strong className="text-gray-800">Identidad:</strong> 4 STANCIAS</li>
                    <li><strong className="text-gray-800">Dirección:</strong> Murcia, España</li>
                    <li><strong className="text-gray-800">Correo electrónico:</strong> <a href="mailto:contact@4stancias.com" className="text-[#D4735E] hover:underline">contact@4stancias.com</a></li>
                    <li><strong className="text-gray-800">Teléfono:</strong> +34 609 363 810</li>
                  </ul>
                </div>
              </div>

              {/* 2. Datos que recogemos */}
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#D4735E]/10 rounded-lg flex-shrink-0">
                    <i className="ri-database-2-line text-[#D4735E] text-lg"></i>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mt-1">2. Datos que Recogemos</h2>
                </div>
                <div className="pl-13 space-y-4 text-gray-600 leading-relaxed">
                  <p>Recogemos y tratamos las siguientes categorías de datos personales:</p>
                  
                  <div className="bg-[#F5E6D3]/30 rounded-lg p-5 space-y-3">
                    <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                      <i className="ri-mail-line text-[#D4735E]"></i>
                      Formulario de contacto
                    </h3>
                    <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                      <li>Nombre y apellidos</li>
                      <li>Correo electrónico</li>
                      <li>Número de teléfono</li>
                      <li>Mensaje o consulta</li>
                    </ul>
                  </div>

                  <div className="bg-[#F5E6D3]/30 rounded-lg p-5 space-y-3">
                    <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                      <i className="ri-newspaper-line text-[#D4735E]"></i>
                      Suscripción a newsletter
                    </h3>
                    <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                      <li>Correo electrónico</li>
                    </ul>
                  </div>

                  <div className="bg-[#F5E6D3]/30 rounded-lg p-5 space-y-3">
                    <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                      <i className="ri-pie-chart-line text-[#D4735E]"></i>
                      Cookies y datos de navegación
                    </h3>
                    <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
                      <li>Dirección IP</li>
                      <li>Tipo de navegador y dispositivo</li>
                      <li>Páginas visitadas y tiempo de navegación</li>
                      <li>Cookies técnicas y analíticas (ver <Link to="/politica-de-cookies" className="text-[#D4735E] hover:underline">Política de Cookies</Link>)</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* 3. Finalidad y base jurídica */}
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#D4735E]/10 rounded-lg flex-shrink-0">
                    <i className="ri-file-list-3-line text-[#D4735E] text-lg"></i>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mt-1">3. Finalidad y Base Jurídica del Tratamiento</h2>
                </div>
                <div className="pl-13 space-y-4 text-gray-600 leading-relaxed">
                  <p>Tratamos tus datos personales con las siguientes finalidades y bases jurídicas:</p>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#F5E6D3]/50">
                          <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-800">Finalidad</th>
                          <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-800">Base Jurídica</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-200 px-4 py-3">Responder a consultas y solicitudes de información</td>
                          <td className="border border-gray-200 px-4 py-3">Consentimiento del interesado</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="border border-gray-200 px-4 py-3">Gestión de reservas y contratos de alojamiento</td>
                          <td className="border border-gray-200 px-4 py-3">Ejecución de contrato</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-200 px-4 py-3">Envío de newsletter y comunicaciones comerciales</td>
                          <td className="border border-gray-200 px-4 py-3">Consentimiento del interesado</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="border border-gray-200 px-4 py-3">Análisis estadístico y mejora del sitio web</td>
                          <td className="border border-gray-200 px-4 py-3">Interés legítimo</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-200 px-4 py-3">Cumplimiento de obligaciones legales</td>
                          <td className="border border-gray-200 px-4 py-3">Obligación legal</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* 4. Plazo de conservación */}
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#D4735E]/10 rounded-lg flex-shrink-0">
                    <i className="ri-time-line text-[#D4735E] text-lg"></i>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mt-1">4. Plazo de Conservación de los Datos</h2>
                </div>
                <div className="pl-13 space-y-3 text-gray-600 leading-relaxed">
                  <p>Conservaremos tus datos personales durante los siguientes plazos:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong className="text-gray-800">Consultas y contacto:</strong> Hasta que se resuelva tu consulta y durante 1 año adicional para posibles reclamaciones.</li>
                    <li><strong className="text-gray-800">Contratos de alojamiento:</strong> Durante la vigencia del contrato y 5 años adicionales conforme a la normativa fiscal y mercantil.</li>
                    <li><strong className="text-gray-800">Newsletter:</strong> Hasta que solicites la baja o retires tu consentimiento.</li>
                    <li><strong className="text-gray-800">Cookies analíticas:</strong> Máximo 2 años desde la última actualización.</li>
                  </ul>
                </div>
              </div>

              {/* 5. Destinatarios */}
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#D4735E]/10 rounded-lg flex-shrink-0">
                    <i className="ri-share-line text-[#D4735E] text-lg"></i>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mt-1">5. Destinatarios de los Datos</h2>
                </div>
                <div className="pl-13 space-y-3 text-gray-600 leading-relaxed">
                  <p>Tus datos personales podrán ser comunicados a:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong className="text-gray-800">Proveedores de servicios tecnológicos:</strong> Hosting, email marketing, analítica web (con garantías adecuadas de protección de datos).</li>
                    <li><strong className="text-gray-800">Administraciones públicas:</strong> Cuando exista una obligación legal (Agencia Tributaria, etc.).</li>
                    <li><strong className="text-gray-800">Entidades financieras:</strong> Para la gestión de pagos y cobros.</li>
                  </ul>
                  <p className="mt-3">No cedemos ni vendemos tus datos personales a terceros con fines comerciales.</p>
                </div>
              </div>

              {/* 6. Transferencias internacionales */}
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#D4735E]/10 rounded-lg flex-shrink-0">
                    <i className="ri-global-line text-[#D4735E] text-lg"></i>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mt-1">6. Transferencias Internacionales</h2>
                </div>
                <div className="pl-13 space-y-3 text-gray-600 leading-relaxed">
                  <p>Algunos de nuestros proveedores de servicios pueden estar ubicados fuera del Espacio Económico Europeo (EEE). En estos casos, garantizamos que se aplican las medidas de seguridad adecuadas mediante:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Cláusulas contractuales tipo aprobadas por la Comisión Europea</li>
                    <li>Decisiones de adecuación de la Comisión Europea</li>
                    <li>Certificaciones de privacidad reconocidas internacionalmente</li>
                  </ul>
                </div>
              </div>

              {/* 7. Derechos del usuario */}
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#D4735E]/10 rounded-lg flex-shrink-0">
                    <i className="ri-user-settings-line text-[#D4735E] text-lg"></i>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mt-1">7. Tus Derechos</h2>
                </div>
                <div className="pl-13 space-y-4 text-gray-600 leading-relaxed">
                  <p>Puedes ejercer los siguientes derechos en cualquier momento:</p>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-[#F5E6D3]/30 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                        <i className="ri-eye-line text-[#D4735E]"></i>
                        Derecho de acceso
                      </h3>
                      <p className="text-sm">Conocer qué datos personales tenemos sobre ti.</p>
                    </div>
                    
                    <div className="bg-[#F5E6D3]/30 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                        <i className="ri-edit-line text-[#D4735E]"></i>
                        Derecho de rectificación
                      </h3>
                      <p className="text-sm">Corregir datos inexactos o incompletos.</p>
                    </div>
                    
                    <div className="bg-[#F5E6D3]/30 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                        <i className="ri-delete-bin-line text-[#D4735E]"></i>
                        Derecho de supresión
                      </h3>
                      <p className="text-sm">Solicitar la eliminación de tus datos personales.</p>
                    </div>
                    
                    <div className="bg-[#F5E6D3]/30 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                        <i className="ri-forbid-line text-[#D4735E]"></i>
                        Derecho de oposición
                      </h3>
                      <p className="text-sm">Oponerte al tratamiento de tus datos.</p>
                    </div>
                    
                    <div className="bg-[#F5E6D3]/30 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                        <i className="ri-pause-circle-line text-[#D4735E]"></i>
                        Derecho de limitación
                      </h3>
                      <p className="text-sm">Limitar el tratamiento de tus datos.</p>
                    </div>
                    
                    <div className="bg-[#F5E6D3]/30 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                        <i className="ri-download-line text-[#D4735E]"></i>
                        Derecho de portabilidad
                      </h3>
                      <p className="text-sm">Recibir tus datos en formato estructurado.</p>
                    </div>
                  </div>

                  <div className="bg-[#D4735E]/5 border-l-4 border-[#D4735E] rounded-lg p-5 mt-6">
                    <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                      <i className="ri-mail-send-line text-[#D4735E]"></i>
                      ¿Cómo ejercer tus derechos?
                    </h3>
                    <p className="text-sm mb-3">Puedes ejercer tus derechos enviando un correo electrónico a:</p>
                    <a href="mailto:contact@4stancias.com" className="text-[#D4735E] font-semibold hover:underline">contact@4stancias.com</a>
                    <p className="text-sm mt-3">Incluye una copia de tu DNI o documento identificativo y especifica el derecho que deseas ejercer.</p>
                  </div>
                </div>
              </div>

              {/* 8. Derecho a reclamar */}
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#D4735E]/10 rounded-lg flex-shrink-0">
                    <i className="ri-alarm-warning-line text-[#D4735E] text-lg"></i>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mt-1">8. Derecho a Reclamar ante la Autoridad de Control</h2>
                </div>
                <div className="pl-13 space-y-3 text-gray-600 leading-relaxed">
                  <p>Si consideras que el tratamiento de tus datos personales vulnera la normativa vigente, tienes derecho a presentar una reclamación ante la autoridad de control competente:</p>
                  <div className="bg-gray-50 rounded-lg p-5 mt-4">
                    <p className="font-semibold text-gray-800 mb-2">Agencia Española de Protección de Datos (AEPD)</p>
                    <ul className="list-none space-y-1 text-sm">
                      <li><strong>Dirección:</strong> C/ Jorge Juan, 6, 28001 Madrid</li>
                      <li><strong>Teléfono:</strong> 901 100 099 / 912 663 517</li>
                      <li><strong>Web:</strong> <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-[#D4735E] hover:underline">www.aepd.es</a></li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* 9. Seguridad */}
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#D4735E]/10 rounded-lg flex-shrink-0">
                    <i className="ri-lock-line text-[#D4735E] text-lg"></i>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mt-1">9. Medidas de Seguridad</h2>
                </div>
                <div className="pl-13 space-y-3 text-gray-600 leading-relaxed">
                  <p>Hemos implementado medidas técnicas y organizativas apropiadas para garantizar la seguridad de tus datos personales y protegerlos frente a:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Acceso no autorizado</li>
                    <li>Pérdida accidental o destrucción</li>
                    <li>Alteración, divulgación o acceso no autorizado</li>
                  </ul>
                  <p className="mt-3">Estas medidas incluyen cifrado SSL/TLS, controles de acceso, copias de seguridad periódicas y formación del personal.</p>
                </div>
              </div>

              {/* 10. Modificaciones */}
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#D4735E]/10 rounded-lg flex-shrink-0">
                    <i className="ri-refresh-line text-[#D4735E] text-lg"></i>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mt-1">10. Modificaciones de la Política de Privacidad</h2>
                </div>
                <div className="pl-13 space-y-3 text-gray-600 leading-relaxed">
                  <p>Nos reservamos el derecho a modificar esta Política de Privacidad para adaptarla a cambios legislativos, jurisprudenciales o en nuestras prácticas empresariales.</p>
                  <p>Cualquier modificación será publicada en esta página con indicación de la fecha de la última actualización. Te recomendamos revisar periódicamente esta política.</p>
                </div>
              </div>

            </div>

            {/* CTA */}
            <div className="mt-12 bg-gradient-to-br from-[#F5E6D3] to-[#EDD9C5] rounded-3xl p-10 text-center">
              <div className="w-14 h-14 flex items-center justify-center bg-[#D4735E] rounded-full mx-auto mb-5">
                <i className="ri-question-line text-2xl text-white"></i>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">¿Tienes dudas sobre tu privacidad?</h2>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Estamos aquí para ayudarte. Contáctanos y resolveremos todas tus preguntas.
              </p>
              <Link
                to="/#contacto"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4735E] text-white rounded-full font-medium hover:bg-[#C26550] transition-all cursor-pointer whitespace-nowrap"
              >
                <i className="ri-mail-send-line"></i>
                Contactar
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}