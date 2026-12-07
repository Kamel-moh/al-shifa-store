"use client";

import React, { useState } from "react";
import herbsKnowledge from "@/data/herbs-knowledge-v2.json";
import { useCart } from "./CartContext1";

interface Ingredient {
  name: string;
  quantity: string;
  store_product_id: string;
  price_dzd: number;
}

interface PackageTier {
  id: string;
  name: string;
  badge: string;
  is_recommended: boolean;
  description: string;
  ingredients: Ingredient[];
  price_dzd: number;
  discount_dzd: number;
}

interface Recipe {
  id: string;
  title: string;
  target_condition: string;
  method_of_preparation: string;
  usage_dosage: string;
  expected_results?: string;
  contraindications?: string;
  packages: PackageTier[];
}

interface AdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  products?: any[];
}

export const AdvisorModal: React.FC<AdvisorModalProps> = ({
  isOpen,
  onClose,
  products = [],
}) => {
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);

  const { addToCart, openCart, openCheckout } = useCart() as any;

  if (!isOpen) return null;

  const recipes = (herbsKnowledge.recipes as Recipe[]) || [];
  const selectedRecipe = recipes.find((r) => r.id === selectedRecipeId);

  // اختيار الباقة المحددة أو الباقة المثالية الموصى بها تلقائياً
  const activePackage =
    selectedRecipe?.packages.find((p) => p.id === selectedPackageId) ||
    selectedRecipe?.packages.find((p) => p.is_recommended) ||
    selectedRecipe?.packages[0];

  const handleRecipeSelect = (recipeId: string) => {
    setSelectedRecipeId(recipeId);
    const rec = recipes.find((r) => r.id === recipeId);
    const recommended = rec?.packages.find((p) => p.is_recommended) || rec?.packages[0];
    if (recommended) {
      setSelectedPackageId(recommended.id);
    }
  };

  const handleAddSelectedPackageToCart = () => {
    if (!activePackage) return;

    activePackage.ingredients.forEach((ing) => {
      const foundProduct = products.find((p) => p.id === ing.store_product_id);
      if (addToCart) {
        addToCart(
          foundProduct || {
            id: ing.store_product_id,
            name: ing.name,
            price: ing.price_dzd,
            image: "/images/herb-bundle.jpg",
          }
        );
      }
    });

    onClose();

    if (openCheckout) {
      openCheckout();
    } else if (openCart) {
      openCart();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-3xl rounded-2xl bg-slate-900 border border-emerald-500/30 p-6 text-white shadow-2xl my-8">
        {/* زر الإغلاق */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 text-slate-400 hover:text-white text-xl w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center transition"
        >
          ✕
        </button>

        {!selectedRecipe ? (
          <>
            <div className="text-center mb-6">
              <span className="text-4xl inline-block mb-1">🌿</span>
              <h2 className="text-2xl font-bold text-emerald-400">
                استشارة العطار الذكي
              </h2>
              <p className="text-slate-300 text-sm mt-1">
                اختر المشكلة الصحية التي تعاني منها لنعرض عليك خيارات التركيبات العلاجية المتدرجة
              </p>
            </div>

            {/* عرض الحالات والتركيبات */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recipes.map((recipe) => (
                <button
                  key={recipe.id}
                  onClick={() => handleRecipeSelect(recipe.id)}
                  className="flex flex-col items-start p-5 rounded-xl bg-slate-800/80 hover:bg-emerald-950/60 border border-slate-700 hover:border-emerald-500 transition-all text-right group shadow-md"
                >
                  <span className="font-bold text-emerald-300 text-base group-hover:text-emerald-200 mb-1">
                    {recipe.title}
                  </span>
                  <span className="text-xs text-slate-400 leading-relaxed">
                    🎯 <strong>تستهدف:</strong> {recipe.target_condition}
                  </span>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-[11px] bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-semibold">
                      3 تركيبات متوفرة
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : (
          /* تفاصيل التركيبة والمستويات الثلاثة */
          <div>
            <button
              onClick={() => {
                setSelectedRecipeId(null);
                setSelectedPackageId(null);
              }}
              className="text-xs text-emerald-400 hover:text-emerald-300 hover:underline mb-3 inline-flex items-center gap-1 font-semibold"
            >
              ← العودة لقائمة الاستشارات
            </button>

            <h3 className="text-xl font-bold text-emerald-400">
              {selectedRecipe.title}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              🎯 <strong>تستهدف:</strong> {selectedRecipe.target_condition}
            </p>

            {/* طريقة التحضير والجرعة */}
            <div className="my-4 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700 text-xs space-y-1.5 leading-relaxed">
              <p className="text-emerald-300 font-bold">📋 طريقة التحضير والجرعة:</p>
              <p className="text-slate-300">{selectedRecipe.method_of_preparation}</p>
              <p className="text-slate-400 text-[11px]">⏱️ {selectedRecipe.usage_dosage}</p>
            </div>

            {/* عنوان اختيار الباقة */}
            <div className="mb-3">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <span>💡 اختر الباقة المناسبة لك:</span>
                <span className="text-xs font-normal text-emerald-400">
                  (ننصح بالتركيبة المثالية للحصول على أفضل نتيجة)
                </span>
              </h4>
            </div>

            {/* كروت اختيار الباقات الثلاث */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
              {selectedRecipe.packages.map((pkg) => {
                const isSelected = activePackage?.id === pkg.id;
                return (
                  <div
                    key={pkg.id}
                    onClick={() => setSelectedPackageId(pkg.id)}
                    className={`relative cursor-pointer rounded-xl p-4 border transition-all flex flex-col justify-between ${
                      isSelected
                        ? "bg-emerald-950/70 border-emerald-400 ring-2 ring-emerald-500/50 shadow-lg shadow-emerald-950/50"
                        : "bg-slate-800/60 border-slate-700 hover:border-slate-500"
                    }`}
                  >
                    {pkg.is_recommended && (
                      <span className="absolute -top-3 right-3 bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow">
                        ⭐ الخيار الموصى به
                      </span>
                    )}

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                          {pkg.badge}
                        </span>
                        <input
                          type="radio"
                          name="package_select"
                          checked={isSelected}
                          onChange={() => setSelectedPackageId(pkg.id)}
                          className="accent-emerald-500"
                        />
                      </div>
                      <h5 className="font-bold text-sm text-white">{pkg.name}</h5>
                      <p className="text-[11px] text-slate-300 mt-1.5 leading-normal">
                        {pkg.description}
                      </p>

                      <ul className="mt-3 space-y-1 text-[11px] text-slate-300 border-t border-slate-700/60 pt-2">
                        {pkg.ingredients.map((ing, idx) => (
                          <li key={idx} className="flex justify-between">
                            <span className="truncate">▪ {ing.name}</span>
                            <span className="text-slate-400 font-mono">{ing.price_dzd} دج</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 pt-2 border-t border-slate-700/80 flex items-baseline justify-between">
                      <span className="text-xs text-slate-400">السعر الإجمالي:</span>
                      <div className="text-left">
                        <span className="text-base font-extrabold text-emerald-400">
                          {pkg.price_dzd} دج
                        </span>
                        {pkg.discount_dzd > 0 && (
                          <div className="text-[10px] text-emerald-400 font-semibold">
                            (وفرت {pkg.discount_dzd} دج)
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* أزرار الإجراء السريع */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-800">
              <div className="text-right">
                <span className="text-xs text-slate-400">الباقة المختارة:</span>
                <div className="text-sm font-bold text-emerald-300">
                  {activePackage?.name} — {activePackage?.price_dzd} دج
                </div>
              </div>
              <button
                onClick={handleAddSelectedPackageToCart}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 font-extrabold text-white text-sm shadow-xl shadow-emerald-950 transition-all flex items-center justify-center gap-2"
              >
                <span>إضافة الباقة المختارة وإتمام الطلب</span>
                <span className="text-lg">🛒</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdvisorModal;