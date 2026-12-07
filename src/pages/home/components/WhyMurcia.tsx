import SectionModel from '@/components/three/SectionModel';

export default function WhyMurcia() {
  const features = [
    {
      icon: 'ri-sun-line',
      title: 'Clima perfecto',
      description: '300 días de sol y temperaturas suaves todo el año'
    },
    {
      icon: 'ri-wallet-line',
      title: 'Coste de vida moderado',
      description: 'Una de las ciudades más asequibles de España para vivir.'
    },
    {
      icon: 'ri-restaurant-line',
      title: 'Gastronomía única',
      description: 'Huerta de Europa con productos frescos y cocina mediterránea'
    },
    {
      icon: 'ri-map-pin-line',
      title: 'Ubicación estratégica',
      description: 'A 30 minutos de la playa y cerca de ciudades principales'
    },
    {
      icon: 'ri-heart-line',
      title: 'Calidad de vida',
      description: 'Ciudad tranquila, segura y con excelentes servicios'
    }
  ];

  return (
    <section className="relative overflow-hidden py-16 md:py-32 px-4 md:px-6 bg-white">
      {/* Sol 3D de Murcia (Blender) */}
      <SectionModel url="/models/sun.glb" className="absolute -top-6 right-0 md:right-10 w-40 h-40 md:w-72 md:h-72 z-0" scale={1.1} turns={0.75} spinAxis="z" />
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-6xl font-serif text-gray-800 mb-4 md:mb-6">¿Por qué Murcia?</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre por qué Murcia es el destino perfecto para tu estancia
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-[#F5E6D3] to-[#E8D4BE] rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-default"
            >
              <div className="w-14 h-14 bg-[#D4735E] rounded-full flex items-center justify-center mb-4">
                <i className={`${feature.icon} text-white text-2xl`}></i>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="mt-16 md:mt-20 text-center">
          <p className="text-xl md:text-2xl font-serif text-gray-700 italic max-w-4xl mx-auto">
            "Murcia combina lo mejor de la vida mediterránea: buen clima, excelente gastronomía, bajo coste de vida y una calidad de vida excepcional"
          </p>
        </div>
      </div>
    </section>
  );
}
