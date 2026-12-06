import React from 'react';
import {
  ArrowLeftRight,
  Lock,
  LockOpen,
  Move,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLOR_VARIANTS, PLAYGROUND_BACKGROUNDS } from '../data/productData';

export default function PlaygroundSection({
  playgroundState,
  setPlaygroundState,
  onResetCamera,
}) {
  const { selectedColor, setSelectedColor } = useStore();

  const currentBg =
    PLAYGROUND_BACKGROUNDS.find((b) => b.id === playgroundState.bgId) ||
    PLAYGROUND_BACKGROUNDS[0];
  const isLight = currentBg.id !== 'obsidian';

  const toggleLid = () =>
    setPlaygroundState((p) => ({ ...p, lidOpen: !p.lidOpen }));

  const toggleLeftBud = () =>
    setPlaygroundState((p) => ({
      ...p,
      lidOpen: !p.leftOut ? true : p.lidOpen,
      leftOut: !p.leftOut,
    }));

  const toggleRightBud = () =>
    setPlaygroundState((p) => ({
      ...p,
      lidOpen: !p.rightOut ? true : p.lidOpen,
      rightOut: !p.rightOut,
    }));

  const returnAllBuds = () =>
    setPlaygroundState((p) => ({ ...p, leftOut: false, rightOut: false }));

  const adjustZoom = (delta) =>
    setPlaygroundState((p) => ({
      ...p,
      zoom: Math.max(2.1, Math.min(5.6, Number((p.zoom + delta).toFixed(2)))),
    }));

  return (
    <section
      id="scene-07"
      className="relative flex min-h-screen flex-col justify-between px-4 py-24 transition-colors duration-700 sm:px-10 lg:px-16"
      style={{ backgroundColor: currentBg.bg, color: currentBg.text }}
    >
      {/* Top Header Overlay (allows mobile vertical scroll swipe on header band) */}
      <div className="pointer-events-auto relative z-30 mx-auto flex w-full max-w-7xl flex-col justify-between gap-4 sm:pointer-events-none sm:flex-row sm:items-end">
        <div>
          <p
            className={`text-[11px] font-semibold uppercase tracking-[0.3em] ${
              isLight ? 'text-[#171918]/60' : 'text-[#B9DCCD]'
            }`}
          >
            07 / INTERACTIVE PLAYGROUND
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
            Inspect Every Angle.
          </h2>
        </div>

        <div
          className={`inline-flex items-center gap-2 self-start rounded-full border px-4 py-2 text-xs backdrop-blur-md ${
            isLight
              ? 'border-[#171918]/15 bg-[#F5F3ED]/75 text-[#171918]'
              : 'border-[#F5F3ED]/15 bg-[#171918]/75 text-[#E8E8E4]'
          }`}
        >
          <Move className="h-3.5 w-3.5 text-[#B9DCCD]" />
          <span>Drag to orbit · Tap lid or earbuds · Scroll stays free</span>
        </div>
      </div>

      {/* Bottom Interactive Dock */}
      <div className="pointer-events-none relative z-30 mx-auto mt-auto w-full max-w-7xl pt-[46vh] sm:pt-[50vh]">
        <div
          className={`pointer-events-auto flex flex-col gap-4 rounded-3xl border p-4 shadow-2xl backdrop-blur-xl sm:p-5 ${
            isLight
              ? 'border-[#171918]/12 bg-[#F5F3ED]/85 text-[#171918]'
              : 'border-[#F5F3ED]/15 bg-[#171918]/82 text-[#F5F3ED]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Mechanical Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={toggleLid}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition cursor-pointer ${
                  playgroundState.lidOpen
                    ? 'bg-[#B9DCCD] text-[#171918]'
                    : isLight
                      ? 'bg-[#171918]/8 hover:bg-[#171918]/15'
                      : 'bg-[#F5F3ED]/10 hover:bg-[#F5F3ED]/20'
                }`}
              >
                {playgroundState.lidOpen ? (
                  <LockOpen className="h-3.5 w-3.5" />
                ) : (
                  <Lock className="h-3.5 w-3.5" />
                )}
                {playgroundState.lidOpen ? 'Close Lid' : 'Open Lid'}
              </button>

              <button
                onClick={toggleLeftBud}
                className={`rounded-full px-3.5 py-2 text-xs font-medium transition cursor-pointer ${
                  playgroundState.leftOut
                    ? 'bg-[#B9DCCD] text-[#171918]'
                    : isLight
                      ? 'bg-[#171918]/8 hover:bg-[#171918]/15'
                      : 'bg-[#F5F3ED]/10 hover:bg-[#F5F3ED]/20'
                }`}
              >
                {playgroundState.leftOut ? 'Dock Left Bud' : 'Remove Left'}
              </button>

              <button
                onClick={toggleRightBud}
                className={`rounded-full px-3.5 py-2 text-xs font-medium transition cursor-pointer ${
                  playgroundState.rightOut
                    ? 'bg-[#B9DCCD] text-[#171918]'
                    : isLight
                      ? 'bg-[#171918]/8 hover:bg-[#171918]/15'
                      : 'bg-[#F5F3ED]/10 hover:bg-[#F5F3ED]/20'
                }`}
              >
                {playgroundState.rightOut ? 'Dock Right Bud' : 'Remove Right'}
              </button>

              {(playgroundState.leftOut || playgroundState.rightOut) && (
                <button
                  onClick={returnAllBuds}
                  className="inline-flex items-center gap-1.5 rounded-full border border-current/20 px-3.5 py-2 text-xs font-medium transition hover:border-current/50 cursor-pointer"
                >
                  <ArrowLeftRight className="h-3.5 w-3.5" />
                  Return Both
                </button>
              )}
            </div>

            {/* Zoom & Reset */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-full border border-current/15 px-2.5 py-1">
                <button
                  onClick={() => adjustZoom(0.45)}
                  className="p-1 opacity-75 hover:opacity-100 cursor-pointer"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <input
                  type="range"
                  min="2.1"
                  max="5.6"
                  step="0.05"
                  value={7.7 - playgroundState.zoom}
                  onChange={(e) =>
                    setPlaygroundState((p) => ({
                      ...p,
                      zoom: Number((7.7 - parseFloat(e.target.value)).toFixed(2)),
                    }))
                  }
                  className="h-1 w-20 accent-[#B9DCCD] cursor-pointer"
                  aria-label="Zoom level"
                />
                <button
                  onClick={() => adjustZoom(-0.45)}
                  className="p-1 opacity-75 hover:opacity-100 cursor-pointer"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                onClick={onResetCamera}
                className="inline-flex items-center gap-1.5 rounded-full border border-current/20 px-3.5 py-2 text-xs font-medium transition hover:border-current/50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Camera
              </button>
            </div>
          </div>

          <div className="h-px bg-current/10" />

          {/* Bottom Row: Colors + Studio Background Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] uppercase tracking-[0.2em] opacity-65">
                Finish:
              </span>
              {Object.values(COLOR_VARIANTS).map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => setSelectedColor(variant.id)}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition cursor-pointer ${
                    selectedColor === variant.id
                      ? 'border-[#B9DCCD] bg-[#B9DCCD]/20 font-semibold'
                      : 'border-current/15 opacity-75 hover:opacity-100'
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/20"
                    style={{ backgroundColor: variant.swatchHex }}
                  />
                  <span className="hidden sm:inline">{variant.shortName}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-[11px] uppercase tracking-[0.2em] opacity-65">
                Studio:
              </span>
              {PLAYGROUND_BACKGROUNDS.map((bgOpt) => (
                <button
                  key={bgOpt.id}
                  onClick={() =>
                    setPlaygroundState((p) => ({
                      ...p,
                      bgId: bgOpt.id,
                      envIntensity: bgOpt.envIntensity,
                    }))
                  }
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition cursor-pointer ${
                    playgroundState.bgId === bgOpt.id
                      ? 'border-[#B9DCCD] bg-[#B9DCCD]/20 font-semibold'
                      : 'border-current/15 opacity-75 hover:opacity-100'
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-current/30"
                    style={{ backgroundColor: bgOpt.swatch }}
                  />
                  <span className="hidden md:inline">{bgOpt.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
