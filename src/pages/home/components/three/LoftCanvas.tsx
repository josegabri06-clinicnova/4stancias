import { Suspense, type MutableRefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import LoftScene from './LoftScene';

export default function LoftCanvas({ progress }: { progress: MutableRefObject<number> }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [8.5, 6.8, 10], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ camera }) => camera.lookAt(0, 0.1, 0)}
    >
      <Suspense fallback={null}>
        <LoftScene progress={progress} />
      </Suspense>
    </Canvas>
  );
}
