"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { useCart } from "./CartContext";
import StarRating from "./StarRating";

export default function Header({ products }: { products: Product[] }) {
  // استخراج الدعم المزدوج لـ totalCartCount و itemCount لتجنب أخطاء TypeScript
  const cartContext = useCart() as any;
  const { openCart, addToCart } = cartContext;
  const itemCount = cartContext.itemCount ?? cartContext.totalCartCount ?? 0;

  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  // تصفية نتائج البحث الحية
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return (products || [])
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.shortDescription ?? "").toLowerCase().includes(q) ||
          (p.origin ?? "").toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query, products]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        {/* شعار المتجر والعلامة التجارية */}
        <a href="#" className="flex shrink-0 items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary)] text-xl text-white">
            🌿
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="text-lg font-extrabold leading-tight text-[var(--color-primary)]">
              الشفاء الأخضر
            </span>
            <span className="text-[11px] leading-tight text-[var(--color-muted)]">
              عطارة طبيعية جزائرية
            </span>
          </span>
        </a>

        {/* شريط البحث المباشر */}
        <div className="relative flex-1">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            placeholder="ابحث عن منتج، مثال: عسل، زيت أركان..."
            className="w-full rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-5 py-2.5 text-sm outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
          />
          <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[var(--color-muted)]">
            🔍
          </span>

          {/* النافذة المنسدلة لنتائج البحث */}
          {isFocused && query.trim() && (
            <div className="absolute top-full z-50 mt-2 w-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-xl">
              {results.length === 0 ? (
                <p className="p-4 text-center text-sm text-[var(--color-muted)]">
                  لا توجد نتائج مطابقة
                </p>
              ) : (
                <ul className="max-h-96 overflow-y-auto divide-y divide-[var(--color-border)]">
                  {results.map((product) => (
                    <li
                      key={product.id}
                      className="flex items-center justify-between gap-3 p-3 hover:bg-[var(--color-bg)] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-[var(--color-bg)]">
                          <Image
                            src={product.image || "/placeholder.png"}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold text-[var(--color-text)]">
                            {product.name}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs font-bold text-[var(--color-primary)]">
                              {Number(product.price).toLocaleString("ar-DZ")} دج
                            </span>
                            {product.rating && (
                              <StarRating rating={product.rating} />
                            )}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => addToCart && addToCart(product)}
                        className="rounded-full bg-[var(--color-primary)] px-3 py-1.5 text-xs font-bold text-white hover:bg-[var(--color-primary-dark)] transition-colors shrink-0"
                      >
                        + إضـافة
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* زر السلة الجانبية */}
        <button
          onClick={openCart}
          className="relative flex h-10 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-4 text-sm font-bold text-[var(--color-text)] hover:bg-[var(--color-border)] transition-colors shrink-0"
          aria-label="فتح السلة"
        >
          <span>🛒</span>
          <span className="hidden sm:inline">السلة</span>
          {itemCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--color-primary)] px-1.5 text-xs font-extrabold text-white">
              {itemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}