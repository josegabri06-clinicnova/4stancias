import { Suspense, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Float, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { range, easeOutBack, easeInOutCubic } from '@/components/three/scroll';

export interface SectionModelProps {
  url: string;
  progress: MutableRefObject<number>;
  scale?: number;
  /** vueltas completas mientras la sección cruza la pantalla */
  turns?: number;
  tilt?: [number, number, number];
  /** eje de giro: 'y' (vuelta) o 'z' (rueda, p. ej. el sol) */
  spinAxis?: 'y' | 'z';
}

function Model({ url, progress, scale = 1, turns = 1, tilt = [0, 0, 0], spinAxis = 'y' }: SectionModelProps) {
  const { scene } = useGLTF(url);
  const model = useMemo(() => scene.clone(true), [scene]);
  const ref = useRef<THREE.Group>(null);
  const sm = useRef(0);

  useFrame((_, dt) => {
    if (!ref.current) return;
    sm.current = THREE.MathUtils.damp(sm.current, progress.current, 5, dt);
    const p = sm.current;
    // aparece (0–0.3), gira y flota, desaparece (0.78–1)
    const appear = easeOutBack(range(p, 0.08, 0.35));
    const vanish = easeInOutCubic(range(p, 0.78, 1));
    const s = scale * appear * (1 - vanish);
    ref.current.scale.setScalar(Math.max(s, 0.0001));
    const spin = p * Math.PI * 2 * turns;
    ref.current.rotation.set(
      tilt[0] + vanish * 1.2,
      tilt[1] + (spinAxis === 'y' ? spin : Math.sin(p * Math.PI) * 0.5),
      tilt[2] + (spinAxis === 'z' ? -spin : 0),
    );
    ref.current.position.set(0, (0.5 - p) * 1.6 + vanish * 1.5, 0);
  });

  return (
    <group ref={ref}>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
        <primitive object={model} />
      </Float>
    </group>
  );
}

export default function SectionModelCanvas(props: SectionModelProps) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 6], fov: 35 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 5]} intensity={2} />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={3} position={[0, 3, 6]} scale={[10, 4, 1]} color="#fff1e0" />
      </Environment>
      <Suspense fallback={null}>
        <Model {...props} />
      </Suspense>
    </Canvas>
  );
}
