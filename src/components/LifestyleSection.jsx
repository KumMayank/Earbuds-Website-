import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LIFESTYLE_SCENES } from '../data/productData';

export default function LifestyleSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="scene-09"
      className="relative bg-[#F5F3ED] text-[#171918]"
    >
      {/* Editorial Intro Header */}
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-24 sm:px-12 lg:px-20">
        <div className="flex flex-col justify-between gap-6 border-b border-[#171918]/12 pb-10 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#171918]/60">
              09 / LIFESTYLE IN MOTION
            </p>
            <h2 className="font-display text-4xl font-semibold leading-[1.03] sm:text-6xl">
              Designed for Every Hour.
            </h2>
          </div>

          {/* Quick Scene Pills */}
          <div className="flex flex-wrap gap-2">
            {LIFESTYLE_SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition cursor-pointer ${
                  activeIndex === idx
                    ? 'bg-[#171918] text-[#F5F3ED]'
                    : 'border border-[#171918]/15 text-[#171918]/75 hover:border-[#171918]/45'
                }`}
              >
                {scene.chapter.split('/')[1].trim()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Interactive Full-Screen Editorial Frame */}
      <div className="mx-auto max-w-7xl px-6 pb-16 sm:px-12 lg:px-20">
        <div className="relative h-[68vh] min-h-[440px] w-full overflow-hidden rounded-[2.25rem] bg-[#171918] shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={LIFESTYLE_SCENES[activeIndex].id}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <img
                src={LIFESTYLE_SCENES[activeIndex].image}
                alt={LIFESTYLE_SCENES[activeIndex].title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171918]/85 via-[#171918]/25 to-transparent" />
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 flex h-full flex-col justify-end p-8 text-[#F5F3ED] sm:p-14">
            <motion.div
              key={`caption-${LIFESTYLE_SCENES[activeIndex].id}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="max-w-xl"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B9DCCD]">
                {LIFESTYLE_SCENES[activeIndex].chapter}
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
                {LIFESTYLE_SCENES[activeIndex].title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#E8E8E4]/85 sm:text-base">
                {LIFESTYLE_SCENES[activeIndex].subtitle}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Continuous Editorial Filmstrip Below */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {LIFESTYLE_SCENES.map((scene, idx) => (
            <button
              key={scene.id}
              onClick={() => setActiveIndex(idx)}
              className={`group overflow-hidden rounded-2xl border text-left transition-all cursor-pointer ${
                activeIndex === idx
                  ? 'border-[#171918] ring-1 ring-[#171918]'
                  : 'border-[#171918]/10 opacity-75 hover:opacity-100'
              }`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#171918]/10">
                <img
                  src={scene.image}
                  alt={scene.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="bg-[#E8E8E4]/70 p-3.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#171918]/60">
                  {scene.chapter}
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-[#171918]">
                  {scene.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
