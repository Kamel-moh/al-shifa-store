"use client";

import React, { useState } from "react";
import type { Product } from "@/lib/types";

// 🌟 تعريف الواجهة محلياً لتجنب خطأ التصدير من store-categories-data
export type ExtendedStoreProduct = (Product | any) & {
  category?: string;
  weightVariants?: Array<{ weight: string; price?: number }>;
  unit?: string;
  shortDescription?: string;
  origin?: string;
  benefits?: string[];
  usage?: string;
  ingredients?: string[];
  rating?: number | string;
  isExternalOnly?: boolean;
  image?: string;
  categoryIcon?: string;
  [key: string]: any;
};

interface ProductDetailModalProps {
  product: ExtendedStoreProduct | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: ExtendedStoreProduct, weight?: string, price?: number) => void;
  onQuickOrder: (product: ExtendedStoreProduct, weight?: string, price?: number) => void;
  onOpenProtocol: (productName: string) => void;
}

export default function ProductDetailModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
  onQuickOrder,
  onOpenProtocol,
}: ProductDetailModalProps) {
  // 1️⃣ استخدام الـ Hooks في أعلى المكوّن دائماً (مطابقة لقواعد React)
  const [imgError, setImgError] = useState(false);
  const [selectedWeight, setSelectedWeight] = useState<string>(() => {
    if (product?.weightVariants && product.weightVariants.length > 0) {
      return product.weightVariants[0].weight;
    }
    return product?.unit || "قياسي";
  });

  // 2️⃣ شرط الإغلاق المبكر بعد استدعاء الـ Hooks
  if (!isOpen || !product) return null;

  // 3️⃣ تعريف المتغيرات المساعدة قبل الـ return
  const rawImage = product.image || product.img;
  const categoryIcon = product.categoryIcon || "🌿";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* زر الإغلاق العلوي */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
        >
          ✕
        </button>

        {/* Scrollable Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 max-h-[calc(92vh-130px)]">
          {/* Two-Column Master Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Right Column: Large Real Image & Badges (5 cols) */}
            <div className="md:col-span-5 space-y-4">
              <div className="relative bg-gradient-to-b from-slate-50 to-emerald-50/40 border border-slate-200 rounded-3xl p-4 flex flex-col items-center justify-center min-h-[320px] shadow-inner overflow-hidden group">
                {rawImage && !imgError ? (
                  <img
                    src={rawImage}
                    alt={product.name}
                    onError={() => setImgError(true)}
                    className="w-full h-72 sm:h-80 object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-500 p-2"
                  />
                ) : (
                  <div className="text-8xl transition-transform duration-500 group-hover:scale-110 p-6">
                    {categoryIcon}
                  </div>
                )}

                {/* Safety / Toxic Alert Badge */}
                {product.isExternalOnly && (
                  <div className="absolute top-4 right-4 bg-rose-600 text-white border border-rose-400 text-xs px-3 py-1 rounded-xl font-bold shadow-lg animate-pulse">
                    ⛔ ⚠️ للاستعمال الخارجي فقط (مادة حادة)
                  </div>
                )}

                {/* Origin Tag */}
                {product.origin && (
                  <div className="absolute bottom-4 right-4 bg-emerald-950 text-amber-300 border border-emerald-700 text-xs px-3 py-1 rounded-xl font-bold shadow-md">
                    📍 المنشأ: {product.origin}
                  </div>
                )}

                {/* Rating Badge */}
                <div className="absolute bottom-4 left-4 bg-amber-400 text-slate-950 border border-amber-300 text-xs px-2.5 py-1 rounded-xl font-black shadow-md flex items-center gap-1">
                  <span>★</span> <span>{product.rating || 4.9}</span>
                </div>
              </div>
            </div>

            {/* Left Column: Details & Actions (7 cols) */}
            <div className="md:col-span-7 space-y-4 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-black text-slate-900">{product.name}</h2>
                {product.shortDescription && (
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {product.shortDescription}
                  </p>
                )}
              </div>

              {/* أزرار الإجراءات السريعة */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => onAddToCart(product, selectedWeight)}
                  className="flex-1 bg-emerald-600 text-white font-bold py-3 px-4 rounded-2xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20"
                >
                  إضافة للسلة 🛒
                </button>
                <button
                  onClick={() => onQuickOrder(product, selectedWeight)}
                  className="flex-1 bg-amber-500 text-white font-bold py-3 px-4 rounded-2xl hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/20"
                >
                  طلب سريع ⚡
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

