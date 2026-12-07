"use client";

import Image from "next/image";
import { useCart } from "./CartContext1";

export default function CartDrawer() {
  const {
    lines,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    subtotal,
    openCheckout,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <div
        className="absolute inset-0 bg-black/50 animate-fade-in"
        onClick={closeCart}
      />
      <div className="animate-slide-in absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--color-border)] p-4">
          <h2 className="text-lg font-extrabold text-[var(--color-text)]">
            سلة التسوق 🛒
          </h2>
          <button
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--color-bg)]"
          >
            ✕
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <span className="text-5xl">🛒</span>
            <p className="text-[var(--color-muted)]">سلتك فارغة حالياً</p>
            <button
              onClick={closeCart}
              className="rounded-full bg-[var(--color-primary)] px-6 py-2.5 text-sm font-bold text-white hover:bg-[var(--color-primary-dark)]"
            >
              تصفح المنتجات
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4">
              <ul className="flex flex-col gap-4">
                {lines.map(({ product, quantity }) => (
                  <li
                    key={product.id}
                    className="flex gap-3 border-b border-[var(--color-border)] pb-4"
                  >
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[var(--color-bg)]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <p className="text-sm font-bold text-[var(--color-text)] line-clamp-1">
                          {product.name}
                        </p>
                        <p className="text-xs text-[var(--color-muted)]">
                          {Number(product.price).toLocaleString("ar-DZ")} دج
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-2 py-1">
                          <button
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            className="flex h-6 w-6 items-center justify-center font-bold text-[var(--color-primary)]"
                          >
                            −
                          </button>
                          <span className="min-w-5 text-center text-sm font-bold">
                            {quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            className="flex h-6 w-6 items-center justify-center font-bold text-[var(--color-primary)]"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="text-xs font-semibold text-red-600 hover:underline"
                        >
                          حذف
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--color-border)] p-4">
              <div className="mb-4 flex items-center justify-between text-base">
                <span className="font-semibold text-[var(--color-muted)]">
                  المجموع الفرعي
                </span>
                <span className="text-lg font-extrabold text-[var(--color-primary)]">
                  {subtotal.toLocaleString("ar-DZ")} دج
                </span>
              </div>
              <p className="mb-3 text-center text-xs text-[var(--color-muted)]">
                * تكلفة التوصيل تحسب حسب الولاية في الخطوة التالية
              </p>
              <button
                onClick={openCheckout}
                className="w-full rounded-xl bg-[var(--color-accent)] py-3.5 text-base font-bold text-[var(--color-primary-dark)] transition hover:bg-[var(--color-accent-dark)]"
              >
                إتمام الطلب الآن
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
