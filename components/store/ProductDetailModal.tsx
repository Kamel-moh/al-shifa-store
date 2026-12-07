"use client";

import React, { useState } from "react";
import { ExtendedStoreProduct } from "@/data/store-categories-data";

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
  if (!isOpen || !product) return null;

  const [imgError, setImgError] = useState(false);
  const [selectedWeight, setSelectedWeight] = useState(
    product.weightVariants && product.weightVariants.length > 0
      ? product.weightVariants[0].weight
      : product.unit || "قياسي"
  );

  const activeVariant = product.weightVariants?.find((v) => v.weight === selectedWeight);
  const currentPrice = activeVariant ? activeVariant.price : (product.priceDZD || product.price);
  const rawImage = product.image || product.imageUrl || product.img;

  const catStr = (product.category || "").toLowerCase();
  const categoryIcon = 
    catStr.includes("oil") || catStr === "oils" ? "🫒" :
    catStr.includes("vinegar") || catStr === "vinegar" ? "🍎" :
    catStr.includes("soap") || catStr.includes("ointment") || catStr === "formulations" ? "🧼" :
    catStr.includes("raw") || catStr === "raw_materials" ? "🧪" :
    catStr.includes("guide") || catStr === "digital_guides" ? "📜" : "🌱";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md dir-rtl font-tajawal animate-fadeIn" dir="rtl">
      <div className="relative w-full max-w-5xl max-h-[92vh] bg-white rounded-3xl shadow-2xl border border-emerald-900/20 overflow-hidden flex flex-col my-auto">
        
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-white px-6 py-4 flex items-center justify-between border-b border-emerald-700/50">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-xl">
              {categoryIcon}
            </span>
            <div>
              <h2 className="text-lg font-black text-amber-300 leading-snug">{product.name}</h2>
              <span className="text-xs text-emerald-200 font-medium">{product.arabicCategory || "الكتالوج السريري"}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-emerald-900/80 hover:bg-rose-600 text-white flex items-center justify-center font-bold text-lg transition-colors border border-emerald-700 hover:border-rose-400 cursor-pointer"
            title="إغلاق النافذة"
          >
            ✕
          </button>
        </div>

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

              {/* Safety Precautions Box (If applicable) */}
              {(product.safetyNotes || product.isExternalOnly) && (
                <div className="bg-rose-50 border-2 border-rose-300 rounded-2xl p-4 text-rose-950 space-y-2 shadow-sm">
                  <h4 className="text-xs font-black text-rose-800 flex items-center gap-1.5">
                    <span>⛔</span> <span>صندوق تحذيرات السلامة والاستعمال:</span>
                  </h4>
                  <p className="text-xs leading-relaxed font-medium">
                    {product.safetyNotes || "هذه المادة حادة وخاصة للتطبيقات والمغاطس والضمادات الخارجية حصراً، ويُمنع شربها أو بلعها نهائياً."}
                  </p>
                </div>
              )}
            </div>

            {/* Left Column: Clinical Overview, Weights, & Actions (7 cols) */}
            <div className="md:col-span-7 space-y-4">
              
              {/* Temperament Pill */}
              <div className="bg-gradient-to-r from-emerald-950 to-emerald-900 text-emerald-100 rounded-2xl p-4 shadow-sm border border-emerald-800">
                <span className="text-xs text-amber-300 font-bold block flex items-center gap-1.5 mb-1">
                  <span>✨</span> <span>الطبع والأثر الأخلاطي السريري:</span>
                </span>
                <p className="text-sm font-medium leading-relaxed">
                  {product.temperament || "متزن ومستخلص طبيعياً 100% وفق معايير الجودة والتصفية السريرية."}
                </p>
              </div>

              {/* Clinical Description Snippet */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
                <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                  <span>📜</span> <span>النبذة التعريفية الشاملة للمادة:</span>
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {product.description || "مادة طبيعية نادرة منتقاة بعناية ومفحوصة مخبرياً لضمان النقاء الكامل والتأثير العلاجي المرجو."}
                </p>
              </div>

              {/* Detailed Benefits */}
              {product.benefits && product.benefits.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                    <span>🌱</span> <span>الفوائد والاستخدامات العلاجية:</span>
                  </h4>
                  <ul className="grid grid-cols-1 gap-1.5">
                    {product.benefits.map((b, idx) => (
                      <li key={idx} className="text-xs text-slate-800 bg-emerald-50/60 border border-emerald-200/80 px-3 py-2 rounded-xl flex items-center gap-2 font-medium">
                        <span className="text-emerald-700 font-bold">✓</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Usage & Preparation Protocol */}
              {product.usageProtocol && (
                <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 space-y-1.5">
                  <h4 className="text-xs font-black text-amber-900 flex items-center gap-1.5">
                    <span>🧪</span> <span>طريقة التحضير والاستعمال المعتمدة:</span>
                  </h4>
                  <p className="text-xs text-amber-950 leading-relaxed font-medium">
                    {product.usageProtocol}
                  </p>
                </div>
              )}

              {/* Weight Selector */}
              {product.weightVariants && product.weightVariants.length > 0 && (
                <div className="space-y-2 pt-2">
                  <label className="text-xs font-black text-slate-900 block">اختر الوزن أو العبوة المطلوبة:</label>
                  <div className="flex flex-wrap gap-2">
                    {product.weightVariants.map((variant) => {
                      const isSelected = selectedWeight === variant.weight;
                      return (
                        <button
                          key={variant.weight}
                          onClick={() => setSelectedWeight(variant.weight)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                            isSelected
                              ? "bg-emerald-900 text-amber-300 border-amber-400 shadow-md scale-105"
                              : "bg-white text-slate-700 border-slate-300 hover:border-emerald-500"
                          }`}
                        >
                          {variant.weight} — <span className="font-mono">{variant.price.toLocaleString()} د.ج</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Price & Primary Action Buttons */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-slate-500 block font-bold">السعر الإجمالي:</span>
                  <span className="text-2xl font-black text-amber-600 font-mono">
                    {currentPrice.toLocaleString()} <span className="text-sm text-slate-800 font-tajawal">د.ج</span>
                  </span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      onAddToCart(product, selectedWeight, currentPrice);
                      onClose();
                    }}
                    className="flex-1 sm:flex-initial bg-slate-900 hover:bg-emerald-800 text-white px-5 py-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer active:scale-95"
                  >
                    <span>🛒</span> <span>إضافة للسلة</span>
                  </button>

                  <button
                    onClick={() => {
                      onQuickOrder(product, selectedWeight, currentPrice);
                      onClose();
                    }}
                    className="flex-1 sm:flex-initial bg-emerald-800 hover:bg-emerald-900 text-amber-300 px-5 py-3 rounded-2xl text-xs font-bold transition-all border border-emerald-700 flex items-center justify-center gap-2 shadow-md cursor-pointer active:scale-95"
                  >
                    <span>💬</span> <span>طلب واتساب</span>
                  </button>

                  <button
                    onClick={() => {
                      onOpenProtocol(product.name);
                      onClose();
                    }}
                    className="bg-amber-400 hover:bg-amber-500 text-slate-950 px-4 py-3 rounded-2xl text-xs font-black transition-all flex items-center justify-center gap-1 shadow-md cursor-pointer"
                    title="استشارة العطار الذكي"
                  >
                    <span>🧙‍♂️</span> <span>البروتوكول</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Cross-Selling Derivative Bottom Bar */}
          {product.derivatives && product.derivatives.length > 0 && (
            <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-white rounded-3xl p-4 space-y-3 border border-emerald-700/60 shadow-lg mt-4">
              <h4 className="text-xs font-black text-amber-300 flex items-center gap-2">
                <span>🌿</span> <span>متوفر أيضاً من أصل هذه النبتة (خيارات استشفائية أخرى لزيادة المبيعات):</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {product.derivatives.map((der, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      alert(`تم اختيار ${der.name} - يمكنك تصفحه مباشرة في الكتالوج!`);
                    }}
                    className="bg-emerald-900/80 hover:bg-amber-500 hover:text-slate-950 border border-emerald-600/50 p-3 rounded-2xl flex items-center justify-between cursor-pointer transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span className="text-lg">{der.icon}</span>
                      <span>{der.name}</span>
                    </div>
                    <span className="text-[10px] bg-amber-400 text-slate-950 px-2 py-0.5 rounded-lg font-black group-hover:bg-slate-950 group-hover:text-amber-300">
                      تصفح ➔
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
