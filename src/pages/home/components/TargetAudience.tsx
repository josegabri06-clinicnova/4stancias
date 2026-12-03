export default function TargetAudience() {
  const profiles = [
    {
      image: 'https://readdy.ai/api/search-image?query=Happy%20international%20university%20students%20studying%20together%20with%20books%20and%20laptops%2C%20diverse%20group%20of%20young%20people%2C%20modern%20campus%20environment%2C%20bright%20natural%20light%2C%20educational%20atmosphere%2C%20professional%20photography&width=400&height=400&seq=students-profile-001&orientation=squarish',
      title: 'ESTUDIANTES',
      description: 'Estudiantes extranjeros, alumnos de másteres, doctorados y estudiantes Erasmus vinculados a la Universidad de Murcia y a la UCAM.'
    },
    {
      image: 'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/0df8bcc5adb538df48e8d5cf6d90eb6f.png',
      title: 'PROFESIONALES',
      description: 'Profesionales y ejecutivos relacionados con el tejido empresarial y sanitario de la región.'
    },
    {
      image: 'https://readdy.ai/api/search-image?query=Person%20planning%20temporary%20relocation%20with%20moving%20boxes%20and%20documents%2C%20life%20transition%20moment%2C%20organized%20planning%2C%20warm%20home%20environment%2C%20natural%20light%2C%20lifestyle%20photography&width=400&height=400&seq=temporary-profile-003&orientation=squarish',
      title: 'ESTANCIAS TEMPORALES',
      description: 'Personas que por circunstancias como traslado, intervención médica, reformas en su vivienda habitual… necesitan una solución habitacional provisional.'
    },
    {
      image: 'https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/052918e2e6471ac32a285f3f4f3faa88.png',
      title: 'NÓMADAS DIGITALES',
      description: 'Profesionales que han optado por trabajar en remoto y han elegido la región de Murcia para hacerlo.'
    }
  ];

  return (
    <section className="py-16 md:py-32 px-4 md:px-6 bg-gradient-to-b from-[#F5E6D3] to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-5xl font-serif text-gray-800 mb-4">
            ¿Quién demanda esta opción de alquiler en Murcia?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-8">
          {profiles.map((profile, index) => (
            <div 
              key={index}
              className="text-center group cursor-pointer"
            >
              <div className="mb-4 md:mb-6 overflow-hidden rounded-full w-40 h-40 md:w-48 md:h-48 mx-auto shadow-lg group-hover:shadow-2xl transition-all duration-300">
                <img 
                  src={profile.image}
                  alt={profile.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-[#D4735E] mb-2 md:mb-3">{profile.title}</h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">{profile.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
