"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { useCart } from "./CartContext";

// 🌟 تعريف الواجهة محلياً لتجنب خطأ التصدير والمسارات
export type ExtendedStoreProduct = (Product | any) & {
  category?: string;
  categorySlug?: string;
  categoryId?: string;
  weightVariants?: Array<{ weight: string; price?: number }>;
  unit?: string;
  shortDescription?: string;
  origin?: string;
  benefits?: string[];
  usage?: string;
  ingredients?: string[];
  safetyNotes?: string;
  temperament?: string;
  badge?: string;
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
  onClose: () => void;
  onAddToCart?: (product: ExtendedStoreProduct, weight?: string, price?: number) => void;
  onQuickOrder?: (product: ExtendedStoreProduct, weight?: string, price?: number) => void;
  onOpenProtocol?: (productName: string) => void;
}

export default function ProductDetailModal({
  product,
  isOpen,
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

  // فحص الارتباط السريري بالغدة النخامية وتعديل البرولاكتين
  const isPituitaryProduct =
    product.id === "prod-rf-pcos-prolactin-bardaqosh" ||
    product.id === "prod-rf-jamia-lemon-propolis" ||
    (product.name && (product.name.includes("النخامية") || product.name.includes("البرولاكتين") || product.name.includes("البردقوش"))) ||
    (product.description && (product.description.includes("النخامية") || product.description.includes("البرولاكتين")));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in dir-rtl font-tajawal">
      {/* خلفية شبه شفافة للإغلاق */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* النافذة المنبثقة */}
      <div className="relative z-10 w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col border border-emerald-100">
        {/* هيدر النافذة العلوي */}
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-amber-950 text-white px-5 py-3.5 flex items-center justify-between border-b border-emerald-800 shadow-md">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl p-1.5 bg-emerald-800/50 rounded-xl border border-emerald-700/60">
              {categoryIcon}
            </span>
            <div>
              <h3 className="text-sm sm:text-base font-black text-amber-300 flex items-center gap-2">
                <span>{product.name}</span>
                {product.badge && (
                  <span className="text-[10px] bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full font-black shadow-sm">
                    {product.badge}
                  </span>
                )}
              </h3>
              <p className="text-[11px] text-emerald-100/90 font-medium">
                مختبر الشفاء الأخضر 🇩🇿 | منهج الأستاذ بلال حمادي 2026
              </p>
            </div>
          </div>

          {/* زر الإغلاق العلوي */}
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 text-white font-black flex items-center justify-center transition cursor-pointer text-sm"
            aria-label="إغلاق"
          >
            ✕
          </button>
        </div>

        {/* محتوى النافذة المنزلق */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 max-h-[calc(92vh-70px)] bg-slate-50/50">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* العمود الأيمن: صورة المنتج والشارات (5 أعمدة) */}
            <div className="md:col-span-5 space-y-4">
              <div className="relative bg-gradient-to-b from-slate-900 to-emerald-950 border-2 border-emerald-800/80 rounded-3xl p-4 flex flex-col items-center justify-center min-h-[300px] sm:min-h-[340px] shadow-xl overflow-hidden group">
                {rawImage && !imgError ? (
                  <img
                    src={rawImage}
                    alt={product.name}
                    onError={() => setImgError(true)}
                    className="w-full h-64 sm:h-72 object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500 p-2"
                  />
                ) : (
                  <div className="text-8xl transition-transform duration-500 group-hover:scale-110 p-6 text-emerald-300">
                    {categoryIcon}
                  </div>
                )}

                {/* شارة الاستعمال الخارجي */}
                {product.isExternalOnly && (
                  <div className="absolute top-4 right-4 bg-rose-600 text-white border border-rose-400 text-xs px-3 py-1 rounded-xl font-black shadow-lg animate-pulse">
                    ⛔ ⚠️ للاستعمال الخارجي فقط
                  </div>
                )}

                {/* بلد المنشأ والمختبر */}
                <div className="absolute bottom-3 right-3 bg-emerald-900/90 text-emerald-200 border border-emerald-700/60 text-[10px] px-2.5 py-1 rounded-lg font-bold backdrop-blur-sm">
                  🏢 {product.origin || "مختبر الشفاء الأخضر 🇩🇿"}
                </div>
              </div>

              {/* المزاج الأخلاطي السائد للمنتج */}
              {product.temperament && (
                <div className="bg-emerald-950 text-white p-3.5 rounded-2xl border border-emerald-800 text-xs space-y-1 shadow-md">
                  <span className="font-black text-amber-300 flex items-center gap-1.5">
                    <span>🔮 المزاج الأخلاطي السائد:</span>
                  </span>
                  <p className="text-[11px] text-emerald-100 font-medium leading-relaxed">
                    {product.temperament}
                  </p>
                </div>
              )}
            </div>

            {/* العمود الأيسر: تفاصيل المنتج وتنسيق الأسعار والجرعات (7 أعمدة) */}
            <div className="md:col-span-7 space-y-4">
              {/* ترويسة العنوان والسعر */}
              <div className="bg-white p-4.5 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                      {product.name}
                    </h2>
                    {product.arabicName && product.arabicName !== product.name && (
                      <p className="text-xs text-slate-500 font-medium">{product.arabicName}</p>
                    )}
                  </div>

                  <div className="text-left bg-emerald-50 px-3.5 py-1.5 rounded-2xl border border-emerald-200 shadow-inner">
                    <span className="text-xs font-bold text-slate-500 block">السعر المعتمد:</span>
                    <span className="text-lg sm:text-xl font-black text-emerald-700 font-mono">
                      {Number(currentPrice).toLocaleString("ar-DZ")} د.ج
                    </span>
                  </div>
                </div>

                {/* الوصف القصير / التفصيلي */}
                {(product.description || product.shortDescription) && (
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium pt-1 border-t border-slate-100">
                    {product.description || product.shortDescription}
                  </p>
                )}
              </div>

              {/* 🧠 شريط التوجيه السريري للسبب الجذر (الغدة النخامية) */}
              {isPituitaryProduct && (
                <div className="bg-amber-50/90 border border-amber-300 p-4 rounded-2xl space-y-2 text-amber-950 text-xs shadow-sm">
                  <h4 className="font-black text-amber-900 flex items-center gap-1.5 border-b border-amber-200 pb-1">
                    <span>🧠 التوجيه السريري للسبب الجذر (الغدة النخامية - الغدة الأم):</span>
                  </h4>
                  <p className="text-[11px] leading-relaxed font-bold">
                    هذا المنتج التخصصي يعمل مباشرة على تعديل نشاط المحور النخامي-المبيضي (🧠🌸)، وتخفيض هرمون الحليب (البرولاكتين)، وتصفية الفضول البلغمية التي تُسبب تكيس المبايض واضطراب الدورة الشهرية وطنين الأذن وفق منهج الأستاذ بلال حمادي 2026.
                  </p>
                </div>
              )}

              {/* خيارات الأوزان / الأحجام */}
              {product.weightVariants && product.weightVariants.length > 0 && (
                <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2 shadow-sm">
                  <label className="text-xs font-black text-slate-800 block flex items-center gap-1.5">
                    <span>⚖️ اختر الوزن / الحجم المفضل:</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.weightVariants.map((variant: any) => (
                      <button
                        key={variant.weight}
                        type="button"
                        onClick={() => setSelectedWeight(variant.weight)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                          selectedWeight === variant.weight
                            ? "border-emerald-600 bg-emerald-950 text-amber-300 shadow-md ring-1 ring-emerald-500"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        <span>{variant.weight}</span>
                        {variant.price && (
                          <span className="text-[10px] opacity-80 mr-1 font-mono">
                            ({variant.price} د.ج)
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* المكونات التركيبية */}
              {product.ingredients && product.ingredients.length > 0 && (
                <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-1.5 shadow-sm">
                  <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                    <span>🧪 المكونات والعناصر الشافية:</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {product.ingredients.map((ing: string, idx: number) => (
                      <span
                        key={idx}
                        className="bg-emerald-50 text-emerald-900 border border-emerald-200 text-[11px] font-bold px-2.5 py-1 rounded-lg"
                      >
                        🌿 {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* الفوائد الأساسية */}
              {product.benefits && product.benefits.length > 0 && (
                <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2 shadow-sm">
                  <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
                    <span>✨ الفوائد العلاجية السريرية:</span>
                  </h4>
                  <ul className="list-disc list-inside text-xs text-slate-700 space-y-1 font-medium">
                    {product.benefits.map((b: string, i: number) => (
                      <li key={i} className="leading-relaxed">{b}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* طريقة الاستعمال والتوقيت */}
              {product.usage && (
                <div className="bg-emerald-50/80 rounded-2xl p-4 border border-emerald-200 text-xs text-emerald-950 space-y-1 shadow-sm">
                  <h4 className="font-black text-emerald-950 flex items-center gap-1.5">
                    <span>💡 طريقة الاستعمال والجرعة المعتمدة:</span>
                  </h4>
                  <p className="text-[11px] text-emerald-900 leading-relaxed font-bold">
                    {product.usage}
                  </p>
                </div>
              )}

              {/* تنبيهات السلامة وموانع الاستعمال */}
              {product.safetyNotes && (
                <div className="bg-amber-500/10 border border-amber-400/50 rounded-2xl p-3.5 text-xs text-amber-950 space-y-1 shadow-sm">
                  <h4 className="font-black text-amber-950 flex items-center gap-1.5">
                    <span>⚠️ تنبيهات وإرشادات السلامة السريرية:</span>
                  </h4>
                  <p className="text-[11px] text-amber-900 leading-relaxed font-bold">
                    {product.safetyNotes}
                  </p>
                </div>
              )}

              {/* أزرار الإجراءات الخمسة / الرئيسية */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-3 border-t border-slate-200">
                {onAddToCart && (
                  <button
                    onClick={() => onAddToCart(product, selectedWeight, currentPrice)}
                    className="flex-1 bg-gradient-to-r from-emerald-900 to-amber-950 hover:from-emerald-950 hover:to-slate-950 text-amber-300 font-black py-3 px-4 rounded-2xl transition shadow-md cursor-pointer text-xs text-center border border-emerald-700/60"
                  >
                    إضافة للسلة 🛒 ({currentPrice} د.ج)
                  </button>
                )}
                {onQuickOrder && (
                  <button
                    onClick={() => onQuickOrder(product, selectedWeight, currentPrice)}
                    className="flex-1 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-3 px-4 rounded-2xl transition shadow-md cursor-pointer text-xs text-center border border-amber-500/80"
                  >
                    طلب سريع ⚡
                  </button>
                )}
                {onOpenProtocol && (
                  <button
                    onClick={() => onOpenProtocol(product.name)}
                    className="px-4 py-3 bg-slate-800 hover:bg-slate-900 text-white font-black rounded-2xl transition text-xs text-center cursor-pointer shadow-sm"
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
