import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { COLOR_VARIANTS, PRODUCT_PRICING } from '../data/productData';

const StoreContext = createContext(null);

const CART_STORAGE_KEY = 'mayankk_air_pro_cart_v1';
const WISHLIST_STORAGE_KEY = 'mayankk_air_pro_wishlist_v1';
const COLOR_STORAGE_KEY = 'mayankk_air_pro_color_v1';

export function StoreProvider({ children }) {
  const [selectedColor, setSelectedColor] = useState(() => {
    try {
      const saved = localStorage.getItem(COLOR_STORAGE_KEY);
      return saved && COLOR_VARIANTS[saved] ? saved : 'cloud';
    } catch {
      return 'cloud';
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [cartPulse, setCartPulse] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(COLOR_STORAGE_KEY, selectedColor);
    } catch {
      // ignore storage errors
    }
  }, [selectedColor]);

  const addToCart = (colorId = selectedColor, quantity = 1, openDrawer = true) => {
    const variant = COLOR_VARIANTS[colorId] || COLOR_VARIANTS.cloud;
    setCart((prev) => {
      const existing = prev.find((item) => item.colorId === variant.id);
      if (existing) {
        return prev.map((item) =>
          item.colorId === variant.id
            ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prev,
        {
          id: `mayankk-air-pro-${variant.id}`,
          name: 'MayankK Air Pro',
          colorId: variant.id,
          colorName: variant.name,
          swatchHex: variant.swatchHex,
          price: PRODUCT_PRICING.price,
          originalPrice: PRODUCT_PRICING.originalPrice,
          quantity,
        },
      ];
    });
    setCartPulse(true);
    setTimeout(() => setCartPulse(false), 650);
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const removeFromCart = (colorId) => {
    setCart((prev) => prev.filter((item) => item.colorId !== colorId));
  };

  const updateQuantity = (colorId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.colorId === colorId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (colorId = selectedColor) => {
    setWishlist((prev) =>
      prev.includes(colorId)
        ? prev.filter((id) => id !== colorId)
        : [...prev, colorId]
    );
  };

  const isWishlisted = (colorId = selectedColor) => wishlist.includes(colorId);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const value = {
    selectedColor,
    setSelectedColor,
    activeVariant: COLOR_VARIANTS[selectedColor] || COLOR_VARIANTS.cloud,
    cart,
    wishlist,
    isCartOpen,
    setIsCartOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    cartPulse,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleWishlist,
    isWishlisted,
    totalItems,
    subtotal,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
