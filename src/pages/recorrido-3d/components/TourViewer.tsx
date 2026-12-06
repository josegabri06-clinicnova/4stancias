import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { Hotspot, Scene, Tour } from '../tours';

const BASE_ZOOM = 1.1; // margen para poder "mirar alrededor" arrastrando
const WALK_ZOOM = 2.4; // cuánto se acerca la cámara a la puerta al pinchar
const WALK_MS = 950;
const ARRIVE_MS = 850;

type Size = { w: number; h: number };
type Pan = { x: number; y: number };
type Walk = { from: string; to: string; spot: Hotspot; phase: 'start' | 'go' };

function layout(scene: Scene, box: Size) {
  const s = Math.max(box.w / scene.w, box.h / scene.h) * BASE_ZOOM;
  const sw = scene.w * s;
  const sh = scene.h * s;
  return { sw, sh, maxX: Math.max(0, (sw - box.w) / 2), maxY: Math.max(0, (sh - box.h) / 2) };
}

const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));

export default function TourViewer({ tour }: { tour: Tour }) {
  const byId = useMemo(() => Object.fromEntries(tour.scenes.map((s) => [s.id, s])), [tour]);
  const [current, setCurrent] = useState(tour.start);
  const [walk, setWalk] = useState<Walk | null>(null);
  const [arriving, setArriving] = useState<'off' | 'mount' | 'on'>('off');
  const [pan, setPan] = useState<Pan>({ x: 0, y: 0 });
  const [box, setBox] = useState<Size>({ w: 0, h: 0 });
  const [hint, setHint] = useState(true);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const frame = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; px: number; py: number; moved: boolean } | null>(null);
  const timers = useRef<number[]>([]);

  // Reiniciar al cambiar de casa
  useEffect(() => {
    setCurrent(tour.start);
    setWalk(null);
    setPan({ x: 0, y: 0 });
  }, [tour]);

  // Tamaño real del visor
  useLayoutEffect(() => {
    const el = frame.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBox({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Precarga de todas las fotos
  useEffect(() => {
    tour.scenes.forEach((s) => {
      const i = new Image();
      i.onload = () => setLoaded((l) => ({ ...l, [s.id]: true }));
      i.src = s.img;
    });
  }, [tour]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const go = useCallback(
    (spot: Hotspot) => {
      if (walk || !byId[spot.to]) return;
      setHint(false);
      setWalk({ from: current, to: spot.to, spot, phase: 'start' });
      // doble frame para que el navegador pinte el estado inicial antes de animar
      requestAnimationFrame(() =>
        requestAnimationFrame(() => setWalk((w) => (w ? { ...w, phase: 'go' } : w))),
      );
      timers.current.push(
        window.setTimeout(() => {
          setArriving('mount');
          requestAnimationFrame(() => requestAnimationFrame(() => setArriving('on')));
        }, WALK_MS * 0.55),
        window.setTimeout(() => {
          setCurrent(spot.to);
          setWalk(null);
          setArriving('off');
          setPan({ x: 0, y: 0 });
        }, WALK_MS * 0.55 + ARRIVE_MS + 60),
      );
    },
    [walk, current, byId],
  );

  const jump = (id: string) => {
    if (walk || id === current) return;
    go({ x: 0.5, y: 0.5, to: id, label: byId[id].title });
  };

  // Arrastrar para mirar alrededor
  const onDown = (e: React.PointerEvent) => {
    if (walk) return;
    drag.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) > 6) {
      d.moved = true;
      setHint(false);
      (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    }
    if (d.moved) {
      const L = layout(byId[current], box);
      setPan({ x: clamp(d.px + dx, L.maxX), y: clamp(d.py + dy, L.maxY) });
    }
  };
  const onUp = () => {
    window.setTimeout(() => (drag.current = null), 0);
  };

  // Teclado: flechas para mirar, números para los puntos
  const onKey = (e: React.KeyboardEvent) => {
    const L = layout(byId[current], box);
    const step = 60;
    if (e.key === 'ArrowLeft') setPan((p) => ({ ...p, x: clamp(p.x + step, L.maxX) }));
    else if (e.key === 'ArrowRight') setPan((p) => ({ ...p, x: clamp(p.x - step, L.maxX) }));
    else return;
    e.preventDefault();
  };

  const fullscreen = () => {
    const el = frame.current?.parentElement;
    if (!el) return;
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else el.requestFullscreen?.()?.catch(() => {});
    } catch {
      /* no disponible en este navegador */
    }
  };

  const renderLayer = (sceneId: string, role: 'current' | 'leaving' | 'arriving') => {
    const scene = byId[sceneId];
    if (!scene || !box.w) return null;
    const L = layout(scene, box);
    const p = role === 'arriving' ? { x: 0, y: 0 } : pan;
    const left = (box.w - L.sw) / 2 + clamp(p.x, L.maxX);
    const top = (box.h - L.sh) / 2 + clamp(p.y, L.maxY);

    let transform = 'none';
    let opacity = 1;
    let transition = 'none';
    let origin = '50% 50%';
    if (role === 'leaving' && walk) {
      const hx = left + walk.spot.x * L.sw;
      const hy = top + walk.spot.y * L.sh;
      origin = `${walk.spot.x * 100}% ${walk.spot.y * 100}%`;
      if (walk.phase === 'go') {
        transform = `translate(${box.w / 2 - hx}px, ${box.h / 2 - hy}px) scale(${WALK_ZOOM})`;
        opacity = 0.15;
        transition = `transform ${WALK_MS}ms cubic-bezier(.55,0,.8,.2), opacity ${WALK_MS * 0.45}ms ease-in ${WALK_MS * 0.5}ms`;
      }
    }
    if (role === 'arriving') {
      const on = arriving === 'on';
      transform = on ? 'scale(1)' : 'scale(1.22)';
      opacity = on ? 1 : 0;
      transition = `transform ${ARRIVE_MS}ms cubic-bezier(.15,.6,.3,1), opacity ${ARRIVE_MS * 0.6}ms ease-out`;
    }

    return (
      <div
        key={`${role}-${sceneId}`}
        className="absolute"
        style={{ left, top, width: L.sw, height: L.sh, transform, transformOrigin: origin, opacity, transition, zIndex: role === 'arriving' ? 2 : 1 }}
      >
        <div className="relative w-full h-full tour-breathe">
          <img src={scene.img} alt={scene.title} draggable={false} className="w-full h-full object-cover select-none pointer-events-none" />
          {role === 'current' &&
            scene.hotspots.map((h, i) => {
              const sx = left + h.x * L.sw;
              if (sx < 56 || sx > box.w - 56) return null;
              return (
              <button
                key={i}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (!drag.current?.moved) go(h);
                }}
                className="tour-spot group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer focus:outline-none"
                style={{ left: `${h.x * 100}%`, top: `${h.y * 100}%` }}
                aria-label={h.label}
              >
                <span className="relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/25 backdrop-blur-sm border-2 border-white shadow-lg group-hover:bg-[#D4735E] group-focus-visible:bg-[#D4735E] transition-colors">
                  <span className="tour-ping absolute inset-0 rounded-full border-2 border-white" />
                  <i className={`${h.kind === 'look' ? 'ri-zoom-in-line' : 'ri-door-open-line'} text-xl md:text-2xl text-white`} />
                </span>
                <span className="mt-2 px-3 py-1 rounded-full bg-black/65 text-white text-xs md:text-sm font-medium whitespace-nowrap">
                  {h.label}
                </span>
              </button>
              );
            })}
        </div>
      </div>
    );
  };

  const shown = walk ? walk.to : current;
  const ready = loaded[current];

  return (
    <div className="relative w-full h-full bg-black rounded-2xl overflow-hidden select-none">
      <style>{`
        @keyframes tourPing{0%{transform:scale(1);opacity:.9}100%{transform:scale(1.9);opacity:0}}
        @keyframes tourBreathe{0%{transform:scale(1)}100%{transform:scale(1.025)}}
        .tour-ping{animation:tourPing 1.8s ease-out infinite}
        .tour-breathe{animation:tourBreathe 14s ease-in-out infinite alternate}
        @media (prefers-reduced-motion:reduce){.tour-ping,.tour-breathe{animation:none}}
      `}</style>

      <div
        ref={frame}
        className={`absolute inset-0 isolate touch-none ${walk ? 'cursor-wait' : 'cursor-grab active:cursor-grabbing'}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onKey}
        tabIndex={0}
        aria-label={`Recorrido por ${tour.name}. Estás en: ${byId[shown]?.title}`}
      >
        {walk ? (
          <>
            {renderLayer(walk.from, 'leaving')}
            {arriving !== 'off' && renderLayer(walk.to, 'arriving')}
          </>
        ) : (
          renderLayer(current, 'current')
        )}
        {!ready && !walk && (
          <div className="absolute inset-0 flex items-center justify-center text-white/80 text-sm">Cargando…</div>
        )}
      </div>

      {/* Cabecera */}
      <div className="pointer-events-none absolute top-0 inset-x-0 p-3 md:p-5 flex items-start justify-between gap-3 bg-gradient-to-b from-black/55 to-transparent">
        <div className="text-white">
          <p className="text-xs md:text-sm opacity-80">{tour.name} · {tour.area}</p>
          <p className="text-lg md:text-2xl font-semibold leading-tight">{byId[shown]?.title}</p>
        </div>
        <button
          type="button"
          onClick={fullscreen}
          className="pointer-events-auto w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer"
          aria-label="Pantalla completa"
        >
          <i className="ri-fullscreen-line text-xl" />
        </button>
      </div>

      {/* Puertas fuera de la vista (sobre todo en móvil): flechas en el borde */}
      {!walk && box.w > 0 && byId[current] && (() => {
        const sc = byId[current];
        const L = layout(sc, box);
        const off = (box.w - L.sw) / 2 + clamp(pan.x, L.maxX);
        const out = sc.hotspots
          .map((h) => ({ h, sx: off + h.x * L.sw }))
          .filter((o) => o.sx < 56 || o.sx > box.w - 56);
        return ['left', 'right'].map((side) => {
          const list = out.filter((o) => (side === 'left' ? o.sx < 56 : o.sx > box.w - 56));
          if (!list.length) return null;
          return (
            <div key={side} className={`absolute top-1/2 -translate-y-1/2 ${side === 'left' ? 'left-2' : 'right-2'} flex flex-col gap-2`}>
              {list.map(({ h }) => (
                <button
                  key={h.label}
                  type="button"
                  onClick={() => setPan((p) => ({ ...p, x: clamp(L.sw * (0.5 - h.x), L.maxX) }))}
                  className="flex items-center gap-1 px-3 py-2 rounded-full bg-black/60 text-white text-xs font-medium cursor-pointer hover:bg-[#D4735E]"
                >
                  {side === 'left' && <i className="ri-arrow-left-s-line text-base" />}
                  <span className="whitespace-nowrap">{h.label}</span>
                  {side === 'right' && <i className="ri-arrow-right-s-line text-base" />}
                </button>
              ))}
            </div>
          );
        });
      })()}

      {hint && (
        <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-16 md:top-20 px-4 py-2 rounded-full bg-black/60 text-white text-xs md:text-sm text-center">
          Pincha en las puertas para avanzar · arrastra para mirar
        </div>
      )}

      {/* Estancias */}
      <div className="absolute bottom-0 inset-x-0 p-3 md:p-4 bg-gradient-to-t from-black/60 to-transparent">
        <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {tour.scenes.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => jump(s.id)}
              className={`flex-none flex items-center gap-2 pl-1 pr-3 py-1 rounded-full text-xs md:text-sm cursor-pointer transition-colors ${
                s.id === shown ? 'bg-[#D4735E] text-white' : 'bg-white/15 text-white hover:bg-white/30'
              }`}
            >
              <img src={s.img} alt="" className="w-8 h-8 rounded-full object-cover" />
              <span className="whitespace-nowrap">{s.title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
