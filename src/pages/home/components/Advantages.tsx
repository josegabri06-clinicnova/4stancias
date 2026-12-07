import SectionModel from '@/components/three/SectionModel';

export default function Advantages() {
  const advantages = [
    {
      icon: 'ri-time-line',
      title: 'FLEXIBILIDAD',
      description: 'Duración flexible que va desde semanas hasta varios meses sin tener que firmar contratos extensos ni pagar elevadas cifras.'
    },
    {
      icon: 'ri-service-line',
      title: 'SERVICIOS',
      description: 'Incluye servicios de mantenimiento, internet, suministros y seguridad. Son viviendas amuebladas y equipadas con todo lo necesario para entrar a vivir.'
    },
    {
      icon: 'ri-money-euro-circle-line',
      title: 'AHORRO Y CONTROL DE GASTOS',
      description: 'Es una opción más económica que el alquiler tradicional o la estancia en un hotel. Además al incluir todos los gastos en la misma factura el control del presupuesto es total y sin imprevistos.'
    },
    {
      icon: 'ri-team-line',
      title: 'AMBIENTE COMUNITARIO',
      description: 'En algunos tipos de alojamientos se entra a formar parte de una comunidad de personas con intereses similares lo que enriquece la experiencia y ayuda a crear lazos entre los inquilinos.'
    }
  ];

  return (
    <section className="relative overflow-hidden py-16 md:py-32 px-4 md:px-6 bg-white">
      {/* Logo 4 en 3D (Blender) */}
      <SectionModel url="/models/logo4.glb" className="absolute top-6 left-0 md:left-12 w-32 h-32 md:w-60 md:h-60 z-0" scale={1.1} turns={0.5} tilt={[0.15, -Math.PI / 2, 0.1]} />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-gray-800 mb-4">Qué ventajas tiene</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {advantages.map((advantage, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-6 md:p-10 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 bg-[#F5E6D3] rounded-full flex items-center justify-center mb-4 md:mb-6">
                <i className={`${advantage.icon} text-2xl md:text-3xl text-[#D4735E]`}></i>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 md:mb-4">{advantage.title}</h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">{advantage.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
