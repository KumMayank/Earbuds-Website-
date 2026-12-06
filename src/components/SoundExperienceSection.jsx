import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AudioWaveform,
  Bluetooth,
  Ear,
  Fingerprint,
  Mic,
  VolumeX,
} from 'lucide-react';
import { SOUND_FEATURES } from '../data/productData';
import { usePrefersReducedMotion } from '../hooks/useMediaHooks';

const FEATURE_ICONS = {
  immersive: AudioWaveform,
  anc: VolumeX,
  voice: Mic,
  comfort: Ear,
  wireless: Bluetooth,
  touch: Fingerprint,
};

export default function SoundExperienceSection() {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });
  const [activeFeature, setActiveFeature] = useState('immersive');
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = null;
    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 48 }, (_, i) => ({
      x: (i / 48) * 1.1 - 0.05,
      yOffset: (Math.sin(i * 1.7) * 0.32),
      speed: 0.0005 + (i % 5) * 0.00018,
      size: 1.2 + (i % 3) * 0.8,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const centerY = height * 0.5;
      const mouseBias = pointerRef.current.active
        ? (pointerRef.current.y - 0.5) * 35
        : 0;

      // Draw 5 layered harmonic acoustic ribbons
      const waves = [
        { amp: 44, freq: 0.0045, speed: 0.9, color: 'rgba(185, 220, 205, 0.36)', width: 1.8 },
        { amp: 66, freq: 0.0032, speed: 0.65, color: 'rgba(245, 243, 237, 0.22)', width: 1.2 },
        { amp: 28, freq: 0.007, speed: 1.25, color: 'rgba(185, 220, 205, 0.52)', width: 1.4 },
        { amp: 52, freq: 0.0024, speed: 0.45, color: 'rgba(201, 203, 199, 0.14)', width: 1.0 },
      ];

      waves.forEach((w, idx) => {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 6) {
          const norm = x / width;
          const envelope = Math.sin(norm * Math.PI);
          const y =
            centerY +
            Math.sin(x * w.freq + time * w.speed + idx * 1.1) *
              (w.amp + Math.abs(mouseBias) * 0.6) *
              envelope +
            mouseBias * envelope * 0.4;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = w.color;
        ctx.lineWidth = w.width;
        ctx.stroke();
      });

      // Subtle floating frequency particles
      particles.forEach((p, idx) => {
        if (!reducedMotion) {
          p.x = (p.x + p.speed) % 1.05;
        }
        const px = p.x * width;
        const envelope = Math.sin(Math.max(0, Math.min(1, p.x)) * Math.PI);
        const py =
          centerY +
          Math.sin(px * 0.005 + time + idx) * 48 * envelope +
          p.yOffset * height * 0.5;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = idx % 2 === 0 ? 'rgba(185, 220, 205, 0.45)' : 'rgba(245, 243, 237, 0.35)';
        ctx.fill();
      });

      if (!reducedMotion) {
        time += 0.018;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <section
      id="scene-08"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
          active: true,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false;
      }}
      className="relative overflow-hidden bg-[#171918] px-6 py-28 text-[#F5F3ED] sm:px-12 lg:px-20 lg:py-36"
    >
      {/* Background Harmonic Canvas */}
      <div className="pointer-events-none absolute inset-x-0 top-12 h-96 opacity-90">
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B9DCCD]">
            08 / ACOUSTIC IMMERSION
          </p>
          <h2 className="font-display text-4xl font-semibold leading-[1.03] sm:text-6xl lg:text-7xl">
            Feel Every Frequency.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#C9CBC7]/85 sm:text-base">
            Tuned to let quiet breaths, crisp vocals, and deep ambient resonance coexist
            effortlessly in your personal soundstage.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="mt-24 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOUND_FEATURES.map((feat, idx) => {
            const Icon = FEATURE_ICONS[feat.id] || AudioWaveform;
            const isSelected = activeFeature === feat.id;
            return (
              <motion.button
                key={feat.id}
                onClick={() => setActiveFeature(feat.id)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className={`group flex flex-col items-start rounded-3xl border p-7 text-left transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'border-[#B9DCCD]/60 bg-[#F5F3ED]/[0.07]'
                    : 'border-[#F5F3ED]/10 bg-[#F5F3ED]/[0.025] hover:border-[#F5F3ED]/25'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B9DCCD]">
                    {feat.tag}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#F5F3ED]/12 bg-[#171918] text-[#B9DCCD] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-[#F5F3ED]">
                  {feat.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C9CBC7]/80">
                  {feat.description}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
