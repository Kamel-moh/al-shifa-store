"use client";

import React, { createContext, useContext, useState, useMemo } from "react";

export interface CartItem {
  product: any;
  quantity: number;
}

// 🌟 الـ Interface يضم كل الخصائص لتفادي أي خطأ في TypeScript
export interface CartContextType {
  cart: CartItem[];
  items: CartItem[];
  lines?: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: any, quantity?: number) => void;
  updateQuantity: (productId: number | string, quantity: number) => void;
  removeFromCart: (productId: number | string) => void;
  clearCart: () => void;
  subtotal: number;
  totalCartCount: number;
  openCheckout?: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const openCheckout = () => setIsCartOpen(true);

  const addToCart = (product: any, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { product, quantity }];
    });
    openCart();
  };

  const updateQuantity = (productId: number | string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: number | string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const subtotal = useMemo(() => {
    return cart.reduce(
      (sum, item) => sum + Number(item.product.price || 0) * item.quantity,
      0
    );
  }, [cart]);

  const totalCartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        items: cart,
        lines: cart,
        isCartOpen,
        openCart,
        closeCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        subtotal,
        totalCartCount,
        openCheckout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

2️⃣ تحديث ملف components/store/CartDrawer.tsx (الكود الكامل):

"use client";

import Image from "next/image";
import { useCart } from "./CartContext";

export default function CartDrawer() {
  const {
    cart,
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    subtotal,
    openCheckout,
  } = useCart();

  const lines = cart || items || [];

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/50 animate-fade-in"
        onClick={closeCart}
      />

      <div className="animate-slide-in absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl">
        {/* الهيدر */}
        <div className="flex items-center justify-between border-b border-[var(--color-border)] p-4">
          <h2 className="text-lg font-extrabold text-[var(--color-text)]">
            سلة التسوق 🛒
          </h2>
          <button
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--color-bg)] transition-colors"
          >
            ✕
          </button>
        </div>

        {/* حالة السلة الفارغة */}
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <span className="text-5xl">🛒</span>
            <p className="text-[var(--color-muted)]">سلتك فارغة حالياً</p>
            <button
              onClick={closeCart}
              className="rounded-full bg-[var(--color-primary)] px-6 py-2.5 text-sm font-bold text-white hover:bg-[var(--color-primary-dark)] transition-colors"
            >
              تصفح المنتجات
            </button>
          </div>
        ) : (
          <>
            {/* عناصر السلة */}
            <div className="flex-1 overflow-y-auto p-4">
              <ul className="flex flex-col gap-4">
                {lines.map((item, index) => {
                  const product = item.product;
                  const quantity = item.quantity;

                  return (
                    <li
                      key={product?.id || index}
                      className="flex gap-3 border-b border-[var(--color-border)] pb-4"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[var(--color-bg)]">
                        <Image
                          src={product?.image || "/placeholder.png"}
                          alt={product?.name || "منتج"}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <p className="text-sm font-bold text-[var(--color-text)] line-clamp-1">
                            {product?.name}
                          </p>
                          <p className="text-xs text-[var(--color-muted)]">
                            {Number(product?.price || 0).toLocaleString("ar-DZ")} دج
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-2 py-1">
                            <button
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-bg)] text-xs font-bold hover:bg-[var(--color-border)] transition-colors"
                            >
                              -
                            </button>
                            <span className="text-xs font-bold w-4 text-center">
                              {quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                              className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-bg)] text-xs font-bold hover:bg-[var(--color-border)] transition-colors"
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => removeFromCart(product.id)}
                            className="text-xs text-red-500 hover:underline font-medium"
                          >
                            حذف
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* الفوتر */}
            <div className="border-t border-[var(--color-border)] p-4 bg-[var(--color-bg)]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-[var(--color-muted)]">
                  المجموع الفرعي:
                </span>
                <span className="text-lg font-extrabold text-[var(--color-primary)]">
                  {subtotal ? Number(subtotal).toLocaleString("ar-DZ") : 0} دج
                </span>
              </div>
              <button
                onClick={() => {
                  closeCart();
                  if (openCheckout) openCheckout();
                }}
                className="w-full rounded-full bg-[var(--color-primary)] py-3 text-center text-sm font-bold text-white shadow-lg transition-transform active:scale-95 hover:bg-[var(--color-primary-dark)]"
              >
                إتمام الطلب 🛍️
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
