import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import gsap from 'gsap';
import SoniqProductModel from './SoniqProductModel';
import StudioLighting, { StudioParticles } from './StudioLighting';

/**
 * Camera rig that either tracks GSAP scroll keyframes ('story' / 'finale')
 * or yields smoothly to OrbitControls in 'playground' mode.
 */
function CameraController({
  sceneMode,
  cameraTargetRef,
  playgroundZoom,
  orbitControlsRef,
  isMobile,
}) {
  const { camera } = useThree();
  const lookTarget = useRef(new THREE.Vector3(0, 0.15, 0));

  useEffect(() => {
    if (sceneMode === 'playground' && orbitControlsRef.current) {
      // Set clean initial playground camera when entering Scene 07
      camera.position.set(0.75, 0.85, isMobile ? 4.4 : 3.5);
      orbitControlsRef.current.target.set(0, 0.12, 0);
      orbitControlsRef.current.update();
    }
  }, [sceneMode, camera, orbitControlsRef, isMobile]);

  useFrame((_, delta) => {
    if (sceneMode === 'playground') {
      // Smoothly apply zoom button/slider distance while letting OrbitControls handle rotation
      if (orbitControlsRef.current) {
        const currentDist = camera.position.distanceTo(orbitControlsRef.current.target);
        const desiredDist = playgroundZoom;
        if (Math.abs(currentDist - desiredDist) > 0.02) {
          const dir = camera.position
            .clone()
            .sub(orbitControlsRef.current.target)
            .normalize();
          const newDist = THREE.MathUtils.lerp(currentDist, desiredDist, Math.min(1, delta * 6));
          camera.position.copy(orbitControlsRef.current.target).addScaledVector(dir, newDist);
        }
        orbitControlsRef.current.update();
      }
      return;
    }

    if (sceneMode === 'hidden') return;

    const ct = cameraTargetRef.current;
    const zMobileOffset = isMobile ? ct.mobileZBoost ?? 1.15 : 0;
    const lerpSpeed = Math.min(1, delta * 7.5);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, ct.posX, lerpSpeed);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, ct.posY, lerpSpeed);
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      ct.posZ + zMobileOffset,
      lerpSpeed
    );

    lookTarget.current.x = THREE.MathUtils.lerp(lookTarget.current.x, ct.lookX, lerpSpeed);
    lookTarget.current.y = THREE.MathUtils.lerp(lookTarget.current.y, ct.lookY, lerpSpeed);
    lookTarget.current.z = THREE.MathUtils.lerp(lookTarget.current.z, ct.lookZ, lerpSpeed);
    camera.lookAt(lookTarget.current);
  });

  return sceneMode === 'playground' ? (
    <OrbitControls
      ref={orbitControlsRef}
      enablePan={false}
      enableZoom={false}
      enableDamping
      dampingFactor={0.07}
      minPolarAngle={Math.PI * 0.16}
      maxPolarAngle={Math.PI * 0.84}
      rotateSpeed={0.75}
    />
  ) : null;
}

export default function PersistentCanvas({
  sceneMode, // 'story' | 'playground' | 'hidden' | 'finale'
  colorId,
  animStateRef,
  cameraTargetRef,
  particleOpacityRef,
  sweepLightRef,
  isLightStudio,
  playgroundState,
  playgroundActions,
  orbitControlsRef,
  isMobile,
  onReady,
}) {
  const containerRef = useRef();

  // Entrance sweep on first ready
  useEffect(() => {
    const timer = setTimeout(() => {
      onReady?.();
    }, 350);
    return () => clearTimeout(timer);
  }, [onReady]);

  // Smoothly update playground product state into animStateRef when in playground mode
  useEffect(() => {
    if (sceneMode !== 'playground') return;
    const s = animStateRef.current;

    gsap.to(s, {
      lidOpen: playgroundState.lidOpen ? 1 : 0,
      leftLift: playgroundState.leftOut ? 1 : 0,
      rightLift: playgroundState.rightOut ? 1 : 0,
      earbudSpread: playgroundState.leftOut || playgroundState.rightOut ? 0.35 : 0,
      explode: 0,
      caseScale: 1,
      caseY: 0,
      rootX: 0,
      rootY: 0,
      rootZ: 0,
      rootRotX: 0,
      rootRotY: 0,
      rootRotZ: 0,
      spinSpeed: 0,
      budSpin: 0,
      heroOrbit: 0,
      duration: 0.85,
      ease: 'power3.out',
    });
  }, [
    sceneMode,
    playgroundState.lidOpen,
    playgroundState.leftOut,
    playgroundState.rightOut,
    animStateRef,
  ]);

  // Finale mode pose when Scene 11 is active
  useEffect(() => {
    if (sceneMode !== 'finale') return;
    const s = animStateRef.current;
    const ct = cameraTargetRef.current;

    gsap.to(s, {
      lidOpen: 0.92,
      leftLift: 0.95,
      rightLift: 0.95,
      earbudSpread: 0.52,
      explode: 0,
      caseScale: 1,
      caseY: -0.1,
      rootX: isMobile ? 0 : 0.72,
      rootY: isMobile ? 0.25 : 0.02,
      rootZ: 0,
      rootRotX: 0.08,
      rootRotY: -0.35,
      rootRotZ: 0,
      spinSpeed: 0.14,
      budSpin: 0.15,
      heroOrbit: 1,
      duration: 1.1,
      ease: 'power2.out',
    });

    gsap.to(ct, {
      posX: isMobile ? 0 : -0.35,
      posY: 0.72,
      posZ: 3.9,
      lookX: isMobile ? 0 : 0.45,
      lookY: 0.25,
      lookZ: 0,
      mobileZBoost: 1.35,
      duration: 1.1,
      ease: 'power2.out',
    });
  }, [sceneMode, animStateRef, cameraTargetRef, isMobile]);

  const isVisible = sceneMode !== 'hidden';
  const isInteractive = sceneMode === 'playground';

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 transition-opacity duration-700 ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      } ${isInteractive ? 'z-20 pointer-events-auto cursor-grab active:cursor-grabbing' : 'z-[5] pointer-events-none'}`}
      aria-hidden={!isInteractive}
    >
      <Canvas
        shadows={!isMobile}
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0.25, isMobile ? 6.2 : 5.0], fov: isMobile ? 42 : 35, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        frameloop={isVisible ? 'always' : 'demand'}
      >
        <StudioLighting
          envIntensity={isInteractive ? playgroundState.envIntensity : isLightStudio ? 1.05 : 0.92}
          sweepLightRef={sweepLightRef}
          isLightStudio={isLightStudio}
          isMobile={isMobile}
        />

        <StudioParticles
          count={isMobile ? 35 : 75}
          opacityRef={particleOpacityRef}
        />

        <SoniqProductModel
          colorId={colorId}
          animStateRef={animStateRef}
          interactive={isInteractive}
          onToggleLid={playgroundActions?.toggleLid}
          onToggleLeftBud={playgroundActions?.toggleLeftBud}
          onToggleRightBud={playgroundActions?.toggleRightBud}
        />

        <CameraController
          sceneMode={sceneMode}
          cameraTargetRef={cameraTargetRef}
          playgroundZoom={playgroundState.zoom}
          orbitControlsRef={orbitControlsRef}
          isMobile={isMobile}
        />
      </Canvas>
    </div>
  );
}
