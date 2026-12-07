import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF, ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { range, easeOutBack, easeOutCubic, easeInOutCubic } from '@/components/three/scroll';

const URL = '/models/loft.glb';

type Kind = 'grow' | 'drop' | 'slide' | 'pop';
/** Ventana de scroll [inicio, fin] en la que aparece cada pieza del loft. */
const TIMELINE: Record<string, { a: number; b: number; kind: Kind; order: number }> = {
  floor:     { a: 0.00, b: 0.10, kind: 'pop',   order: 0 },
  wall_back: { a: 0.06, b: 0.16, kind: 'grow',  order: 1 },
  wall_left: { a: 0.09, b: 0.19, kind: 'grow',  order: 2 },
  window:    { a: 0.14, b: 0.22, kind: 'grow',  order: 3 },
  kitchen:   { a: 0.20, b: 0.28, kind: 'drop',  order: 4 },
  stools:    { a: 0.24, b: 0.30, kind: 'drop',  order: 5 },
  bed:       { a: 0.27, b: 0.35, kind: 'drop',  order: 6 },
  rug:       { a: 0.30, b: 0.35, kind: 'pop',   order: 7 },
  sofa:      { a: 0.32, b: 0.40, kind: 'drop',  order: 8 },
  table:     { a: 0.35, b: 0.41, kind: 'drop',  order: 9 },
  desk:      { a: 0.42, b: 0.50, kind: 'drop',  order: 10 },
  lamp:      { a: 0.46, b: 0.53, kind: 'drop',  order: 11 },
  plant:     { a: 0.50, b: 0.57, kind: 'pop',   order: 12 },
  petbed:    { a: 0.60, b: 0.69, kind: 'pop',   order: 13 },
  suitcase:  { a: 0.76, b: 0.86, kind: 'slide', order: 14 },
};

interface Part {
  obj: THREE.Object3D;
  pos: THREE.Vector3;
  rot: THREE.Euler;
  cfg: (typeof TIMELINE)[string];
}

export default function LoftScene({ progress }: { progress: MutableRefObject<number> }) {
  const { scene } = useGLTF(URL);
  const root = useRef<THREE.Group>(null);
  const smooth = useRef(0);
  const { size } = useThree();
  const mobile = size.width < 768;
  const aspect = size.width / size.height;

  const model = useMemo(() => {
    const s = scene.clone(true);
    s.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.castShadow = true;
        m.receiveShadow = true;
        const mat = m.material as THREE.MeshStandardMaterial;
        if (mat && mat.transparent) {
          mat.depthWrite = false;
          mat.opacity = Math.min(mat.opacity, 0.35);
        }
      }
    });
    return s;
  }, [scene]);

  const parts = useMemo<Part[]>(() => {
    const list: Part[] = [];
    Object.entries(TIMELINE).forEach(([name, cfg]) => {
      const obj = model.getObjectByName(name);
      if (obj) list.push({ obj, pos: obj.position.clone(), rot: obj.rotation.clone(), cfg });
    });
    return list;
  }, [model]);

  useEffect(() => () => { smooth.current = 0; }, []);

  useFrame((state, dt) => {
    // suavizado del progreso para que el scrub sea sedoso
    smooth.current = THREE.MathUtils.damp(smooth.current, progress.current, 6, dt);
    const p = smooth.current;
    const t = state.clock.elapsedTime;

    for (const { obj, pos, rot, cfg } of parts) {
      const local = range(p, cfg.a, cfg.b);
      const vis = local > 0.001;
      obj.visible = vis;
      if (!vis) continue;

      // fase de salida: despiece suave en el último tramo
      const exit = range(p, 0.9, 1.0);
      const explode = easeInOutCubic(exit) * (0.4 + cfg.order * 0.09);

      switch (cfg.kind) {
        case 'pop': {
          const s = easeOutBack(local);
          obj.scale.setScalar(Math.max(s, 0.0001));
          obj.position.set(pos.x, pos.y + explode, pos.z);
          obj.rotation.set(rot.x, rot.y + (1 - easeOutCubic(local)) * Math.PI * 0.5, rot.z);
          break;
        }
        case 'grow': {
          const s = easeOutCubic(local);
          obj.scale.set(1, Math.max(s, 0.0001), 1);
          obj.position.set(pos.x, pos.y + explode * 0.6, pos.z);
          break;
        }
        case 'drop': {
          const e = easeOutBack(local);
          obj.scale.setScalar(0.6 + 0.4 * easeOutCubic(local));
          obj.position.set(pos.x, pos.y + (1 - e) * 5 + explode, pos.z);
          obj.rotation.set(rot.x + (1 - easeOutCubic(local)) * 0.6, rot.y + (1 - easeOutCubic(local)) * 1.2, rot.z);
          break;
        }
        case 'slide': {
          const e = easeOutCubic(local);
          // la maleta entra rodando desde fuera del loft
          obj.position.set(pos.x + (1 - e) * 6, pos.y + Math.abs(Math.sin(local * Math.PI * 3)) * (1 - e) * 0.4 + explode, pos.z + (1 - e) * 2);
          obj.rotation.set(rot.x, rot.y - (1 - e) * 0.8, rot.z + Math.sin(t * 8) * 0.04 * (1 - e));
          obj.scale.setScalar(1);
          break;
        }
      }
    }

    if (root.current) {
      // órbita guiada por el scroll + pequeño balanceo continuo
      const orbit = THREE.MathUtils.lerp(-0.85, 0.55, easeInOutCubic(range(p, 0, 0.88)));
      const exit = easeInOutCubic(range(p, 0.9, 1));
      root.current.rotation.y = orbit + Math.sin(t * 0.4) * 0.03 + exit * 0.9;
      const base = mobile ? THREE.MathUtils.clamp(aspect * 0.8, 0.34, 0.6) : 0.74;
      const zoom = base * (0.82 + 0.18 * easeOutCubic(range(p, 0, 0.2))) * (1 - exit * 0.25);
      root.current.scale.setScalar(zoom);
      root.current.position.y = -1.75 * zoom + exit * 0.8 + (mobile ? 1.5 : 0);
    }
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <hemisphereLight args={['#fff6ea', '#d9b89a', 0.6]} />
      <directionalLight
        position={[6, 10, 5]}
        intensity={1.9}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />
      <pointLight position={[-1.5, 1.6, -1]} intensity={4} distance={6} color="#ffcf8a" />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2} position={[0, 5, 5]} scale={[10, 5, 1]} color="#fff3e2" />
        <Lightformer form="rect" intensity={1} position={[-5, 2, 0]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} color="#f5e6d3" />
        <Lightformer form="circle" intensity={1.5} position={[5, 4, -3]} scale={3} color="#ffd9b0" />
      </Environment>
      <group ref={root}>
        <primitive object={model} />
      </group>
      <ContactShadows position={[0, mobile ? 0.85 : -1.55, 0]} opacity={0.35} scale={18} blur={2.6} far={4} color="#8a5a3b" />
    </>
  );
}

useGLTF.preload(URL);
