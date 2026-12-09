"use client";

import React, { useState } from "react";
import { StoreProduct } from "../../data/store-categories-data";

interface ProductCardProps {
  product: StoreProduct;
  categoryIcon?: string;
  onAddToCart?: (product: StoreProduct, weight?: string, price?: number) => void;
  onQuickOrder?: (product: StoreProduct, weight?: string, price?: number) => void;
  onOpenProtocol?: (productName: string) => void;
  onViewDetails?: (product: StoreProduct, initialTab?: "info" | "pricing") => void;
  onConsultForProduct?: (product: StoreProduct) => void;
  onSelectProduct?: (product: StoreProduct, initialTab?: "info" | "pricing") => void;
}

export default function ProductCard({
  product,
  categoryIcon = "🌿",
  onAddToCart,
  onQuickOrder,
  onOpenProtocol,
  onViewDetails,
  onConsultForProduct,
  onSelectProduct,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  const temperamentText = product.temperament || "متزن وطبيعي 100%";
  const rawImage = product.image || product.imageUrl || product.img;

  // Open modal in 'info' tab (General details, benefits, description)
  const handleOpenInfo = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (onViewDetails) onViewDetails(product, "info");
    else if (onSelectProduct) onSelectProduct(product, "info");
  };

  // Open modal in 'pricing' tab (Weights, pricing, add to cart selection)
  const handleOpenPricing = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onViewDetails) onViewDetails(product, "pricing");
    else if (onSelectProduct) onSelectProduct(product, "pricing");
  };

  const handleQuickOrder = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onQuickOrder) {
      onQuickOrder(product);
    } else {
      handleOpenPricing(e);
    }
  };

  const handleProtocol = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onOpenProtocol) {
      onOpenProtocol(product.name);
    } else if (onConsultForProduct) {
      onConsultForProduct(product);
    }
  };

  const getCategoryTheme = (cat: string) => {
    const c = (cat || "").toLowerCase();
    if (c.includes("oil") || c === "oils") {
      return { icon: "🫒", bg: "from-amber-950/80 via-slate-900 to-amber-950/60", border: "border-amber-500/40", text: "text-amber-300" };
    }
    if (c.includes("vinegar") || c === "vinegar") {
      return { icon: "🍎", bg: "from-red-950/80 via-slate-900 to-red-950/60", border: "border-red-500/40", text: "text-red-300" };
    }
    if (c.includes("soap") || c.includes("ointment") || c === "formulations") {
      return { icon: "🧼", bg: "from-teal-950/80 via-slate-900 to-teal-950/60", border: "border-teal-500/40", text: "text-teal-300" };
    }
    if (c.includes("raw") || c === "raw_materials") {
      return { icon: "🧪", bg: "from-purple-950/80 via-slate-900 to-purple-950/60", border: "border-purple-500/40", text: "text-purple-300" };
    }
    if (c.includes("ready") || c === "ready_formulas") {
      return { icon: "🥣", bg: "from-amber-900/80 via-slate-900 to-amber-950/60", border: "border-amber-400/40", text: "text-amber-200" };
    }
    if (c.includes("guide") || c === "digital_guides") {
      return { icon: "📘", bg: "from-blue-950/80 via-slate-900 to-blue-950/60", border: "border-blue-500/40", text: "text-blue-300" };
    }
    return { icon: categoryIcon || "🌿", bg: "from-emerald-950/80 via-slate-900 to-emerald-950/60", border: "border-emerald-500/40", text: "text-emerald-300" };
  };

  const theme = getCategoryTheme(product.category || product.categorySlug || "");

  return (
    <div
      onClick={() => handleOpenInfo()}
      className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/60 rounded-3xl p-4 flex flex-col justify-between gap-3.5 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-950/40 hover:-translate-y-1 group relative overflow-hidden dir-rtl cursor-pointer font-tajawal"
      dir="rtl"
    >
      {/* Product Image Box */}
      <div className={`w-full h-48 sm:h-52 rounded-2xl bg-gradient-to-br ${theme.bg} border ${theme.border} flex items-center justify-center p-2 relative overflow-hidden shadow-inner group-hover:border-emerald-400/50 transition-colors`}>
        {product.badge && (
          <span className="absolute top-2.5 right-2.5 bg-amber-400 text-slate-950 border border-amber-300 text-[10px] px-2.5 py-0.5 rounded-lg font-black shadow-md z-10">
            {product.badge}
          </span>
        )}

        {rawImage && !imgError ? (
          <img
            src={rawImage}
            alt={product.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center space-y-1">
            <span className="text-6xl sm:text-7xl drop-shadow-lg transform group-hover:scale-110 transition-transform duration-300">
              {theme.icon}
            </span>
            <span className={`text-[10px] font-bold ${theme.text} bg-slate-950/80 px-2.5 py-0.5 rounded-full border border-slate-800/80`}>
              🌿 خامة طبيعية نقية
            </span>
          </div>
        )}
      </div>

      {/* Title & Description */}
      <div className="space-y-2.5">
        <h3 className="text-sm font-black text-slate-100 group-hover:text-amber-300 transition-colors leading-snug">
          {product.name}
        </h3>

        {/* Short Description Snippet */}
        <p className="text-xs text-slate-300/90 leading-relaxed font-medium line-clamp-2">
          {product.description || temperamentText}
        </p>

        {/* Read More Details Button (Opens Info Tab) */}
        <button
          type="button"
          onClick={(e) => handleOpenInfo(e)}
          className="w-full bg-slate-950 hover:bg-emerald-950 text-emerald-300 hover:text-amber-300 font-bold text-xs py-2 px-3 rounded-xl border border-slate-800 hover:border-emerald-500/50 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm mt-1"
        >
          <span>📖</span>
          <span>اقرأ المزيد ونبذة عن الصنف</span>
          <span className="text-[10px] text-amber-400">➔</span>
        </button>
      </div>

      {/* Weights & Options Bar */}
      <div className="space-y-3 pt-3 border-t border-slate-800/80">
        {/* Button specifically for exploring weights & prices */}
        <button
          type="button"
          onClick={handleOpenPricing}
          className="w-full flex justify-between items-center gap-2 bg-amber-950/50 hover:bg-amber-900/70 border border-amber-500/40 p-2 rounded-xl transition-all cursor-pointer group/w"
        >
          <div className="flex items-center gap-1.5 text-amber-300 text-[11px] font-bold">
            <span>⚖️</span>
            <span>استعراض الأوزان والأسعار</span>
          </div>
          <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-lg font-bold flex items-center gap-1 shrink-0">
            <span>🟢</span> <span>حدد الوزن</span>
          </span>
        </button>

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-1.5 pt-1">
          {/* Add to Cart button opens pricing & weight selection tab directly */}
          <button
            type="button"
            onClick={handleOpenPricing}
            className="bg-emerald-600 hover:bg-emerald-500 text-white py-2 rounded-xl text-[11px] font-bold transition-all border border-emerald-400/50 flex items-center justify-center gap-1 shadow-md shadow-emerald-950/40 cursor-pointer"
            title="اختيار الوزن وإضافة المنتج إلى السلة"
          >
            <span>🛒</span> <span>أضف للسلة</span>
          </button>

          <button
            type="button"
            onClick={handleQuickOrder}
            className="bg-emerald-950 hover:bg-emerald-900 text-emerald-300 py-2 rounded-xl text-[11px] font-bold transition-all border border-emerald-500/40 flex items-center justify-center gap-1 text-center shadow-sm cursor-pointer"
            title="طلب سريع مباشر عبر الواتساب"
          >
            <span>💬</span> <span>طلب</span>
          </button>

          <button
            type="button"
            onClick={handleProtocol}
            className="bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-slate-950 py-2 rounded-xl text-[11px] font-black transition-all border border-amber-500/40 flex items-center justify-center gap-1 text-center shadow-sm cursor-pointer"
            title="عرض التشخيص والبروتوكول العلاجي في الاستشارة الحمادية"
          >
            <span>🧪</span> <span>بروتوكول</span>
          </button>
        </div>
      </div>
    </div>
  );
}
