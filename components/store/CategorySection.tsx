"use client";

import React, { useState } from "react";
import ProductCard from "./ProductCard";

interface CategorySectionProps {
  categories: any[];
  products: any[];
  onSelectProduct?: (product: any) => void;
}

export default function CategorySection({
  categories,
  products,
  onSelectProduct,
}: CategorySectionProps) {
  const [activeCategorySlug, setActiveCategorySlug] = useState<string>("all");

  const filteredProducts = (products || []).filter((p) => {
    if (activeCategorySlug === "all") return true;
    return (
      p.categorySlug === activeCategorySlug ||
      p.category === activeCategorySlug ||
      p.categoryId === activeCategorySlug
    );
  });

  return (
    <div className="space-y-10 dir-rtl font-tajawal">
      {/* 1. رأس الأقسام الستة الرئيسية مع الأيقونات والأسماء */}
      <section id="categories" className="space-y-4">
        <div className="text-center space-y-1">
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            تسوق حسب الفئة
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            منتجات طبيعية ومواد خام منتقاة بعناية من أفضل المصادر والمحميات
          </p>
        </div>

        {/* شبكة كروت الأقسام الستة */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
          {(categories || []).map((cat: any) => {
            const isSelected = activeCategorySlug === cat.slug;
            return (
              <div
                key={cat.id || cat.slug}
                onClick={() => setActiveCategorySlug(isSelected ? "all" : cat.slug)}
                className={
                  "cursor-pointer group relative overflow-hidden rounded-2xl border p-3.5 text-center transition-all duration-300 flex flex-col items-center justify-between min-h-[140px] " +
                  (isSelected
                    ? "border-emerald-600 bg-emerald-900 text-white shadow-lg ring-2 ring-emerald-500/40"
                    : "border-slate-200/80 bg-white hover:border-emerald-400 hover:shadow-md text-slate-800")
                }
              >
                <div className="relative aspect-square w-12 h-12 rounded-xl overflow-hidden bg-emerald-50 flex items-center justify-center text-2xl mb-2 group-hover:scale-110 transition duration-300">
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = "none";
                      }}
                    />
                  ) : null}
                  <span className="group-has-[img[style*='display: none']]:block">
                    {cat.icon || "🌿"}
                  </span>
                </div>

                <h4 className={"text-xs font-black line-clamp-2 leading-snug " + (isSelected ? "text-white" : "text-slate-900")}>
                  {cat.arabicName || cat.name}
                </h4>

                {cat.productCount !== undefined && (
                  <span className={"text-[10px] mt-1 font-semibold px-2 py-0.5 rounded-full " + (isSelected ? "bg-emerald-800 text-emerald-200" : "bg-slate-100 text-slate-500")}>
                    {cat.productCount} صنف
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. شريط فلترة الفئات الفرعية / التبويبات */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3 gap-2 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 whitespace-nowrap text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveCategorySlug("all")}
            className={
              "px-4 py-2 rounded-xl transition " +
              (activeCategorySlug === "all"
                ? "bg-emerald-800 text-white shadow-sm"
                : "bg-white text-slate-700 hover:bg-emerald-50 border border-slate-200")
            }
          >
            الكل ({products?.length || 0})
          </button>

          {(categories || []).map((cat: any) => {
            const isSelected = activeCategorySlug === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setActiveCategorySlug(cat.slug)}
                className={
                  "px-3.5 py-2 rounded-xl transition " +
                  (isSelected
                    ? "bg-emerald-800 text-white shadow-sm font-black"
                    : "bg-white text-slate-600 hover:bg-emerald-50 border border-slate-200/80")
                }
              >
                {cat.arabicName || cat.name}
              </button>
            );
          })}
        </div>

        <span className="hidden sm:inline-block text-xs font-bold text-slate-400 whitespace-nowrap">
          عرض {filteredProducts.length} منتج
        </span>
      </div>

      {/* 3. شبكة عرض المنتجات الكاملة */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((product: any) => (
            <ProductCard
              key={product.id || product.slug || product.name}
              product={product}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200 space-y-3">
          <span className="text-5xl block">🌿</span>
          <h4 className="text-base font-bold text-slate-700">لا توجد منتجات مطابقة لهذا القسم حالياً</h4>
          <p className="text-xs text-slate-400">يرجى اختيار قسم آخر أو الضغط على "الكل" لمشاهدة جميع أصناف العطارة.</p>
          <button
            onClick={() => setActiveCategorySlug("all")}
            className="mt-2 inline-block px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold shadow-sm"
          >
            عرض جميع المنتجات
          </button>
        </div>
      )}
    </div>
  );
}
