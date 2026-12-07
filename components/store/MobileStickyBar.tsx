"use client";

import { useCart } from "./CartContext1";

export default function MobileStickyBar() {
  const { itemCount, subtotal, openCart } = useCart();

  if (itemCount === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-border)] bg-white p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] sm:hidden">
      <button
        onClick={openCart}
        className="flex w-full items-center justify-between rounded-xl bg-[var(--color-primary)] px-5 py-3 text-white"
      >
        <span className="flex items-center gap-2 text-sm font-bold">
          🛒 {itemCount} منتج في السلة
        </span>
        <span className="text-sm font-extrabold">
          {subtotal.toLocaleString("ar-DZ")} دج
        </span>
      </button>
    </div>
  );
}
