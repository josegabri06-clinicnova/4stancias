import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../components/feature/Footer';
import { useSEO } from '../../utils/seo';

export default function AvisoLegal() {
  useSEO({
    title: 'Aviso Legal | 4 STANCIAS - Flex Living en Murcia',
    description: 'Aviso legal de 4 STANCIAS. Información sobre el titular del sitio web, condiciones de uso, propiedad intelectual y legislación aplicable conforme a la LSSI-CE.',
    keywords: 'aviso legal, información legal, 4 stancias, flex living murcia, LSSI-CE',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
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
              className="text-sm text-gray-600 hover:text-[#D4735E] transition-colors cursor-pointer flex items-center gap-2"
            >
              <i className="ri-arrow-left-line"></i>
              Volver al inicio
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-8">Aviso Legal</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-8">
            <strong>Última actualización:</strong> Enero 2025
          </p>

          {/* Introducción ampliada para mejorar ratio texto/HTML */}
          <section className="mb-12">
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h2 className="text-2xl font-bold text-[#2C2C2C] mb-4 flex items-center gap-3">
                <i className="ri-information-line text-[#D4735E]"></i>
                Información Previa
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  El presente Aviso Legal regula el acceso, navegación y uso del sitio web <strong>www.4stancias.com</strong>, propiedad de 4 STANCIAS, empresa dedicada al alquiler temporal y de media estancia de viviendas en la ciudad de Murcia, España. A través de este sitio web, ofrecemos información detallada sobre nuestros alojamientos, servicios de flex living, condiciones de alquiler, políticas de privacidad y los medios de contacto disponibles para nuestros clientes potenciales y actuales.
                </p>
                <p>
                  4 STANCIAS es una marca registrada especializada en el concepto de alojamiento flexible, permitiendo a estudiantes, profesionales, nómadas digitales y viajeros disfrutar de viviendas totalmente equipadas por períodos de 1 a 11 meses, sin las complicaciones inherentes a los contratos de alquiler tradicionales. Nuestros alojamientos se encuentran estratégicamente ubicados en las zonas de Espinardo y San Antón de Murcia, ofreciendo proximidad a las universidades, al centro histórico y a todos los servicios esenciales de la ciudad.
                </p>
                <p>
                  El acceso y utilización de este sitio web implica la aceptación expresa y sin reservas de todos los términos y condiciones establecidos en el presente Aviso Legal, en la Política de Privacidad y en la Política de Cookies. Si el usuario no está de acuerdo con alguna de estas disposiciones, deberá abstenerse de utilizar el sitio web y de acceder a cualquiera de sus contenidos o servicios.
                </p>
                <p>
                  4 STANCIAS se reserva el derecho a modificar, actualizar o suprimir en cualquier momento y sin previo aviso los contenidos, servicios, diseño y condiciones de acceso del sitio web, sin que ello genere derecho a indemnización alguna a favor del usuario. Se recomienda la lectura periódica de este Aviso Legal para mantenerse informado de las posibles modificaciones que se puedan producir.
                </p>
                <p>
                  La relación entre 4 STANCIAS y el usuario se regirá por la normativa española vigente, y cualquier controversia se someterá a los Juzgados y Tribunales de la ciudad de Murcia, España, con renuncia expresa a cualquier otro fuero que pudiera corresponder. Este Aviso Legal ha sido elaborado en cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), y de la normativa aplicable en materia de protección de datos personales y propiedad intelectual.
                </p>
              </div>
            </div>
          </section>

          {/* Datos Identificativos */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#2C2C2C] mb-6 flex items-center gap-3">
              <i className="ri-building-line text-[#D4735E]"></i>
              1. Datos Identificativos del Titular
            </h2>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <p className="text-gray-700 mb-3">
                En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa a los usuarios de los datos identificativos del titular del sitio web:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Denominación social:</strong> 4 STANCIAS</li>
                <li><strong>Domicilio social:</strong> Murcia, España</li>
                <li><strong>Correo electrónico:</strong> <a href="mailto:contact@4stancias.com" className="text-[#D4735E] hover:underline">contact@4stancias.com</a></li>
                <li><strong>Teléfono:</strong> +34 609 363 810</li>
                <li><strong>Sitio web:</strong> www.4stancias.com</li>
              </ul>
            </div>
          </section>

          {/* Objeto y Ámbito */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#2C2C2C] mb-6 flex items-center gap-3">
              <i className="ri-file-text-line text-[#D4735E]"></i>
              2. Objeto y Ámbito de Aplicación
            </h2>
            <p className="text-gray-700 mb-4">
              El presente aviso legal regula el uso y utilización del sitio web <strong>www.4stancias.com</strong>, del que es titular 4 STANCIAS.
            </p>
            <p className="text-gray-700 mb-4">
              La navegación por el sitio web atribuye la condición de usuario del mismo e implica la aceptación plena y sin reservas de todas y cada una de las disposiciones incluidas en este Aviso Legal, que pueden sufrir modificaciones.
            </p>
            <p className="text-gray-700">
              El usuario se obliga a hacer un uso correcto del sitio web de conformidad con las leyes, la buena fe, el orden público, los usos del tráfico y el presente Aviso Legal. El usuario responderá frente a 4 STANCIAS o frente a terceros, de cualesquiera daños y perjuicios que pudieran causarse como consecuencia del incumplimiento de dicha obligación.
            </p>
          </section>

          {/* Condiciones de Uso */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#2C2C2C] mb-6 flex items-center gap-3">
              <i className="ri-shield-check-line text-[#D4735E]"></i>
              3. Condiciones de Uso del Sitio Web
            </h2>
            <p className="text-gray-700 mb-4">
              El acceso y uso del sitio web se realiza bajo la exclusiva responsabilidad del usuario. El usuario se compromete a:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
              <li>Utilizar el sitio web de forma diligente, correcta y lícita</li>
              <li>No utilizar el sitio web con fines o efectos ilícitos, contrarios a lo establecido en este Aviso Legal, lesivos de los derechos e intereses de terceros, o que de cualquier forma puedan dañar, inutilizar, sobrecargar o deteriorar el sitio web</li>
              <li>No introducir o difundir contenidos o propaganda de carácter racista, xenófobo, pornográfico-ilegal, de apología del terrorismo o atentatorio contra los derechos humanos</li>
              <li>No provocar daños en los sistemas físicos y lógicos de 4 STANCIAS, de sus proveedores o de terceras personas</li>
              <li>No introducir o difundir en la red virus informáticos o cualesquiera otros sistemas físicos o lógicos que sean susceptibles de provocar los daños anteriormente mencionados</li>
            </ul>
          </section>

          {/* Propiedad Intelectual */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#2C2C2C] mb-6 flex items-center gap-3">
              <i className="ri-copyright-line text-[#D4735E]"></i>
              4. Propiedad Intelectual e Industrial
            </h2>
            <p className="text-gray-700 mb-4">
              Todos los contenidos del sitio web, incluyendo sin carácter limitativo, textos, fotografías, gráficos, imágenes, iconos, tecnología, software, links y demás contenidos audiovisuales o sonoros, así como su diseño gráfico y códigos fuente, son propiedad intelectual de 4 STANCIAS o de terceros, sin que puedan entenderse cedidos al usuario ninguno de los derechos de explotación reconocidos por la normativa vigente en materia de propiedad intelectual sobre los mismos.
            </p>
            <p className="text-gray-700 mb-4">
              La marca comercial <strong>"4 STANCIAS"</strong>, así como los signos distintivos que aparecen en el sitio web, son titularidad de 4 STANCIAS, sin que pueda entenderse que el acceso al sitio web atribuya al usuario derecho alguno sobre las citadas marcas.
            </p>
            <p className="text-gray-700">
              Queda prohibida la reproducción, distribución, comunicación pública, transformación o cualquier otra actividad que se pueda realizar con los contenidos del sitio web sin la autorización previa y por escrito de 4 STANCIAS, salvo que esté permitido por la ley o expresamente indicado en el sitio web.
            </p>
          </section>

          {/* Exclusión de Responsabilidad */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#2C2C2C] mb-6 flex items-center gap-3">
              <i className="ri-alert-line text-[#D4735E]"></i>
              5. Exclusión de Responsabilidad
            </h2>
            
            <h3 className="text-xl font-semibold text-[#2C2C2C] mb-3 mt-6">5.1. Disponibilidad del Servicio</h3>
            <p className="text-gray-700 mb-4">
              4 STANCIAS no garantiza la disponibilidad y continuidad del funcionamiento del sitio web. Cuando ello sea razonablemente posible, 4 STANCIAS advertirá previamente las interrupciones en el funcionamiento del sitio web.
            </p>

            <h3 className="text-xl font-semibold text-[#2C2C2C] mb-3 mt-6">5.2. Contenidos</h3>
            <p className="text-gray-700 mb-4">
              4 STANCIAS no se hace responsable de la licitud, fiabilidad, utilidad, veracidad o exactitud de los contenidos que los usuarios transmitan, difundan o pongan a disposición de terceros a través del sitio web.
            </p>

            <h3 className="text-xl font-semibold text-[#2C2C2C] mb-3 mt-6">5.3. Enlaces Externos</h3>
            <p className="text-gray-700 mb-4">
              El sitio web puede contener enlaces a otros sitios web de terceros. 4 STANCIAS no asume ninguna responsabilidad por el contenido, información o servicios que pudieran aparecer en dichos sitios, que tendrán exclusivamente carácter informativo y que en ningún caso implican relación alguna entre 4 STANCIAS y las personas o entidades titulares de tales contenidos o titulares de los sitios donde se encuentren.
            </p>

            <h3 className="text-xl font-semibold text-[#2C2C2C] mb-3 mt-6">5.4. Virus y Seguridad</h3>
            <p className="text-gray-700">
              4 STANCIAS no se hace responsable de los daños y perjuicios de toda naturaleza que pudieran derivarse de la presencia de virus o de la presencia de otros elementos lesivos en los contenidos que puedan producir alteraciones en el sistema informático, documentos electrónicos o ficheros de los usuarios.
            </p>
          </section>

          {/* Legislación Aplicable */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#2C2C2C] mb-6 flex items-center gap-3">
              <i className="ri-scales-3-line text-[#D4735E]"></i>
              6. Legislación Aplicable y Jurisdicción
            </h2>
            <p className="text-gray-700 mb-4">
              Las presentes condiciones generales se rigen por la legislación española vigente.
            </p>
            <p className="text-gray-700">
              Para la resolución de cualquier controversia o conflicto que pueda surgir con motivo de la validez, interpretación o cumplimiento del presente Aviso Legal, las partes se someten expresamente a los Juzgados y Tribunales de <strong>Murcia, España</strong>, con renuncia expresa a cualquier otro fuero que pudiera corresponderles.
            </p>
          </section>

          {/* Modificaciones */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#2C2C2C] mb-6 flex items-center gap-3">
              <i className="ri-refresh-line text-[#D4735E]"></i>
              7. Modificaciones del Aviso Legal
            </h2>
            <p className="text-gray-700">
              4 STANCIAS se reserva el derecho de efectuar sin previo aviso las modificaciones que considere oportunas en su sitio web, pudiendo cambiar, suprimir o añadir tanto los contenidos y servicios que se presten a través de la misma como la forma en la que éstos aparezcan presentados o localizados.
            </p>
          </section>

          {/* Contacto */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#2C2C2C] mb-6 flex items-center gap-3">
              <i className="ri-mail-line text-[#D4735E]"></i>
              8. Contacto
            </h2>
            <p className="text-gray-700 mb-4">
              Para cualquier consulta o aclaración sobre este Aviso Legal, puede contactar con nosotros a través de:
            </p>
            <div className="bg-[#D4735E]/10 rounded-xl p-6 border border-[#D4735E]/20">
              <div className="flex items-start gap-3 mb-3">
                <i className="ri-mail-line text-[#D4735E] text-xl mt-1"></i>
                <div>
                  <p className="font-semibold text-[#2C2C2C] mb-1">Correo electrónico</p>
                  <a href="mailto:contact@4stancias.com" className="text-[#D4735E] hover:underline">
                    contact@4stancias.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <i className="ri-phone-line text-[#D4735E] text-xl mt-1"></i>
                <div>
                  <p className="font-semibold text-[#2C2C2C] mb-1">Teléfono</p>
                  <a href="tel:+34609363810" className="text-[#D4735E] hover:underline">
                    +34 609 363 810
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}