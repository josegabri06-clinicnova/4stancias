import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useScrollProgress, useNearViewport, usePrefersReducedMotion, hasWebGL } from './scroll';

const SectionModelCanvas = lazy(() => import('@/pages/home/components/three/SectionModelCanvas'));

interface Props {
  url: string;
  className?: string;
  scale?: number;
  turns?: number;
  tilt?: [number, number, number];
  spinAxis?: 'y' | 'z';
}

/**
 * Modelo 3D decorativo que aparece, gira y desaparece mientras su sección
 * cruza la pantalla. Se coloca con `className` (absolute) dentro de una sección relative.
 */
export default function SectionModel({ className = '', ...rest }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const near = useNearViewport(box, '200px');
  const reduced = usePrefersReducedMotion();
  const [webgl, setWebgl] = useState(false);
  useEffect(() => setWebgl(hasWebGL()), []);
  const progress = useScrollProgress(box, 'top bottom', 'bottom top');
  useEffect(() => {
    if (reduced) progress.current = 0.5;
  }, [reduced, progress]);

  return (
    <div ref={box} aria-hidden="true" className={`pointer-events-none ${className}`}>
      {near && webgl && (
        <Suspense fallback={null}>
          <SectionModelCanvas progress={progress} {...rest} />
        </Suspense>
      )}
    </div>
  );
}
