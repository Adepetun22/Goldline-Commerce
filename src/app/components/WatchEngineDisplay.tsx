'use client';

import { useState, useRef, useEffect, lazy, Suspense } from 'react';
import Image from 'next/image';

const WatchEngine3DViewer = lazy(() => import('./WatchEngine3DViewer'));

export default function WatchEngineDisplay() {
  const [showVideo, setShowVideo] = useState(true);
  const [show3D, setShow3D] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onEnded = () => setShowVideo(false);
    video.addEventListener('ended', onEnded);
    return () => video.removeEventListener('ended', onEnded);
  }, []);

  const handleClick = () => {
    if (!show3D) {
      setShowVideo(false);
      setShow3D(true);
    }
  };

  return (
    <>
      {/* Fallback image — hidden while 3D is active */}
      {!show3D && (
        <Image
          src="/images/watch-engine0.png"
          alt="Chronos watch engine"
          fill
          className="object-cover"
          priority
          sizes="(max-width: 1023px) 100vw, 50vw"
        />
      )}

      {/* Video plays on load, hides when ended */}
      {showVideo && (
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-[1]"
        >
          <source src="/video/watch-engine-display.webm" type="video/webm" />
        </video>
      )}

      {/* 3D viewer shown after click — sits above everything, handles its own interaction */}
      {show3D && (
        <div className="absolute inset-0 z-[5]" style={{ width: '100%', height: '100%' }}>
          <Suspense fallback={null}>
            <WatchEngine3DViewer />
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
