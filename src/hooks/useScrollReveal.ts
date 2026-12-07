import { useEffect, type RefObject } from 'react';
import { gsap, ScrollTrigger } from '@/components/three/scroll';

/**
 * Animaciones de entrada al hacer scroll para las secciones "clásicas" de la home:
 * títulos que suben, tarjetas en cascada, imágenes con zoom suave y parallax.
 * Usa clearProps para no dejar transforms (los modales con position:fixed siguen funcionando).
 */
export function useScrollReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>('section:not([data-no-reveal])', el);

      sections.forEach((section) => {
        // títulos y párrafos de cabecera
        const heads = section.querySelectorAll('h2, h2 + p');
        if (heads.length) {
          gsap.from(heads, {
            y: 60,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.12,
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: section, start: 'top 78%', once: true },
          });
        }

        // tarjetas de las rejillas en cascada, con ligera rotación 3D
        section.querySelectorAll<HTMLElement>('.grid').forEach((grid) => {
          const items = Array.from(grid.children) as HTMLElement[];
          if (!items.length) return;
          gsap.from(items, {
            y: 80,
            opacity: 0,
            rotateX: -12,
            transformPerspective: 900,
            transformOrigin: '50% 100%',
            duration: 1.1,
            ease: 'power3.out',
            stagger: 0.1,
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: grid, start: 'top 85%', once: true },
          });
        });

        // citas en cursiva
        section.querySelectorAll<HTMLElement>('p.italic').forEach((q) => {
          gsap.from(q, {
            opacity: 0,
            letterSpacing: '0.08em',
            filter: 'blur(6px)',
            duration: 1.4,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: { trigger: q, start: 'top 85%', once: true },
          });
        });

        // imágenes grandes: parallax suave mientras se hace scroll
        section.querySelectorAll<HTMLImageElement>('img[data-parallax]').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -8, scale: 1.15 },
            {
              yPercent: 8,
              scale: 1.15,
              ease: 'none',
              scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        });
      });
    }, el);

    // recalcular cuando carguen imágenes / fuentes
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const t = window.setTimeout(refresh, 1200);

    return () => {
      window.removeEventListener('load', refresh);
      window.clearTimeout(t);
      ctx.revert();
    };
  }, [root]);
}
