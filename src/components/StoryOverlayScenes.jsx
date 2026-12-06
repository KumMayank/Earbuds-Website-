import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, LockOpen, Lock, RotateCw, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLOR_VARIANTS } from '../data/productData';

const EXPLODED_PARTS = [
  'Outer Earbud Shell',
  'Silicone Ear Tip',
  'Speaker Grille',
  'Internal Acoustic Driver',
  'Charging Contacts',
  'Charging Case Lid',
  'Charging Case Body',
  'LED Indicator',
  'USB-C Port',
];

const CALLOUT_BADGES = [
  {
    id: 'tip',
    title: 'Silicone Ear Tips',
    detail: 'Soft acoustic seal geometry',
    posClass: 'top-[22%] left-[4%] sm:left-[10%]',
    lineDir: 'right',
  },
  {
    id: 'grille',
    title: 'Speaker Grille',
    detail: 'Micro-perforated acoustic mesh',
    posClass: 'top-[40%] left-[3%] sm:left-[8%]',
    lineDir: 'right',
  },
  {
    id: 'body',
    title: 'Contoured Exterior',
    detail: 'Matte soft-touch shell',
    posClass: 'top-[22%] right-[4%] sm:right-[10%]',
    lineDir: 'left',
  },
  {
    id: 'mic',
    title: 'Microphone Openings',
    detail: 'Recessed beamforming ports',
    posClass: 'top-[44%] right-[3%] sm:right-[8%]',
    lineDir: 'left',
  },
  {
    id: 'contacts',
    title: 'Charging Contacts',
    detail: 'Flush metallic stem interface',
    posClass: 'bottom-[20%] right-[6%] sm:right-[14%]',
    lineDir: 'left',
  },
];

