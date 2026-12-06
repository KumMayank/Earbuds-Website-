import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLOR_VARIANTS, PRODUCT_PRICING } from '../data/productData';

export default function FinaleSection() {
  const {
    selectedColor,
    setSelectedColor,
    activeVariant,
    addToCart,
    setIsCheckoutOpen,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const saved = isWishlisted(selectedColor);

  return (
    <section
      id="scene-11"
      className="relative flex min-h-screen items-center bg-[#171918] px-6 py-28 text-[#F5F3ED] sm:px-12 lg:px-20"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg"
        >
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B9DCCD]">
            11 / MAYANKK AIR PRO
          </p>
          <h2 className="font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
            Your World.
            <br />
            Your Sound.
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-[#C9CBC7]/85 sm:text-base">
            Complete your everyday listening ritual with sculpted comfort, seamless case
            craftsmanship, and pure acoustic presence.
          </p>

          {/* Finish Picker */}
          <div className="mt-8 flex items-center gap-3">
            {Object.values(COLOR_VARIANTS).map((variant) => (
              <button
                key={variant.id}
                onClick={() => setSelectedColor(variant.id)}
                className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs transition cursor-pointer ${
                  selectedColor === variant.id
                    ? 'border-[#B9DCCD] bg-[#F5F3ED]/10 text-[#F5F3ED]'
                    : 'border-[#F5F3ED]/15 text-[#C9CBC7] hover:border-[#F5F3ED]/40'
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-white/25"
                  style={{ backgroundColor: variant.swatchHex }}
                />
                <span>{variant.shortName}</span>
              </button>
            ))}
          </div>

          {/* Demo Pricing */}
          <div className="mt-8 flex items-baseline gap-4">
            <span className="font-display text-4xl font-bold text-[#F5F3ED]">
              {PRODUCT_PRICING.currency}
              {PRODUCT_PRICING.price.toLocaleString('en-IN')}
            </span>
            <span className="text-lg text-[#C9CBC7]/55 line-through">
              {PRODUCT_PRICING.currency}
              {PRODUCT_PRICING.originalPrice.toLocaleString('en-IN')}
            </span>
            <span className="rounded-full bg-[#B9DCCD]/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B9DCCD]">
              {PRODUCT_PRICING.discountLabel}
            </span>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              onClick={() => addToCart(selectedColor, 1, true)}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#F5F3ED] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#171918] transition hover:bg-[#B9DCCD] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Cart
            </button>

            <button
              onClick={() => {
                addToCart(selectedColor, 1, false);
                setIsCheckoutOpen(true);
              }}
              className="rounded-full bg-[#B9DCCD] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#171918] transition hover:bg-[#F5F3ED] cursor-pointer"
            >
              Buy MayankK Air Pro
            </button>

            <button
              onClick={() => toggleWishlist(selectedColor)}
              className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition cursor-pointer ${
                saved
                  ? 'border-[#B9DCCD] bg-[#B9DCCD]/15 text-[#B9DCCD]'
                  : 'border-[#F5F3ED]/20 text-[#F5F3ED] hover:border-[#F5F3ED]/50'
              }`}
              aria-label={saved ? 'Remove from Wishlist' : 'Save to Wishlist'}
              title={`Save ${activeVariant.shortName} to Wishlist`}
            >
              <Heart className={`h-4 w-4 ${saved ? 'fill-[#B9DCCD]' : ''}`} />
            </button>
          </div>

          <p className="mt-4 text-[11px] text-[#C9CBC7]/60">
            Demo ecommerce showcase · Selected finish: {activeVariant.name}.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
