import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';

export function StudioParticles({ count = 70, opacityRef }) {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * 9;
      arr[i * 3 + 1] = (rand() - 0.5) * 6;
      arr[i * 3 + 2] = (rand() - 0.5) * 6 - 1;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.025;
      pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.12;
      if (opacityRef?.current !== undefined) {
        pointsRef.current.material.opacity = opacityRef.current * 0.42;
        pointsRef.current.visible = opacityRef.current > 0.02;
      }
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.026}
        color="#B9DCCD"
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function StudioLighting({
  envIntensity = 0.95,
  sweepLightRef,
  isLightStudio = false,
  isMobile = false,
}) {
  const sweepSpotRef = useRef();

  useFrame((state) => {
    if (sweepSpotRef.current) {
      const t = state.clock.elapsedTime;
      // Subtle studio light sweep across the matte curve
      const sweepBoost = sweepLightRef?.current ?? 1;
      sweepSpotRef.current.position.x = Math.sin(t * 0.55) * 4.5;
      sweepSpotRef.current.intensity = (isLightStudio ? 0.6 : 1.6) * sweepBoost;
    }
  });

  return (
    <>
      <ambientLight intensity={isLightStudio ? 0.65 : 0.25} />

      {/* Key Softbox Light */}
      <directionalLight
        position={[3.5, 4.5, 4]}
        intensity={isLightStudio ? 1.55 : 1.9}
        color="#FFFDF8"
        castShadow={!isMobile}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
      />

      {/* Cool Mint Rim Light */}
      <directionalLight
        position={[-4.5, 2.2, -3.5]}
        intensity={isLightStudio ? 0.9 : 1.45}
        color="#B9DCCD"
      />

      {/* Warm Fill from Below-Right */}
      <pointLight
        position={[2.8, -2.2, 2.5]}
        intensity={isLightStudio ? 0.6 : 0.85}
        color="#F5F3ED"
        distance={10}
      />

      {/* Sweeping Grazing Accent Light */}
      <spotLight
        ref={sweepSpotRef}
        position={[2, 2.5, 3.8]}
        angle={0.45}
        penumbra={0.85}
        intensity={1.5}
        color="#FFFFFF"
      />

      {/* Procedural Studio Softbox Environment (Zero external HDR network dependency) */}
      <Environment resolution={256} frames={1} environmentIntensity={envIntensity}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#FFFDF8"
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#B9DCCD"
          position={[-5, 1.5, -2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#F5F3ED"
          position={[5, 1, 2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[5, 3, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.1}
          color="#E8E8E4"
          position={[0, -4, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[8, 8, 1]}
        />
      </Environment>

      {/* Soft Ground Contact Shadow */}
      <ContactShadows
        position={[0, -1.28, 0]}
        opacity={isLightStudio ? 0.34 : 0.55}
        scale={7}
        blur={2.4}
        far={3}
        resolution={isMobile ? 256 : 512}
        color="#0B0C0B"
      />
    </>
  );
}
