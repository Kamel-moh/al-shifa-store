"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { useCart } from "./CartContext1";
import StarRating from "./StarRating";

export default function Header({ products }: { products: Product[] }) {
  const { itemCount, openCart, addToCart } = useCart();
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const results = useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.includes(q) ||
          (p.shortDescription ?? "").includes(q) ||
          (p.origin ?? "").includes(q)
      )
      .slice(0, 6);
  }, [query, products]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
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

        <div className="relative flex-1">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 150)}
            placeholder="ابحث عن منتج، مثال: عسل، زيت أركان..."
            className="w-full rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-5 py-2.5 text-sm outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
          />
          <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[var(--color-muted)]">
            🔍
          </span>

          {isFocused && query.trim() && (
            <div className="absolute top-full z-50 mt-2 w-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-xl">
              {results.length === 0 ? (
                <p className="p-4 text-center text-sm text-[var(--color-muted)]">
                  لا توجد نتائج مطابقة
                </p>
              ) : (
                <ul className="max-h-96 overflow-y-auto">
                  {results.map((product) => (
                    <li
                      key={product.id}
                      className="flex items-center gap-3 border-b border-[var(--color-border)] p-3 last:border-0 hover:bg-[var(--color-bg)]"
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-[var(--color-bg)]">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[var(--color-text)]">
                          {product.name}
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-[var(--color-primary)]">
                            {Number(product.price).toLocaleString("ar-DZ")} دج
                          </span>
                          <StarRating rating={Number(product.rating)} />
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          addToCart(product, 1);
                          setQuery("");
                        }}
                        className="shrink-0 rounded-full bg-[var(--color-primary)] px-3 py-1.5 text-xs font-bold text-white hover:bg-[var(--color-primary-dark)]"
                      >
                        أضف
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <button
          onClick={openCart}
          className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-bg)] text-xl transition hover:bg-[var(--color-border)]"
          aria-label="سلة التسوق"
        >
          🛒
          {itemCount > 0 && (
            <span className="absolute -top-1 -left-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--color-accent)] px-1 text-[11px] font-bold text-[var(--color-primary-dark)]">
              {itemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
