"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { useCart } from "./CartContext";

// 🌟 تعريف الواجهة محلياً لتجنب خطأ التصدير والمسارات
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
  img?: string;
  categoryIcon?: string;
  [key: string]: any;
};

interface ProductDetailModalProps {
  product: ExtendedStoreProduct | null;
  isOpen: boolean;
  initialTab?: "info" | "pricing" | string;
  onClose: () => void;
  onAddToCart?: (product: ExtendedStoreProduct, weight?: string, price?: number, quantity?: number) => void;
  onQuickOrder?: (product: ExtendedStoreProduct, weight?: string, price?: number, quantity?: number) => void;
  onOpenProtocol?: (productName: string) => void;
}

export default function ProductDetailModal({
  product,
  isOpen,
  initialTab,
  onClose,
  onAddToCart,
  onQuickOrder,
  onOpenProtocol,
}: ProductDetailModalProps) {
  // 1️⃣ استدعاء الـ Hooks في أعلى المكون دائماً (قواعد React)
  const [imgError, setImgError] = useState(false);
  const [selectedWeight, setSelectedWeight] = useState<string>(() => {
    if (product?.weightVariants && product.weightVariants.length > 0) {
      return product.weightVariants[0].weight;
    }
    return product?.unit || "قياسي";
  });

  // 2️⃣ شرط الإغلاق المبكر بعد استدعاء الـ Hooks
  if (!isOpen || !product) return null;

  const rawImage = product.image || product.img;
  const categoryIcon = product.categoryIcon || "🌿";
  const currentPrice =
    product.weightVariants?.find((v: any) => v.weight === selectedWeight)?.price ||
    product.price ||
    0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      {/* خلفية شبه شفافة للإغلاق */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* النافذة المنبثقة */}
      <div className="relative z-10 w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* زر الإغلاق العلوي */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
          aria-label="إغلاق"
        >
          ✕
        </button>

        {/* محتوى النافذة المنزلق */}
        <div className="p-6 overflow-y-auto space-y-6 max-h-[calc(92vh-80px)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* العمود الأيمن: صورة المنتج والشارات (5 أعمدة) */}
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

                {/* شارة الاستعمال الخارجي */}
                {product.isExternalOnly && (
                  <div className="absolute top-4 right-4 bg-rose-600 text-white border border-rose-400 text-xs px-3 py-1 rounded-xl font-bold shadow-lg animate-pulse">
                    ⛔ ⚠️ للاستعمال الخارجي فقط
                  </div>
                )}

                {/* شارة بلد المنشأ */}
                {product.origin && (
                  <div className="absolute bottom-4 right-4 bg-emerald-950 text-amber-300 border border-emerald-700 text-xs px-3 py-1 rounded-xl font-bold shadow-md">
                    📍 المنشأ: {product.origin}
                  </div>
                )}

                {/* شارة التقييم */}
                <div className="absolute bottom-4 left-4 bg-amber-400 text-slate-950 border border-amber-300 text-xs px-2.5 py-1 rounded-xl font-black shadow-md flex items-center gap-1">
                  <span>★</span> <span>{product.rating || 4.9}</span>
                </div>
              </div>
            </div>

            {/* العمود الأيسر: تفاصيل المنتج والأزرار (7 أعمدة) */}
            <div className="md:col-span-7 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <h2 className="text-2xl font-black text-slate-900 leading-tight">
                  {product.name}
                </h2>

                {/* السعر */}
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-emerald-600">
                    {Number(currentPrice).toLocaleString("ar-DZ")} دج
                  </span>
                </div>

                {/* الوصف القصير */}
                {product.shortDescription && (
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {product.shortDescription}
                  </p>
                )}

                {/* خيارات الأوزان إن وجدت */}
                {product.weightVariants && product.weightVariants.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <label className="text-xs font-bold text-slate-700 block">
                      اختر الوزن / الحجم:
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {product.weightVariants.map((variant: any) => (
                        <button
                          key={variant.weight}
                          type="button"
                          onClick={() => setSelectedWeight(variant.weight)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                            selectedWeight === variant.weight
                              ? "border-emerald-600 bg-emerald-50 text-emerald-800 shadow-sm"
                              : "border-slate-200 text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {variant.weight}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* الفوائد وطريقة الاستعمال */}
                {product.benefits && product.benefits.length > 0 && (
                  <div className="space-y-1.5 pt-2">
                    <h4 className="text-xs font-bold text-slate-800">✨ الفوائد الأساسية:</h4>
                    <ul className="list-disc list-inside text-xs text-slate-600 space-y-1">
                      {product.benefits.map((b: string, i: number) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {product.usage && (
                  <div className="bg-emerald-50/60 rounded-2xl p-3 border border-emerald-100 text-xs text-emerald-900 mt-2">
                    <strong>💡 طريقة الاستعمال:</strong> {product.usage}
                  </div>
                )}
              </div>

              {/* أزرار الإجراءات */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100">
                {onAddToCart && (
                  <button
                    onClick={() => onAddToCart(product, selectedWeight, currentPrice)}
                    className="flex-1 bg-emerald-600 text-white font-bold py-3 px-4 rounded-2xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20 text-sm text-center"
                  >
                    إضافة للسلة 🛒
                  </button>
                )}
                {onQuickOrder && (
                  <button
                    onClick={() => onQuickOrder(product, selectedWeight, currentPrice)}
                    className="flex-1 bg-amber-500 text-white font-bold py-3 px-4 rounded-2xl hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/20 text-sm text-center"
                  >
                    طلب سريع ⚡
                  </button>
                )}
                {onOpenProtocol && (
                  <button
                    onClick={() => onOpenProtocol(product.name)}
                    className="px-4 py-3 bg-slate-100 text-slate-700 font-bold rounded-2xl hover:bg-slate-200 transition-colors text-xs text-center"
                  >
                    البروتوكول العلاجي 📜
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}