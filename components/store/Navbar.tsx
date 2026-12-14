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
  onOpenSmartHerbalist?: () => void;
  onOpenRecipes?: () => void;
  onOpenSimpleRecipes?: () => void;
  categories?: Array<{ id: string; title?: string; name?: string; icon: string; count?: number }>;
  totalProductsCount?: number;
}

export default function Navbar({
  searchTerm = "",
  searchQuery = "",
  onSearchChange = () => {},
  onClearSearch = () => {},
  selectedCategory = "all",
  onCategorySelect,
  onSelectCategory,
  cartCount = 0,
  onOpenCart = () => {},
  onOpenConsultation,
  onOpenSmartHerbalist,
  onOpenRecipes,
  onOpenSimpleRecipes,
  categories,
  totalProductsCount = 170,
}: NavbarProps) {
  const activeSearch = searchQuery || searchTerm;
  const handleCategoryClick = onCategorySelect || onSelectCategory || (() => {});

  const handleConsultClick = (query?: string) => {
    if (onOpenConsultation) onOpenConsultation(query || activeSearch);
    if (onOpenSmartHerbalist) onOpenSmartHerbalist();
  };

  const handleRecipesClick = () => {
    if (onOpenRecipes) onOpenRecipes();
    if (onOpenSimpleRecipes) onOpenSimpleRecipes();
  };

  const marqueeCss = `@keyframes marqueeScroll { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } } .marquee-track { display: flex; width: max-content; animation: marqueeScroll 45s linear infinite; } .marquee-track:hover { animation-play-state: paused; }`;

  const DEFAULT_STORE_CATEGORIES = [
    { id: "ready_formulas", title: "الخلطات والتركيبات الجاهزة الشافية", name: "الخلطات والتركيبات الجاهزة الشافية", icon: "🥣", count: 12 },
    { id: "herbs", title: "الأعشاب والنباتات الطبية والورقية", name: "الأعشاب والنباتات الطبية والورقية", icon: "🌱", count: 54 },
    { id: "oils", title: "الزيوت المعصورة والمنقوعة والهيدروسولات", name: "الزيوت المعصورة والمنقوعة والهيدروسولات", icon: "🫒", count: 24 },
    { id: "vinegar", title: "الخل العضوي والمخمرات الطبيعية", name: "الخل العضوي والمخمرات الطبيعية", icon: "🍎", count: 11 },
    { id: "formulations", title: "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة", name: "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة", icon: "🧼", count: 37 },
    { id: "raw_materials", title: "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)", name: "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)", icon: "🧪", count: 18 },
    { id: "digital_guides", title: "الأدلة والتركيبات والتوليفات الرقمية (PDF)", name: "الأدلة والتركيبات والتوليفات الرقمية (PDF)", icon: "📄", count: 6 },
  ];

  const categoriesList = categories && categories.length > 0
    ? categories
    : (STORE_CATEGORIES && Array.isArray(STORE_CATEGORIES) && STORE_CATEGORIES.length > 0 ? STORE_CATEGORIES : DEFAULT_STORE_CATEGORIES).map((c: any) => ({
        id: c.id,
        name: c.title || c.name || c.arabicName,
        title: c.title || c.name || c.arabicName,
        icon: c.icon,
        count: c.productsCount || c.productCount || c.count || 0,
      }));

    const marqueeItems = (
    <>
      <span className="flex items-center gap-1.5 shrink-0 bg-amber-950/60 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/40 shadow-sm font-black">
        <span>🕊️</span> <span>قال رسول الله ﷺ: «لِكُلِّ دَاءٍ دَوَاءٌ»</span>
      </span>
      <span className="text-amber-400/50">•</span>

      <button 
        type="button"
        onClick={() => handleConsultClick()}
        className="flex items-center gap-1.5 shrink-0 hover:text-amber-300 transition-colors cursor-pointer text-amber-200 underline decoration-amber-400/50"
      >
        <span>🩺</span> <span>الاستشارة السريرية الذكية: تشخيص وفرز أخلاطي لـ 58 تخصصاً علاجياً مع كراسة الشفاء A4</span>
      </button>
      <span className="text-amber-400/50">•</span>

      <button 
        type="button"
        onClick={handleRecipesClick}
        className="flex items-center gap-1.5 shrink-0 hover:text-amber-300 transition-colors cursor-pointer text-emerald-300 underline decoration-emerald-400/50 font-bold"
      >
        <span>💡</span> <span>مكتبة الوصفات السريعة والإسعافات المنزلية للأعراض اليومية</span>
      </button>
      <span className="text-amber-400/50">•</span>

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
        <span>💬</span> <span>طلب سريع واستفسار مباشر عبر الواتساب: <strong className="text-amber-300 font-mono">0658414949</strong></span>
      </span>
      <span className="text-amber-400/50">•</span>

      <span className="flex items-center gap-1.5 shrink-0">
        <span>⭐</span> <span>تقييم المتجر: 4.95/5 (أكثر من 1200 طلبية ناجحة لـ 69 ولاية)</span>
      </span>
      <span className="text-amber-400/50">•</span>
    </>
  );

  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-emerald-500/30 shadow-2xl dir-rtl font-tajawal" dir="rtl">
      <style dangerouslySetInnerHTML={{ __html: marqueeCss }} />

      {/* 1. Top Animated Announcement Marquee Bar */}
      <div className="bg-gradient-to-r from-emerald-950 via-amber-950 to-emerald-950 text-amber-200 text-xs font-bold py-2 border-b border-amber-500/30 overflow-hidden relative shadow-inner">
        <div className="marquee-track flex items-center gap-8 whitespace-nowrap text-[11px] sm:text-xs">
          <div className="flex items-center gap-8 shrink-0">{marqueeItems}</div>
          <div className="flex items-center gap-8 shrink-0">{marqueeItems}</div>
        </div>
      </div>

      {/* 2. Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleCategoryClick("all")}>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-700 to-amber-500 p-0.5 shadow-lg shadow-emerald-950/50 flex items-center justify-center shrink-0 overflow-hidden border border-emerald-400/40">
              <img
                src="/images/logo_al_shifa_al_akhdar.png"
                alt="لوغو الشفاء الأخضر 🇩🇿"
                className="w-full h-full object-cover rounded-[14px]"
                onError={(e) => {
                  (e.currentTarget as HTMLElement).style.display = "none";
                }}
              />
              <span className="text-2xl hidden">🌿</span>
            </div>
            <div>
              <h1 className="text-base md:text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-teal-200 leading-snug flex items-center gap-2">
                <span>الشفاء الأخضر 🇩🇿</span>
                <span className="text-[10px] font-bold text-amber-400 bg-amber-950/80 border border-amber-500/40 px-2 py-0.5 rounded-full">شحن لـ 69 ولاية</span>
              </h1>
              <p className="text-[11px] text-emerald-400/90 font-medium flex items-center gap-1.5 mt-0.5">
                <span>📜 المرجعية السريرية:</span>
                <span className="font-bold text-amber-300 underline decoration-amber-400/40">منهج الأستاذ بلال حمادي 2026</span>
              </p>
            </div>
          </div>

          {/* Mobile Quick Action Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => handleConsultClick()}
              className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 px-2.5 py-1.5 rounded-xl text-xs font-black shadow-md flex items-center gap-1 cursor-pointer transition-all"
            >
              <span>🩺</span> <span>استشارة</span>
            </button>

            <button
              type="button"
              onClick={handleRecipesClick}
              className="bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/50 text-emerald-300 px-2.5 py-1.5 rounded-xl text-xs font-bold shadow-md flex items-center gap-1 cursor-pointer transition-all"
            >
              <span>💡</span> <span>وصفات</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative bg-slate-900 border border-emerald-500/50 text-amber-300 p-2 rounded-xl text-sm shadow-md cursor-pointer"
            >
              <span>🛒</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-400 text-slate-950 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border border-white font-mono">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Global Level 1 Search Input, Consultation & Cart Controls */}
        <div className="flex items-center gap-2.5 w-full md:w-auto flex-wrap sm:flex-nowrap justify-end">
          
          {/* Level 1 Search Bar */}
          <div className="relative flex-1 md:w-72 min-w-[200px]">
            <input
              type="text"
              placeholder="ابحث عن عشبة، زيت، خل، مرهم، مرض، أو طبع..."
              value={activeSearch}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-slate-900/90 border border-emerald-500/40 rounded-2xl py-2 pr-9 pl-8 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 shadow-inner transition-all"
            />
            <span className="absolute right-3 top-2.5 text-slate-400 text-xs">🔍</span>
            {activeSearch && (
              <button
                type="button"
                onClick={onClearSearch}
                className="absolute left-2.5 top-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 w-5 h-5 rounded-full flex items-center justify-center text-[11px] transition-colors cursor-pointer"
                title="إلغاء البحث"
              >
                ✕
              </button>
            )}
          </div>

          {/* Quick Recipes Button */}
          <button
            type="button"
            onClick={handleRecipesClick}
            className="hidden md:flex bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/50 hover:border-emerald-400 text-emerald-300 font-bold px-3.5 py-2 rounded-2xl text-xs items-center gap-1.5 shrink-0 transition-all cursor-pointer shadow-md transform hover:-translate-y-0.5"
            title="تصفح مكتبة الوصفات البسيطة والإرشادات السريعة"
          >
            <span>💡</span>
            <span>وصفات سريعة</span>
          </button>

          {/* Smart Consultation Button */}
          <button
            type="button"
            onClick={() => handleConsultClick()}
            className="hidden md:flex bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black px-4 py-2 rounded-2xl text-xs items-center gap-1.5 shadow-lg shadow-amber-950/40 hover:shadow-amber-500/20 transition-all border border-amber-300/60 shrink-0 cursor-pointer transform hover:-translate-y-0.5"
          >
            <span>🩺</span>
            <span>الاستشارة الحمادية الذكية</span>
            <span className="bg-slate-950 text-amber-300 text-[10px] px-1.5 py-0.5 rounded-md font-mono">54 تخصصاً</span>
          </button>

          {/* Cart Button */}
          <button
            type="button"
            onClick={onOpenCart}
            className="hidden md:flex bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black px-4 py-2 rounded-2xl text-xs items-center gap-2 shadow-lg shadow-emerald-950/50 border border-emerald-400/40 shrink-0 transition-all cursor-pointer transform hover:-translate-y-0.5"
          >
            <span>🛒 السلة</span>
            <span className="bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full text-[10px] font-black font-mono">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* 3. Category Filter Navigation Bar - 2 Rows Grid (No Horizontal Scroll) */}
      <div className="max-w-7xl mx-auto px-4 pb-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2 border-t border-slate-800/90 pt-2 w-full">
        <button
          type="button"
          onClick={() => handleCategoryClick("all")}
          className={
            selectedCategory === "all"
              ? "w-full px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border bg-emerald-600 text-white border-emerald-400 shadow-md font-black"
              : "w-full px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border bg-slate-900/80 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white"
          }
        >
          <span>🌐 كافة الأقسام الـ 7</span>
          <span className="bg-slate-950/50 px-1.5 py-0.5 rounded-md text-[10px] text-amber-300 font-mono shrink-0">
            {totalProductsCount} صنفاً
          </span>
        </button>

        {categoriesList.map((cat: any) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryClick(cat.id)}
              className={
                isSelected
                  ? "w-full px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border bg-emerald-600 text-white border-emerald-400 shadow-md font-black"
                  : "w-full px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border bg-slate-900/80 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white"
              }
            >
              <span>{cat.icon}</span>
              <span className="truncate text-[11px] sm:text-xs">{cat.name || cat.title}</span>
              {cat.count !== undefined && (
                <span className="bg-slate-950/50 px-1.5 py-0.5 rounded-md text-[10px] text-amber-300 font-mono shrink-0">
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