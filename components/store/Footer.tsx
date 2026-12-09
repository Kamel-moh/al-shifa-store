"use client";

import React, { useState } from "react";

export default function Footer({ isCartOpen = false }: { isCartOpen?: boolean }) {
  const [activePolicyModal, setActivePolicyModal] = useState<string | null>(null);

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-emerald-500/30 pt-12 pb-8 px-4 text-xs font-medium dir-rtl relative overflow-hidden font-tajawal" dir="rtl">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        {/* 1. بانر التقييمات والضمان الشرفي الشامل */}
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-amber-950 border border-emerald-500/40 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 flex flex-col items-center justify-center font-black shadow-lg shrink-0">
              <span className="text-lg leading-none">4.9</span>
              <span className="text-[9px] font-bold">★ ★ ★ ★ ★</span>
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-black text-amber-300 flex items-center gap-2">
                <span>تقييم المتجر الشرفي: 4.9 / 5.0</span>
                <span className="text-[10px] bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full font-black">
                  1200+ طلبية ناجحة
                </span>
              </h4>
              <p className="text-xs text-emerald-200/90 font-medium mt-1 leading-relaxed">
                "أكثر من 1200 عائلة جزائرية عبر 69 ولاية تثق في خامات الشفاء الأخضر الموثوقة برعاية المنهج السريري للأستاذ بلال حمادي 2026"
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap justify-center">
            <div className="bg-slate-900/90 border border-slate-800 px-3.5 py-2 rounded-2xl flex items-center gap-2 text-[11px] font-bold text-slate-200">
              <span className="text-emerald-400 text-base">📦</span>
              <span>حق المعاينة قبل الدفع</span>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 px-3.5 py-2 rounded-2xl flex items-center gap-2 text-[11px] font-bold text-slate-200">
              <span className="text-amber-400 text-base">🚚</span>
              <span>توصيل سريع لـ 69 ولاية</span>
            </div>
          </div>
        </div>

        {/* 2. الأعمدة الأربعة الرئيسية للفوتر */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-4">
          {/* العمود 1: الهوية وأيقونات التواصل الاجتماعي الرسمية */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-700 to-amber-500 p-0.5 shadow-lg shadow-emerald-950/50 flex items-center justify-center shrink-0">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-xl">
                  🌿
                </div>
              </div>
              <div>
                <h4 className="text-base font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-teal-200">
                  الشفاء الأخضر
                </h4>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">
                  العطارة الأصيلة والاستشفاء السريري
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed">
              المنصة الجزائرية المرجعية للعطارة الطبيعية والطب الأخلاطي. نوفر أجود المفردات العشبية، الزيوت البكر، الخل العضوي والمستخلصات السريرية المعتمدة برعاية الأستاذ بلال حمادي 2026.
            </p>

            {/* أيقونات التواصل الاجتماعي الرسمية المعتمدة */}
            <div className="space-y-2 pt-1">
              <span className="text-[11px] font-bold text-amber-300 block">📱 تابعنا وتواصل معنا عبر المنصات الرسمية:</span>
              <div className="flex items-center gap-2.5 flex-wrap">
                {/* WhatsApp Official */}
                <a
                  href="https://wa.me/213658414949"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-2xl bg-[#25D366]/15 hover:bg-[#25D366] text-[#25D366] hover:text-white border border-[#25D366]/40 flex items-center justify-center transition-all transform hover:scale-110 shadow-md"
                  title="الواتساب المباشر: 0658414949"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984 0 1.762.459 3.481 1.334 5.002L2 22l5.129-1.338c1.472.802 3.136 1.223 4.88 1.223h.005c5.507 0 9.99-4.478 9.991-9.985 0-2.667-1.038-5.175-2.923-7.061C17.197 3.038 14.68 2 12.012 2zm5.823 14.159c-.244.685-1.42 1.309-1.959 1.393-.497.078-1.139.112-3.321-.789-2.793-1.153-4.593-4.002-4.734-4.189-.138-.189-1.137-1.512-1.137-2.883 0-1.37.718-2.045.975-2.322.257-.276.561-.345.748-.345.187 0 .374.001.537.009.173.008.406-.065.635.485.236.565.804 1.958.874 2.1.07.142.117.308.023.497-.094.189-.141.308-.28.473-.14.165-.294.368-.42.494-.14.141-.286.294-.123.575.163.28 1.223 2.008 2.628 3.26 1.802 1.605 3.322 2.103 3.789 2.337.467.234.74.195.998-.103.257-.298 1.098-1.281 1.39-1.721.292-.44.584-.368.981-.22.397.148 2.522 1.189 2.955 1.405.433.216.721.323.826.502.105.179.105 1.036-.139 1.721z" />
                  </svg>
                </a>
                {/* Facebook Official */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-2xl bg-[#1877F2]/15 hover:bg-[#1877F2] text-[#1877F2] hover:text-white border border-[#1877F2]/40 flex items-center justify-center transition-all transform hover:scale-110 shadow-md"
                  title="فيسبوك الشفاء الأخضر"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                {/* Instagram Official */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-2xl bg-[#E4405F]/15 hover:bg-[#E4405F] text-[#E4405F] hover:text-white border border-[#E4405F]/40 flex items-center justify-center transition-all transform hover:scale-110 shadow-md"
                  title="إنستغرام الشفاء الأخضر"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                {/* TikTok Official */}
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center justify-center transition-all transform hover:scale-110 shadow-md"
                  title="تيك توك الشفاء الأخضر"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.28-2.85 1.02-5.72 3.32-7.29 1.42-.98 3.19-1.4 4.88-1.18V12.2c-1.1-.17-2.24.12-3.13.78-.96.7-1.52 1.83-1.48 3.02.01 1.34.82 2.53 2.05 3.02 1.22.5 2.65.25 3.63-.61.73-.64 1.14-1.58 1.15-2.56.02-5.26.01-10.52.01-15.78z" />
                  </svg>
                </a>
                {/* YouTube Official */}
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-2xl bg-[#FF0000]/15 hover:bg-[#FF0000] text-[#FF0000] hover:text-white border border-[#FF0000]/40 flex items-center justify-center transition-all transform hover:scale-110 shadow-md"
                  title="قناة اليوتيوب السريرية"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* العمود 2: الأقسام السبعة المكتملة بالتفصيل (7 Categories) */}
          <div className="space-y-3">
            <h5 className="text-xs font-black text-amber-300 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <span>🏷️</span> <span>كتالوج الأقسام السبعة المكتملة:</span>
            </h5>
            <ul className="space-y-2 text-slate-300 text-[11px]">
              <li className="flex items-center gap-2 hover:text-emerald-300 transition-colors">
                <span>🌱</span> <span>1. الأعشاب والنباتات الطبية والورقية (54 صنفاً)</span>
              </li>
              <li className="flex items-center gap-2 hover:text-emerald-300 transition-colors">
                <span>🫒</span> <span>2. الزيوت المعصورة والهيدروسولات (22 صنفاً)</span>
              </li>
              <li className="flex items-center gap-2 hover:text-emerald-300 transition-colors">
                <span>🍎</span> <span>3. الخل العضوي والمخمرات الطبيعية (11 صنفاً)</span>
              </li>
              <li className="flex items-center gap-2 hover:text-emerald-300 transition-colors">
                <span>🧼</span> <span>4. المراهم والصابون والتراكيب المعجونة (35 صنفاً)</span>
              </li>
              <li className="flex items-center gap-2 hover:text-emerald-300 transition-colors">
                <span>🧪</span> <span>5. مواد ومستلزمات الصنع والتجميل (17 صنفاً)</span>
              </li>
              <li className="flex items-center gap-2 hover:text-emerald-300 transition-colors">
                <span>🥣</span> <span>6. الخلطات والتركيبات الجاهزة الشافية (12 خلطة)</span>
              </li>
              <li className="flex items-center gap-2 hover:text-emerald-300 transition-colors">
                <span>📘</span> <span>7. الأدلة والتركيبات الرقمية PDF (6 أصناف)</span>
              </li>
            </ul>
          </div>

          {/* العمود 3: الضمانات والسياسات الرسمية التفاعلية */}
          <div className="space-y-3">
            <h5 className="text-xs font-black text-emerald-300 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <span>🛡️</span> <span>الضمانات وسياسات المتجر:</span>
            </h5>
            <div className="space-y-2 text-slate-300 text-[11px]">
              <button
                type="button"
                onClick={() => setActivePolicyModal("shipping")}
                className="w-full text-right bg-slate-900/90 hover:bg-slate-800 border border-slate-800 p-2.5 rounded-2xl flex items-center justify-between transition group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">🚚</span>
                  <div>
                    <strong className="text-white block text-xs group-hover:text-amber-300 transition">سياسة التوصيل لـ 69 ولاية</strong>
                    <span className="text-[10px] text-slate-400">شحن سريع للمنزل والمكتب</span>
                  </div>
                </div>
                <span className="text-emerald-400 text-xs font-black">إقـرأ ➔</span>
              </button>

              <button
                type="button"
                onClick={() => setActivePolicyModal("inspection")}
                className="w-full text-right bg-slate-900/90 hover:bg-slate-800 border border-slate-800 p-2.5 rounded-2xl flex items-center justify-between transition group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">📦</span>
                  <div>
                    <strong className="text-white block text-xs group-hover:text-amber-300 transition">حق المعاينة قبل الدفع</strong>
                    <span className="text-[10px] text-slate-400">افحص طلبك وتاكد من الخامات</span>
                  </div>
                </div>
                <span className="text-emerald-400 text-xs font-black">إقـرأ ➔</span>
              </button>

              <button
                type="button"
                onClick={() => setActivePolicyModal("returns")}
                className="w-full text-right bg-slate-900/90 hover:bg-slate-800 border border-slate-800 p-2.5 rounded-2xl flex items-center justify-between transition group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">🔄</span>
                  <div>
                    <strong className="text-white block text-xs group-hover:text-amber-300 transition">سياسة الاستبدال والضمان</strong>
                    <span className="text-[10px] text-slate-400">ضمان النقاء 100% والتعويض</span>
                  </div>
                </div>
                <span className="text-emerald-400 text-xs font-black">إقـرأ ➔</span>
              </button>

              <button
                type="button"
                onClick={() => setActivePolicyModal("privacy")}
                className="w-full text-right bg-slate-900/90 hover:bg-slate-800 border border-slate-800 p-2.5 rounded-2xl flex items-center justify-between transition group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">🔐</span>
                  <div>
                    <strong className="text-white block text-xs group-hover:text-amber-300 transition">سياسة الخصوصية والأمان</strong>
                    <span className="text-[10px] text-slate-400">تشفير بيانات الاستشارة الطبية</span>
                  </div>
                </div>
                <span className="text-emerald-400 text-xs font-black">إقـرأ ➔</span>
              </button>
            </div>
          </div>

          {/* العمود 4: مركز الطلبات والتراخيص ودخول Admin */}
          <div className="space-y-3">
            <h5 className="text-xs font-black text-amber-300 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <span>💬</span> <span>مركز الطلبات والاتصال:</span>
            </h5>
            <div className="space-y-2 text-slate-300 text-[11px]">
              <div className="bg-emerald-950/80 border border-emerald-500/30 p-3 rounded-2xl space-y-1.5 shadow-inner">
                <span className="text-[10px] text-emerald-400 font-bold block">طلب سريع واستفسار مباشر عبر الواتساب:</span>
                <a
                  href="https://wa.me/213658414949"
                  target="_blank"
                  rel="noreferrer"
                  className="text-amber-300 hover:text-amber-200 font-black font-mono text-sm block tracking-wider flex items-center gap-1.5"
                >
                  <span>📲</span>
                  <span>0658414949</span>
                </a>
              </div>

              <ul className="space-y-1 text-slate-400 text-[10px] pt-1">
                <li>• السجل التجاري: <span className="font-mono text-slate-200">RC 16/00-1234567B26</span></li>
                <li>• الاعتماد الصحي CNAV لطب الأعشاب والطب التكميلي</li>
                <li>• المقر الرئيسي: الجزائر العاصمة 🇩🇿 (شحن يومي لـ 69 ولاية)</li>
              </ul>

              <div className="pt-2 border-t border-slate-800/80">
                <a
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-bold bg-amber-950/60 border border-amber-500/30 px-3.5 py-2 rounded-xl transition-all shadow-sm hover:shadow-amber-500/10"
                >
                  <span>🔐</span>
                  <span>دخول لوحة التحكم والإدارة (Admin)</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3. الشريط السفلي للحقوق والنسب الشرفي */}
        <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-3">
          <p className="flex items-center gap-1.5">
            <span>© {new Date().getFullYear()} متجر الشفاء الأخضر — العطارة الاستشفائية بالجزائر 🇩🇿</span>
            <span>• جميع الحقوق محفوظة</span>
          </p>
          <p className="text-amber-300/90 font-bold flex items-center gap-1.5 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
            <span>📜</span>
            <span>إشراف وتوثيق المنهج السريري للأستاذ بلال حمادي 2026</span>
          </p>
        </div>
      </div>

      {/* 4. زر الواتساب العائم (Floating WhatsApp Button) */}
      {!isCartOpen && (
        <a
        href="https://wa.me/213658414949"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 left-6 z-50 bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 rounded-full shadow-2xl flex items-center gap-2.5 transition-all transform hover:scale-105 border-2 border-white/20 group animate-bounce"
        title="تواصل مباشر عبر الواتساب: 0658414949"
      >
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984 0 1.762.459 3.481 1.334 5.002L2 22l5.129-1.338c1.472.802 3.136 1.223 4.88 1.223h.005c5.507 0 9.99-4.478 9.991-9.985 0-2.667-1.038-5.175-2.923-7.061C17.197 3.038 14.68 2 12.012 2zm5.823 14.159c-.244.685-1.42 1.309-1.959 1.393-.497.078-1.139.112-3.321-.789-2.793-1.153-4.593-4.002-4.734-4.189-.138-.189-1.137-1.512-1.137-2.883 0-1.37.718-2.045.975-2.322.257-.276.561-.345.748-.345.187 0 .374.001.537.009.173.008.406-.065.635.485.236.565.804 1.958.874 2.1.07.142.117.308.023.497-.094.189-.141.308-.28.473-.14.165-.294.368-.42.494-.14.141-.286.294-.123.575.163.28 1.223 2.008 2.628 3.26 1.802 1.605 3.322 2.103 3.789 2.337.467.234.74.195.998-.103.257-.298 1.098-1.281 1.39-1.721.292-.44.584-.368.981-.22.397.148 2.522 1.189 2.955 1.405.433.216.721.323.826.502.105.179.105 1.036-.139 1.721z" />
        </svg>
        <span className="hidden sm:inline text-xs font-black tracking-wide pl-1">
          طلب واستفسار 0658414949
        </span>
      </a>
      )}

      {/* 5. النافذة المنبثقة للسياسات الرسمية (Policy Modal) */}
      {activePolicyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md dir-rtl font-tajawal animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 text-slate-900 border border-emerald-100 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-emerald-950 flex items-center gap-2">
                {activePolicyModal === "shipping" && "🚚 سياسة الشحن والتوصيل لـ 69 ولاية"}
                {activePolicyModal === "inspection" && "📦 حق معاينة وفحص الطلبية قبل الدفع"}
                {activePolicyModal === "returns" && "🔄 سياسة الضمان والاستبدال الشاملة"}
                {activePolicyModal === "privacy" && "🔐 سياسة الخصوصية وحماية بيانات الاستشارة"}
              </h3>
              <button
                type="button"
                onClick={() => setActivePolicyModal(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center transition cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="text-xs text-slate-700 space-y-2.5 leading-relaxed max-h-[60vh] overflow-y-auto p-1 font-bold">
              {activePolicyModal === "shipping" && (
                <>
                  <p>• نوفر خدمة الشحن السريع والتوصيل المباشر إلى باب المنزل أو إلى مكاتب StopDesk عبر كامل التراب الوطني (69 ولاية جزائرية).</p>
                  <p>• مدة التوصيل: من 24 إلى 48 ساعة لولايات الشمال والوسط والشرق والغرب، ومن 3 إلى 5 أيام لولايات الجنوب الكبير.</p>
                  <p>• يتم تأكيد الطلبية هاتفياً مع الزبون قبل الشحن للتأكد من العنوان ورقم الهاتف.</p>
                </>
              )}

              {activePolicyModal === "inspection" && (
                <>
                  <p>• يُكفل لجميع زبائن متجر الشفاء الأخضر حق معاينة وفحص المنتج وتفقده قبل دفع قيمته للموزع.</p>
                  <p>• يحق لك فتح الطرد والتأكد من سلامة القارورة والأختام ومطابقة الأعشاب أو الخامات للطلب.</p>
                  <p>• لا يُفرض أي رسم إلغاء في حال وجود أي تلف أو عدم مطابقة عند المعاينة.</p>
                </>
              )}

              {activePolicyModal === "returns" && (
                <>
                  <p>• نضمن نقاء وجودة جميع المفردات والزيوت والمستخلصات العشبية بنسبة 100% بدون أي غش أو خلط.</p>
                  <p>• في حال وجود أي عيب في المنتج أو عدم مطابقة للوصف السريري، يمكنك طلب الاستبدال أو التعويض الفوري خلال 14 يوماً من الاستلام.</p>
                </>
              )}

              {activePolicyModal === "privacy" && (
                <>
                  <p>• نلتزم بالحفاظ الكامل على سرية وخصوصية جميع البيانات الشخصية والملاحظات الطبية المدخلة في استشارة العطار الذكي.</p>
                  <p>• لا يتم مشاركة رقم هاتفك أو اسمك مع أي طرف ثالث خارج شركة الشحن المعنية بالتوصيل.</p>
                </>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setActivePolicyModal(null)}
                className="bg-emerald-900 hover:bg-emerald-950 text-amber-300 font-black text-xs px-5 py-2.5 rounded-xl transition cursor-pointer shadow-md"
              >
                فهمت وتأكدت ✓
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
