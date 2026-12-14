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
  const [selectedRecipeId, setSelectedRecipeId] = useState<string>("rec_cumin_eye_drops");
  const [addedToast, setAddedToast] = useState<string | null>(null);

  const recipes = INITIAL_SIMPLE_RECIPES;

  // Filter recipes according to selected category and search query
  const categoryFilteredRecipes = useMemo(() => {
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
      const matchCategoryName = (recipe.category || "").toLowerCase().includes(q);
      const matchMethod = (recipe.method || "").toLowerCase().includes(q);
      const matchReadyProduct = recipe.relatedReadyProduct
        ? recipe.relatedReadyProduct.name.toLowerCase().includes(q) ||
          recipe.relatedReadyProduct.description.toLowerCase().includes(q)
        : false;

      // When searching, perform global cross-category search
      return matchTitle || matchSymptoms || matchIngredients || matchCategoryName || matchMethod || matchReadyProduct;
    });
  }, [recipes, selectedCategory, searchQuery]);

  // Active selected recipe for detailed display in Level 3
  const activeRecipe = useMemo(() => {
    const found = categoryFilteredRecipes.find((r) => r.id === selectedRecipeId);
    return found || categoryFilteredRecipes[0] || recipes[0];
  }, [categoryFilteredRecipes, selectedRecipeId, recipes]);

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
      onAddProductsToCart(recipe.productSearchQueries);
      setAddedToast("تمت إضافة مكونات " + recipe.title + " إلى السلة بنجاح! 🛒");
      setTimeout(() => setAddedToast(null), 3500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in font-tajawal dir-rtl">
      {/* Background overlay */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden max-h-[95vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="bg-slate-950/90 border-b border-slate-800 p-3.5 sm:p-4 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-2xl sm:text-3xl p-2 bg-emerald-950/80 border border-emerald-500/30 rounded-2xl shrink-0">
              💡
            </span>
            <div>
              <h2 className="text-sm sm:text-base font-black text-slate-100 flex items-center gap-2 flex-wrap">
                <span>مكتبة الوصفات البسيطة والإرشادات الطبيعية</span>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-lg">
                  🇩🇿 المنهج السريري
                </span>
                <span className="text-[10px] bg-amber-950/80 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-lg font-bold flex items-center gap-1 shadow-sm">
                  <span>🕊️</span> <span>قال رسول الله ﷺ: «لِكُلِّ دَاءٍ دَوَاءٌ»</span>
                </span>
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                حلول سريرية طبيعية موثوقة للأعراض اليومية العائلية
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center bg-slate-800 hover:bg-rose-950 text-slate-300 hover:text-rose-300 rounded-2xl border border-slate-700 hover:border-rose-500/40 transition-all text-sm font-bold cursor-pointer shrink-0"
            aria-label="إغلاق"
          >
            ✕
          </button>
        </div>

        {/* Toast Alert */}
        {addedToast && (
          <div className="bg-emerald-600 text-white text-xs font-bold py-2 px-4 text-center border-b border-emerald-500 shadow-md animate-pulse shrink-0 flex items-center justify-center gap-2">
            <span>✨</span> {addedToast}
          </div>
        )}

        {/* Search Bar */}
        <div className="p-3 bg-slate-950/60 border-b border-slate-800/80 shrink-0">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
              const val = e.target.value;
              setSearchQuery(val);
              if (val.trim()) {
                const q = val.trim().toLowerCase();
                const matched = recipes.find((r) =>
                  r.title.toLowerCase().includes(q) ||
                  r.symptoms.some((s) => s.toLowerCase().includes(q)) ||
                  r.ingredients.some((i) => i.name.toLowerCase().includes(q))
                );
                if (matched) setSelectedRecipeId(matched.id);
              }
            }}
              placeholder="🔍 ابحث عن أي عرض أو دواء (مثال: عيون، تراخوما، قولون، زكام، إزالة شعر، أرق...)..."
              className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 text-slate-100 text-xs sm:text-sm rounded-2xl py-2.5 pr-10 pl-10 outline-none placeholder:text-slate-500 transition-all shadow-inner"
            />
            <span className="absolute right-3.5 top-2.5 text-base text-slate-400">🔍</span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute left-3.5 top-2.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-0.5 rounded-lg border border-slate-700"
              >
                ✕ مسح
              </button>
            )}
          </div>
        </div>

        {/* 1️⃣ المستوى الأول: شبكة أزرار كافة أجهزة البدن والأمراض (بدون Scroll أفقي) */}
        <div className="p-3 bg-slate-950/80 border-b border-slate-800 shrink-0 space-y-1.5">
          <div className="flex justify-between items-center text-[11px] font-bold text-slate-400 px-1">
            <span>🗺️ اختر قسم المرض للفرز المباشر (11 قسماً):</span>
            
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-1.5">
            {RECIPE_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setSearchQuery("");
                    // Automatically select first recipe in this new category
                    const matched = recipes.find((r) => cat.id === "all" || r.category === cat.id);
                    if (matched) setSelectedRecipeId(matched.id);
                  }}
                  className={"p-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border cursor-pointer justify-start text-right " + (
                    isActive
                      ? "bg-emerald-600 text-white border-emerald-400 shadow-md shadow-emerald-950/50 ring-2 ring-emerald-400/40"
                      : "bg-slate-900/90 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white hover:border-slate-700"
                  )}
                >
                  <span className="text-sm shrink-0">{cat.icon}</span>
                  <span className="truncate text-[11px]">{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Content Container for Level 2 & Level 3 */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-5 bg-slate-900/50">

          {/* 2️⃣ المستوى الثاني: مساحة نافذة الفهرس (العلاجات والوصفات المتاحة للقسم المختار) */}
          <div className="space-y-2 bg-slate-950/80 border border-slate-800/90 rounded-2xl p-3 sm:p-4 shadow-lg">
            <div className="flex justify-between items-center text-xs font-black text-amber-300 border-b border-slate-800 pb-2">
              <span className="flex items-center gap-1.5">
                <span>📋</span>
                <span>{searchQuery.trim() ? `نتائج البحث عن "${searchQuery}" (${categoryFilteredRecipes.length} وصفات):` : `فهرس العلاجات المتاحة في هذا القسم (${categoryFilteredRecipes.length} وصفات):`}</span>
              </span>
              <span className="text-[10px] text-slate-400 font-normal">انقر على أي علاج لعرض وصفته الكاملة بالأسفل</span>
            </div>

            {categoryFilteredRecipes.length === 0 ? (
              <div className="text-center py-6 text-slate-400 text-xs font-bold space-y-2">
                <p>⚠️ لم نجد نتائج مطابقة لـ "{searchQuery}".</p>
                <button
                  type="button"
                  onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}
                  className="px-3 py-1.5 bg-emerald-950 border border-emerald-500/40 text-emerald-300 rounded-xl text-xs font-bold hover:bg-emerald-900"
                >
                  الرجوع لكافة الوصفات
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 pt-1">
                {categoryFilteredRecipes.map((recipe) => {
                  const isSelected = activeRecipe && activeRecipe.id === recipe.id;
                  return (
                    <button
                      key={recipe.id}
                      type="button"
                      onClick={() => setSelectedRecipeId(recipe.id)}
                      className={"p-3 rounded-2xl border text-right transition-all cursor-pointer flex flex-col justify-between gap-2 relative " + (
                        isSelected
                          ? "bg-emerald-950 text-amber-300 border-emerald-500 shadow-md ring-2 ring-emerald-500/50 scale-[1.01]"
                          : "bg-slate-900/90 text-slate-200 border-slate-800 hover:border-slate-700 hover:bg-slate-800/80"
                      )}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xl p-1 bg-slate-950 rounded-xl border border-slate-800 shrink-0">{recipe.icon}</span>
                          <span className={"text-[9px] font-bold px-2 py-0.5 rounded-full border " + (
                            recipe.isEmergency
                              ? "bg-rose-950 text-rose-300 border-rose-500/40"
                              : "bg-emerald-950 text-emerald-300 border-emerald-500/40"
                          )}>
                            {recipe.badge}
                          </span>
                        </div>
                        <h4 className="text-xs font-black line-clamp-2 leading-snug">{recipe.title}</h4>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 text-[10px]">
                        <span className="text-slate-400 font-medium">⏱️ {recipe.prepTime}</span>
                        <span className={"font-bold " + (isSelected ? "text-amber-300 font-black" : "text-emerald-400")}>
                          {isSelected ? "محددة الآن ✓" : "عرض الوصفة ➔"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3️⃣ المستوى الثالث: مساحة اسفل تظهر فيها الوصفة الكاملة المخصصة للاختيار المحدد */}
          {activeRecipe && (
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-4 sm:p-6 space-y-5 shadow-2xl relative overflow-hidden">
              {/* Active Recipe Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl p-2.5 bg-slate-900 border border-slate-800 rounded-2xl shrink-0">
                    {activeRecipe.icon}
                  </span>
                  <div>
                    <span className="text-[10px] font-black text-amber-400 bg-amber-950/60 border border-amber-500/30 px-2.5 py-0.5 rounded-lg inline-block mb-1">
                      الوصفة المختارة حالياً
                    </span>
                    <h3 className="text-sm sm:text-base font-black text-slate-100 leading-snug">
                      {activeRecipe.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <span className="text-xs bg-slate-900 text-slate-300 border border-slate-800 px-3 py-1 rounded-xl font-bold">
                    ⏱️ {activeRecipe.prepTime}
                  </span>
                  <span className={"text-xs px-3 py-1 rounded-xl font-bold border " + (
                    activeRecipe.isEmergency
                      ? "bg-rose-950 text-rose-300 border-rose-500/40"
                      : "bg-emerald-950 text-emerald-300 border-emerald-500/40"
                  )}>
                    {activeRecipe.badge}
                  </span>
                </div>
              </div>

              {/* Symptoms tags */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-slate-400 block">📌 الأعراض والأوجاع المستهدفة:</span>
                <div className="flex flex-wrap gap-1.5">
                  {activeRecipe.symptoms.map((sym, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] bg-slate-900 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-xl font-bold"
                    >
                      🏷️ {sym}
                    </span>
                  ))}
                </div>
              </div>

              {/* Ingredients List Table */}
              <div className="space-y-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-3 sm:p-4">
                <h4 className="text-xs font-black text-slate-200 flex items-center gap-1.5">
                  <span>🧪</span>
                  <span>المكونات والمفردات المطلوبة بالمقادير والهدف السريري:</span>
                </h4>
                <div className="space-y-2 pt-1">
                  {activeRecipe.ingredients.map((ing, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                        <span className="font-black text-slate-100">{ing.name}</span>
                        <span className="text-[10px] bg-amber-950 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-md font-bold">
                          {ing.amount}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400 font-medium sm:text-left">
                        💡 {ing.purpose}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Method & Usage */}
              <div className="space-y-2 bg-slate-900/60 border border-slate-800 rounded-2xl p-3 sm:p-4">
                <h4 className="text-xs font-black text-amber-300 flex items-center gap-1.5">
                  <span>💡</span>
                  <span>طريقة التحضير والاستعمال والجرعة:</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium bg-slate-950/80 p-3 rounded-xl border border-slate-800/60">
                  {activeRecipe.method}
                </p>
              </div>

              {/* Benefits & Warnings */}
              {activeRecipe.warnings && (
                <div className="p-3 bg-amber-950/40 border border-amber-500/40 rounded-2xl text-amber-200 text-xs font-medium space-y-1">
                  <span className="font-bold block text-amber-300">⚠️ تنبيه سريري هدمي:</span>
                  <p className="leading-relaxed">{activeRecipe.warnings}</p>
                </div>
              )}

              {/* Related Ready Product Option if available */}
              {activeRecipe.relatedReadyProduct && (
                <div className="bg-purple-950/40 border border-purple-500/30 rounded-2xl p-3 text-xs text-purple-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-black text-purple-300 block">🥣 الخلطة الجاهزة الموازية المعقمة:</span>
                    <span className="font-black text-slate-100 text-sm">{activeRecipe.relatedReadyProduct.name}</span>
                    <p className="text-[11px] text-slate-400">{activeRecipe.relatedReadyProduct.description}</p>
                  </div>
                  {onSelectStoreSearch && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectStoreSearch(activeRecipe.relatedReadyProduct!.name);
                      }}
                      className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold px-3 py-2 rounded-xl transition-all border border-purple-400 shadow-md shrink-0 cursor-pointer"
                    >
                      عرض الصنف الموازي ➔
                    </button>
                  )}
                </div>
              )}

              {/* Action Buttons Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => handleAddAllIngredients(activeRecipe)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition-all border border-emerald-400 flex items-center justify-center gap-2 cursor-pointer shadow-md"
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
                    className="bg-purple-900 hover:bg-purple-800 text-purple-200 font-bold py-2.5 px-3 rounded-xl text-xs transition-all border border-purple-700 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>🥣</span>
                    <span>عرض الصنف الموازي</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleCustomWhatsAppRequest(activeRecipe)}
                    className="bg-blue-900 hover:bg-blue-800 text-blue-200 font-bold py-2.5 px-3 rounded-xl text-xs transition-all border border-blue-700 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>💬</span>
                    <span>طلب تحضير مخصص</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleCustomWhatsAppRequest(activeRecipe)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-2.5 px-3 rounded-xl text-xs transition-all border border-slate-700 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>💬</span>
                  <span>طلب استشارة مخصصة</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleShareWhatsApp(activeRecipe)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-2.5 px-3 rounded-xl text-xs transition-all border border-slate-700 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>📲</span>
                  <span>مشاركة الوصفة</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
