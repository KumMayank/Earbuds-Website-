import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import PlaygroundSection from '../components/PlaygroundSection';
import Footer from '../components/Footer';
import PersistentCanvas from '../three/PersistentCanvas';
import { useStore } from '../context/StoreContext';
import { useIsMobile } from '../hooks/useMediaHooks';

export default function ProductRoutePage() {
  const { selectedColor } = useStore();
  const isMobile = useIsMobile();
  const orbitControlsRef = useRef(null);

  const animStateRef = useRef({
    rootX: 0,
    rootY: 0,
    rootZ: 0,
    rootRotX: 0,
    rootRotY: 0,
    rootRotZ: 0,
    lidOpen: 1,
    leftLift: 0,
    rightLift: 0,
    earbudSpread: 0,
    explode: 0,
    caseScale: 1,
    caseY: 0,
    heroOrbit: 0,
    spinSpeed: 0,
    spinAngle: 0,
    budSpin: 0,
    floatAmp: 0.025,
  });

  const cameraTargetRef = useRef({
    posX: 0.75,
    posY: 0.85,
    posZ: 3.5,
    lookX: 0,
    lookY: 0.12,
    lookZ: 0,
    mobileZBoost: 0.9,
  });
  const particleOpacityRef = useRef(0.2);
  const sweepLightRef = useRef(1);

  const [playgroundState, setPlaygroundState] = useState({
    lidOpen: true,
    leftOut: false,
    rightOut: false,
    zoom: isMobile ? 4.4 : 3.5,
    bgId: 'obsidian',
    envIntensity: 0.95,
  });

  const handleResetCamera = () => {
    setPlaygroundState((p) => ({ ...p, zoom: isMobile ? 4.4 : 3.5 }));
    if (orbitControlsRef.current) {
      orbitControlsRef.current.object.position.set(0.75, 0.85, isMobile ? 4.4 : 3.5);
      orbitControlsRef.current.target.set(0, 0.12, 0);
      orbitControlsRef.current.update();
    }
  };

  return (
    <div className="min-h-screen bg-[#171918] text-[#F5F3ED]">
      <Navbar isLightScene={playgroundState.bgId !== 'obsidian'} isAtTop={false} />

      <div className="relative z-30 mx-auto max-w-7xl px-6 pt-24 sm:px-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-current/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] opacity-80 hover:opacity-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Full Film Experience
        </Link>
      </div>

      <PersistentCanvas
        sceneMode="playground"
        colorId={selectedColor}
        animStateRef={animStateRef}
        cameraTargetRef={cameraTargetRef}
        particleOpacityRef={particleOpacityRef}
        sweepLightRef={sweepLightRef}
        isLightStudio={playgroundState.bgId !== 'obsidian'}
        playgroundState={playgroundState}
        playgroundActions={{
          toggleLid: () => setPlaygroundState((p) => ({ ...p, lidOpen: !p.lidOpen })),
          toggleLeftBud: () =>
            setPlaygroundState((p) => ({
              ...p,
              lidOpen: !p.leftOut ? true : p.lidOpen,
              leftOut: !p.leftOut,
            })),
          toggleRightBud: () =>
            setPlaygroundState((p) => ({
              ...p,
              lidOpen: !p.rightOut ? true : p.lidOpen,
              rightOut: !p.rightOut,
            })),
        }}
        orbitControlsRef={orbitControlsRef}
        isMobile={isMobile}
      />

      <PlaygroundSection
        playgroundState={playgroundState}
        setPlaygroundState={setPlaygroundState}
        onResetCamera={handleResetCamera}
      />
      <Footer />
    </div>
  );
}
