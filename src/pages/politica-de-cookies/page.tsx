import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../components/feature/Footer';
import { useSEO } from '../../utils/seo';

export default function PoliticaDeCookies() {
  useSEO({
    title: 'Política de Cookies | 4 STANCIAS - Gestión de Cookies Murcia',
    description: 'Información sobre el uso de cookies en 4 STANCIAS. Conoce qué cookies utilizamos, su finalidad y cómo gestionarlas en tu navegador. Política de cookies conforme a la LSSI-CE.',
    keywords: 'política de cookies, cookies 4 stancias, gestión cookies, cookies murcia, privacidad cookies, LSSI-CE',
    canonical: 'https://4stancias.com/politica-de-cookies'
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-1 cursor-pointer">
              <div className="bg-[#D4735E] px-3 py-1.5 flex items-center justify-center rounded-lg">
                <span className="text-white font-bold text-2xl">4</span>
              </div>
              <span className="text-[#2C2C2C] font-bold text-lg tracking-wide ml-1">STANCIAS</span>
            </Link>
            <Link 
              to="/" 
              className="text-sm text-[#2C2C2C] hover:text-[#D4735E] transition-colors cursor-pointer flex items-center gap-2"
            >
              <i className="ri-arrow-left-line"></i>
              Volver al inicio
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-[#2C2C2C] mb-6">
            Política de Cookies
          </h1>
          
          <div className="text-sm text-gray-600 mb-8">
            <strong>Última actualización:</strong> Enero 2025
          </div>

          <div className="space-y-8 text-[#2C2C2C]">
            {/* Qué son las cookies */}
            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#D4735E]">1. ¿Qué son las cookies?</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo (ordenador, tablet o móvil) cuando visitas un sitio web. Las cookies permiten que el sitio web recuerde tus acciones y preferencias durante un período de tiempo, para que no tengas que volver a configurarlas cada vez que regreses al sitio o navegues de una página a otra.
              </p>
              <p className="text-gray-700 leading-relaxed">
                En <strong>4 STANCIAS</strong> utilizamos cookies para mejorar tu experiencia de navegación, analizar el tráfico del sitio web y personalizar el contenido según tus preferencias.
              </p>
            </section>

            {/* Tipos de cookies */}
            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#D4735E]">2. Tipos de cookies que utilizamos</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-3">2.1. Cookies técnicas (necesarias)</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Son esenciales para el correcto funcionamiento del sitio web. Permiten la navegación y el uso de las diferentes opciones o servicios que existen en ella. Sin estas cookies, el sitio web no funcionaría correctamente.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    <strong>Estas cookies no requieren consentimiento</strong> ya que son estrictamente necesarias para la prestación del servicio.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-3">2.2. Cookies de preferencias</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Permiten recordar información para que accedas al servicio con determinadas características que pueden diferenciar tu experiencia de la de otros usuarios, como el idioma, el número de resultados a mostrar cuando realizas una búsqueda, o la región en la que te encuentras.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-3">2.3. Cookies analíticas</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Permiten cuantificar el número de usuarios y realizar la medición y análisis estadístico de cómo los usuarios utilizan el servicio ofrecido. Para ello se analiza tu navegación en nuestro sitio web con el fin de mejorar la oferta de productos o servicios que te ofrecemos.
                  </p>
                </div>
              </div>
            </section>

            {/* Tabla de cookies */}
            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#D4735E]">3. Cookies utilizadas en este sitio web</h2>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300 text-sm">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Nombre</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Tipo</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Finalidad</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Duración</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-bold">Proveedor</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">cookie_consent</td>
                      <td className="border border-gray-300 px-4 py-3">Técnica</td>
                      <td className="border border-gray-300 px-4 py-3">Almacena las preferencias de cookies del usuario</td>
                      <td className="border border-gray-300 px-4 py-3">1 año</td>
                      <td className="border border-gray-300 px-4 py-3">4 STANCIAS (propia)</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3">session_id</td>
                      <td className="border border-gray-300 px-4 py-3">Técnica</td>
                      <td className="border border-gray-300 px-4 py-3">Mantiene la sesión del usuario activa</td>
                      <td className="border border-gray-300 px-4 py-3">Sesión</td>
                      <td className="border border-gray-300 px-4 py-3">4 STANCIAS (propia)</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">_ga</td>
                      <td className="border border-gray-300 px-4 py-3">Analítica</td>
                      <td className="border border-gray-300 px-4 py-3">Distingue usuarios únicos mediante un ID generado aleatoriamente</td>
                      <td className="border border-gray-300 px-4 py-3">2 años</td>
                      <td className="border border-gray-300 px-4 py-3">Google Analytics (tercero)</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3">_ga_*</td>
                      <td className="border border-gray-300 px-4 py-3">Analítica</td>
                      <td className="border border-gray-300 px-4 py-3">Recopila datos sobre el número de visitas, duración y páginas visitadas</td>
                      <td className="border border-gray-300 px-4 py-3">2 años</td>
                      <td className="border border-gray-300 px-4 py-3">Google Analytics (tercero)</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">_gid</td>
                      <td className="border border-gray-300 px-4 py-3">Analítica</td>
                      <td className="border border-gray-300 px-4 py-3">Distingue usuarios únicos</td>
                      <td className="border border-gray-300 px-4 py-3">24 horas</td>
                      <td className="border border-gray-300 px-4 py-3">Google Analytics (tercero)</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3">user_preferences</td>
                      <td className="border border-gray-300 px-4 py-3">Preferencias</td>
                      <td className="border border-gray-300 px-4 py-3">Guarda preferencias de idioma y configuración del usuario</td>
                      <td className="border border-gray-300 px-4 py-3">6 meses</td>
                      <td className="border border-gray-300 px-4 py-3">4 STANCIAS (propia)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Cookies de terceros */}
            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#D4735E]">4. Cookies de terceros</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                En algunas páginas de nuestro sitio web se pueden instalar cookies de terceros que permiten gestionar y mejorar los servicios que ofrecen. Un ejemplo es Google Analytics, que nos ayuda a entender cómo los usuarios interactúan con nuestro sitio web.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Puedes obtener más información sobre las cookies de Google Analytics en: <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer" className="text-[#D4735E] hover:underline cursor-pointer">https://policies.google.com/technologies/cookies</a>
              </p>
            </section>

            {/* Cómo gestionar cookies */}
            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#D4735E]">5. Cómo gestionar y desactivar las cookies</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Puedes permitir, bloquear o eliminar las cookies instaladas en tu dispositivo mediante la configuración de las opciones de tu navegador. Si desactivas las cookies, algunos servicios del sitio web pueden dejar de funcionar correctamente.
              </p>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold mb-2">Google Chrome</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Configuración &gt; Privacidad y seguridad &gt; Cookies y otros datos de sitios<br />
                    <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-[#D4735E] hover:underline cursor-pointer text-sm">Más información</a>
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold mb-2">Mozilla Firefox</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Opciones &gt; Privacidad y seguridad &gt; Cookies y datos del sitio<br />
                    <a href="https://support.mozilla.org/es/kb/cookies-informacion-que-los-sitios-web-guardan-en-" target="_blank" rel="noopener noreferrer" className="text-[#D4735E] hover:underline cursor-pointer text-sm">Más información</a>
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold mb-2">Safari (macOS)</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Preferencias &gt; Privacidad &gt; Gestionar datos de sitios web<br />
                    <a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-[#D4735E] hover:underline cursor-pointer text-sm">Más información</a>
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold mb-2">Microsoft Edge</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Configuración &gt; Privacidad, búsqueda y servicios &gt; Cookies y permisos del sitio<br />
                    <a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-[#D4735E] hover:underline cursor-pointer text-sm">Más información</a>
                  </p>
                </div>
              </div>
            </section>

            {/* Revocar consentimiento */}
            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#D4735E]">6. Cómo revocar el consentimiento</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Si previamente has aceptado el uso de cookies en nuestro sitio web y deseas revocar tu consentimiento, puedes hacerlo de las siguientes formas:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Eliminando las cookies desde la configuración de tu navegador (ver sección anterior)</li>
                <li>Borrando el historial de navegación y datos del sitio web</li>
                <li>Modificando tus preferencias en el banner de cookies que aparece en tu primera visita</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                Ten en cuenta que al revocar el consentimiento, algunas funcionalidades del sitio web pueden verse limitadas.
              </p>
            </section>

            {/* Actualizaciones */}
            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#D4735E]">7. Actualizaciones de la Política de Cookies</h2>
              <p className="text-gray-700 leading-relaxed">
                <strong>4 STANCIAS</strong> puede modificar esta Política de Cookies en función de exigencias legislativas, reglamentarias, o con la finalidad de adaptar dicha política a las instrucciones dictadas por la Agencia Española de Protección de Datos. Cuando se produzcan cambios significativos, se notificará a los usuarios mediante un aviso en el sitio web.
              </p>
            </section>

            {/* Contacto */}
            <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h2 className="text-2xl font-bold mb-4 text-[#D4735E]">8. Contacto</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Si tienes dudas sobre esta Política de Cookies, puedes contactarnos a través de:
              </p>
              <div className="space-y-2 text-gray-700">
                <p><strong>Email:</strong> <a href="mailto:contact@4stancias.com" className="text-[#D4735E] hover:underline cursor-pointer">contact@4stancias.com</a></p>
                <p><strong>Teléfono:</strong> <a href="tel:+34609363810" className="text-[#D4735E] hover:underline cursor-pointer">+34 609 363 810</a></p>
                <p><strong>Dirección:</strong> Murcia, España</p>
              </div>
            </section>

            {/* Enlaces relacionados */}
            <section className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-bold mb-4">Documentos relacionados</h3>
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/politica-de-privacidad" 
                  className="text-[#D4735E] hover:underline cursor-pointer font-medium"
                >
                  Política de Privacidad
                </Link>
                <Link 
                  to="/aviso-legal" 
                  className="text-[#D4735E] hover:underline cursor-pointer font-medium"
                >
                  Aviso Legal
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}