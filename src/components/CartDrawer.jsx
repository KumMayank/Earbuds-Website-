import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLOR_VARIANTS, PRODUCT_PRICING } from '../data/productData';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    addToCart,
    selectedColor,
  } = useStore();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="fixed inset-y-0 right-0 z-[80] flex w-full max-w-md flex-col border-l border-[#F5F3ED]/12 bg-[#171918] text-[#F5F3ED] shadow-2xl"
            aria-label="Shopping Bag"
          >
            <div className="flex items-center justify-between border-b border-[#F5F3ED]/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#B9DCCD]" />
                <h2 className="font-display text-lg font-semibold">Your Bag</h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="rounded-full p-2 text-[#C9CBC7] transition hover:bg-[#F5F3ED]/10 hover:text-white cursor-pointer"
                aria-label="Close Cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#F5F3ED]/15 bg-[#F5F3ED]/5">
                    <ShoppingBag className="h-6 w-6 text-[#C9CBC7]" />
                  </div>
                  <p className="font-display text-lg font-medium">Your bag is empty</p>
                  <p className="mt-1.5 max-w-xs text-sm text-[#C9CBC7]/75">
                    Experience MayankK Air Pro in Cloud White, Mint Green, or Midnight Gray.
                  </p>
                  <button
                    onClick={() => addToCart(selectedColor, 1, true)}
                    className="mt-6 rounded-full bg-[#B9DCCD] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#171918] transition hover:bg-[#F5F3ED] cursor-pointer"
                  >
                    Add {COLOR_VARIANTS[selectedColor].shortName}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <motion.div
                      layout
                      key={item.id}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-[#F5F3ED]/10 bg-[#F5F3ED]/[0.04] p-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 shadow-inner"
                          style={{ backgroundColor: item.swatchHex }}
                        >
                          <div className="h-2.5 w-2.5 rounded-full bg-[#B9DCCD]/90 shadow" />
                        </div>
                        <div>
                          <p className="font-display text-sm font-semibold">{item.name}</p>
                          <p className="text-xs text-[#C9CBC7]">{item.colorName}</p>
                          <p className="mt-1 text-xs font-medium text-[#B9DCCD]">
                            {PRODUCT_PRICING.currency}
                            {item.price.toLocaleString('en-IN')}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <button
                          onClick={() => removeFromCart(item.colorId)}
                          className="text-[#C9CBC7]/60 transition hover:text-red-300 cursor-pointer"
                          aria-label={`Remove ${item.colorName}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>

                        <div className="flex items-center gap-2 rounded-full border border-[#F5F3ED]/15 px-2 py-1">
                          <button
                            onClick={() => updateQuantity(item.colorId, -1)}
                            className="p-0.5 text-[#C9CBC7] hover:text-white cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[1.25rem] text-center text-xs font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.colorId, 1)}
                            className="p-0.5 text-[#C9CBC7] hover:text-white cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#F5F3ED]/10 bg-[#171918] px-6 py-5">
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-[#C9CBC7]">Demo Subtotal</span>
                  <span className="font-display text-lg font-semibold">
                    {PRODUCT_PRICING.currency}
                    {subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="mb-4 text-[11px] text-[#C9CBC7]/65">
                  Illustrative demo pricing · No real charges or orders are processed.
                </p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                  className="w-full rounded-full bg-[#F5F3ED] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#171918] transition hover:bg-[#B9DCCD] cursor-pointer"
                >
                  Continue to Demo Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export function CheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    subtotal,
    clearCart,
  } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setTimeout(() => setSubmitted(false), 300);
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            className="relative w-full max-w-lg rounded-3xl border border-[#F5F3ED]/15 bg-[#171918] p-6 text-[#F5F3ED] shadow-2xl sm:p-8"
          >
            <button
              onClick={handleClose}
              className="absolute right-5 top-5 rounded-full p-2 text-[#C9CBC7] hover:bg-[#F5F3ED]/10 cursor-pointer"
              aria-label="Close Checkout"
            >
              <X className="h-5 w-5" />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-[#B9DCCD]" />
                <h3 className="font-display text-2xl font-semibold">
                  Demo Experience Complete
                </h3>
                <p className="mt-2 text-sm text-[#C9CBC7]">
                  This is a demonstration storefront for MayankK Air Pro. No real payment was
                  collected and no physical order has been placed.
                </p>
                <button
                  onClick={handleClose}
                  className="mt-7 rounded-full bg-[#B9DCCD] px-8 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#171918] cursor-pointer"
                >
                  Return to Experience
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <span className="inline-block rounded-full border border-[#B9DCCD]/30 bg-[#B9DCCD]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B9DCCD]">
                    Interactive Demo Checkout
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold">
                    MayankK Air Pro Reservation Demo
                  </h3>
                  <p className="mt-1 text-xs text-[#C9CBC7]/75">
                    Simulated checkout preview — no real payment or transaction occurs.
                  </p>
                </div>

                <div className="space-y-2 rounded-2xl border border-[#F5F3ED]/10 bg-[#F5F3ED]/[0.03] p-4 text-xs">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span>
                        {item.name} · {item.colorName} × {item.quantity}
                      </span>
                      <span>
                        {PRODUCT_PRICING.currency}
                        {(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                  <div className="my-2 h-px bg-[#F5F3ED]/10" />
                  <div className="flex justify-between font-semibold text-[#B9DCCD]">
                    <span>Demo Total</span>
                    <span>
                      {PRODUCT_PRICING.currency}
                      {subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name (Demo)"
                    className="rounded-xl border border-[#F5F3ED]/15 bg-transparent px-4 py-3 text-sm outline-none focus:border-[#B9DCCD]"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address (Demo)"
                    className="rounded-xl border border-[#F5F3ED]/15 bg-transparent px-4 py-3 text-sm outline-none focus:border-[#B9DCCD]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#F5F3ED] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#171918] transition hover:bg-[#B9DCCD] cursor-pointer"
                >
                  Simulate Demo Order
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
