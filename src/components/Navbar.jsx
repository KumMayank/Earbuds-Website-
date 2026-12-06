import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, ShoppingBag, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import { COLOR_VARIANTS } from '../data/productData';

const NAV_LINKS = [
  { label: 'Product', target: '#scene-01' },
  { label: 'Design', target: '#scene-03' },
  { label: 'Experience', target: '#scene-07' },
  { label: 'Specifications', target: '#scene-10' },
];

export default function Navbar({ isLightScene = false, isAtTop = true }) {
  const {
    selectedColor,
    setSelectedColor,
    totalItems,
    wishlist,
    setIsCartOpen,
    cartPulse,
    addToCart,
  } = useStore();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [colorPopover, setColorPopover] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleAnchor = (target) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return;
    }
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navSurfaceClass = isAtTop
    ? 'bg-transparent border-transparent text-[#F5F3ED]'
    : isLightScene
      ? 'glass-light text-[#171918] shadow-sm'
      : 'glass-dark text-[#F5F3ED] shadow-lg';

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${navSurfaceClass}`}
        aria-label="Primary Navigation"
      >
        {/* Left: MayankK Logo */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 group"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-current/25">
            <span className="h-2 w-2 rounded-full bg-[#B9DCCD] transition-transform duration-300 group-hover:scale-125" />
          </span>
          <span className="font-display text-base font-bold tracking-[0.22em]">
            MayankK
          </span>
        </Link>

        {/* Center: Anchor Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <button
              key={item.label}
              onClick={() => handleAnchor(item.target)}
              className="text-xs font-medium uppercase tracking-[0.18em] opacity-75 transition-opacity hover:opacity-100 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right: Color shortcut, Wishlist, Cart, Buy Now */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Quick Color Selector */}
          <div className="relative">
            <button
              onClick={() => setColorPopover((v) => !v)}
              className="flex items-center gap-2 rounded-full border border-current/15 px-2.5 py-1.5 text-xs transition hover:border-current/40 cursor-pointer"
              aria-label="Quick color selector"
              title="Switch Finish"
            >
              <span
                className="h-3.5 w-3.5 rounded-full border border-black/20"
                style={{ backgroundColor: COLOR_VARIANTS[selectedColor].swatchHex }}
              />
              <span className="hidden text-[11px] font-medium tracking-wider lg:inline">
                {COLOR_VARIANTS[selectedColor].shortName}
              </span>
            </button>

            <AnimatePresence>
              {colorPopover && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-3 w-48 rounded-2xl border border-[#F5F3ED]/15 bg-[#171918]/95 p-2 text-[#F5F3ED] shadow-2xl backdrop-blur-xl"
                >
                  <p className="px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#C9CBC7]/70">
                    Finish
                  </p>
                  {Object.values(COLOR_VARIANTS).map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => {
                        setSelectedColor(variant.id);
                        setColorPopover(false);
                      }}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition cursor-pointer ${
                        selectedColor === variant.id
                          ? 'bg-[#F5F3ED]/12 font-medium text-[#B9DCCD]'
                          : 'hover:bg-[#F5F3ED]/8'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-white/25"
                        style={{ backgroundColor: variant.swatchHex }}
                      />
                      <span>{variant.shortName}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Wishlist Indicator */}
          <button
            onClick={() => handleAnchor('#scene-11')}
            className="relative hidden h-9 w-9 items-center justify-center rounded-full border border-current/15 transition hover:border-current/40 sm:inline-flex cursor-pointer"
            aria-label={`Wishlist (${wishlist.length})`}
            title="Saved Finishes"
          >
            <Heart
              className={`h-4 w-4 ${wishlist.length > 0 ? 'fill-[#B9DCCD] text-[#B9DCCD]' : ''}`}
            />
            {wishlist.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#B9DCCD] text-[10px] font-bold text-[#171918]">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Trigger */}
          <motion.button
            animate={cartPulse ? { scale: [1, 1.18, 1] } : {}}
            transition={{ duration: 0.35 }}
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-current/15 transition hover:border-current/40 cursor-pointer"
            aria-label={`Open shopping bag (${totalItems} items)`}
          >
            <ShoppingBag className="h-4 w-4" />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-[#B9DCCD] px-1 text-[10px] font-bold text-[#171918]">
                {totalItems}
              </span>
            )}
          </motion.button>

          {/* Buy Now */}
          <button
            onClick={() => addToCart(selectedColor, 1, true)}
            className={`hidden rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition sm:inline-flex cursor-pointer ${
              isLightScene && !isAtTop
                ? 'bg-[#171918] text-[#F5F3ED] hover:bg-[#171918]/85'
                : 'bg-[#F5F3ED] text-[#171918] hover:bg-[#B9DCCD]'
            }`}
          >
            Buy Now
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-current/15 md:hidden cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="mt-2 rounded-3xl border border-[#F5F3ED]/15 bg-[#171918]/95 p-5 text-[#F5F3ED] shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleAnchor(item.target)}
                  className="py-2 text-left font-display text-lg font-medium tracking-wide text-[#F5F3ED]/90 hover:text-[#B9DCCD]"
                >
                  {item.label}
                </button>
              ))}
              <div className="my-2 h-px bg-[#F5F3ED]/10" />
              <div className="flex items-center justify-between gap-3">
                <Link
                  to="/specifications"
                  onClick={() => setMobileOpen(false)}
                  className="text-xs uppercase tracking-[0.18em] text-[#C9CBC7]"
                >
                  Full Spec Sheet →
                </Link>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    addToCart(selectedColor, 1, true);
                  }}
                  className="rounded-full bg-[#B9DCCD] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#171918]"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
