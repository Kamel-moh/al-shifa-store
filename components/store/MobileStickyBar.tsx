"use client";

import { useCart } from "./CartContext";

export default function MobileStickyBar() {
  const cartContext = useCart() as any;
  const { subtotal, openCart } = cartContext;
  
  // استخراج عدد المنتجات بشرط مرن ليتوافق مع كلا الاسمين
  const itemCount = cartContext.itemCount ?? cartContext.totalCartCount ?? 0;

  if (itemCount === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--color-border)] bg-white/95 p-3 backdrop-blur sm:hidden">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-[var(--color-muted)]">
            المجموع ({itemCount} منتج):
          </p>
          <p className="text-base font-extrabold text-[var(--color-primary)]">
            {Number(subtotal || 0).toLocaleString("ar-DZ")} دج
          </p>
        </div>
        <button
          onClick={openCart}
          className="flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-white shadow-lg transition active:scale-95 hover:bg-[var(--color-primary-dark)]"
        >
          <span>عرض السلة 🛒</span>
        </button>
      </div>
    </div>
  );
}