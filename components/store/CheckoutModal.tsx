"use client";

import React, { useMemo, useState } from "react";
import { ALGERIA_WILAYAS } from "@/lib/algeria-data";
import type { DeliveryMethod, PaymentMethod, OrderResponse } from "@/lib/types";
import { useCart } from "./CartContext";

export default function CheckoutModal() {
  const {
    isCartOpen: isCheckoutOpen,
    closeCart: closeCheckout,
    cart: lines,
    subtotal,
    clearCart,
  } = useCart();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [wilayaCode, setWilayaCode] = useState("");
  const [commune, setCommune] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("home");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<OrderResponse | null>(null);

  // حساب تكلفة الشحن والمجموع النهائي بناءً على الولاية وطريقة التوصيل
  const selectedWilaya = useMemo(
    () => ALGERIA_WILAYAS.find((w: any) => String(w.code) === String(wilayaCode)),
    [wilayaCode]
  );

  const shippingCost = useMemo(() => {
    if (!selectedWilaya) return 0;
    const w = selectedWilaya as any;
    const fee =
      deliveryMethod === "home"
        ? (w.homeFee ?? w.homePrice ?? w.deliveryFeeHome ?? 600)
        : (w.deskFee ?? w.deskPrice ?? w.deliveryFeeDesk ?? 400);
    return Number(fee) || (deliveryMethod === "home" ? 600 : 400);
  }, [selectedWilaya, deliveryMethod]);

  const totalAmount = useMemo(
    () => (subtotal || 0) + shippingCost,
    [subtotal, shippingCost]
  );

  if (!isCheckoutOpen) return null;

  // إرسال الطلب إلى API
  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !phone.trim() || !wilayaCode || !commune.trim()) {
      setError("يرجى ملء جميع الحقول الإضافية المطلوبة (الاسم، الهاتف، الولاية، والبلدية).");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          wilayaCode,
          wilayaName: (selectedWilaya as any)?.name || (selectedWilaya as any)?.ar_name,
          commune,
          address,
          deliveryMethod,
          paymentMethod,
          notes,
          items: (lines || []).map((line: any) => ({
            productId: line.product.id,
            productName: line.product.name,
            unitPrice: line.product.price,
            quantity: line.quantity,
            lineTotal: Number(line.product.price) * line.quantity,
          })),
          subtotal: subtotal || 0,
          shippingCost,
          total: totalAmount,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "حدث خطأ أثناء تقديم الطلب");
      }

      setResult(data);
      clearCart();
    } catch (err: any) {
      setError(err.message || "عذراً، متعذر الاتصال بالخادم. يرجى المحاولة لاحقاً.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* خلفية شبه شفافة */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={closeCheckout}
      />

      {/* النافذة المنبثقة */}
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl max-h-[90vh] flex flex-col">
        {/* الهيدر */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4 bg-gray-50">
          <h2 className="text-xl font-bold text-gray-900">إتمام طلب الشراء 📝</h2>
          <button
            onClick={closeCheckout}
            className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* محتوى الشاشة عند نجاح الطلب */}
        {result ? (
          <div className="p-6 text-center space-y-4">
            <div className="text-6xl">🎉</div>
            <h3 className="text-2xl font-black text-emerald-600">
              تم إرسال طلبك بنجاح!
            </h3>
            <div className="bg-gradient-to-r from-amber-50 via-emerald-50 to-amber-50 border border-emerald-200/80 rounded-2xl p-3.5 text-center space-y-1 shadow-sm">
              <p className="text-xs font-black text-amber-900 flex items-center justify-center gap-1.5">
                <span>🕊️</span> <span>قال رسول الله ﷺ: «لِكُلِّ دَاءٍ دَوَاءٌ»</span>
              </p>
              <p className="text-[11px] text-emerald-800 font-bold">
                نسأل الله عز وجل أن يجعل في هذا الدواء الشفاء والبركة والعافية لك
              </p>
            </div>
            <p className="text-sm text-gray-600">
              شكراً لك، سنتصل بك على الرقم{" "}
              <strong className="text-gray-900">{phone}</strong> لتأكيد الطلب والشحن.
            </p>
            <div className="rounded-xl bg-emerald-50 p-4 text-emerald-800 text-sm font-semibold">
              رقم الطلب: #{result.id || (result as any).orderId || "OK"}
            </div>
            <button
              onClick={() => {
                setResult(null);
                closeCheckout();
              }}
              className="w-full rounded-xl bg-emerald-600 py-3 font-bold text-white hover:bg-emerald-700 transition-colors"
            >
              العودة للمتجر
            </button>
          </div>
        ) : (
          /* نموذج إدخال البيانات */
          <form onSubmit={handleSubmitOrder} className="flex-1 overflow-y-auto p-6 space-y-4">
            <div className="bg-emerald-50/80 border border-emerald-200/60 rounded-xl p-2.5 text-center text-xs font-bold text-emerald-900 flex items-center justify-center gap-1.5 shadow-xs">
              <span>🕊️</span> <span>قال رسول الله ﷺ: «لِكُلِّ دَاءٍ دَوَاءٌ»</span>
            </div>
            {error && (
              <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600 font-medium">
                ⚠️ {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                الاسم الكامل *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="مثال: محمد الأمين"
                className="w-full rounded-xl border border-gray-200 p-3 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                رقم الهاتف *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="06XX XX XX XX"
                className="w-full rounded-xl border border-gray-200 p-3 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  الولاية *
                </label>
                <select
                  required
                  value={wilayaCode}
                  onChange={(e) => setWilayaCode(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-3 text-sm focus:border-emerald-500 focus:outline-none bg-white"
                >
                  <option value="">اختر الولاية</option>
                  {ALGERIA_WILAYAS.map((w: any) => (
                    <option key={w.code} value={w.code}>
                      {w.code} - {w.name || w.ar_name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  البلدية *
                </label>
                <input
                  type="text"
                  required
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  placeholder="اسم البلدية"
                  className="w-full rounded-xl border border-gray-200 p-3 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                العنوان التفصيلي
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="الحي، الشارع، أو الحي السكني"
                className="w-full rounded-xl border border-gray-200 p-3 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                طريقة التوصيل
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod("home")}
                  className={`rounded-xl border p-3 text-xs font-bold transition-all ${
                    deliveryMethod === "home"
                      ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                      : "border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  🏠 للبيت ({(selectedWilaya as any)?.homeFee ?? (selectedWilaya as any)?.homePrice ?? 600} دج)
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMethod("desk")}
                  className={`rounded-xl border p-3 text-xs font-bold transition-all ${
                    deliveryMethod === "desk"
                      ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                      : "border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  🏢 للمكتب ({(selectedWilaya as any)?.deskFee ?? (selectedWilaya as any)?.deskPrice ?? 400} دج)
                </button>
              </div>
            </div>

            {/* ملخص الحساب */}
            <div className="rounded-xl bg-gray-50 p-4 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>المجموع الفرعي:</span>
                <span className="font-bold">
                  {(subtotal || 0).toLocaleString("ar-DZ")} دج
                </span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>مصاريف الشحن:</span>
                <span className="font-bold">
                  {shippingCost.toLocaleString("ar-DZ")} دج
                </span>
              </div>
              <div className="flex justify-between border-t pt-2 text-base font-extrabold text-emerald-700">
                <span>المبلغ الإجمالي:</span>
                <span>{totalAmount.toLocaleString("ar-DZ")} دج</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-emerald-600 py-3.5 font-bold text-white shadow-lg hover:bg-emerald-700 active:scale-98 transition-all disabled:opacity-50"
            >
              {submitting ? "جاري إرسال الطلب..." : "تأكيد الطلب النهائي 🚀"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}