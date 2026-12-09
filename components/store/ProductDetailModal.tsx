"use client";

import React, { useState, useEffect } from "react";

export type ExtendedStoreProduct = any;

interface ProductDetailModalProps {
  product: ExtendedStoreProduct | null;
  isOpen: boolean;
  initialTab?: "info" | "pricing";
  onClose: () => void;
  onAddToCart?: (product: ExtendedStoreProduct, weight?: string, price?: number, quantity?: number) => void;
  onQuickOrder?: (product: ExtendedStoreProduct, weight?: string, price?: number, quantity?: number) => void;
  onOpenProtocol?: (productName: string) => void;
}

export default function ProductDetailModal({
  product,
  isOpen,
  initialTab = "info",
  onClose,
  onAddToCart,
  onQuickOrder,
  onOpenProtocol,
}: ProductDetailModalProps) {
  // 1️⃣ Hooks call at top level
  const [imgError, setImgError] = useState(false);
  const [activeTab, setActiveTab] = useState<"info" | "pricing">(initialTab);
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedWeight, setSelectedWeight] = useState<string>("");

  // Sync activeTab and selectedWeight whenever modal opens or product / initialTab changes
  useEffect(() => {
    if (isOpen && product) {
      setActiveTab(initialTab);
      setQuantity(1);
      setImgError(false);
      if (product.weightVariants && product.weightVariants.length > 0) {
        setSelectedWeight(product.weightVariants[0].weight);
      } else {
        setSelectedWeight(product.unit || "قياسي");
      }
    }
  }, [isOpen, product, initialTab]);

  // 2️⃣ Early return if closed
  if (!isOpen || !product) return null;

  const rawImage = product.image || product.img;
  const categoryIcon = product.categoryIcon || "🌿";
  
  // Calculate price based on selected weight variant
  const selectedVariant = product.weightVariants?.find((v: any) => v.weight === selectedWeight);
  const unitPrice = selectedVariant?.price || product.price || 0;
  const totalPrice = unitPrice * quantity;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md animate-fade-in font-tajawal dir-rtl" dir="rtl">
      {/* Overlay Backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col text-slate-100">
        
        {/* Modal Header Bar with Tab Navigation */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/80 bg-slate-950/80">
          {/* Tab Controls */}
          <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-2xl border border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab("info")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === "info"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-950/50"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
              }`}
            >
              <span>📖</span>
              <span>تفاصيل ونبذة الصنف</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("pricing")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === "pricing"
                  ? "bg-amber-500 text-slate-950 font-black shadow-md shadow-amber-950/50"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
              }`}
            >
              <span>⚖️</span>
              <span>استعراض الأوزان والطلب</span>
            </button>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            aria-label="إغلاق"
          >
            ✕
          </button>
        </div>

        {/* Modal Content Area */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 max-h-[calc(92vh-90px)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Right Column: Product Image Box (5 cols) */}
            <div className="md:col-span-5 space-y-4">
              <div className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-emerald-950/40 border border-slate-800 rounded-3xl p-4 flex flex-col items-center justify-center min-h-[280px] sm:min-h-[320px] shadow-inner overflow-hidden group">
                {rawImage && !imgError ? (
                  <img
                    src={rawImage}
                    alt={product.name}
                    onError={() => setImgError(true)}
                    className="w-full h-64 sm:h-72 object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500 p-2"
                  />
                ) : (
                  <div className="text-8xl transition-transform duration-500 group-hover:scale-110 p-6">
                    {categoryIcon}
                  </div>
                )}

                {/* Badges */}
                {product.isExternalOnly && (
                  <div className="absolute top-3 right-3 bg-rose-600 text-white border border-rose-400 text-[11px] px-3 py-1 rounded-xl font-bold shadow-lg animate-pulse">
                    ⛔ للاستعمال الخارجي فقط
                  </div>
                )}

                {product.origin && (
                  <div className="absolute bottom-3 right-3 bg-slate-950/90 text-amber-300 border border-emerald-600/50 text-[11px] px-3 py-1 rounded-xl font-bold shadow-md">
                    📍 المنشأ: {product.origin}
                  </div>
                )}

                <div className="absolute bottom-3 left-3 bg-amber-400 text-slate-950 border border-amber-300 text-[11px] px-2.5 py-1 rounded-xl font-black shadow-md flex items-center gap-1">
                  <span>★</span> <span>{product.rating || "4.9"}</span>
                </div>
              </div>

              {/* Temperament / Purity Badge */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3 text-center text-xs text-amber-300 font-medium">
                🌿 {product.temperament || "خامة استشفائية نقية ومفحوصة مخبرياً 100%"}
              </div>
            </div>

            {/* Left Column: Tab-Dependent Content (7 cols) */}
            <div className="md:col-span-7 flex flex-col justify-between space-y-4">
              
              {/* TAB 1: INFO & DETAILS */}
              {activeTab === "info" && (
                <div className="space-y-4 animate-fade-in">
                  <div>
                    <span className="text-[11px] bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-2.5 py-0.5 rounded-lg font-bold">
                      📖 بطاقة التعريف والفوائد الإقناعية
                    </span>
                    <h2 className="text-2xl font-black text-slate-100 leading-snug mt-1">
                      {product.name}
                    </h2>
                  </div>

                  {/* Overview / Description */}
                  <div className="bg-slate-950/60 rounded-2xl p-4 border border-slate-800/80 space-y-2">
                    <h4 className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                      <span>📌</span> <span>نبذة عن الصنف والقيمة العلاجية:</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                      {product.description || product.shortDescription || "عشبة طبيعية نادرة منتقاة بعناية فائقة لتلائم البروتوكول الاستشفائي الشامل."}
                    </p>
                  </div>

                  {/* Benefits */}
                  {product.benefits && product.benefits.length > 0 && (
                    <div className="space-y-2 bg-emerald-950/30 p-4 rounded-2xl border border-emerald-900/40">
                      <h4 className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                        <span>✨</span> <span>الفوائد الأساسية والدواعي الاستعمالية:</span>
                      </h4>
                      <ul className="grid grid-cols-1 gap-2 text-xs text-slate-200">
                        {product.benefits.map((b: string, i: number) => (
                          <li key={i} className="flex items-start gap-2 bg-slate-900/70 p-2 rounded-xl border border-slate-800">
                            <span className="text-amber-400 shrink-0">✦</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Usage Instructions */}
                  {product.usage && (
                    <div className="bg-amber-950/30 rounded-2xl p-3.5 border border-amber-500/30 text-xs text-amber-200 space-y-1">
                      <strong className="block text-amber-300 font-bold">💡 التوصيات وطريقة الاستعمال السريرية:</strong>
                      <p className="text-slate-300 leading-relaxed">{product.usage}</p>
                    </div>
                  )}

                  {/* Ingredients */}
                  {product.ingredients && product.ingredients.length > 0 && (
                    <div className="text-xs text-slate-400 space-y-1">
                      <span className="font-bold text-slate-300">🧪 المكونات والمستخلصات: </span>
                      <span>{product.ingredients.join(" • ")}</span>
                    </div>
                  )}

                  {/* Switch to Pricing Tab Action */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab("pricing")}
                      className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black py-3 px-4 rounded-2xl transition-all shadow-lg shadow-amber-950/40 text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>⚖️</span>
                      <span>استعراض خيارات الأوزان والأسعار والطلب</span>
                      <span>➔</span>
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: PRICING, WEIGHTS & PURCHASING */}
              {activeTab === "pricing" && (
                <div className="space-y-4 animate-fade-in">
                  <div>
                    <span className="text-[11px] bg-amber-950 text-amber-300 border border-amber-500/40 px-2.5 py-0.5 rounded-lg font-bold">
                      ⚖️ حدد الوزن والكمية المطلوبة
                    </span>
                    <h2 className="text-2xl font-black text-slate-100 leading-snug mt-1">
                      {product.name}
                    </h2>
                  </div>

                  {/* Weight Variants Selection */}
                  <div className="space-y-2 bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
                    <label className="text-xs font-bold text-amber-300 block">
                      اختر الوزن / العبوة المناسبة:
                    </label>
                    
                    {product.weightVariants && product.weightVariants.length > 0 ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {product.weightVariants.map((variant: any) => {
                          const isSelected = selectedWeight === variant.weight;
                          return (
                            <button
                              key={variant.weight}
                              type="button"
                              onClick={() => setSelectedWeight(variant.weight)}
                              className={`p-3 rounded-2xl border text-right transition-all flex flex-col justify-between gap-1 cursor-pointer ${
                                isSelected
                                  ? "border-emerald-500 bg-emerald-950/80 text-white shadow-lg shadow-emerald-950/50 ring-2 ring-emerald-500/30"
                                  : "border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:border-slate-700"
                              }`}
                            >
                              <span className="text-xs font-black">{variant.weight}</span>
                              <span className={`text-xs font-bold ${isSelected ? "text-amber-300" : "text-emerald-400"}`}>
                                {Number(variant.price || 0).toLocaleString("ar-DZ")} دج
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 flex justify-between items-center">
                        <span>الوزن القياسي المعياري: {product.unit || "عبوة موحدة"}</span>
                        <span className="font-bold text-emerald-400">{Number(product.price || 0).toLocaleString("ar-DZ")} دج</span>
                      </div>
                    )}
                  </div>

                  {/* Quantity Selector & Total Price Box */}
                  <div className="bg-slate-950/90 rounded-2xl p-4 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-slate-300">الكمية:</span>
                      <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1">
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          className="w-8 h-8 rounded-lg bg-slate-800 text-slate-200 font-bold hover:bg-slate-700 flex items-center justify-center cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-10 text-center font-black text-sm text-amber-300">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => q + 1)}
                          className="w-8 h-8 rounded-lg bg-slate-800 text-slate-200 font-bold hover:bg-slate-700 flex items-center justify-center cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Total Price Display */}
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block font-medium">الإجمالي المحسوب ({selectedWeight}):</span>
                      <span className="text-xl font-black text-emerald-400">
                        {Number(totalPrice).toLocaleString("ar-DZ")} دج
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2 pt-2">
                    <div className="flex flex-col sm:flex-row gap-3">
                      {onAddToCart && (
                        <button
                          type="button"
                          onClick={() => {
                            onAddToCart(product, selectedWeight, unitPrice, quantity);
                            onClose();
                          }}
                          className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-4 rounded-2xl transition-all shadow-lg shadow-emerald-950/50 text-xs sm:text-sm text-center cursor-pointer flex items-center justify-center gap-2"
                        >
                          <span>🛒</span>
                          <span>إضافة للسلة بالوزن المختار ({selectedWeight})</span>
                        </button>
                      )}

                      {onQuickOrder && (
                        <button
                          type="button"
                          onClick={() => {
                            onQuickOrder(product, selectedWeight, unitPrice, quantity);
                            onClose();
                          }}
                          className="flex-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3.5 px-4 rounded-2xl transition-all shadow-lg shadow-amber-950/50 text-xs sm:text-sm text-center cursor-pointer flex items-center justify-center gap-2"
                        >
                          <span>💬</span>
                          <span>طلب سريع مباشر</span>
                        </button>
                      )}
                    </div>

                    {onOpenProtocol && (
                      <button
                        type="button"
                        onClick={() => {
                          onOpenProtocol(product.name);
                          onClose();
                        }}
                        className="w-full py-2.5 bg-slate-950 hover:bg-slate-900 text-amber-300 font-bold rounded-2xl border border-slate-800 transition-colors text-xs text-center cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <span>🧪</span>
                        <span>عرض التوصية التشخيصية والبروتوكول العلاجي</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
