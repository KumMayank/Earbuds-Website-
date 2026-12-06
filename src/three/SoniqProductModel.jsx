import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { COLOR_VARIANTS } from '../data/productData';
import {
  HINGE_PIVOT,
  createCaseTrayGeometry,
  createEarbudHeadGeometry,
  createEarbudStemGeometry,
  createHingeGeometry,
  createPebbleCaseBaseGeometry,
  createPebbleCaseLidGeometry,
  createSiliconeTipGeometry,
  createUsbCBezelGeometry,
} from './productGeometry';
import {
  createBrushedMetalTexture,
  createMatteGrainTexture,
  createSpeakerMeshTextures,
} from './proceduralTextures';

/**
 * Single Sculpted Earbud (Left or Right mirrored via side = -1 | 1)
 * Includes outer shell, contoured stem, speaker grille, microphone vents,
 * internal acoustic driver (for exploded view), silicone tip, and metallic contacts.
 */
function EarbudUnit({
  side = -1, // -1 = Left, +1 = Right
  materials,
  geometries,
  explodeRef,
  onClick,
  interactive = false,
}) {
  const nozzleRef = useRef();
  const grilleRef = useRef();
  const tipRef = useRef();
  const driverRef = useRef();
  const contactsRef = useRef();
  const shellGroupRef = useRef();

  // Nozzle faces inward toward ear canal (+X for Left, -X for Right) and slightly forward (+Z)
  const inward = -side;

  useFrame(() => {
    const exp = explodeRef.current;
    if (shellGroupRef.current) {
      shellGroupRef.current.position.x = side * exp * 0.14;
      shellGroupRef.current.position.y = exp * 0.08;
    }
    if (driverRef.current) {
      driverRef.current.visible = exp > 0.04;
      driverRef.current.position.x = inward * exp * 0.02;
      driverRef.current.position.z = exp * 0.18;
      driverRef.current.scale.setScalar(0.85 + exp * 0.2);
    }
    if (grilleRef.current) {
      grilleRef.current.position.set(
        inward * (0.145 + exp * 0.22),
        0.045,
        0.055 + exp * 0.08
      );
    }
    if (tipRef.current) {
      tipRef.current.position.set(
        inward * (0.135 + exp * 0.44),
        0.045,
        0.055 + exp * 0.16
      );
    }
    if (contactsRef.current) {
      contactsRef.current.position.y = -0.32 - exp * 0.22;
    }
  });

  return (
    <group
      onClick={(e) => {
        if (interactive && onClick) {
          e.stopPropagation();
          onClick();
        }
      }}
    >
      {/* Main Acoustic Shell & Contoured Stem */}
      <group ref={shellGroupRef}>
        {/* Acoustic Head */}
        <mesh
          geometry={geometries.budHead}
          material={materials.body}
          position={[0, 0.04, 0]}
          castShadow
          receiveShadow
        />

        {/* Angled Acoustic Nozzle Neck */}
        <group
          ref={nozzleRef}
          position={[inward * 0.105, 0.045, 0.04]}
          rotation={[0.25, 0, -inward * 1.28]}
        >
          <mesh material={materials.body} castShadow>
            <cylinderGeometry args={[0.054, 0.068, 0.09, 28]} />
          </mesh>
        </group>

        {/* Contoured Stem */}
        <mesh
          geometry={geometries.budStem}
          material={materials.body}
          position={[0, -0.04, -0.015]}
          castShadow
          receiveShadow
        />

        {/* Subtle Capacitive Touch Groove Accent on Stem */}
        <mesh
          material={materials.innerTray}
          position={[0, -0.14, 0.028]}
          rotation={[0, 0, 0]}
        >
          <boxGeometry args={[0.028, 0.14, 0.008]} />
        </mesh>

        {/* Upper Acoustic Vent Mesh */}
        <mesh
          material={materials.mesh}
          position={[side * 0.06, 0.08, -0.11]}
          rotation={[0.2, side * 0.5, 0]}
        >
          <cylinderGeometry args={[0.026, 0.026, 0.012, 20]} />
        </mesh>

        {/* Lower Beamforming Microphone Opening */}
        <mesh
          material={materials.darkRecess}
          position={[0, -0.31, 0.024]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <capsuleGeometry args={[0.008, 0.018, 6, 12]} />
        </mesh>

        {/* Outer Side Microphone Mesh Slot */}
        <mesh
          material={materials.mesh}
          position={[side * 0.045, 0.02, -0.025]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.014, 0.014, 0.01, 16]} />
        </mesh>
      </group>

      {/* Internal Acoustic Driver Representation (Revealed in Exploded View) */}
      <group ref={driverRef} visible={false} position={[0, 0.04, 0]}>
        {/* Magnet Cup */}
        <mesh material={materials.metal} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.082, 0.072, 0.045, 28]} />
        </mesh>
        {/* Copper-Tone Voice Coil Ring */}
        <mesh
          material={materials.copperCoil}
          position={[inward * 0.028, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
        >
          <torusGeometry args={[0.065, 0.012, 14, 32]} />
        </mesh>
        {/* Translucent Acoustic Diaphragm Dome */}
        <mesh
          material={materials.diaphragm}
          position={[inward * 0.04, 0, 0]}
          rotation={[0, 0, -inward * Math.PI / 2]}
        >
          <sphereGeometry args={[0.068, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
      </group>

      {/* Fine Perforated Speaker Grille */}
      <group
        ref={grilleRef}
        position={[inward * 0.145, 0.045, 0.055]}
        rotation={[0.25, 0, -inward * 1.28]}
      >
        <mesh material={materials.mesh}>
          <cylinderGeometry args={[0.046, 0.046, 0.012, 24]} />
        </mesh>
        <mesh material={materials.metal} position={[0, -0.002, 0]}>
          <torusGeometry args={[0.047, 0.004, 10, 28]} />
        </mesh>
      </group>

      {/* Soft Sculpted Silicone Ear Tip */}
      <group
        ref={tipRef}
        position={[inward * 0.135, 0.045, 0.055]}
        rotation={[0.25, 0, -inward * 1.28]}
      >
        <mesh
          geometry={geometries.siliconeTip}
          material={materials.silicone}
          castShadow
          receiveShadow
        />
      </group>

      {/* Dual Metallic Charging Contacts at Stem Base */}
      <group ref={contactsRef} position={[0, -0.32, -0.015]}>
        <mesh material={materials.contact} position={[-0.016, -0.036, 0]}>
          <cylinderGeometry args={[0.014, 0.012, 0.025, 16]} />
        </mesh>
        <mesh material={materials.contact} position={[0.016, -0.036, 0]}>
          <cylinderGeometry args={[0.014, 0.012, 0.025, 16]} />
        </mesh>
        <mesh material={materials.contact} position={[0, -0.048, 0]}>
          <torusGeometry args={[0.028, 0.006, 10, 24]} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Full SONIQ Air Pro 3D Product Assembly
 * Supports scroll-scrubbed animation state AND direct interactive playground overrides.
 */
export default function SoniqProductModel({
  colorId = 'cloud',
  animStateRef,
  interactive = false,
  onToggleLid,
  onToggleLeftBud,
  onToggleRightBud,
}) {
  const rootRef = useRef();
  const caseGroupRef = useRef();
  const baseMeshRef = useRef();
  const trayGroupRef = useRef();
  const lidGroupRef = useRef();
  const hingeRef = useRef();
  const usbCRef = useRef();
  const ledRef = useRef();
  const leftBudGroupRef = useRef();
  const rightBudGroupRef = useRef();
  const explodeValueRef = useRef(0);

  // Build procedural geometries once
  const geometries = useMemo(() => {
    return {
      caseBase: createPebbleCaseBaseGeometry(),
      caseTray: createCaseTrayGeometry(),
      caseLid: createPebbleCaseLidGeometry(),
      hinge: createHingeGeometry(),
      usbCBezel: createUsbCBezelGeometry(),
      budHead: createEarbudHeadGeometry(),
      budStem: createEarbudStemGeometry(),
      siliconeTip: createSiliconeTipGeometry(),
    };
  }, []);

  // Build procedural textures once
  const textures = useMemo(() => {
    const speaker = createSpeakerMeshTextures();
    const grain = createMatteGrainTexture();
    const brushed = createBrushedMetalTexture();
    return { speaker, grain, brushed };
  }, []);

  // Build shared physical materials once & animate colors via GSAP
  const materials = useMemo(() => {
    const initial = COLOR_VARIANTS.cloud;

    const body = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(initial.bodyHex),
      roughness: 0.42,
      metalness: 0.04,
      clearcoat: 0.14,
      clearcoatRoughness: 0.55,
      roughnessMap: textures.grain,
      envMapIntensity: 0.95,
    });

    const innerTray = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(initial.innerTrayHex),
      roughness: 0.52,
      metalness: 0.03,
      roughnessMap: textures.grain,
      envMapIntensity: 0.75,
    });

    const silicone = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(initial.tipHex),
      roughness: 0.68,
      metalness: 0.0,
      sheen: 0.45,
      sheenRoughness: 0.6,
      sheenColor: new THREE.Color('#ffffff'),
      envMapIntensity: 0.6,
    });

    const contact = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initial.contactHex),
      metalness: 0.92,
      roughness: 0.2,
      roughnessMap: textures.brushed,
      envMapIntensity: 1.3,
    });

    const metal = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initial.hingeHex),
      metalness: 0.88,
      roughness: 0.26,
      roughnessMap: textures.brushed,
      envMapIntensity: 1.2,
    });

    const mesh = new THREE.MeshStandardMaterial({
      map: textures.speaker.map,
      bumpMap: textures.speaker.bumpMap,
      bumpScale: 0.012,
      metalness: 0.65,
      roughness: 0.4,
    });

    const darkRecess = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#121312'),
      roughness: 0.85,
      metalness: 0.15,
    });

    const led = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#B9DCCD'),
      emissive: new THREE.Color('#B9DCCD'),
      emissiveIntensity: 1.6,
      roughness: 0.2,
      metalness: 0.0,
    });

    const copperCoil = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#C88A5B'),
      metalness: 0.86,
      roughness: 0.26,
    });

    const diaphragm = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#E3ECE8'),
      roughness: 0.18,
      metalness: 0.1,
      transmission: 0.35,
      transparent: true,
      opacity: 0.88,
    });

    return {
      body,
      innerTray,
      silicone,
      contact,
      metal,
      mesh,
      darkRecess,
      led,
      copperCoil,
      diaphragm,
    };
  }, [textures]);

  // Smooth GSAP color transition when variant changes (no scene reload!)
  useEffect(() => {
    const v = COLOR_VARIANTS[colorId] || COLOR_VARIANTS.cloud;
    const targets = [
      { mat: materials.body, hex: v.bodyHex },
      { mat: materials.innerTray, hex: v.innerTrayHex },
      { mat: materials.silicone, hex: v.tipHex },
      { mat: materials.contact, hex: v.contactHex },
      { mat: materials.metal, hex: v.hingeHex },
    ];

    const tweens = targets.map(({ mat, hex }) => {
      const targetColor = new THREE.Color(hex);
      return gsap.to(mat.color, {
        r: targetColor.r,
        g: targetColor.g,
        b: targetColor.b,
        duration: 0.75,
        ease: 'power2.inOut',
      });
    });

    return () => {
      tweens.forEach((t) => t.kill());
    };
  }, [colorId, materials]);

  // Dispose geometries, textures, and materials cleanly on unmount
  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
      textures.speaker.map.dispose();
      textures.speaker.bumpMap.dispose();
      textures.grain.dispose();
      textures.brushed.dispose();
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [geometries, textures, materials]);

  // Frame loop applying continuous animation state without React re-renders
  useFrame((state, delta) => {
    const s = animStateRef.current;
    const t = state.clock.elapsedTime;
    const exp = s.explode || 0;
    explodeValueRef.current = exp;

    // Root subtle float + rotation
    if (rootRef.current) {
      const floatY = (s.floatAmp ?? 0.05) * Math.sin(t * 1.15);
      rootRef.current.position.y = (s.rootY || 0) + floatY;
      rootRef.current.position.x = s.rootX || 0;
      rootRef.current.position.z = s.rootZ || 0;

      if (s.spinSpeed) {
        s.spinAngle = (s.spinAngle || 0) + delta * s.spinSpeed;
      }
      rootRef.current.rotation.y = (s.rootRotY || 0) + (s.spinAngle || 0);
      rootRef.current.rotation.x = s.rootRotX || 0;
      rootRef.current.rotation.z = s.rootRotZ || 0;
    }

    // Lid hinge rotation (0 = closed, 1 = open -102 deg)
    if (lidGroupRef.current) {
      const openAngle = -1.78 * (s.lidOpen || 0);
      lidGroupRef.current.rotation.x = openAngle;
      lidGroupRef.current.position.y = HINGE_PIVOT[1] + exp * 0.72;
      lidGroupRef.current.position.z = HINGE_PIVOT[2] - exp * 0.12;
    }

    // Exploded case separation
    if (baseMeshRef.current) {
      baseMeshRef.current.position.y = -exp * 0.36;
    }
    if (trayGroupRef.current) {
      trayGroupRef.current.position.y = exp * 0.14;
    }
    if (hingeRef.current) {
      hingeRef.current.position.z = -0.455 - exp * 0.25;
      hingeRef.current.position.y = 0.24 + exp * 0.28;
    }
    if (usbCRef.current) {
      usbCRef.current.position.y = -0.835 - exp * 0.62;
    }
    if (ledRef.current) {
      ledRef.current.position.z = 0.478 + exp * 0.45;
      // Subtle breathing LED glow when lid opens or active
      const ledGlow = 0.9 + (s.lidOpen || 0) * 1.3 + Math.sin(t * 2.4) * 0.25;
      materials.led.emissiveIntensity = ledGlow;
    }

    // Case scale/fade in Hero vs Earbud close-up
    if (caseGroupRef.current) {
      const cs = s.caseScale ?? 1;
      caseGroupRef.current.scale.setScalar(cs);
      caseGroupRef.current.position.y = s.caseY || 0;
    }

    // Left Earbud positioning (seated inside left pocket at x=-0.39, y=0.22 -> lifted hero pose)
    if (leftBudGroupRef.current) {
      const lift = s.leftLift || 0;
      const spread = s.earbudSpread || 0;
      const heroFloat = s.heroOrbit ? Math.sin(t * 1.4) * 0.045 : 0;

      const x = -0.39 - lift * (0.36 + spread * 0.42);
      const y = 0.22 + lift * 0.72 + exp * 0.35 + heroFloat;
      const z = 0.01 + lift * 0.22 + (s.heroOrbit ? 0.18 : 0);

      leftBudGroupRef.current.position.set(x, y, z);
      leftBudGroupRef.current.rotation.set(
        lift * -0.18,
        lift * 0.42 + (s.budSpin || 0),
        lift * 0.16
      );
    }

    // Right Earbud positioning
    if (rightBudGroupRef.current) {
      const lift = s.rightLift || 0;
      const spread = s.earbudSpread || 0;
      const heroFloat = s.heroOrbit ? Math.cos(t * 1.4) * 0.045 : 0;

      const x = 0.39 + lift * (0.36 + spread * 0.42);
      const y = 0.22 + lift * 0.72 + exp * 0.35 + heroFloat;
      const z = 0.01 + lift * 0.22 + (s.heroOrbit ? 0.18 : 0);

      rightBudGroupRef.current.position.set(x, y, z);
      rightBudGroupRef.current.rotation.set(
        lift * -0.18,
        lift * -0.42 - (s.budSpin || 0),
        lift * -0.16
      );
    }
  });

  return (
    <group ref={rootRef}>
      {/* Charging Case Assembly */}
      <group ref={caseGroupRef}>
        {/* Lower Case Shell */}
        <mesh
          ref={baseMeshRef}
          geometry={geometries.caseBase}
          material={materials.body}
          castShadow
          receiveShadow
        />

        {/* Sculpted Internal Tray + Pogo-Pin Charging Contacts */}
        <group ref={trayGroupRef}>
          <mesh
            geometry={geometries.caseTray}
            material={materials.innerTray}
            receiveShadow
          />

          {/* Left Compartment Metallic Pogo Contacts */}
          <group position={[-0.39, -0.15, 0.01]}>
            <mesh material={materials.contact} position={[-0.018, 0, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.04, 14]} />
            </mesh>
            <mesh material={materials.contact} position={[0.018, 0, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.04, 14]} />
            </mesh>
          </group>

          {/* Right Compartment Metallic Pogo Contacts */}
          <group position={[0.39, -0.15, 0.01]}>
            <mesh material={materials.contact} position={[-0.018, 0, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.04, 14]} />
            </mesh>
            <mesh material={materials.contact} position={[0.018, 0, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.04, 14]} />
            </mesh>
          </group>
        </group>

        {/* Opening Lid on Rear Hinge Pivot */}
        <group
          ref={lidGroupRef}
          position={HINGE_PIVOT}
          onClick={(e) => {
            if (interactive && onToggleLid) {
              e.stopPropagation();
              onToggleLid();
            }
          }}
        >
          <mesh
            geometry={geometries.caseLid}
            material={materials.body}
            castShadow
            receiveShadow
          />
        </group>

        {/* Brushed Metal Hinge Assembly */}
        <mesh
          ref={hingeRef}
          geometry={geometries.hinge}
          material={materials.metal}
          position={[0, 0.24, -0.455]}
          castShadow
        />

        {/* Recessed USB-C Charging Port on Bottom */}
        <group ref={usbCRef} position={[0, -0.835, 0]}>
          <mesh geometry={geometries.usbCBezel} material={materials.metal} />
          <mesh material={materials.darkRecess} position={[0, 0.004, 0]}>
            <boxGeometry args={[0.16, 0.022, 0.036]} />
          </mesh>
          <mesh material={materials.contact} position={[0, 0.002, 0]}>
            <boxGeometry args={[0.11, 0.01, 0.012]} />
          </mesh>
        </group>

        {/* Front LED Status Indicator */}
        <mesh
          ref={ledRef}
          material={materials.led}
          position={[0, 0.02, 0.478]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.022, 0.022, 0.01, 20]} />
        </mesh>
      </group>

      {/* Left Earbud */}
      <group ref={leftBudGroupRef} position={[-0.39, 0.22, 0.01]}>
        <EarbudUnit
          side={-1}
          materials={materials}
          geometries={geometries}
          explodeRef={explodeValueRef}
          interactive={interactive}
          onClick={onToggleLeftBud}
        />
      </group>

      {/* Right Earbud */}
      <group ref={rightBudGroupRef} position={[0.39, 0.22, 0.01]}>
        <EarbudUnit
          side={1}
          materials={materials}
          geometries={geometries}
          explodeRef={explodeValueRef}
          interactive={interactive}
          onClick={onToggleRightBud}
        />
      </group>
    </group>
  );
}
