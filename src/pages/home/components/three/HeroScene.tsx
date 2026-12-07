import { Suspense, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Float, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { easeInOutCubic } from '@/components/three/scroll';

const MODELS = ['/models/logo4.glb', '/models/key.glb', '/models/suitcase.glb', '/models/sun.glb'] as const;

interface ItemProps {
  url: string;
  /** posición en fracción del viewport (-0.5..0.5) */
  at: [number, number];
  z: number;
  scale: number;
  rot: [number, number, number];
  /** dirección en la que sale volando al hacer scroll */
  away: [number, number, number];
  spin: number;
  progress: MutableRefObject<number>;
  delay: number;
}

function Item({ url, at, z, scale, rot, away, spin, progress, delay }: ItemProps) {
  const { scene } = useGLTF(url);
  const model = useMemo(() => scene.clone(true), [scene]);
  const ref = useRef<THREE.Group>(null);
  const { viewport, pointer } = useThree();
  const intro = useRef(0);
  const sm = useRef(0);

  useFrame((_, dt) => {
    if (!ref.current) return;
    intro.current = Math.min(1, intro.current + dt * 0.9);
    const i = easeInOutCubic(THREE.MathUtils.clamp((intro.current - delay) / (1 - delay), 0, 1));
    sm.current = THREE.MathUtils.damp(sm.current, progress.current, 5, dt);
    const p = easeInOutCubic(sm.current);
    const vw = viewport.width, vh = viewport.height;
    ref.current.position.set(
      at[0] * vw + away[0] * p + pointer.x * 0.25,
      at[1] * vh + away[1] * p + pointer.y * 0.2 - (1 - i) * 2,
      z + away[2] * p,
    );
    ref.current.rotation.set(rot[0] + pointer.y * 0.25, rot[1] + p * spin + pointer.x * 0.4, rot[2]);
    const s = scale * Math.min(1, vw / 9) * i * (1 - p * 0.6);
    ref.current.scale.setScalar(Math.max(s, 0.0001));
  });

  return (
    <group ref={ref}>
      <Float speed={1.6} rotationIntensity={0.6} floatIntensity={0.8}>
        <primitive object={model} />
      </Float>
    </group>
  );
}

function Scene({ progress }: { progress: MutableRefObject<number> }) {
  const { viewport } = useThree();
  const narrow = viewport.width < 7;
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 5, 6]} intensity={2.2} />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={3} position={[0, 3, 6]} scale={[10, 4, 1]} color="#fff1e0" />
        <Lightformer form="circle" intensity={2} position={[-6, 2, 2]} scale={4} color="#ffd2b0" />
      </Environment>
      <Item url={MODELS[0]} at={narrow ? [-0.32, 0.3] : [-0.36, 0.22]} z={0} scale={1.1} rot={[0.15, 0.5, -0.1]} away={[-5, 3, 2]} spin={3} progress={progress} delay={0} />
      <Item url={MODELS[1]} at={narrow ? [0.28, 0.33] : [0.33, 0.25]} z={-0.5} scale={0.95} rot={[0.4, -0.6, 0.5]} away={[5, 4, 1]} spin={-4} progress={progress} delay={0.15} />
      <Item url={MODELS[2]} at={narrow ? [-0.33, -0.33] : [-0.34, -0.26]} z={-0.4} scale={0.95} rot={[0.1, 0.7, 0.12]} away={[-4, -4, 2]} spin={2.5} progress={progress} delay={0.3} />
      <Item url={MODELS[3]} at={narrow ? [0.33, -0.32] : [0.37, -0.24]} z={-1} scale={0.85} rot={[1.2, 0, 0.2]} away={[5, -3, 1]} spin={-2} progress={progress} delay={0.45} />
    </>
  );
}

export default function HeroCanvas({ progress }: { progress: MutableRefObject<number> }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 9], fov: 40 }}
      gl={{ alpha: true, antialias: true }}
      eventSource={document.body}
      eventPrefix="client"
    >
      <Suspense fallback={null}>
        <Scene progress={progress} />
      </Suspense>
    </Canvas>
  );
}

MODELS.forEach((m) => useGLTF.preload(m));
