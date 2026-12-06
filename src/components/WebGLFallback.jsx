import React from 'react';
import { useStore } from '../context/StoreContext';
import { COLOR_VARIANTS, PRODUCT_PRICING } from '../data/productData';

export default function WebGLFallback() {
  const { activeVariant, setSelectedColor, addToCart } = useStore();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#171918] px-6 py-24 text-center text-[#F5F3ED]">
      <p className="mb-3 text-xs uppercase tracking-[0.32em] text-[#B9DCCD]">
        MAYANKK AIR PRO
      </p>
      <h1 className="font-display max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
        Sound. Reimagined.
      </h1>
      <p className="mt-4 max-w-lg text-sm text-[#C9CBC7] sm:text-base">
        Interactive 3D rendering requires WebGL, which is currently unavailable in this browser.
        You can still explore finishes and configure your demo order below.
      </p>

      <div
        className="mt-10 flex h-64 w-64 items-center justify-center rounded-[3rem] border border-[#F5F3ED]/15 shadow-2xl transition-colors duration-500"
        style={{ backgroundColor: activeVariant.swatchHex }}
      >
        <div className="flex flex-col items-center gap-2 text-[#171918]">
          <span
            className={`text-xs font-semibold tracking-[0.22em] ${
              activeVariant.id === 'midnight' ? 'text-[#F5F3ED]' : 'text-[#171918]'
            }`}
          >
            {activeVariant.name}
          </span>
        </div>
      </div>

      <div className="mt-8 flex items-center gap-4">
        {Object.values(COLOR_VARIANTS).map((variant) => (
          <button
            key={variant.id}
            onClick={() => setSelectedColor(variant.id)}
            className={`h-9 w-9 rounded-full border-2 transition-transform ${
              activeVariant.id === variant.id
                ? 'scale-110 border-[#B9DCCD]'
                : 'border-[#F5F3ED]/30'
            }`}
            style={{ backgroundColor: variant.swatchHex }}
            aria-label={`Select ${variant.name}`}
          />
        ))}
      </div>

      <button
        onClick={() => addToCart(activeVariant.id, 1, true)}
        className="mt-8 rounded-full bg-[#F5F3ED] px-8 py-3.5 text-sm font-medium text-[#171918] transition hover:bg-[#B9DCCD]"
      >
        Add to Cart · {PRODUCT_PRICING.currency}
        {PRODUCT_PRICING.price.toLocaleString('en-IN')}
      </button>
    </div>
  );
}
