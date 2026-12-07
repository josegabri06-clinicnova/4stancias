import { Suspense, lazy, useRef, useState, useEffect } from 'react';
import { useScrollProgress, useNearViewport, usePrefersReducedMotion, hasWebGL } from '@/components/three/scroll';

const Canvas3D = lazy(() => import('./three/LoftCanvas'));

const STEPS = [
  {
    at: 0,
    kicker: '01 · El espacio',
    title: 'Todo empieza con un espacio',
    text: 'Lofts luminosos de unos 40 m² en Murcia, pensados para que te sientas en casa desde el primer día.',
    icon: 'ri-layout-4-line',
  },
  {
    at: 0.19,
    kicker: '02 · Equipado',
    title: 'Totalmente amueblado',
    text: 'Cocina equipada, cama de matrimonio, sofá y menaje. No tienes que comprar nada.',
    icon: 'ri-sofa-line',
  },
  {
    at: 0.41,
    kicker: '03 · Trabaja y descansa',
    title: 'Wifi, luz y agua incluidos',
    text: 'Un rincón de trabajo con wifi de alta velocidad y todos los suministros en una sola cuota.',
    icon: 'ri-wifi-line',
  },
  {
    at: 0.58,
    kicker: '04 · Pet friendly',
    title: 'Tu mascota también es bienvenida',
    text: 'Avísanos con antelación del tipo y tamaño de tu mascota y le preparamos su rincón.',
    icon: 'ri-heart-3-line',
  },
  {
    at: 0.74,
    kicker: '05 · Entra a vivir',
    title: 'Solo trae tu maleta',
    text: 'Contratos flexibles de 1 a 11 meses, sin papeleo interminable ni gastos sorpresa.',
    icon: 'ri-suitcase-3-line',
  },
];

export default function LoftStory() {
  const section = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const reduced = usePrefersReducedMotion();
  const near = useNearViewport(section, '600px');
  const [webgl, setWebgl] = useState(true);
  useEffect(() => setWebgl(hasWebGL()), []);

  const progress = useScrollProgress(section, 'top top', 'bottom bottom', (p) => {
    let i = 0;
    STEPS.forEach((s, k) => { if (p >= s.at) i = k; });
    setStep((prev) => (prev === i ? prev : i));
    if (bar.current) bar.current.style.transform = `scaleY(${p})`;
  });

  useEffect(() => {
    if (reduced) progress.current = 0.88; // sin animación: loft montado
  }, [reduced, progress]);

  const goToAlojamientos = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('alojamientos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={section}
      id="tu-loft"
      data-no-reveal
      aria-label="Descubre cómo es vivir en un loft de 4 STANCIAS"
      className={`relative ${reduced ? 'h-screen' : 'h-[520vh]'} bg-gradient-to-b from-white via-[#FBF4EC] to-[#F5E6D3]`}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* fondo decorativo */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-[#D4735E]/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-[#7F9C76]/10 blur-3xl" />
          <span className="absolute right-[-4vw] bottom-[-6vw] font-serif text-[34vw] leading-none text-[#D4735E]/[0.05] select-none">
            4
          </span>
        </div>

        {/* lienzo 3D */}
        <div className="absolute inset-0 md:left-[30%]">
          {near && webgl && (
            <Suspense fallback={<LoaderDots />}>
              <Canvas3D progress={progress} />
            </Suspense>
          )}
          {!webgl && (
            <img src="/models/loft-preview.jpg" alt="Loft de 4 STANCIAS" className="w-full h-full object-contain" />
          )}
        </div>

        {/* textos */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-5 md:px-8 flex flex-col justify-end md:justify-center pb-10 md:pb-0 pointer-events-none">
          <p className="hidden md:block text-xs tracking-[0.35em] text-[#D4735E] font-semibold mb-6">
            TU PRÓXIMO HOGAR, PIEZA A PIEZA
          </p>
          <div className="relative w-full md:w-[38%] min-h-[220px] md:min-h-[300px]">
            {STEPS.map((s, i) => (
              <div
                key={s.title}
                className={`absolute inset-x-0 bottom-0 md:top-0 md:bottom-auto transition-all duration-700 ease-out ${
                  i === step ? 'opacity-100 translate-y-0' : i < step ? 'opacity-0 -translate-y-10' : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="bg-white/80 md:bg-transparent backdrop-blur md:backdrop-blur-0 rounded-2xl p-5 md:p-0 shadow-lg md:shadow-none">
                  <div className="flex items-center gap-3 mb-3 md:mb-5">
                    <span className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#D4735E] text-white flex items-center justify-center shadow-lg shadow-[#D4735E]/30">
                      <i className={`${s.icon} text-lg md:text-xl`} />
                    </span>
                    <span className="text-xs md:text-sm font-semibold tracking-widest text-[#B85E48] uppercase">{s.kicker}</span>
                  </div>
                  <h2 className="text-3xl md:text-6xl font-serif text-gray-900 leading-[1.05] mb-3 md:mb-5">{s.title}</h2>
                  <p className="text-base md:text-xl text-gray-600 leading-relaxed max-w-md">{s.text}</p>
                  {i === STEPS.length - 1 && (
                    <a
                      href="#alojamientos"
                      onClick={goToAlojamientos}
                      className="pointer-events-auto inline-flex items-center gap-2 mt-5 md:mt-8 px-6 md:px-8 py-3 md:py-4 bg-[#D4735E] text-white rounded-full font-medium hover:bg-[#C26550] transition-all hover:shadow-2xl hover:-translate-y-0.5"
                    >
                      Ver alojamientos <i className="ri-arrow-right-line" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* barra de progreso + pasos */}
        {!reduced && (
          <div className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 z-10 items-center gap-4">
            <div className="flex flex-col gap-5">
              {STEPS.map((s, i) => (
                <span
                  key={s.at}
                  className={`block w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                    i <= step ? 'bg-[#D4735E] scale-125' : 'bg-[#D4735E]/25'
                  }`}
                />
              ))}
            </div>
            <div className="relative w-[3px] h-56 rounded-full bg-[#D4735E]/15 overflow-hidden">
              <div ref={bar} className="absolute inset-0 origin-top bg-[#D4735E]" style={{ transform: 'scaleY(0)' }} />
            </div>
          </div>
        )}

        {/* pista de scroll */}
        <div
          className={`absolute left-1/2 -translate-x-1/2 bottom-6 z-10 hidden md:flex flex-col items-center gap-2 text-[#B85E48] transition-opacity duration-500 ${
            step === 0 && !reduced ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="text-xs tracking-[0.3em]">DESLIZA</span>
          <i className="ri-arrow-down-line text-xl animate-bounce" />
        </div>
      </div>
    </section>
  );
}

function LoaderDots() {
  return (
    <div className="w-full h-full flex items-center justify-center gap-2">
      {[0, 1, 2].map((i) => (
        <span key={i} className="w-3 h-3 rounded-full bg-[#D4735E] animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
      ))}
    </div>
  );
}
