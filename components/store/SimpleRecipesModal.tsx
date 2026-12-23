"use client";

import React, { useState, useMemo } from "react";
import {
  SimpleRecipe,
  RECIPE_CATEGORIES,
  INITIAL_SIMPLE_RECIPES,
} from "../../data/recipes-data";
import { ALL_STORE_PRODUCTS } from "../../data/store-categories-data";

interface SimpleRecipesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProductsToCart?: (productQueries: string[], recipe?: SimpleRecipe) => void;
  onSelectStoreSearch?: (query: string) => void;
}

/* ============================================================================
   1. ARABIC SEARCH NORMALIZATION HELPER (التطبيع اللغوي الترياقي الفائق)
   ============================================================================ */
function normalizeAr(str: string): string {
  if (!str) return "";
  return str
    .replace(/[ً-ٰٟ]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/[ىئ]/g, "ي")
    .replace(/^ال/, "")
    .trim()
    .toLowerCase();
}

/* ============================================================================
   2. QUICK SEARCH CHIPS DATA (اختصارات البحث الترياقي السريع)
   ============================================================================ */
const QUICK_SEARCH_CHIPS = [
  { id: "nokhama", label: "🧠 نخامية", query: "نخامية" },
  { id: "skanjabin", label: "🍷 سكنجبين", query: "سكنجبين" },
  { id: "colon", label: "🫄 قولون", query: "قولون" },
  { id: "diabetes", label: "🧪 سكري", query: "سكري" },
  { id: "pcos", label: "🌸 تكيس", query: "تكيس" },
  { id: "joints", label: "🦶 مفاصل", query: "مفاصل" },
  { id: "hair", label: "💇 شعر", query: "شعر" },
  { id: "eyes", label: "👁️ عيون", query: "عيون" },
  { id: "kidney", label: "🩺 قصور", query: "قصور" },
  { id: "heart", label: "🫀 قلب", query: "قلب" },
  { id: "piles", label: "🩸 بواسير", query: "بواسير" },
  { id: "peeling", label: "✨ تقشير", query: "تقشير" },
  { id: "talbina", label: "🍯 تلبينة", query: "تلبينة" },
  { id: "jamia", label: "👑 جامعة", query: "جامعة" },
  { id: "frankincense", label: "🌿 لبان", query: "لبان" },
];

