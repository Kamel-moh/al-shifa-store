"use client";

import React from "react";
import { STORE_CATEGORIES } from "../../data/store-categories-data";

interface NavbarProps {
  searchTerm?: string;
  searchQuery?: string;
  onSearchChange?: (term: string) => void;
  onClearSearch?: () => void;
  selectedCategory?: string;
  onCategorySelect?: (catId: string) => void;
  onSelectCategory?: (catId: string) => void;
  cartCount?: number;
  onOpenCart?: () => void;
  onOpenConsultation?: (query?: string) => void;
  categories?: Array<{ id: string; title: string; icon: string; count?: number }>;
  totalProductsCount?: number;
}

export default function Navbar({
  searchTerm = "",
  searchQuery,
  onSearchChange = () => {},
  onClearSearch = () => {},
  selectedCategory = "all",
  onCategorySelect,
  onSelectCategory,
  cartCount = 0,
  onOpenCart = () => {},
  onOpenConsultation = () => {},
  categories,
  totalProductsCount = 150,
}: NavbarProps) {
  const currentSearch = searchQuery !== undefined ? searchQuery : searchTerm;
  const handleCategorySelect = (catId: string) => {
    if (onCategorySelect) onCategorySelect(catId);
    if (onSelectCategory) onSelectCategory(catId);
  };

  const marqueeStyle = `@keyframes marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } } .marquee-track { display: flex; width: max-content; animation: marquee 35s linear infinite; } .marquee-track:hover { animation-play-state: paused; }`;

  const fallbackCategories = STORE_CATEGORIES.map((c) => ({
    id: c.id,
    title: c.title || c.name,
    icon: c.icon,
    count: (c as any).productsCount || (c as any).count || 0,
  }));

  const safeCategories =
    categories && Array.isArray(categories) && categories.length > 0
      ? categories
      : fallbackCategories;

  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-emerald-500/30 shadow-2xl dir-rtl" dir="rtl">
      <style dangerouslySetInnerHTML={{ __html: marqueeStyle }} />

      {/* 1. Top Animated Announcement Bar */}
      <div className="bg-gradient-to-r from-emerald-950 via-amber-950 to-emerald-950 text-amber-200 text-xs font-bold py-2 border-b border-amber-500/30 overflow-hidden relative shadow-inner">
        <div className="marquee-track flex items-center gap-8 whitespace-nowrap text-[11px] sm:text-xs">
          {[1, 2].map((loopIndex) => (
            <React.Fragment key={loopIndex}>
              <span className="flex items-center gap-1.5 shrink-0">
                <span>🚚</span> <span>توصيل سريع ومضمون لـ 69 ولاية جزائرية مع إمكانية معاينة الطلب قبل الدفع</span>
              </span>
              <span className="text-amber-400/50">•</span>
              <span className="flex items-center gap-1.5 shrink-0">
                <span>📜</span> <span>برعاية وتوثيق المنهج السريري للأستاذ بلال حمادي 2026</span>
              </span>
              <span className="text-amber-400/50">•</span>
              <span className="flex items-center gap-1.5 shrink-0">
                <span>🧪</span> <span>خامات طبيعية نقية 100% مستخلصة على البارد ومفحوصة مخبرياً</span>
              </span>
              <span className="text-amber-400/50">•</span>
              <span className="flex items-center gap-1.5 shrink-0">
                <span>💬</span> <span>طلب واستفسار مباشر عبر الواتساب: <strong className="text-amber-300 font-mono">0658414949</strong></span>
              </span>
              <span className="text-amber-400/50">•</span>
              <span className="flex items-center gap-1.5 shrink-0">
                <span>⭐</span> <span>تقييم المتجر: 4.9/5 (أكثر من 1200 طلبية ناجحة)</span>
              </span>
              <span className="text-amber-400/50">•</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 2. Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleCategorySelect("all")}>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-800 p-0.5 shadow-lg flex items-center justify-center shrink-0 border border-emerald-400/40 relative overflow-hidden group">
            <img
              src="/images/logo_al_shifa_al_akhdar.png"
              alt="الشفاء الأخضر 🇩🇿"
              className="w-full h-full object-cover rounded-[14px]"
              onError={(e) => {
                // Fallback if image path fails to load
                (e.currentTarget as HTMLElement).style.display = "none";
              }}
            />
            <span className="absolute text-2xl font-bold text-white group-hover:scale-110 transition-transform hidden [.w-full:not([style*='display: none'])+&]:hidden flex items-center justify-center">🌿</span>
          </div>
          <div>
            <h1 className="text-base md:text-lg font-black text-slate-100 leading-snug flex items-center gap-2">
              <span>الشفاء الأخضر DZ</span>
              <span className="text-[10px] font-bold text-amber-300 bg-amber-500/20 border border-amber-500/40 px-2 py-0.5 rounded-full">🇩🇿 69 ولاية</span>
            </h1>
            <p className="text-[11px] text-emerald-400/90 font-medium flex items-center gap-1.5 mt-0.5">
              <span>📜 المرجع السريري المعزز بـ:</span>
              <span className="font-bold text-amber-300 underline decoration-amber-400/50">الاستشارة الحمادية الذكية 2026</span>
            </p>
          </div>
        </div>

        {/* Search, Consultation & Cart Controls */}
        <div className="flex items-center gap-2.5 w-full md:w-auto flex-wrap sm:flex-nowrap justify-end">
          {/* Search Input */}
          <div className="relative flex-1 md:w-72 min-w-[200px]">
            <input
              type="text"
              placeholder="ابحث عن عشبة، زيت، خل، مرهم، أو طبع..."
              value={currentSearch}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-slate-900/90 border border-emerald-500/40 rounded-2xl py-2 pr-9 pl-8 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 shadow-inner transition-all"
            />
            <span className="absolute right-3 top-2.5 text-slate-400 text-xs">🔍</span>
            {currentSearch && (
              <button
                onClick={onClearSearch}
                className="absolute left-2.5 top-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 w-5 h-5 rounded-full flex items-center justify-center text-[11px] transition-colors cursor-pointer"
                title="إلغاء البحث"
              >
                ✕
              </button>
            )}
          </div>

          {/* Consultation Button */}
          <button
            onClick={() => onOpenConsultation(currentSearch)}
            className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black px-4 py-2 rounded-2xl text-xs flex items-center gap-1.5 shadow-lg shadow-amber-950/40 hover:shadow-amber-500/20 transition-all border border-amber-300/60 shrink-0 cursor-pointer transform hover:-translate-y-0.5"
          >
            <span>🩺</span>
            <span>الاستشارة الحمادية الذكية</span>
            <span className="bg-slate-950 text-amber-300 text-[10px] px-1.5 py-0.5 rounded-md font-mono">40 تخصصاً</span>
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black px-4 py-2 rounded-2xl text-xs flex items-center gap-2 shadow-lg shadow-emerald-950/50 border border-emerald-400/40 shrink-0 transition-all cursor-pointer transform hover:-translate-y-0.5"
          >
            <span>🛒 السلة</span>
            <span className="bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full text-[10px] font-black font-mono">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* 3. Category Filter Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 pb-2.5 overflow-x-auto scrollbar-none flex items-center gap-2 border-t border-slate-800/90 pt-2">
        <button
          onClick={() => handleCategorySelect("all")}
          className={selectedCategory === "all" ? "px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 cursor-pointer border bg-emerald-600 text-white border-emerald-400 shadow-md font-black" : "px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 cursor-pointer border bg-slate-900/80 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white"}
        >
          <span>🌐 كافة الأقسام الـ 7</span>
          <span className="bg-slate-950/50 px-1.5 py-0.5 rounded-md text-[10px] text-amber-300 font-mono">
            {totalProductsCount} صنفاً
          </span>
        </button>

        {safeCategories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleCategorySelect(cat.id)}
              className={isSelected ? "px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 cursor-pointer border bg-emerald-600 text-white border-emerald-400 shadow-md font-black" : "px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 cursor-pointer border bg-slate-900/80 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white"}
            >
              <span>{cat.icon}</span>
              <span>{cat.title}</span>
              {cat.count !== undefined && (
                <span className="bg-slate-950/50 px-1.5 py-0.5 rounded-md text-[10px] text-amber-300 font-mono">
                  {cat.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </header>
  );
}
