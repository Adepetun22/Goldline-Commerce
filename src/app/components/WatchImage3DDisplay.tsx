'use client';

import { useState, Suspense } from 'react';
import Image from 'next/image';
import WatchEngine3DViewer from './WatchEngine3DViewer';

export default function WatchImage3DDisplay() {
  const [show3D, setShow3D] = useState(false);

  const handleClick = () => {
    if (!show3D) {
      setShow3D(true);
    }
  };

  return (
    <>
      {/* Fallback image — hidden while 3D is active */}
      {!show3D && (
        <Image
          src="/images/full-gold-watch0.png"
          alt="Full gold watch"
          fill
          className="object-contain"
          loading="lazy"
          sizes="(max-width: 1023px) 100vw, 50vw"
        />
      )}

      {/* 3D viewer shown after click — sits above everything */}
      {show3D && (
        <div className="absolute inset-0 z-[5]" style={{ width: '100%', height: '100%' }}>
          <Suspense fallback={null}>
            <WatchEngine3DViewer model="/models/Gold-watch3D.glb" />
          </Suspense>
        </div>
      )}

      {/* Click target — hidden once 3D is active */}
      {!show3D && (
        <div
          className="absolute inset-0 z-10 cursor-pointer"
          onClick={handleClick}
        />
      )}
    </>
  );
}
