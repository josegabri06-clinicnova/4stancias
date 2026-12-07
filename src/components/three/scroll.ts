import { useEffect, useRef, useState, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/** Progreso 0→1 del scroll sobre un elemento, guardado en una ref (sin re-render). */
export function useScrollProgress(
  target: RefObject<HTMLElement | null>,
  start = 'top top',
  end = 'bottom bottom',
  onUpdate?: (p: number) => void,
) {
  const progress = useRef(0);
  const cb = useRef(onUpdate);
  cb.current = onUpdate;

  useEffect(() => {
    if (!target.current) return;
    const st = ScrollTrigger.create({
      trigger: target.current,
      start,
      end,
      onUpdate: (self) => {
        progress.current = self.progress;
        cb.current?.(self.progress);
      },
      onRefresh: (self) => {
        progress.current = self.progress;
        cb.current?.(self.progress);
      },
    });
    return () => st.kill();
  }, [target, start, end]);

  return progress;
}

/** true cuando el elemento está cerca del viewport (para montar/desmontar el WebGL). */
export function useNearViewport(target: RefObject<HTMLElement | null>, margin = '300px') {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = target.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [target, margin]);
  return near;
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fn = () => setReduced(mq.matches);
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, []);
  return reduced;
}

/** ¿Soporta WebGL el navegador? */
export function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

// --- utilidades de interpolación
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** progreso local de p dentro de la ventana [a, b] */
export const range = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
export const easeOutBack = (x: number) => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
export const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
export const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
