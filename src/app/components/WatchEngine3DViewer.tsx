'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Preload both GLB models so they are cached before the user clicks.
// This makes useGLTF() return from cache instantly on click.
useGLTF.preload('/models/Black-metal-watch.glb');
useGLTF.preload('/models/Gold-watch3D.glb');

interface WatchEngine3DViewerProps {
  model?: string;
  lighting?: 'default' | 'bright';
}

function WatchModel({ model }: { model: string }) {
  const { scene } = useGLTF(model);
  const ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.5;
  });

  return (
    <group position={[0, -1, 0]}>
      <primitive ref={ref} object={scene} scale={1.8} />
    </group>
  );
}

function Loader() {
  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#0e0e0e]/90 backdrop-blur-sm">
      <div className="w-10 h-10 border-4 border-[#353534] border-t-[#ECC246] rounded-full animate-spin"></div>
      <div className="mt-2 text-[#e5e2e1] font-inter text-xs uppercase tracking-[1.2px]">Loading model</div>
    </div>
  );
}

export default function WatchEngine3DViewer({ model = '/models/Black-metal-watch.glb', lighting = 'default' }: WatchEngine3DViewerProps) {
  const isBright = lighting === 'bright';

  return (
    <Suspense fallback={<Loader />}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5], fov: 35 }}
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <hemisphereLight
          args={['#c8a84b', '#1a1a1a', isBright ? 2.2 : 0.6]}
        />
        <spotLight
          position={[5, 8, 5]}
          angle={0.3}
          penumbra={0.8}
          intensity={isBright ? 12.0 : 2.5}
          castShadow
          shadow-mapSize={[1024, 1024]}
          color="#ffe8a0"
        />
        <pointLight
          position={[-4, 2, -3]}
          intensity={isBright ? 4.0 : 0.8}
          color="#ecc246"
        />
        <pointLight
          position={[4, -2, 4]}
          intensity={isBright ? 3.0 : 0}
          color="#ffffff"
        />
        <Environment preset="city" />
        <WatchModel model={model} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </Suspense>
  );
}
