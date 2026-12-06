import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCT_PRICING } from '../data/productData';

export default function MobileStickyBar() {
  const { activeVariant, addToCart, selectedColor } = useStore();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#F5F3ED]/12 bg-[#171918]/92 px-4 py-3 text-[#F5F3ED] backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className="h-4 w-4 shrink-0 rounded-full border border-white/25"
            style={{ backgroundColor: activeVariant.swatchHex }}
          />
          <div>
            <p className="font-display text-xs font-semibold leading-tight">
              MayankK Air Pro
            </p>
            <p className="text-[11px] text-[#C9CBC7]">
              {activeVariant.shortName} · {PRODUCT_PRICING.currency}
              {PRODUCT_PRICING.price.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        <button
          onClick={() => addToCart(selectedColor, 1, true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#B9DCCD] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171918]"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Add to Bag
        </button>
      </div>
    </div>
  );
}
