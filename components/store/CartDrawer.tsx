"use client";

import Image from "next/image";
import { useCart } from "./CartContext";

export default function CartDrawer() {
  const {
    cart, // 👈 الخاصية المعرفة في CartContextType هي cart
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    subtotal,
    openCheckout,
  } = useCart();

  // مصفوفة عناصر السلة
  const lines = cart || [];

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* خلفية شبه شفافة للإغلاق عند النقر خارج النافذة */}
      <div
        className="absolute inset-0 bg-black/50 animate-fade-in"
        onClick={closeCart}
      />

      {/* النافذة الجانبية للسلة */}
      <div className="animate-slide-in absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl">
        {/* الهيدر */}
        <div className="flex items-center justify-between border-b border-[var(--color-border)] p-4">
          <h2 className="text-lg font-extrabold text-[var(--color-text)]">
            سلة التسوق 🛒
          </h2>
          <button
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--color-bg)] transition-colors"
            aria-label="إغلاق السلة"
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
            {/* قائمة العناصر */}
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
                              onClick={() =>
                                updateQuantity && updateQuantity(product.id, quantity - 1)
                              }
                              className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-bg)] text-xs font-bold hover:bg-[var(--color-border)] transition-colors"
                            >
                              -
                            </button>
                            <span className="text-xs font-bold w-4 text-center">
                              {quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity && updateQuantity(product.id, quantity + 1)
                              }
                              className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-bg)] text-xs font-bold hover:bg-[var(--color-border)] transition-colors"
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => removeFromCart && removeFromCart(product.id)}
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

            {/* الفوتر وإتمام الطلب */}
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