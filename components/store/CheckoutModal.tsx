"use client";

import { useMemo, useState } from "react";
import { ALGERIA_WILAYAS } from "@/lib/algeria-data";
import type { DeliveryMethod, PaymentMethod, OrderResponse } from "@/lib/types";
import { useCart } from "./CartContext1";

export default function CheckoutModal() {
  const { isCheckoutOpen, closeCheckout, lines, subtotal, clearCart } = useCart();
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

  // جلب بيانات الولاية المختارة
  const selectedWilaya = useMemo(
    () => ALGERIA_WILAYAS.find((w) => w.code === wilayaCode),
    [wilayaCode]
  );

  // قائمة بلديات الولاية المختارة
  const availableCommunes = useMemo(
    () => (selectedWilaya ? selectedWilaya.communes : []),
    [selectedWilaya]
  );

  // حساب أسعار التوصيل (افتراضي 600 دج للمنزل و 400 دج للمكتب في حال عدم تحديد أسعار مخصصة)
  const shippingCost = selectedWilaya
    ? deliveryMethod === "home"
      ? (selectedWilaya as any).homePrice ?? 600
      : (selectedWilaya as any).deskPrice ?? 400
    : 0;

  const total = subtotal + shippingCost;

  if (!isCheckoutOpen) return null;

  const handleClose = () => {
    closeCheckout();
    if (result) {
      setResult(null);
      setFullName("");
      setPhone("");
      setWilayaCode("");
      setCommune("");
      setAddress("");
      setNotes("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (lines.length === 0) {
      setError("سلتك فارغة");
      return;
    }
    if (!wilayaCode) {
      setError("يرجى اختيار الولاية");
      return;
    }
    if (!commune) {
      setError("يرجى اختيار البلدية");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          wilayaCode,
          commune,
          address,
          deliveryMethod,
          paymentMethod,
          notes,
          items: lines.map((l) => ({
            productId: l.product.id,
            quantity: l.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "حدث خطأ، حاول مرة أخرى");
        return;
      }
      setResult(data);
      clearCart();
    } catch {
      setError("تعذر الاتصال بالخادم، تحقق من اتصالك بالإنترنت");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center">
      <div className="absolute inset-0 bg-black/50 animate-fade-in" onClick={handleClose} />
      <div className="animate-fade-in relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
        <div className="mb-4 flex items-center justify-between border-b pb-3">
          <h2 className="text-lg font-extrabold text-[var(--color-text)]">
            {result ? "تم استلام طلبك ✅" : "إتمام الشراء - الدفع عند الاستلام"}
          </h2>
          <button
            onClick={handleClose}
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--color-bg)] font-bold text-gray-500"
          >
            ✕
          </button>
        </div>

        {result ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <span className="text-6xl">🎉</span>
            <p className="text-lg font-bold text-[var(--color-text)]">
              شكراً لك! تم تسجيل طلبك رقم #{result.id}
            </p>
            <p className="text-sm text-[var(--color-muted)]">
              سيتصل بك فريقنا قريباً لتأكيد الطلب. الدفع سيكون عند الاستلام.
            </p>
            <div className="w-full rounded-2xl bg-[var(--color-bg)] p-4 text-sm">
              <div className="flex justify-between py-1">
                <span>المجموع الفرعي</span>
                <span>{result.subtotal.toLocaleString("ar-DZ")} دج</span>
              </div>
              <div className="flex justify-between py-1">
                <span>التوصيل</span>
                <span>{result.shippingCost.toLocaleString("ar-DZ")} دج</span>
              </div>
              <div className="mt-1 flex justify-between border-t border-[var(--color-border)] pt-2 text-base font-extrabold text-[var(--color-primary)]">
                <span>الإجمالي</span>
                <span>{result.total.toLocaleString("ar-DZ")} دج</span>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="w-full rounded-xl bg-[var(--color-primary)] py-3 text-base font-bold text-white hover:bg-[var(--color-primary-dark)]"
            >
              متابعة التسوق
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-700">
                {error}
              </p>
            )}

            {/* ملخص المنتجات في السلة */}
            <div className="rounded-2xl bg-[var(--color-bg)] p-3 text-sm">
              {lines.map((l) => (
                <div key={l.product.id} className="flex justify-between py-1">
                  <span className="line-clamp-1">
                    {l.product.name} × {l.quantity}
                  </span>
                  <span className="font-semibold">
                    {(Number(l.product.price) * l.quantity).toLocaleString("ar-DZ")} دج
                  </span>
                </div>
              ))}
            </div>

            {/* الاسم ورقم الهاتف */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-[var(--color-text)]">
                  الاسم الكامل *
                </label>
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="مثال: أحمد بن علي"
                  className="rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-[var(--color-text)]">
                  رقم الهاتف *
                </label>
                <input
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0551234567"
                  className="rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
                />
              </div>
            </div>

            {/* 🇩🇿 القوائم المنسدلة للولايات الـ 69 والبلديات */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* قائمة الولايات */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-[var(--color-text)]">
                  الولاية *
                </label>
                <select
                  required
                  value={wilayaCode}
                  onChange={(e) => {
                    setWilayaCode(e.target.value);
                    setCommune(""); // مسح اختيار البلدية السابق عند تغيير الولاية
                  }}
                  className="rounded-xl border border-[var(--color-border)] bg-white px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
                >
                  <option value="">اختر الولاية</option>
                  {ALGERIA_WILAYAS.map((w) => (
                    <option key={w.code} value={w.code}>
                      {w.arabicName || `${w.code} - ${w.name}`}
                    </option>
                  ))}
                </select>
              </div>

              {/* قائمة البلديات المنسدلة المتغيرة */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-[var(--color-text)]">
                  البلدية *
                </label>
                <select
                  required
                  disabled={!wilayaCode}
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  className="rounded-xl border border-[var(--color-border)] bg-white px-4 py-2.5 text-sm outline-none disabled:bg-gray-100 disabled:cursor-not-allowed focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
                >
                  <option value="">
                    {wilayaCode ? "اختر البلدية" : "اختر الولاية أولاً"}
                  </option>
                  {availableCommunes.map((c, idx) => (
                    <option key={idx} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* العنوان بالتفصيل */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-[var(--color-text)]">
                العنوان بالتفصيل (اختياري)
              </label>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="الحي، الشارع، رقم المنزل..."
                className="rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
              />
            </div>

            {/* طريقة التوصيل */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-[var(--color-text)]">
                طريقة التوصيل *
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod("home")}
                  className={`rounded-xl border-2 p-3 text-center text-sm font-bold transition ${
                    deliveryMethod === "home"
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5 text-[var(--color-primary)]"
                      : "border-[var(--color-border)] text-[var(--color-muted)]"
                  }`}
                >
                  🏠 توصيل للمنزل
                  {selectedWilaya && (
                    <p className="mt-1 text-xs font-semibold">
                      {((selectedWilaya as any).homePrice ?? 600).toLocaleString("ar-DZ")} دج
                    </p>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMethod("desk")}
                  className={`rounded-xl border-2 p-3 text-center text-sm font-bold transition ${
                    deliveryMethod === "desk"
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5 text-[var(--color-primary)]"
                      : "border-[var(--color-border)] text-[var(--color-muted)]"
                  }`}
                >
                  🏢 مكتب التوصيل (Stop Desk)
                  {selectedWilaya && (
                    <p className="mt-1 text-xs font-semibold">
                      {((selectedWilaya as any).deskPrice ?? 400).toLocaleString("ar-DZ")} دج
                    </p>
                  )}
                </button>
              </div>
            </div>

            {/* طريقة الدفع */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-[var(--color-text)]">
                طريقة الدفع *
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("cod")}
                  className={`rounded-xl border-2 p-3 text-center text-sm font-bold transition ${
                    paymentMethod === "cod"
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5 text-[var(--color-primary)]"
                      : "border-[var(--color-border)] text-[var(--color-muted)]"
                  }`}
                >
                  💵 الدفع عند الاستلام
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("cib")}
                  className={`rounded-xl border-2 p-3 text-center text-sm font-bold transition ${
                    paymentMethod === "cib"
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5 text-[var(--color-primary)]"
                      : "border-[var(--color-border)] text-[var(--color-muted)]"
                  }`}
                >
                  💳 البطاقة الذهبية / CIB
                </button>
              </div>
            </div>

            {/* ملاحظات إضافية */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-[var(--color-text)]">
                ملاحظات إضافية (اختياري)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="أي تعليمات للموصّل..."
                className="rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
              />
            </div>

            {/* المجموع والإجمالي */}
            <div className="rounded-2xl bg-[var(--color-bg)] p-4 text-sm">
              <div className="flex justify-between py-1 text-[var(--color-muted)]">
                <span>المجموع الفرعي</span>
                <span>{subtotal.toLocaleString("ar-DZ")} دج</span>
              </div>
              <div className="flex justify-between py-1 text-[var(--color-muted)]">
                <span>التوصيل</span>
                <span>
                  {selectedWilaya
                    ? `${shippingCost.toLocaleString("ar-DZ")} دج`
                    : "حدد الولاية"}
                </span>
              </div>
              <div className="mt-2 flex justify-between border-t border-[var(--color-border)] pt-2 text-base font-extrabold text-[var(--color-primary)]">
                <span>الإجمالي</span>
                <span>{total.toLocaleString("ar-DZ")} دج</span>
              </div>
            </div>

            {/* زر تأكيد الطلب */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-[var(--color-primary)] py-3 text-base font-bold text-white hover:bg-[var(--color-primary-dark)] disabled:opacity-50 transition shadow-md"
            >
              {submitting ? "جاري تسجيل الطلب..." : "تأكيد الطلب"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}