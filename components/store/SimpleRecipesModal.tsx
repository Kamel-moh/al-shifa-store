"use client";

import React, { useState, useMemo } from "react";
import {
  SimpleRecipe,
  RECIPE_CATEGORIES,
  INITIAL_SIMPLE_RECIPES,
} from "../../data/recipes-data";

interface SimpleRecipesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProductsToCart?: (productQueries: string[]) => void;
  onSelectStoreSearch?: (query: string) => void;
}

export default function SimpleRecipesModal({
  isOpen,
  onClose,
  onAddProductsToCart,
  onSelectStoreSearch,
}: SimpleRecipesModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [addedToast, setAddedToast] = useState<string | null>(null);

  const recipes = INITIAL_SIMPLE_RECIPES;

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchCat =
        selectedCategory === "all" || recipe.category === selectedCategory;

      if (!searchQuery.trim()) return matchCat;

      const q = searchQuery.trim().toLowerCase();
      const matchTitle = recipe.title.toLowerCase().includes(q);
      const matchSymptoms = recipe.symptoms.some((s) =>
        s.toLowerCase().includes(q)
      );
      const matchIngredients = recipe.ingredients.some(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.purpose.toLowerCase().includes(q)
      );

      return matchCat && (matchTitle || matchSymptoms || matchIngredients);
    });
  }, [recipes, selectedCategory, searchQuery]);

  if (!isOpen) return null;

  const handleShareWhatsApp = (recipe: SimpleRecipe) => {
    const text = `🌿 *وصفة طبيعية موثوقة من الشفاء الأخضر: ${recipe.title}*\n\n` +
      `📌 *المجال والاستعمال:* ${recipe.symptoms.join("، ")}\n` +
      `⏱️ *التحضير:* ${recipe.prepTime} (${recipe.difficulty})\n\n` +
      `🧪 *المكونات:* \n` +
      recipe.ingredients.map((i) => `• ${i.name} (${i.amount}) - ${i.purpose}`).join("\n") +
      `\n\n💡 *طريقة الاستعمال:* ${recipe.method}\n\n` +
      `🇩🇿 متجر الشفاء الأخضر — العطارة الاستشفائية 2026`;

    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const handleCustomWhatsAppRequest = (recipe: SimpleRecipe) => {
    const text = `مرحباً بك! أرغب في طلب تحضير مخصص لوصفة: *${recipe.title}*\n` +
      `المكونات المطلوبة: ${recipe.ingredients.map((i) => i.name).join(" + ")}\n` +
      `يرجى تزويدي بالسعر والتوافر. وشكراً!`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const handleAddAllIngredients = (recipe: SimpleRecipe) => {
    if (onAddProductsToCart) {
      onAddProductsToCart(recipe.productSearchQueries);
      setAddedToast(`تمت إضافة مكونات "${recipe.title}" إلى السلة بنجاح! 🛒`);
      setTimeout(() => setAddedToast(null), 3500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in font-tajawal dir-rtl">
      {/* Background overlay */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header Bar */}
        <div className="bg-slate-950/90 border-b border-slate-800 p-4 sm:p-5 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-3xl p-2 bg-emerald-950/80 border border-emerald-500/30 rounded-2xl">
              💡
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-100 flex items-center gap-2">
                <span>مكتبة الوصفات البسيطة والإرشادات الطبيعية</span>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-lg">
                  🇩🇿 المنهج السريري
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                حلول فورية طبيعية للأعراض اليومية والإرشادات العائلية من واقع المصادر
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center bg-slate-800 hover:bg-rose-950 text-slate-300 hover:text-rose-300 rounded-2xl border border-slate-700 hover:border-rose-500/40 transition-all text-sm font-bold cursor-pointer"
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

        {/* Search & Filter Controls Bar */}
        <div className="p-4 bg-slate-950/60 border-b border-slate-800/80 space-y-3 shrink-0">
          {/* Search Box */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بالحالة أو العرض (مثال: زكام، أسنان، تآليل، تبول، طاقة، أرق...)..."
              className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 text-slate-100 text-xs sm:text-sm rounded-2xl py-2.5 pr-10 pl-4 outline-none placeholder:text-slate-500 transition-all shadow-inner"
            />
            <span className="absolute right-3.5 top-2.5 text-base text-slate-400">🔍</span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute left-3.5 top-2.5 text-xs text-slate-400 hover:text-amber-300"
              >
                مسح
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {RECIPE_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 border cursor-pointer ${
                    isActive
                      ? "bg-emerald-600 text-white border-emerald-400 shadow-md shadow-emerald-950/50"
                      : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Scroll Area */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 max-h-[calc(92vh-180px)]">
          {/* Grid of Recipe Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredRecipes.map((recipe) => (
              <div
                key={recipe.id}
                className={`bg-slate-950/90 border rounded-3xl p-4.5 flex flex-col justify-between gap-3.5 transition-all hover:shadow-xl group relative ${
                  recipe.isEmergency
                    ? "border-rose-500/40 hover:border-rose-400 bg-gradient-to-br from-rose-950/30 via-slate-900 to-slate-950"
                    : "border-slate-800 hover:border-emerald-500/50"
                }`}
              >
                {/* Header info */}
                <div className="space-y-2.5">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-3xl p-2 bg-slate-900 border border-slate-800 rounded-2xl group-hover:scale-105 transition-transform">
                      {recipe.icon}
                    </span>
                    <div className="flex flex-col items-end gap-1">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-lg border ${
                          recipe.isEmergency
                            ? "bg-rose-950 text-rose-300 border-rose-500/40"
                            : "bg-emerald-950 text-emerald-300 border-emerald-500/40"
                        }`}
                      >
                        {recipe.badge}
                      </span>
                      <span className="text-[10px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded-md border border-slate-800">
                        ⏱️ {recipe.prepTime}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-sm font-black text-slate-100 group-hover:text-amber-300 transition-colors leading-snug">
                    {recipe.title}
                  </h3>

                  {/* Symptoms tags */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {recipe.symptoms.map((sym, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-slate-900 text-slate-300 border border-slate-800 px-2 py-0.5 rounded-md"
                      >
                        🏷️ {sym}
                      </span>
                    ))}
                  </div>

                  {/* Ingredients Preview */}
                  <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-3 space-y-1.5 text-xs">
                    <span className="font-bold text-amber-300 text-[11px] block">
                      🧪 المكونات والمفردات المطلوبة:
                    </span>
                    <ul className="space-y-1 text-slate-300 text-[11px]">
                      {recipe.ingredients.map((ing, i) => (
                        <li key={i} className="flex justify-between items-center border-b border-slate-800/50 pb-1 last:border-0 last:pb-0">
                          <span className="font-semibold text-emerald-300">
                            • {ing.name} <span className="text-slate-400 text-[10px]">({ing.amount})</span>
                          </span>
                          <span className="text-[10px] text-slate-400 shrink-0">
                            {ing.purpose}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Method Snippet */}
                  <div className="text-xs text-slate-300/90 leading-relaxed bg-emerald-950/30 border border-emerald-500/20 rounded-2xl p-3">
                    <strong className="text-emerald-400 block mb-0.5">💡 طريقة التحضير والاستعمال:</strong>
                    <p>{recipe.method}</p>
                  </div>

                  {/* Warning if any */}
                  {recipe.warnings && (
                    <div className="bg-amber-950/40 border border-amber-500/30 rounded-xl p-2.5 text-[11px] text-amber-300 flex items-start gap-1.5">
                      <span>⚠️</span> <span>{recipe.warnings}</span>
                    </div>
                  )}

                  {/* Related Ready Product Option if any */}
                  {recipe.relatedReadyProduct && (
                    <div className="bg-purple-950/40 border border-purple-500/30 rounded-2xl p-2.5 text-xs text-purple-200 flex justify-between items-center gap-2">
                      <div>
                        <span className="text-[10px] font-bold text-purple-400 block">🥣 الخلطة الجاهزة الموازية:</span>
                        <span className="font-bold text-slate-100">{recipe.relatedReadyProduct.name}</span>
                      </div>
                      {onSelectStoreSearch && (
                        <button
                          onClick={() => {
                            onClose();
                            onSelectStoreSearch(recipe.relatedReadyProduct!.name);
                          }}
                          className="bg-purple-600 hover:bg-purple-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-xl transition-all border border-purple-400 shrink-0"
                        >
                          عرض الصنف ➔
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Actions Grid */}
                <div className="space-y-2 pt-2 border-t border-slate-800/80">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleAddAllIngredients(recipe)}
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-3 rounded-xl text-xs transition-all border border-emerald-400 flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                    >
                      <span>🛒</span> <span>أضف المكونات للسلة</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCustomWhatsAppRequest(recipe)}
                      className="w-full bg-slate-900 hover:bg-emerald-950 text-emerald-300 hover:text-amber-300 font-bold py-2 px-3 rounded-xl text-xs transition-all border border-slate-800 hover:border-emerald-500/50 flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                    >
                      <span>💬</span> <span>طلب تحضير مخصص</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleShareWhatsApp(recipe)}
                    className="w-full bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 font-medium py-1.5 px-3 rounded-xl text-[11px] transition-all border border-slate-800 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>📢</span> <span>مشاركة هذه الوصفة عبر الواتساب</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredRecipes.length === 0 && (
            <div className="bg-slate-950/80 border border-slate-800 rounded-3xl p-10 text-center space-y-3">
              <span className="text-5xl block opacity-50">🌿</span>
              <h3 className="text-base font-bold text-amber-300">
                لم نجد وصفة تطابق كلمة البحث الحالية
              </h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                يمكنك طلب تحضير وصفة مخصصة عبر الواتساب أو التواصل مع المشرف لإدراج حالة جديدة.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-md"
              >
                إعادة تصفح جميع الوصفات
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