export default function SimpleRecipesModal({
  isOpen,
  onClose,
  onAddProductsToCart,
  onSelectStoreSearch,
}: SimpleRecipesModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [addedToast, setAddedToast] = useState<string | null>(null);

  const recipes = INITIAL_SIMPLE_RECIPES;

  // Global search & filtering logic
  const categoryFilteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchCat =
        selectedCategory === "all" || recipe.category === selectedCategory;

      if (!searchQuery.trim()) return matchCat;

      const qRaw = searchQuery.trim();
      const qNorm = normalizeAr(qRaw);

      const titleNorm = normalizeAr(recipe.title);
      const matchTitle = titleNorm.includes(qNorm) || recipe.title.toLowerCase().includes(qRaw.toLowerCase());

      const matchSymptoms = recipe.symptoms.some((s) => {
        const sNorm = normalizeAr(s);
        return sNorm.includes(qNorm) || s.toLowerCase().includes(qRaw.toLowerCase());
      });

      const matchIngredients = recipe.ingredients.some((i) => {
        const iNameNorm = normalizeAr(i.name);
        const iPurpNorm = normalizeAr(i.purpose);
        return iNameNorm.includes(qNorm) || iPurpNorm.includes(qNorm) || i.name.toLowerCase().includes(qRaw.toLowerCase());
      });

      const catNorm = normalizeAr(recipe.category || "");
      const matchCategoryName = catNorm.includes(qNorm);

      const methodNorm = normalizeAr(recipe.method || "");
      const matchMethod = methodNorm.includes(qNorm);

      const matchReadyProduct = recipe.relatedReadyProduct
        ? normalizeAr(recipe.relatedReadyProduct.name).includes(qNorm) ||
          normalizeAr(recipe.relatedReadyProduct.description).includes(qNorm)
        : false;

      return matchTitle || matchSymptoms || matchIngredients || matchCategoryName || matchMethod || matchReadyProduct;
    });
  }, [recipes, selectedCategory, searchQuery]);

  // Active selected recipe for detailed display when a card is clicked
  const activeRecipe = useMemo(() => {
    if (!selectedRecipeId) return null;
    return recipes.find((r) => r.id === selectedRecipeId) || null;
  }, [selectedRecipeId, recipes]);

  if (!isOpen) return null;

  const handleShareWhatsApp = (recipe: SimpleRecipe) => {
    const ingList = recipe.ingredients
      .map((i) => "• " + i.name + " (" + i.amount + ") - " + i.purpose)
      .join("\n");
    const text =
      "🌿 *وصفة طبيعية موثوقة من الشفاء الأخضر: " + recipe.title + "*\n\n" +
      "📌 *المجال والاستعمال:* " + recipe.symptoms.join("، ") + "\n" +
      "⏱️ *التحضير:* " + recipe.prepTime + " (" + recipe.difficulty + ")\n\n" +
      "🧪 *المكونات:* \n" + ingList + "\n\n" +
      "💡 *طريقة الاستعمال:* " + recipe.method + "\n\n" +
      "🇩🇿 متجر الشفاء الأخضر — العطارة الاستشفائية 2026";

    const url = "https://api.whatsapp.com/send?text=" + encodeURIComponent(text);
    window.open(url, "_blank");
  };

  const handleCustomWhatsAppRequest = (recipe: SimpleRecipe) => {
    const ingNames = recipe.ingredients.map((i) => i.name).join(" + ");
    const text =
      "مرحباً بك! أرغب في طلب تحضير مخصص لوصفة: *" + recipe.title + "*\n" +
      "المكونات المطلوبة: " + ingNames + "\n" +
      "يرجى تزويدي بالسعر والتوافر. وشكراً!";
    const url = "https://api.whatsapp.com/send?text=" + encodeURIComponent(text);
    window.open(url, "_blank");
  };

  const handleAddAllIngredients = (recipe: SimpleRecipe) => {
    if (onAddProductsToCart) {
      onAddProductsToCart(recipe.productSearchQueries, recipe);
      setAddedToast("تمت إضافة خامات ومكونات " + recipe.title + " إلى السلة بنجاح! 🛠️🛒");
      setTimeout(() => setAddedToast(null), 3500);
    }
  };

  const handleAddReadyProductToCart = (recipe: SimpleRecipe) => {
    if (!recipe.relatedReadyProduct) return;
    const readyName = recipe.relatedReadyProduct.name;
    const foundProduct = ALL_STORE_PRODUCTS.find((p) =>
      p.name === readyName || p.name.includes(readyName) || readyName.includes(p.name)
    ) || {
      id: "ready_" + recipe.id,
      name: readyName,
      price: 3300,
      category: "ready_formulas",
      description: recipe.relatedReadyProduct.description,
      unit: "طقم مكتمل"
    };

    if (onAddProductsToCart) {
      onAddProductsToCart([foundProduct.name], recipe);
      setAddedToast("تمت إضافة الخلطة الجاهزة الموازية (" + readyName + ") إلى السلة! 🥣🛒");
      setTimeout(() => setAddedToast(null), 3500);
    }
  };

  // Helper to get category label
  const activeCategoryObj = RECIPE_CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in font-tajawal dir-rtl">
      {/* Overlay Background */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main Modal Shell */}
      <div className="relative z-10 w-full max-w-5xl bg-slate-900 border border-slate-800/90 rounded-3xl shadow-2xl overflow-hidden max-h-[95vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-slate-950 via-emerald-950/50 to-slate-950 border-b border-slate-800/90 p-3.5 sm:p-4 flex justify-between items-center shrink-0 shadow-md">
          <div className="flex items-center gap-3">
            <span className="text-2xl sm:text-3xl p-2.5 bg-emerald-950/80 border border-emerald-500/30 rounded-2xl shrink-0 shadow-inner">
              💡
            </span>
            <div>
              <h2 className="text-sm sm:text-base font-black text-slate-100 flex items-center gap-2 flex-wrap">
                <span>مكتبة الوصفات البسيطة والإرشادات الطبيعية</span>
                <span className="text-[10px] bg-emerald-900/80 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-lg shadow-sm">
                  🇩🇿 المنهج السريري
                </span>
                <span className="text-[10px] bg-amber-950/80 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-lg font-bold flex items-center gap-1 shadow-sm">
                  <span>🕊️</span> <span>قال رسول الله ﷺ: «لِكُلِّ دَاءٍ دَوَاءٌ»</span>
                </span>
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                مجربات سريرية وتداوي منزلي معتمد للأعراض والحالات الاستشفائية اليومية ({recipes.length} وصفة مفعّلة)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center bg-slate-800/90 hover:bg-rose-950 text-slate-300 hover:text-rose-300 rounded-2xl border border-slate-700 hover:border-rose-500/40 transition-all text-sm font-bold cursor-pointer shrink-0 shadow-sm"
            aria-label="إغلاق"
          >
            ✕
          </button>
        </div>

        {/* Toast Alert */}
        {addedToast && (
          <div className="bg-emerald-600 text-white text-xs font-bold py-2.5 px-4 text-center border-b border-emerald-500 shadow-md animate-pulse shrink-0 flex items-center justify-center gap-2">
            <span>✨</span> {addedToast}
          </div>
        )}

        {/* ====================================================================
           VIEW SWITCHING LOGIC: VIEW 1 (CATALOG INDEX) VS VIEW 2 (SINGLE RECIPE)
           ==================================================================== */}
        {!activeRecipe ? (
          /* ==================================================================
             VIEW 1: FULL CATALOG & INDEX MODE
             ================================================================== */
          <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-4 bg-slate-900/50">
            
            {/* Search Bar & Quick Chips Container */}
            <div className="p-3.5 bg-slate-950/80 border border-slate-800/90 rounded-2xl shadow-md space-y-2.5">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="🔍 ابحث عن أي عرض أو دواء (مثال: غدة، نخامية، عيون، تراخوما، قولون، سكري، مفاصل، ربو...)..."
                  className="w-full bg-slate-900/90 border border-slate-700/80 focus:border-emerald-500 text-slate-100 text-xs sm:text-sm rounded-2xl py-2.5 pr-10 pl-10 outline-none placeholder:text-slate-500 transition-all shadow-inner"
                />
                <span className="absolute right-3.5 top-2.5 text-base text-slate-400">🔍</span>
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute left-3.5 top-2.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-0.5 rounded-lg border border-slate-700 cursor-pointer transition-all"
                  >
                    ✕ مسح
                  </button>
                )}
              </div>

              {/* Quick Search Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar pt-1 border-t border-slate-800/60">
                <span className="text-[10px] text-amber-400 font-bold shrink-0 flex items-center gap-1 pl-1">
                  <span>⚡</span> <span>فرز سريع:</span>
                </span>
                {QUICK_SEARCH_CHIPS.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => {
                      setSearchQuery(chip.query);
                      setSelectedCategory("all");
                    }}
                    className={"text-[10px] px-2.5 py-1 rounded-xl font-bold border transition-all shrink-0 cursor-pointer " + (
                      searchQuery === chip.query
                        ? "bg-amber-400 text-slate-950 border-amber-300 shadow-md font-black scale-105"
                        : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-amber-300 hover:border-slate-700"
                    )}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Organ Categories Grid */}
            <div className="p-3 bg-slate-950/80 border border-slate-800/90 rounded-2xl shadow-md space-y-1.5">
              <div className="flex justify-between items-center text-[11px] font-bold text-slate-400 px-1">
                <span>🗺️ اختر قسم المرض للفرز المباشر ({RECIPE_CATEGORIES.length} قسماً تخصصياً):</span>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-1.5">
                {RECIPE_CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  const count = recipes.filter((r) => cat.id === "all" || r.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setSearchQuery("");
                      }}
                      className={"p-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between border cursor-pointer text-right " + (
                        isActive
                          ? "bg-emerald-600 text-white border-emerald-400 shadow-md shadow-emerald-950/50 ring-2 ring-emerald-400/40"
                          : "bg-slate-900/90 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white hover:border-slate-700"
                      )}
                    >
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="text-sm shrink-0">{cat.icon}</span>
                        <span className="truncate text-[11px]">{cat.name}</span>
                      </div>
                      <span className="text-[9px] bg-slate-950/60 border border-slate-700/60 px-1.5 py-0.5 rounded-md font-mono shrink-0">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Recipe Cards Catalog Grid */}
            <div className="space-y-3 bg-slate-950/80 border border-slate-800/90 rounded-2xl p-3.5 sm:p-4 shadow-lg">
              <div className="flex justify-between items-center text-xs font-black text-amber-300 border-b border-slate-800 pb-2">
                <span className="flex items-center gap-1.5">
                  <span>📋</span>
                  <span>
                    {searchQuery.trim()
                      ? "نتائج البحث السريري الشامل عن (" + searchQuery + ") - " + categoryFilteredRecipes.length + " وصفة مطابقة:"
                      : "فهرس مجربات " + (activeCategoryObj ? activeCategoryObj.name : "التداوي المتاحة") + " (" + categoryFilteredRecipes.length + " وصفة):"}
                  </span>
                </span>
                <span className="text-[10px] text-slate-400 font-medium hidden sm:inline">
                  انقر على أي بطاقة للتعمق في المكونات وطريقة الاستعمال
                </span>
              </div>

              {categoryFilteredRecipes.length === 0 ? (
                <div className="text-center py-10 text-slate-400 text-xs font-bold space-y-3">
                  <p className="text-sm text-rose-300">⚠️ لم نجد نتائج مطابقة لـ "{searchQuery}".</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                    }}
                    className="px-4 py-2 bg-emerald-950 border border-emerald-500/40 text-emerald-300 rounded-xl text-xs font-bold hover:bg-emerald-900 transition-all cursor-pointer shadow-md"
                  >
                    الرجوع لكافة الوصفات المتاحة
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 pt-1">
                  {categoryFilteredRecipes.map((recipe) => (
                    <button
                      key={recipe.id}
                      type="button"
                      onClick={() => setSelectedRecipeId(recipe.id)}
                      className="p-3.5 rounded-2xl border text-right transition-all cursor-pointer flex flex-col justify-between gap-3 relative bg-slate-900/90 text-slate-200 border-slate-800 hover:border-emerald-500/80 hover:bg-slate-800/90 hover:-translate-y-1 hover:shadow-xl group"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-2xl p-1.5 bg-slate-950 rounded-xl border border-slate-800 shrink-0 group-hover:border-emerald-500/50 transition-colors shadow-inner">
                            {recipe.icon}
                          </span>
                          <span
                            className={
                              "text-[9px] font-bold px-2 py-0.5 rounded-full border shadow-sm " +
                              (recipe.isEmergency
                                ? "bg-rose-950 text-rose-300 border-rose-500/40"
                                : "bg-emerald-950 text-emerald-300 border-emerald-500/40")
                            }
                          >
                            {recipe.badge}
                          </span>
                        </div>
                        <h4 className="text-xs font-black line-clamp-2 leading-snug group-hover:text-amber-300 transition-colors">
                          {recipe.title}
                        </h4>
                        
                        {/* Symptoms Preview Chips */}
                        <div className="flex flex-wrap gap-1 pt-1">
                          {recipe.symptoms.slice(0, 3).map((s, idx) => (
                            <span key={idx} className="text-[9px] bg-slate-950/70 text-slate-400 border border-slate-800 px-1.5 py-0.5 rounded-md truncate max-w-[120px]">
                              {s}
                            </span>
                          ))}
                          {recipe.symptoms.length > 3 && (
                            <span className="text-[9px] text-amber-400 font-mono">+{recipe.symptoms.length - 3}</span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2.5 border-t border-slate-800/80 text-[10px]">
                        <span className="text-slate-400 font-medium">⏱️ {recipe.prepTime}</span>
                        <span className="font-black text-emerald-400 group-hover:text-amber-300 transition-colors flex items-center gap-1 bg-emerald-950/50 border border-emerald-500/30 px-2 py-0.5 rounded-lg">
                          <span>عرض الوصفة</span>
                          <span>➔</span>
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>
        ) : (
          /* ==================================================================
             VIEW 2: DEDICATED SINGLE RECIPE DETAIL VIEW MODE
             ================================================================== */
          <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-4 bg-slate-950 animate-fade-in">
            
            {/* Top Navigation Bar: Return to Index */}
            <div className="bg-slate-900 border border-slate-800/90 rounded-2xl p-3 flex flex-wrap justify-between items-center gap-2 shadow-md">
              <button
                type="button"
                onClick={() => setSelectedRecipeId(null)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-4 py-2 rounded-xl text-xs transition-all border border-emerald-400 flex items-center gap-2 cursor-pointer shadow-md hover:scale-[1.02]"
              >
                <span>⬅️</span>
                <span>العودة إلى فهرس الوصفات والمجربات</span>
              </button>
              
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-400 font-bold">عرض الشاشة المخصصة للوصفة السريرية المنفردة</span>
              </div>
            </div>

            {/* Recipe Detail Card */}
            <div className="bg-slate-900 border border-slate-800/90 rounded-3xl p-4 sm:p-6 space-y-6 shadow-2xl relative overflow-hidden">
              
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl sm:text-4xl p-3 bg-slate-950 border border-slate-800 rounded-2xl shrink-0 shadow-inner">
                    {activeRecipe.icon}
                  </span>
                  <div>
                    <span className="text-[10px] font-black text-amber-400 bg-amber-950/60 border border-amber-500/30 px-2.5 py-0.5 rounded-lg inline-block mb-1 shadow-sm">
                      ✨ مجربة سريرية تخصصية معتمدة
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-slate-100 leading-snug">
                      {activeRecipe.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <span className="text-xs bg-slate-950 text-slate-300 border border-slate-800 px-3 py-1 rounded-xl font-bold shadow-sm">
                    ⏱️ {activeRecipe.prepTime} ({activeRecipe.difficulty})
                  </span>
                  <span
                    className={
                      "text-xs px-3 py-1 rounded-xl font-bold border shadow-sm " +
                      (activeRecipe.isEmergency
                        ? "bg-rose-950 text-rose-300 border-rose-500/40"
                        : "bg-emerald-950 text-emerald-300 border-emerald-500/40")
                    }
                  >
                    {activeRecipe.badge}
                  </span>
                </div>
              </div>

              {/* Symptoms List */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 block">📌 الأعراض والأوجاع المستهدفة بالاستعمال:</span>
                <div className="flex flex-wrap gap-1.5">
                  {activeRecipe.symptoms.map((sym, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-slate-950 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-xl font-bold shadow-sm"
                    >
                      🏷️ {sym}
                    </span>
                  ))}
                </div>
              </div>

              {/* Ingredients Table Box */}
              <div className="space-y-3 bg-slate-950/90 border border-slate-800/90 rounded-2xl p-4 shadow-inner">
                <h4 className="text-xs sm:text-sm font-black text-slate-200 flex items-center gap-2">
                  <span>🧪</span>
                  <span>المكونات والمفردات المطلوبة بالمقادير والهدف السريري:</span>
                </h4>
                <div className="space-y-2 pt-1">
                  {activeRecipe.ingredients.map((ing, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs hover:border-emerald-500/40 transition-colors shadow-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                        <span className="font-black text-slate-100 text-xs sm:text-sm">{ing.name}</span>
                        <span className="text-[10px] sm:text-xs bg-amber-950 text-amber-300 border border-amber-500/30 px-2.5 py-0.5 rounded-md font-bold shadow-sm">
                          {ing.amount}
                        </span>
                      </div>
                      <span className="text-xs text-slate-300 font-medium sm:text-left">
                        💡 {ing.purpose}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Method & Dosage */}
              <div className="space-y-2.5 bg-slate-950/80 border border-slate-800/90 rounded-2xl p-4 shadow-inner">
                <h4 className="text-xs sm:text-sm font-black text-amber-300 flex items-center gap-2">
                  <span>💡</span>
                  <span>طريقة التحضير والاستعمال والجرعة الدقيقة:</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 shadow-inner">
                  {activeRecipe.method}
                </p>
              </div>

              {/* Benefits Stages */}
              {activeRecipe.benefits && activeRecipe.benefits.length > 0 && (
                <div className="space-y-2 bg-slate-950/80 border border-slate-800/90 rounded-2xl p-4 shadow-inner">
                  <h4 className="text-xs sm:text-sm font-black text-emerald-400 flex items-center gap-2">
                    <span>✨</span>
                    <span>الفوائد والمراحل الاستشفائية المتوقعة:</span>
                  </h4>
                  <div className="space-y-1.5 pt-1">
                    {activeRecipe.benefits.map((b, idx) => (
                      <p key={idx} className="text-xs text-slate-200 font-medium leading-normal bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                        {b}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* Warnings */}
              {activeRecipe.warnings && (
                <div className="p-3.5 bg-rose-950/40 border border-rose-500/30 rounded-2xl text-xs text-rose-200 font-bold flex items-center gap-2 shadow-sm">
                  <span>⚠️</span>
                  <span>{activeRecipe.warnings}</span>
                </div>
              )}

              {/* Related Ready Product Box */}
              {activeRecipe.relatedReadyProduct && (
                <div className="bg-gradient-to-r from-purple-950/80 via-slate-900 to-slate-950 border border-purple-500/40 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-lg">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black text-purple-300 block">🥣 المستحضر الجاهز الموازي المعقم بالمتجر:</span>
                    <span className="font-black text-slate-100 text-sm">{activeRecipe.relatedReadyProduct.name}</span>
                    <p className="text-xs text-slate-400">{activeRecipe.relatedReadyProduct.description}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => handleAddReadyProductToCart(activeRecipe)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-all border border-emerald-400 shadow-md cursor-pointer flex items-center gap-1.5 hover:scale-105"
                    >
                      <span>🛒</span> <span>أضف الجاهزة للسلة</span>
                    </button>
                    {onSelectStoreSearch && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectStoreSearch(activeRecipe.relatedReadyProduct!.name);
                        }}
                        className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-all border border-purple-400 shadow-md cursor-pointer flex items-center gap-1.5 hover:scale-105"
                      >
                        <span>🥣</span> <span>عرض بالمتجر ➔</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Action Buttons Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => handleAddAllIngredients(activeRecipe)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-3.5 rounded-xl text-xs transition-all border border-emerald-400 flex items-center justify-center gap-2 cursor-pointer shadow-md hover:scale-[1.01]"
                >
                  <span>🛒</span>
                  <span>أضف المكونات للسلة</span>
                </button>

                {activeRecipe.relatedReadyProduct && onSelectStoreSearch ? (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectStoreSearch(activeRecipe.relatedReadyProduct!.name);
                    }}
                    className="bg-purple-900 hover:bg-purple-800 text-purple-200 font-bold py-2.5 px-3.5 rounded-xl text-xs transition-all border border-purple-700 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>🥣</span>
                    <span>عرض الصنف الموازي</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleCustomWhatsAppRequest(activeRecipe)}
                    className="bg-blue-900 hover:bg-blue-800 text-blue-200 font-bold py-2.5 px-3.5 rounded-xl text-xs transition-all border border-blue-700 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>💬</span>
                    <span>طلب تحضير مخصص</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleCustomWhatsAppRequest(activeRecipe)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-2.5 px-3.5 rounded-xl text-xs transition-all border border-slate-700 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>💬</span>
                  <span>طلب استشارة مخصصة</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleShareWhatsApp(activeRecipe)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-2.5 px-3.5 rounded-xl text-xs transition-all border border-slate-700 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>📲</span>
                  <span>مشاركة الوصفة</span>
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
