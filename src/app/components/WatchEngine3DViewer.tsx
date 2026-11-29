'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface WatchEngine3DViewerProps {
  model?: string;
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

export default function WatchEngine3DViewer({ model = '/models/Black-metal-watch.glb' }: WatchEngine3DViewerProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, 5], fov: 35 }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <Suspense fallback={null}>
        <hemisphereLight args={['#c8a84b', '#1a1a1a', 0.6]} />
        <spotLight
          position={[5, 8, 5]}
          angle={0.3}
          penumbra={0.8}
          intensity={2.5}
          castShadow
          shadow-mapSize={[1024, 1024]}
          color="#ffe8a0"
        />
        <pointLight position={[-4, 2, -3]} intensity={0.8} color="#ecc246" />
        <Environment preset="city" />
        <WatchModel model={model} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Suspense>
    </Canvas>
  );
}