export default function StoryOverlayScenes({
  onExploreClick,
  onDiscoverClick,
  scene03LidState,
  onScene03Open,
  onScene03Close,
  onScene03Rotate,
}) {
  const { selectedColor, setSelectedColor } = useStore();

  return (
    <div className="relative z-10 pointer-events-none">
      {/* SCENE 01 — CINEMATIC HERO */}
      <section
        id="scene-01"
        className="relative flex min-h-[115vh] flex-col justify-between px-6 pb-14 pt-28 sm:px-12 lg:px-20"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#B9DCCD]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B9DCCD]" />
              MAYANKK AIR PRO
            </p>
            <h1 className="font-display text-5xl font-semibold leading-[0.98] tracking-tight text-[#F5F3ED] sm:text-7xl lg:text-[5.25rem]">
              Sound.
              <br />
              Reimagined.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-sm md:text-right"
          >
            <p className="text-xs uppercase tracking-[0.26em] text-[#C9CBC7]/75">
              Beyond Sound. Beyond Ordinary.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#E8E8E4]/85 sm:text-base">
              Precision-engineered audio. Effortless comfort. Beautifully designed.
            </p>
          </motion.div>
        </div>

        {/* Bottom Hero Actions & Scroll Cue */}
        <div className="mx-auto mt-auto flex w-full max-w-7xl flex-col items-start justify-between gap-6 pt-32 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex flex-wrap items-center gap-3.5"
          >
            <button
              onClick={onExploreClick}
              className="rounded-full bg-[#F5F3ED] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171918] transition hover:bg-[#B9DCCD] cursor-pointer"
            >
              Explore the Experience
            </button>
            <button
              onClick={onDiscoverClick}
              className="rounded-full border border-[#F5F3ED]/25 bg-[#171918]/45 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F3ED] backdrop-blur-md transition hover:border-[#B9DCCD] hover:text-[#B9DCCD] cursor-pointer"
            >
              Discover MayankK Air Pro
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0, delay: 1.0 }}
            className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.28em] text-[#C9CBC7]/80"
          >
            <span>Scroll to Explore</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#B9DCCD]" />
            </motion.span>
          </motion.div>
        </div>
      </section>

      {/* SCENE 02 — THE REVEAL */}
      <section
        id="scene-02"
        className="relative flex min-h-[120vh] items-center px-6 py-24 sm:px-12 lg:px-20"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-12 md:flex-row md:items-end">
          <div className="max-w-lg">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B9DCCD]">
              02 / SCULPTED FORM
            </p>
            <h2 className="font-display text-4xl font-semibold leading-[1.03] text-[#F5F3ED] sm:text-6xl lg:text-7xl">
              Every Curve Has a Purpose.
            </h2>
          </div>

          <div className="max-w-xs border-l border-[#F5F3ED]/15 pl-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C9CBC7]/70">
              MAYANKK AIR PRO
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#E8E8E4]/80">
              A seamless river-pebble silhouette finished in soft-touch matte polymer with
              a precision-machined rear hinge.
            </p>
          </div>
        </div>
      </section>

      {/* SCENE 03 — OPEN THE EXPERIENCE */}
      <section
        id="scene-03"
        className="relative flex min-h-[130vh] flex-col justify-between px-6 py-24 sm:px-12 lg:px-20"
      >
        <div className="mx-auto w-full max-w-7xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B9DCCD]">
            03 / PRECISION HINGE
          </p>
          <h2 className="font-display max-w-2xl text-4xl font-semibold leading-[1.03] text-[#F5F3ED] sm:text-6xl lg:text-7xl">
            Beautifully Open. Ready to Play.
          </h2>
        </div>

        {/* Interactive Scene 03 Controls */}
        <div className="mx-auto mt-auto flex w-full max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="pointer-events-auto inline-flex flex-wrap items-center gap-2 rounded-full border border-[#F5F3ED]/15 bg-[#171918]/75 p-2 backdrop-blur-xl">
            <button
              onClick={onScene03Open}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition cursor-pointer ${
                scene03LidState === 'open'
                  ? 'bg-[#B9DCCD] text-[#171918]'
                  : 'text-[#F5F3ED] hover:bg-[#F5F3ED]/10'
              }`}
            >
              <LockOpen className="h-3.5 w-3.5" />
              Open Case
            </button>
            <button
              onClick={onScene03Close}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition cursor-pointer ${
                scene03LidState === 'closed'
                  ? 'bg-[#F5F3ED] text-[#171918]'
                  : 'text-[#F5F3ED] hover:bg-[#F5F3ED]/10'
              }`}
            >
              <Lock className="h-3.5 w-3.5" />
              Close Case
            </button>
            <button
              onClick={onScene03Rotate}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#F5F3ED] transition hover:bg-[#F5F3ED]/10 cursor-pointer"
            >
              <RotateCw className="h-3.5 w-3.5 text-[#B9DCCD]" />
              Rotate Product
            </button>
          </div>

          <p className="max-w-xs text-xs leading-relaxed text-[#C9CBC7]/80">
            Dual metallic pogo contacts, sculpted cradle wells, and a soft-diffused front LED
            welcome each earbud home.
          </p>
        </div>
      </section>

      {/* SCENE 04 — THE EARBUD REVEAL */}
      <section
        id="scene-04"
        className="relative flex min-h-[135vh] flex-col justify-between px-6 py-24 sm:px-12 lg:px-20"
      >
        <div className="mx-auto w-full max-w-7xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B9DCCD]">
            04 / ACOUSTIC ARCHITECTURE
          </p>
          <h2 className="font-display max-w-2xl text-4xl font-semibold leading-[1.03] text-[#F5F3ED] sm:text-6xl lg:text-7xl">
            Engineered for Every Detail.
          </h2>
        </div>

        {/* Animated Component Callout Badges */}
        <div className="relative mx-auto my-8 h-[42vh] w-full max-w-6xl sm:h-[48vh]">
          {CALLOUT_BADGES.map((badge, idx) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className={`absolute ${badge.posClass} hidden md:flex items-center gap-3`}
            >
              {badge.lineDir === 'left' && (
                <div className="flex items-center">
                  <span className="h-2 w-2 rounded-full bg-[#B9DCCD] shadow-[0_0_10px_#B9DCCD]" />
                  <span className="h-px w-10 bg-gradient-to-r from-[#B9DCCD] to-[#F5F3ED]/25" />
                </div>
              )}

              <div className="rounded-2xl border border-[#F5F3ED]/15 bg-[#171918]/70 px-4 py-2.5 backdrop-blur-md">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F3ED]">
                  {badge.title}
                </p>
                <p className="text-[11px] text-[#C9CBC7]/80">{badge.detail}</p>
              </div>

              {badge.lineDir === 'right' && (
                <div className="flex items-center">
                  <span className="h-px w-10 bg-gradient-to-l from-[#B9DCCD] to-[#F5F3ED]/25" />
                  <span className="h-2 w-2 rounded-full bg-[#B9DCCD] shadow-[0_0_10px_#B9DCCD]" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Mobile compact callout grid */}
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-2.5 md:hidden">
          {CALLOUT_BADGES.map((badge) => (
            <div
              key={badge.id}
              className="rounded-2xl border border-[#F5F3ED]/15 bg-[#171918]/75 p-3 backdrop-blur-md"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#B9DCCD]">
                {badge.title}
              </p>
              <p className="mt-0.5 text-[11px] text-[#C9CBC7]">{badge.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SCENE 05 — EXPLODED PRODUCT VIEW */}
      <section
        id="scene-05"
        className="relative flex min-h-[145vh] flex-col justify-between px-6 py-24 sm:px-12 lg:px-20"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B9DCCD]">
              05 / DECONSTRUCTED
            </p>
            <h2 className="font-display max-w-xl text-4xl font-semibold leading-[1.03] text-[#F5F3ED] sm:text-6xl lg:text-7xl">
              Inside the Details.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C9CBC7]/80">
              Visual layer separation showcasing outer acoustic shells, silicone tips,
              micro-perforated grilles, internal driver geometry, and case hardware.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-2 rounded-3xl border border-[#F5F3ED]/12 bg-[#171918]/65 p-5 backdrop-blur-xl sm:grid-cols-3 md:max-w-md md:grid-cols-2">
            {EXPLODED_PARTS.map((part, i) => (
              <div key={part} className="flex items-center gap-2 text-xs text-[#E8E8E4]/85">
                <span className="font-mono text-[10px] text-[#B9DCCD]">
                  0{i + 1}
                </span>
                <span>{part}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 06 — MATERIAL & COLOR EXPERIENCE (BRIGHT STUDIO) */}
      <section
        id="scene-06"
        className="relative flex min-h-[120vh] flex-col justify-between px-6 py-24 text-[#171918] sm:px-12 lg:px-20"
      >
        <div className="mx-auto w-full max-w-7xl">
          <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#171918]/60">
            <Sparkles className="h-3.5 w-3.5" />
            06 / MATERIAL STUDIO
          </p>
          <h2 className="font-display max-w-2xl text-4xl font-semibold leading-[1.03] text-[#171918] sm:text-6xl lg:text-7xl">
            Choose Your Expression.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#171918]/70 sm:text-base">
            Three signature soft-touch matte finishes paired with custom-matched silicone
            tips and precision-brushed contacts.
          </p>
        </div>

        {/* Large Interactive Color Swatches */}
        <div className="mx-auto mt-auto w-full max-w-7xl pt-24">
          <div className="pointer-events-auto grid max-w-3xl gap-3.5 sm:grid-cols-3">
            {Object.values(COLOR_VARIANTS).map((variant) => {
              const active = selectedColor === variant.id;
              return (
                <button
                  key={variant.id}
                  onClick={() => setSelectedColor(variant.id)}
                  className={`group relative flex flex-col items-start rounded-3xl border p-5 text-left transition-all duration-300 cursor-pointer ${
                    active
                      ? 'border-[#171918] bg-[#171918] text-[#F5F3ED] shadow-xl'
                      : 'border-[#171918]/12 bg-[#F5F3ED]/80 text-[#171918] backdrop-blur-md hover:border-[#171918]/40'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className="h-11 w-11 rounded-full border border-black/15 shadow-inner transition-transform duration-300 group-hover:scale-105"
                      style={{ backgroundColor: variant.swatchHex }}
                    />
                    {active && (
                      <motion.span
                        layoutId="active-swatch-pill"
                        className="rounded-full bg-[#B9DCCD] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[#171918]"
                      >
                        Selected
                      </motion.span>
                    )}
                  </div>
                  <p className="mt-4 font-display text-sm font-bold tracking-[0.12em]">
                    {variant.name}
                  </p>
                  <p
                    className={`mt-1 text-xs leading-snug ${
                      active ? 'text-[#C9CBC7]' : 'text-[#171918]/65'
                    }`}
                  >
                    {variant.accentText}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
