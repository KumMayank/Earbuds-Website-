import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PersistentCanvas from '../three/PersistentCanvas';
import Navbar from '../components/Navbar';
import StoryOverlayScenes from '../components/StoryOverlayScenes';
import PlaygroundSection from '../components/PlaygroundSection';
import SoundExperienceSection from '../components/SoundExperienceSection';
import LifestyleSection from '../components/LifestyleSection';
import SpecsSection from '../components/SpecsSection';
import FinaleSection from '../components/FinaleSection';
import Footer from '../components/Footer';
import LoadingScreen from '../components/LoadingScreen';
import WebGLFallback from '../components/WebGLFallback';
import MobileStickyBar from '../components/MobileStickyBar';
import { useStore } from '../context/StoreContext';
import {
  detectWebGLSupport,
  useIsMobile,
  usePrefersReducedMotion,
} from '../hooks/useMediaHooks';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const { selectedColor } = useStore();
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const [hasWebGL] = useState(() => detectWebGLSupport());
  const [isLoaded, setIsLoaded] = useState(false);

  const [sceneMode, setSceneMode] = useState('story'); // 'story' | 'playground' | 'hidden' | 'finale'
  const [isLightStudio, setIsLightStudio] = useState(false);
  const [isLightNav, setIsLightNav] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [scene03LidState, setScene03LidState] = useState('auto');

  const storyStageRef = useRef(null);
  const storyBgRef = useRef(null);
  const orbitControlsRef = useRef(null);

  // High-frequency animation refs driven by GSAP + Three.js useFrame (0 React re-renders)
  const animStateRef = useRef({
    rootX: 0,
    rootY: 0,
    rootZ: 0,
    rootRotX: 0.08,
    rootRotY: 0.15,
    rootRotZ: 0,
    lidOpen: 0,
    leftLift: 1,
    rightLift: 1,
    earbudSpread: 0.46,
    explode: 0,
    caseScale: 1,
    caseY: -0.05,
    heroOrbit: 1,
    spinSpeed: 0.16,
    spinAngle: 0,
    budSpin: 0,
    floatAmp: 0.045,
  });

  const cameraTargetRef = useRef({
    posX: 0,
    posY: 0.22,
    posZ: 4.8,
    lookX: 0,
    lookY: 0.15,
    lookZ: 0,
    mobileZBoost: 1.2,
  });

  const particleOpacityRef = useRef(1);
  const sweepLightRef = useRef(1);

  const [playgroundState, setPlaygroundState] = useState({
    lidOpen: true,
    leftOut: false,
    rightOut: false,
    zoom: isMobile ? 4.4 : 3.5,
    bgId: 'obsidian',
    envIntensity: 0.95,
  });

  // Fallback timer so loading screen always clears
  useEffect(() => {
    const t = setTimeout(() => setIsLoaded(true), 1400);
    return () => clearTimeout(t);
  }, []);

  // Track top scroll position for transparent hero header
  useEffect(() => {
    const onScroll = () => {
      setIsAtTop(window.scrollY < 60);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Master GSAP ScrollTrigger Choreography
  useEffect(() => {
    if (!hasWebGL) return;

    const ctx = gsap.context(() => {
      const s = animStateRef.current;
      const ct = cameraTargetRef.current;

      // 1. Hero Entrance from Darkness (only when near top)
      if (!reducedMotion && window.scrollY < 60) {
        gsap.fromTo(
          ct,
          { posZ: 6.4, posY: 0.5 },
          { posZ: 4.8, posY: 0.22, duration: 1.45, ease: 'power3.out' }
        );
        gsap.fromTo(
          s,
          { rootY: -0.55, rootRotY: -0.7 },
          { rootY: 0, rootRotY: 0.15, duration: 1.5, ease: 'power3.out' }
        );
      }

      // 2. Continuous Scroll-Driven Master Timeline across Scenes 01–06
      const master = gsap.timeline({
        defaults: { ease: 'power2.inOut', duration: 1 },
        scrollTrigger: {
          trigger: storyStageRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: reducedMotion ? 0.1 : 1.15,
          onUpdate: (self) => {
            const p = self.progress;
            // Transition studio lighting & navbar when entering Scene 06 (Material Studio)
            const inMaterialScene = p > 0.83;
            setIsLightStudio(inMaterialScene);
            setIsLightNav(inMaterialScene);
            particleOpacityRef.current = inMaterialScene ? 0 : Math.max(0.15, 1 - p * 1.1);
            if (p < 0.28 || p > 0.5) {
              setScene03LidState('auto');
            }
          },
        },
      });

      // SCENE 01 -> SCENE 02: Earbuds tuck in, camera sweeps close around curved matte case
      master
        .to(
          s,
          {
            leftLift: 0,
            rightLift: 0,
            earbudSpread: 0,
            heroOrbit: 0,
            spinSpeed: 0.04,
            rootRotY: 0.78,
            rootRotX: 0.12,
            caseY: 0,
            duration: 1.2,
          },
          0
        )
        .to(
          ct,
          {
            posX: 2.05,
            posY: 0.42,
            posZ: 2.35,
            lookX: 0,
            lookY: -0.02,
            lookZ: 0,
            mobileZBoost: 1.15,
            duration: 1.2,
          },
          0
        )
        .to(sweepLightRef, { current: 1.65, duration: 1.2 }, 0);

      // SCENE 02 -> SCENE 03: Camera frames 3/4 top-front, lid opens smoothly via rear hinge
      master
        .to(
          s,
          {
            lidOpen: 1,
            rootRotY: -0.26,
            rootRotX: 0.05,
            spinSpeed: 0,
            duration: 1.3,
          },
          1.2
        )
        .to(
          ct,
          {
            posX: 0.85,
            posY: 1.48,
            posZ: 3.1,
            lookX: 0,
            lookY: 0.22,
            lookZ: 0,
            mobileZBoost: 1.25,
            duration: 1.3,
          },
          1.2
        );

      // SCENE 03 -> SCENE 04: Earbuds smoothly rise out of compartments & separate for detail reveal
      master
        .to(
          s,
          {
            leftLift: 1,
            rightLift: 1,
            earbudSpread: 0.85,
            caseScale: 0.68,
            caseY: -0.68,
            rootRotY: 0.1,
            budSpin: 0.55,
            duration: 1.4,
          },
          2.5
        )
        .to(
          ct,
          {
            posX: 0.0,
            posY: 0.96,
            posZ: 2.85,
            lookX: 0,
            lookY: 0.82,
            lookZ: 0.15,
            mobileZBoost: 1.35,
            duration: 1.4,
          },
          2.5
        );

      // SCENE 04 -> SCENE 05 (Part A): Exploded View — all components separate
      master
        .to(
          s,
          {
            explode: 1,
            caseScale: 0.88,
            caseY: -0.14,
            lidOpen: 0.45,
            leftLift: 0.9,
            rightLift: 0.9,
            earbudSpread: 0.65,
            rootRotY: 0.42,
            budSpin: 0.2,
            duration: 1.2,
          },
          3.9
        )
        .to(
          ct,
          {
            posX: 1.7,
            posY: 0.65,
            posZ: 3.9,
            lookX: 0,
            lookY: 0.2,
            lookZ: 0,
            mobileZBoost: 1.45,
            duration: 1.2,
          },
          3.9
        );

      // SCENE 05 (Part B) -> SCENE 06: Components reassemble & bright Pearl studio reveals colors
      master
        .to(
          s,
          {
            explode: 0,
            lidOpen: 0.88,
            leftLift: 0.42,
            rightLift: 0.42,
            earbudSpread: 0.1,
            caseScale: 1,
            caseY: 0,
            rootRotY: -0.35,
            rootRotX: 0.04,
            spinSpeed: 0.08,
            duration: 1.3,
          },
          5.1
        )
        .to(
          ct,
          {
            posX: -0.95,
            posY: 0.78,
            posZ: 3.6,
            lookX: 0.12,
            lookY: 0.18,
            lookZ: 0,
            mobileZBoost: 1.3,
            duration: 1.3,
          },
          5.1
        )
        .to(
          storyBgRef.current,
          {
            backgroundColor: '#F5F3ED',
            duration: 0.75,
            ease: 'power2.inOut',
          },
          5.35
        );

      // 3. Mode Switchers for Persistent Canvas across Page Sections
      ScrollTrigger.create({
        trigger: '#story-stage',
        start: 'top bottom',
        end: 'bottom 55%',
        onEnter: () => setSceneMode('story'),
        onEnterBack: () => setSceneMode('story'),
      });

      ScrollTrigger.create({
        trigger: '#scene-07',
        start: 'top 55%',
        end: 'bottom 45%',
        onEnter: () => {
          setSceneMode('playground');
          setIsLightNav(playgroundState.bgId !== 'obsidian');
        },
        onEnterBack: () => {
          setSceneMode('playground');
          setIsLightNav(playgroundState.bgId !== 'obsidian');
        },
      });

      ScrollTrigger.create({
        trigger: '#mid-editorial-band',
        start: 'top 55%',
        end: 'bottom 45%',
        onEnter: () => {
          setSceneMode('hidden');
          setIsLightNav(false);
        },
        onEnterBack: () => {
          setSceneMode('hidden');
        },
      });

      ScrollTrigger.create({
        trigger: '#scene-09',
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => setIsLightNav(true),
        onEnterBack: () => setIsLightNav(true),
      });

      ScrollTrigger.create({
        trigger: '#scene-08',
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => setIsLightNav(false),
        onEnterBack: () => setIsLightNav(false),
      });

      ScrollTrigger.create({
        trigger: '#scene-11',
        start: 'top 58%',
        end: 'bottom bottom',
        onEnter: () => {
          setSceneMode('finale');
          setIsLightStudio(false);
          setIsLightNav(false);
          particleOpacityRef.current = 0.85;
        },
        onEnterBack: () => {
          setSceneMode('finale');
          setIsLightStudio(false);
          setIsLightNav(false);
          particleOpacityRef.current = 0.85;
        },
      });
    });

    return () => ctx.revert();
  }, [hasWebGL, reducedMotion]);

  // Keep navbar lightness synced when user switches playground studio bg while inside Scene 07
  useEffect(() => {
    if (sceneMode === 'playground') {
      setIsLightNav(playgroundState.bgId !== 'obsidian');
    }
  }, [sceneMode, playgroundState.bgId]);

  // Scene 03 Interactive Controls
  const handleScene03Open = () => {
    setScene03LidState('open');
    gsap.to(animStateRef.current, { lidOpen: 1, duration: 0.8, ease: 'power3.out' });
  };

  const handleScene03Close = () => {
    setScene03LidState('closed');
    gsap.to(animStateRef.current, { lidOpen: 0, duration: 0.75, ease: 'power2.inOut' });
  };

  const handleScene03Rotate = () => {
    gsap.to(animStateRef.current, {
      rootRotY: animStateRef.current.rootRotY + Math.PI * 0.65,
      duration: 1.0,
      ease: 'power2.inOut',
    });
  };

  const handleResetPlaygroundCamera = () => {
    setPlaygroundState((p) => ({ ...p, zoom: isMobile ? 4.4 : 3.5 }));
    if (orbitControlsRef.current) {
      orbitControlsRef.current.object.position.set(0.75, 0.85, isMobile ? 4.4 : 3.5);
      orbitControlsRef.current.target.set(0, 0.12, 0);
      orbitControlsRef.current.update();
    }
  };

  if (!hasWebGL) {
    return (
      <>
        <Navbar isLightScene={false} isAtTop={isAtTop} />
        <WebGLFallback />
        <SoundExperienceSection />
        <LifestyleSection />
        <SpecsSection />
        <FinaleSection />
        <Footer />
      </>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#171918]">
      <LoadingScreen isLoaded={isLoaded} />
      <Navbar isLightScene={isLightNav} isAtTop={isAtTop} />

      {/* Single Persistent 3D Product Canvas */}
      <PersistentCanvas
        sceneMode={sceneMode}
        colorId={selectedColor}
        animStateRef={animStateRef}
        cameraTargetRef={cameraTargetRef}
        particleOpacityRef={particleOpacityRef}
        sweepLightRef={sweepLightRef}
        isLightStudio={
          sceneMode === 'playground' ? playgroundState.bgId !== 'obsidian' : isLightStudio
        }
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
        onReady={() => setIsLoaded(true)}
      />

      {/* SCENES 01–06: Scroll-Choreographed 3D Narrative */}
      <div
        ref={(el) => {
          storyStageRef.current = el;
          storyBgRef.current = el;
        }}
        id="story-stage"
        className="relative bg-[#171918]"
      >
        <StoryOverlayScenes
          onExploreClick={() =>
            document.querySelector('#scene-02')?.scrollIntoView({ behavior: 'smooth' })
          }
          onDiscoverClick={() =>
            document.querySelector('#scene-07')?.scrollIntoView({ behavior: 'smooth' })
          }
          scene03LidState={scene03LidState}
          onScene03Open={handleScene03Open}
          onScene03Close={handleScene03Close}
          onScene03Rotate={handleScene03Rotate}
        />
      </div>

      {/* SCENE 07: Interactive 3D Product Playground */}
      <PlaygroundSection
        playgroundState={playgroundState}
        setPlaygroundState={setPlaygroundState}
        onResetCamera={handleResetPlaygroundCamera}
      />

      {/* SCENES 08–10: Sound Waves, Editorial Lifestyle, Specifications */}
      <div id="mid-editorial-band" className="relative z-10">
        <SoundExperienceSection />
        <LifestyleSection />
        <SpecsSection />
      </div>

      {/* SCENE 11: Final Dark Studio Product Showcase */}
      <FinaleSection />

      <Footer />
      <MobileStickyBar />
    </div>
  );
}
