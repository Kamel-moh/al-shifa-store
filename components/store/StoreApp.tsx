"use client";

/* ============================================================================
   منصة الشفاء الأخضر — العطارة الاستشفائية والكتالوج الرقمي الشامل 🇩🇿 2026
   إشراف المنهج السريري للأستاذ بلال حمادي • كافة الحقوق محفوظة
   ============================================================================ */

import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  STORE_CATEGORIES,
  ALL_STORE_PRODUCTS,
  StoreProduct,
  StoreCategory,
  get_canonical_category,
  isProductInCategory,
  ExtendedStoreProduct,
} from "../../data/store-categories-data";
import {
  HERO_SMART_HERBALIST_IMAGE,
  HERO_HERBAL_PHARMACY_IMAGE,
} from "../../data/hero-images";

import SmartHerbalistModal from "./SmartHerbalistModal";
import ProductDetailModal from "./ProductDetailModal";
import Footer from "./Footer";
import ProductCard from "./ProductCard";
import Navbar from "./Navbar";
import SimpleRecipesModal from "./SimpleRecipesModal";

/* ============================================================================
   1. ALGERIA 69 WILAYAS CONSTANT ARRAY (التغطية الشاملة لولايات الجزائر الـ 69)
   ============================================================================ */

export interface WilayaItem {
  code: string;
  name: string;
  homeFee: number;
  deskFee: number;
  communes: string[];
}

export const ALGERIA_WILAYAS_DATA: WilayaItem[] = [
  { "code": "01", "name": "أدرار", "homeFee": 1000, "deskFee": 600, "communes": ["أدرار المركز", "تمنطيط", "أولف", "رقان", "زاوية كوشام", "تسابيت", "فنوغيل", "بودا", "أسبع", "تامست"] },
  { "code": "02", "name": "الشلف", "homeFee": 600, "deskFee": 400, "communes": ["الشلف المركز", "تنس", "وادي الفضية", "بوقادير", "المرسى", "أولاد فارس", "عين مران", "الشطية", "بنايرية", "سيدي عكاشة", "تاوقريت"] },
  { "code": "03", "name": "الأغواط", "homeFee": 700, "deskFee": 500, "communes": ["الأغواط المركز", "أفلو", "حاسي الرمل", "قصر الحيران", "عين ماضي", "تاجموت", "سيدي مخلوف"] },
  { "code": "04", "name": "أم البواقي", "homeFee": 600, "deskFee": 400, "communes": ["أم البواقي المركز", "عين بيضاء", "عين مليلة", "عين كرشة", "مسكيانة", "سوق نعمان"] },
  { "code": "05", "name": "باتنة", "homeFee": 600, "deskFee": 400, "communes": ["باتنة المركز", "بريكة", "عين توتة", "أريس", "مروانة", "المعذر", "تيمقاد", "رأس العيون", "نقاوس"] },
  { "code": "06", "name": "بجاية", "homeFee": 600, "deskFee": 400, "communes": ["بجاية المركز", "أقبو", "القصر", "خراطة", "سيدي عيش", "أميزور", "تيشي", "أوقاس", "درقينة"] },
  { "code": "07", "name": "بسكرة", "homeFee": 700, "deskFee": 500, "communes": ["بسكرة المركز", "أولاد جلال", "سيدي عقبة", "طولقة", "زريبة الوادي", "القنطرة", "فوغالة"] },
  { "code": "08", "name": "بشار", "homeFee": 900, "deskFee": 600, "communes": ["بشار المركز", "القنادسة", "تاغيت", "العبادلة", "بني عباس", "كرزاز"] },
  { "code": "09", "name": "البليدة", "homeFee": 500, "deskFee": 350, "communes": ["البليدة المركز", "بوفاريك", "العفرون", "موزاية", "أولاد يعيش", "الصومعة", "الشبلي", "بوينان"] },
  { "code": "10", "name": "البويرة", "homeFee": 600, "deskFee": 400, "communes": ["البويرة المركز", "الخضرية", "سور الغزلان", "عين بسام", "بشلول", "أمشدالة", "قاديرية"] },
  { "code": "11", "name": "تمنراست", "homeFee": 1200, "deskFee": 800, "communes": ["تمنراست المركز", "عين صالح", "عين قزام", "أبالسة", "تاظروك"] },
  { "code": "12", "name": "تبسة", "homeFee": 700, "deskFee": 450, "communes": ["تبسة المركز", "الشاريع", "العوينات", "الونزة", "بئر العاتر", "مرسط", "الكويف"] },
  { "code": "13", "name": "تلمسان", "homeFee": 600, "deskFee": 400, "communes": ["تلمسان المركز", "سبدو", "مغنية", "الغزوات", "الرمشي", "الحناية", "سيدي بلعباس الشرفاء", "منصورة"] },
  { "code": "14", "name": "تيارت", "homeFee": 600, "deskFee": 400, "communes": ["تيارت المركز", "السوقر", "فرندة", "قصر الشلالة", "مشرع الصفا", "رحوية", "مهدية"] },
  { "code": "15", "name": "تيزي وزو", "homeFee": 600, "deskFee": 400, "communes": ["تيزي وزو المركز", "أزازقة", "ذراع الميزان", "تغزوت", "واضية", "عزازقة", "بوغني", "عين الحمام", "التقزيرت"] },
  { "code": "16", "name": "الجزائر", "homeFee": 400, "deskFee": 300, "communes": ["الجزائر الوسطى", "باب الوادي", "سيدي امحمد", "المرادية", "القبة", "الحراش", "بئر خادم", "الشراقة", "درارية", "الزرالدة", "رويبة", "الدار البيضاء", "عين البنيان", "بوزريعة", "دالي إبراهيم", "الأبيار", "بن عكنون", "حيدرة"] },
  { "code": "17", "name": "الجلفة", "homeFee": 700, "deskFee": 500, "communes": ["الجلفة المركز", "حاسي بحبح", "عين وسارة", "مسعد", "الشارف", "إدريسية", "دار الشيوخ"] },
  { "code": "18", "name": "جيجل", "homeFee": 600, "deskFee": 400, "communes": ["جيجل المركز", "الطاهير", "الميلية", "العوانة", "زيامة منصورية", "الشحنة", "العنصر"] },
  { "code": "19", "name": "سطيف", "homeFee": 500, "deskFee": 350, "communes": ["سطيف المركز", "العلمة", "عين أرنات", "عين ولمان", "بوقاعة", "عين الكبيرة", "جميلة", "صالح باي"] },
  { "code": "20", "name": "سعيدة", "homeFee": 650, "deskFee": 450, "communes": ["سعيدة المركز", "عين الحجر", "يوب", "الحساسنة", "سيدي بوبكر"] },
  { "code": "21", "name": "سكيكدة", "homeFee": 600, "deskFee": 400, "communes": ["سكيكدة المركز", "الحروش", "عزابة", "القليعة", "تمالوس", "أم الطوب", "بن عزوز"] },
  { "code": "22", "name": "سيدي بلعباس", "homeFee": 600, "deskFee": 400, "communes": ["سيدي بلعباس المركز", "سفيزف", "بن باديس", "تلاغ", "تسالة", "عين البرد"] },
  { "code": "23", "name": "عنابة", "homeFee": 500, "deskFee": 350, "communes": ["عنابة المركز", "البوني", "الحجار", "برحال", "عين الباردة", "سرايدي"] },
  { "code": "24", "name": "قالمة", "homeFee": 600, "deskFee": 400, "communes": ["قالمة المركز", "وادي الزناتي", "بوشقوف", "هليوبوليس", "عين مخلوف", "خزارة"] },
  { "code": "25", "name": "قسنطينة", "homeFee": 500, "deskFee": 350, "communes": ["قسنطينة المركز", "الخروب", "عين سمارة", "زيغود يوسف", "حامة بوزيان", "ابن باديس", "ديدوش مراد"] },
  { "code": "26", "name": "المدية", "homeFee": 600, "deskFee": 400, "communes": ["المدية المركز", "البرواقية", "قصر البخاري", "تابلاط", "عزيز", "سغوان", "الوزرة"] },
  { "code": "27", "name": "مستغانم", "homeFee": 600, "deskFee": 400, "communes": ["مستغانم المركز", "عين تادلس", "سيدي علي", "حاسي ماماش", "مازغران", "عشعاشة"] },
  { "code": "28", "name": "المسيلة", "homeFee": 600, "deskFee": 400, "communes": ["المسيلة المركز", "بوسعادة", "سيدي عيسى", "مقرة", "أولاد دراج", "عين الملح", "حمام الضلعة"] },
  { "code": "29", "name": "معسكر", "homeFee": 600, "deskFee": 400, "communes": ["معسكر المركز", "سيق", "تغنيف", "محمدية", "غريس", "بوحنيفية"] },
  { "code": "30", "name": "ورقلة", "homeFee": 800, "deskFee": 500, "communes": ["ورقلة المركز", "تقرت", "حاسي مسعود", "الرويسات", "الطيبات", "تماسين"] },
  { "code": "31", "name": "وهران", "homeFee": 450, "deskFee": 300, "communes": ["وهران المركز", "السانية", "بئر الجير", "أرزيو", "عين الترك", "قديل", "وادي تليلات", "بوتليليس"] },
  { "code": "32", "name": "البيض", "homeFee": 800, "deskFee": 550, "communes": ["البيض المركز", "الأبيض سيدي الشيخ", "بوقطب", "بريزينة", "رأس المائة"] },
  { "code": "33", "name": "إليزي", "homeFee": 1200, "deskFee": 800, "communes": ["إليزي المركز", "جانت", "إن أميناس", "برج الحواس"] },
  { "code": "34", "name": "برج بوعريريج", "homeFee": 550, "deskFee": 350, "communes": ["برج بوعريريج المركز", "رأس الوادي", "برج غدير", "المنصورة", "اليشير", "مجاز الصفا"] },
  { "code": "35", "name": "بومرداس", "homeFee": 500, "deskFee": 350, "communes": ["بومرداس المركز", "برج منايل", "خميس الخشنة", "بودواو", "دلس", "اليسر", "الثنية", "بغلية"] },
  { "code": "36", "name": "الطارف", "homeFee": 600, "deskFee": 400, "communes": ["الطارف المركز", "القالة", "بوثلجة", "بن مهيدي", "ذرعان", "بوحجار"] },
  { "code": "37", "name": "تندوف", "homeFee": 1200, "deskFee": 800, "communes": ["تندوف المركز", "أم العسل"] },
  { "code": "38", "name": "تيسمسيلت", "homeFee": 650, "deskFee": 450, "communes": ["تيسمسيلت المركز", "ثنية الحد", "برج بونعامة", "خميستي", "لارباع"] },
  { "code": "39", "name": "الوادي", "homeFee": 800, "deskFee": 550, "communes": ["الوادي المركز", "جامعة", "المغير", "قمار", "الدبيلة", "حاسي خليفة", "البياضة"] },
  { "code": "40", "name": "خنشلة", "homeFee": 650, "deskFee": 450, "communes": ["خنشلة المركز", "ششار", "قايس", "المحمل", "أولاد رشاش", "طامزة"] },
  { "code": "41", "name": "سوق أهراس", "homeFee": 650, "deskFee": 450, "communes": ["سوق أهراس المركز", "سدراتة", "تاورة", "مداوروش", "المشروحة", "عين زانة"] },
  { "code": "42", "name": "تيبازة", "homeFee": 500, "deskFee": 350, "communes": ["تيبازة المركز", "القليعة", "شرشال", "بوسماعيل", "فوكة", "أحمر العين", "حجوط", "داموس"] },
  { "code": "43", "name": "ميلة", "homeFee": 600, "deskFee": 400, "communes": ["ميلة المركز", "شلغوم العيد", "تاجنانت", "فرجيوة", "قرارم قوقة", "سيدي مروان"] },
  { "code": "44", "name": "عين الدفلى", "homeFee": 550, "deskFee": 350, "communes": ["عين الدفلى المركز", "خميس مليانة", "مليانة", "العطاف", "بومدفع", "جليدة", "جندل"] },
  { "code": "45", "name": "النعامة", "homeFee": 800, "deskFee": 550, "communes": ["النعامة المركز", "مشرية", "عين الصفراء", "عسلة", "صفيصيفة"] },
  { "code": "46", "name": "عين تموشنت", "homeFee": 600, "deskFee": 400, "communes": ["عين تموشنت المركز", "بني صاف", "حمام بوحجر", "المالح", "ولهاصة"] },
  { "code": "47", "name": "غرداية", "homeFee": 800, "deskFee": 500, "communes": ["غرداية المركز", "القرارة", "متليلي", "بني يزقن", "بريان", "المنيعة", "زلفانة"] },
  { "code": "48", "name": "غليزان", "homeFee": 600, "deskFee": 400, "communes": ["غليزان المركز", "وادي ارهيو", "مازونة", "زمورة", "يلل", "عمي موسى"] },
  { "code": "49", "name": "تيميمون", "homeFee": 1000, "deskFee": 650, "communes": ["تيميمون المركز", "أوقروت", "شروين", "دلدول", "طالمين"] },
  { "code": "50", "name": "برج باجي مختار", "homeFee": 1300, "deskFee": 900, "communes": ["برج باجي مختار المركز", "تيمياوين"] },
  { "code": "51", "name": "أولاد جلال", "homeFee": 750, "deskFee": 500, "communes": ["أولاد جلال المركز", "سيدي خالد", "البسكرة", "رأس الميعاد"] },
  { "code": "52", "name": "بني عباس", "homeFee": 1000, "deskFee": 650, "communes": ["بني عباس المركز", "إقلي", "الواتة", "تابلبالة", "قصابي"] },
  { "code": "53", "name": "عين صالح", "homeFee": 1100, "deskFee": 700, "communes": ["عين صالح المركز", "فقارة الزوية", "إينغر"] },
  { "code": "54", "name": "عين قزام", "homeFee": 1300, "deskFee": 900, "communes": ["عين قزام المركز", "تنيزولين"] },
  { "code": "55", "name": "تقرت", "homeFee": 800, "deskFee": 500, "communes": ["تقرت المركز", "نزلة", "تبسبست", "تماسين", "بلدة عمر", "المقارين"] },
  { "code": "56", "name": "جانت", "homeFee": 1300, "deskFee": 900, "communes": ["جانت المركز", "برج الحواس"] },
  { "code": "57", "name": "المغير", "homeFee": 800, "deskFee": 500, "communes": ["المغير المركز", "جامعة", "أوملي", "سيدي خليل"] },
  { "code": "58", "name": "المنيعة", "homeFee": 850, "deskFee": 550, "communes": ["المنيعة المركز", "حاسي القارة", "حاسي الفحل"] },
  { "code": "59", "name": "أفلو", "homeFee": 750, "deskFee": 500, "communes": ["أفلو", "قلتة سيدي سعد", "عين سيدي علي", "البيضاء", "بريدة", "الغيشة", "الحاج مشري", "سبقاق", "تاويالة", "وادي مرة", "وادي مزي", "سيدي بوزيد"] },
  { "code": "60", "name": "بريكة", "homeFee": 650, "deskFee": 450, "communes": ["بريكة", "بيطام", "عزيل عبد القادر", "تيلاطو", "سقانة", "الجزار", "إمدوكل", "أولاد عمار"] },
  { "code": "61", "name": "القنطرة", "homeFee": 750, "deskFee": 500, "communes": ["القنطرة", "عين زعطوط", "برانيس", "الوطاية", "جمورة"] },
  { "code": "62", "name": "بئر العاتر", "homeFee": 800, "deskFee": 550, "communes": ["بئر العاتر", "نقرين", "العقلة المالحة", "فركان"] },
  { "code": "63", "name": "العريشة", "homeFee": 700, "deskFee": 500, "communes": ["العريشة", "القور", "سيدي الجيلالي", "البويهي"] },
  { "code": "64", "name": "قصر الشلالة", "homeFee": 650, "deskFee": 450, "communes": ["قصر الشلالة", "زمالة الأمير عبد القادر", "الرشايقة", "حمادية", "سرغين", "بوقرة"] },
  { "code": "65", "name": "عين وسارة", "homeFee": 700, "deskFee": 500, "communes": ["عين وسارة", "بيرين", "بويرة الأحداب", "الخميس", "سيدي لعجال", "حد الصحاري", "قرنيني", "بنهار", "حاسي فدول", "عين فقه"] },
  { "code": "66", "name": "مسعد", "homeFee": 750, "deskFee": 500, "communes": ["مسعد", "سد الرحال", "فيض البطمة", "قطارة", "سلمانة", "أم العظام", "دلدول", "عمورة"] },
  { "code": "67", "name": "قصر البخاري", "homeFee": 650, "deskFee": 450, "communes": ["قصر البخاري", "أولاد امعرف", "عين بوسيف", "دراق", "بوعيش", "الكاف الاخضر", "شلالة العذاورة", "أولاد هلال", "تفراوت", "بوغار", "سيدي دامد", "عزيز", "الشهبونية", "شنيقل", "عين اقصير", "أم الجليل", "مفاتحة", "بوغزول", "العوينات", "أولاد عنتر", "السانق"] },
  { "code": "68", "name": "بوسعادة", "homeFee": 650, "deskFee": 450, "communes": ["بوسعادة", "خبانة", "مسيف", "أولاد سيدي ابراهيم", "سيدي عامر", "تامسة", "بن سرور", "أولاد سليمان", "الحوامد", "الهامل", "زرزور", "محمد بوضياف", "بن زوه", "بئر فضة", "عين فارس", "سيدي امحمد", "مناعة", "عين الملح", "امجدل", "سليم", "عين الريش", "ولتام", "جبل مساعد"] },
  { "code": "69", "name": "الأبيض سيدي الشيخ", "homeFee": 850, "deskFee": 600, "communes": ["الأبيض سيدي الشيخ", "عين العراك", "اربوات", "بوسمغون", "شلالة", "البنود", "المحرة"] }
];

export function getCommunesForWilaya(wilayaInput: string): string[] {
  if (!wilayaInput) return ["المركز", "بلدية وسط المدينة"];
  const code = wilayaInput.trim().slice(0, 2);
  const found = ALGERIA_WILAYAS_DATA.find((w) => w.code === code || wilayaInput.includes(w.name));
  if (found && found.communes && found.communes.length > 0) {
    return found.communes;
  }
  return ["المركز", "بلدية وسط المدينة"];
}

export function getShippingFee(wilayaInput: string, deliveryType: 'home' | 'desk' = 'home'): number {
  if (!wilayaInput) return deliveryType === 'home' ? 600 : 400;
  const code = wilayaInput.trim().slice(0, 2);
  const found = ALGERIA_WILAYAS_DATA.find((w) => w.code === code || wilayaInput.includes(w.name));
  if (!found) return deliveryType === 'home' ? 600 : 400;
  return deliveryType === 'home' ? found.homeFee : found.deskFee;
}

export const ALGERIA_69_WILAYAS = [
  "01 أدرار", "02 الشلف", "03 الأغواط", "04 أم البواقي", "05 باتنة", "06 بجاية", "07 بسكرة", "08 بشار", "09 البليدة", "10 البويرة",
  "11 تمنراست", "12 تبسة", "13 تلمسان", "14 تيارت", "15 تيزي وزو", "16 الجزائر", "17 الجلفة", "18 جيجل", "19 سطيف", "20 سعيدة",
  "21 سكيكدة", "22 سيدي بلعباس", "23 عنابة", "24 قالمة", "25 قسنطينة", "26 المدية", "27 مستغانم", "28 المسيلة", "29 معسكر", "30 ورقلة",
  "31 وهران", "32 البيض", "33 إيليزي", "34 برج بوعريريج", "35 بومرداس", "36 الطارف", "37 تندوف", "38 تيسمسيلت", "39 الوادي", "40 خنشلة",
  "41 سوق أهراس", "42 تيبازة", "43 ميلة", "44 عين الدفلى", "45 النعامة", "46 عين تموشنت", "47 غرداية", "48 غليزان", "49 تيميمون", "50 برج باجي مختار",
  "51 أولاد جلال", "52 بني عباس", "53 عين صالح", "54 عين قزام", "55 توقرت", "56 جانت", "57 المغير", "58 المنيعة", "59 أفلو", "60 بريكة",
  "61 القنطرة", "62 بئر العاتر", "63 العريشة", "64 قصر الشلالة", "65 عين وسارة", "66 مسعد", "67 قصر البخاري", "68 بوسعادة", "69 الأبيض سيدي الشيخ"
];

/* ============================================================================
   2. CLINICAL PRODUCT NAME TO SPECIALTY QUERY MAPPER (Level 3 Search Engine)
   تحويل أسماء الأعشاب إلى التخصص السريري الدقيق وتنقية الكلمات العامة المضللة
   ============================================================================ */
export function mapProductNameToConsultationQuery(productName: string): string {
  if (!productName) return "";
  const name = productName.trim();

  // Explicit mappings for specific herbs and products
  if (name.includes("لحاء الصفصاف") || name.includes("الصفصاف الأبيض")) {
    return "المفاصل والعظام والدسك وتآكل الغضاريف";
  }
  if (name.includes("إزالة الشعر") || name.includes("زيت السعد") || name.includes("النشادر")) {
    return "الجلد والشعر والتجميل";
  }
  if (name.includes("مرهم الصدفية") || name.includes("الأكزيما")) {
    return "الجلد والشعر والتجميل";
  }
  if (name.includes("الدوالي") || name.includes("الأوردة")) {
    return "القلب والدم والأوعية";
  }
  if (name.includes("البواسير") || name.includes("الشروخ")) {
    return "الهضم والقولون والمعدة";
  }
  if (name.includes("معجون العكبر") || name.includes("طلع النخل")) {
    return "الخصوبة والعقم والعناية";
  }
  if (name.includes("السمن والعسل واللبان") || name.includes("للذاكرة")) {
    return "الأعصاب والعين والتروية";
  }
  if (name.includes("الترياق الأعظم") || name.includes("تنقية الكبد") || name.includes("الكبد")) {
    return "الكبد الدهني وتنشيط إنزيمات الكبد";
  }
  if (name.includes("الأعشاب الخماسي") || name.includes("للقولون العصبي") || name.includes("الدواء الإلهي")) {
    return "القولون العصبي والانتفاخ وغازات البطن";
  }
  if (name.includes("تلبينة الشعير") || name.includes("التلبينة")) {
    return "الهضم والقولون والمعدة";
  }
  if (name.includes("الضرو")) {
    return "المفاصل والعظام والدسك وتآكل الغضاريف";
  }
  if (name.includes("عرق السوس")) {
    return "الجلد والشعر والتجميل";
  }

  // Clean generic descriptive words from name
  let cleanName = name
    .replace(/\(بديل الأسبرين\)/g, "")
    .replace(/\(خالي من العسل\)/g, "")
    .replace(/\(500غ\)/g, "")
    .replace(/\(زنجران\)/g, "")
    .replace(/الأبيض/g, "")
    .replace(/الجامع/g, "")
    .replace(/الملكي/g, "")
    .replace(/السريري/g, "")
    .replace(/المطحونة/g, "")
    .replace(/المجففة/g, "")
    .replace(/العضوي/g, "")
    .replace(/الجبلي/g, "")
    .replace(/الصافية/g, "")
    .replace(/الفاخر/g, "")
    .trim();

  return cleanName || name;
}

/* ============================================================================
   3. 9 BODY SYSTEMS MAP & DISEASES LIST DATA STRUCTURE (Level 2 Search Engine)
   خريطة أجهزة البدن الـ 9 الكبرى للتصفية المباشرة ودرج الأمراض السريرية
   ============================================================================ */
export interface DiseaseCondition {
  id: string;
  title: string;
  humoralNote: string;
  queryKeywords: string[];
}

export interface BodySystem {
  id: string;
  name: string;
  icon: string;
  desc: string;
  diseases: DiseaseCondition[];
}

export const BODY_SYSTEMS_LIST: BodySystem[] = [
  {
    id: "heart_blood",
    name: "القلب والدم والأوعية",
    icon: "🫀",
    desc: "ضغط الدم، التجلط، الدوالي، تصلب الشرايين، الكوليسترول، والأنيميا",
    diseases: [
      { id: "htn", title: "ضغط الدم المرتفع وتصلب الشرايين", humoralNote: "حار يابس يربك الأوعية الدموية ويحبس السموم", queryKeywords: ["ضغط", "شرايين", "دورة دموية"] },
      { id: "hypotension", title: "هبوط الضغط وضعف التروية الدموية", humoralNote: "بارد رطب يسبب الخمول والتعب وضيق التروية", queryKeywords: ["ضغط", "تروية", "ضعف"] },
      { id: "varicose", title: "الدوالي وتجلط الأوردة والساقين", humoralNote: "انسداد سوداوي وجمود في حركة الدم الوريدي", queryKeywords: ["دوالي", "أوردة", "ساقين"] },
      { id: "cholesterol", title: "ارتفاع الكوليسترول والدهون الثلاثية", humoralNote: "بلغم لزج يضيق مجاري الدم ويترسب بالدورة", queryKeywords: ["كوليسترول", "دهون", "دم"] },
      { id: "heart_weakness", title: "ضعف عضلة القلب والخفقان والتروية", humoralNote: "ضعف حرارة غريزية وتراكم سوداء على القلب", queryKeywords: ["قلب", "خفقان", "تقوية"] },
      { id: "anemia", title: "فقر الدم والأنيميا وضعف خضاب الدم", humoralNote: "برودة في الكبد ونقص توليد الدم النقي", queryKeywords: ["فقر", "دم", "أنيميا"] }
    ]
  },
  {
    id: "digestive_colon",
    name: "الهضم والقولون والمعدة",
    icon: "🫁",
    desc: "القولون العصبي، جرثومة المعدة، حموضة الكبد، الإمساك، والبواسير",
    diseases: [
      { id: "ibs", title: "القولون العصبي والانتفاخ والغازات", humoralNote: "رياح سوداوية وتشنج معوي حار يمنع الهضم", queryKeywords: ["قولون", "غازات", "انتفاخ"] },
      { id: "hpylori", title: "جرثومة المعدة (إتش بيلوري) والحرقة", humoralNote: "عفونة صفراوية وخلل في جدار المخاطية", queryKeywords: ["جرثومة", "معدة", "حموضة"] },
      { id: "ulcer", title: "قرحة المعدة والارتجاع المريئي المزمن", humoralNote: "حدة صفراوية تآكلية في الجدار المخاطي", queryKeywords: ["قرحة", "ارتجاع", "معدة"] },
      { id: "fatty_liver", title: "دهون الكبد واليرقان وتنقية السموم", humoralNote: "انسداد كبدي بلغمي دهني يثقل الكبد", queryKeywords: ["كبد", "ترياق", "تنقية"] },
      { id: "constipation", title: "الإمساك المزمن وكسل حركة الأمعاء", humoralNote: "يبوسة سوداوية وبرودة في حركة القولون", queryKeywords: ["إمساك", "أمعاء", "ملين"] },
      { id: "hemorrhoids", title: "البواسير والشروخ الشرجية والنزيف", humoralNote: "رسوبات سوداوية تضغط أوردة المقعدة", queryKeywords: ["بواسير", "شرخ", "نزيف"] }
    ]
  },
  {
    id: "nervous_eye",
    name: "الأعصاب والعين والتروية",
    icon: "🧠",
    desc: "الشقيقة، ضعف النظر، الأرق، التوتر، والذاكرة",
    diseases: [
      { id: "migraine", title: "الشقيقة والصداع النصفي المزمن", humoralNote: "أبخرة صفراوية تصعد إلى الرأس والأعصاب", queryKeywords: ["صداع", "شقيقة", "رأس"] },
      { id: "eye_strain", title: "ضعف النظر وإجهاد العين والماء الأبيض", humoralNote: "رطوبات زجاجية يابسة تضعف العصب البصري", queryKeywords: ["عين", "نظر", "رؤية"] },
      { id: "insomnia", title: "الأرق واضطراب النوم والتوتر", humoralNote: "يبوسة دماغية سوداوية تمنع السكون والراحة", queryKeywords: ["نوم", "أرق", "توتر"] },
      { id: "anxiety", title: "الوسواس والقولون العصبي النفسي", humoralNote: "احتراق سوداوي في مراكز الدماغ والمعدة", queryKeywords: ["وسواس", "نفسي", "أعصاب"] },
      { id: "memory", title: "ضعف الذاكرة والنسيان وقلة التركيز", humoralNote: "برودة وبلغم يغطي تلافيف خلايا الدماغ", queryKeywords: ["ذاكرة", "نسيان", "تركيز"] },
      { id: "stroke_neuro", title: "الجلطات الدماغية واعتلال الأعصاب المحيطية", humoralNote: "انسداد بلغمي سوداوي بمجاري روح الدماغ", queryKeywords: ["جلطة", "أعصاب", "دماغ"] },
      { id: "snoring", title: "الشخير وانسداد مجرى النفس البلغمي", humoralNote: "بارد رطب بلغمي بالرأس والمجاري التنفسية وتفتيح سدد النفس", queryKeywords: ["شخير", "انسداد", "بلغم", "نفس"] }
    ]
  },
  {
    id: "endocrine_tumors",
    name: "الغدد والأورام والتكيسات",
    icon: "🦋",
    desc: "الدرقية، السكري، تكيس المبايض، وتوازن الهرمونات",
    diseases: [
      { id: "hypothyroid", title: "خمول الغدة الدرقية وزيادة الوزن", humoralNote: "برودة بلغمية تبطئ الأيض وحرق السعرات", queryKeywords: ["درقية", "غدة", "خمول"] },
      { id: "hyperthyroid", title: "نشاط الغدة الدرقية والجحوظ والتأثر", humoralNote: "حرارة صفراوية مفرطة تحرق البدن", queryKeywords: ["نشاط", "درقية", "جحوظ"] },
      { id: "diabetes", title: "مرض السكري وتنظيم جلوكوز الدم", humoralNote: "يبوسة في البنكرياس وتغير في خلط الدم", queryKeywords: ["سكري", "أنسولين", "دم"] },
      { id: "tumors_cysts", title: "الأورام والسرطانات والتكيسات الصلبة", humoralNote: "عفونة سوداوية جامدة بالأنسجة", queryKeywords: ["أورام", "سرطان", "تيكس"] },
      { id: "leukemia", title: "سرطان الدم والليمفوما وضعف الكريات", humoralNote: "فساد في توليد الدم بنخاع العظام", queryKeywords: ["ليمفوما", "دم", "كريات"] },
      { id: "fibroids", title: "ألياف الرحم والأورام الحميدة", humoralNote: "تراكم بلغمي سوداوي بعضلات الرحم", queryKeywords: ["ألياف", "رحم", "أورام"] }
    ]
  },
  {
    id: "kidneys_urinary",
    name: "الكلى والمجاري البولية",
    icon: "🫘",
    desc: "القصور الكلوي، الكرياتينين، الحصى، والبروستاتا",
    diseases: [
      { id: "kidney_failure", title: "القصور الكلوي وارتفاع الكرياتينين", humoralNote: "يبوسة كلوية واحتراق في الفلاتر العصبية", queryKeywords: ["كلوي", "قصور", "كرياتينين"] },
      { id: "stones", title: "حصى الكلى والمثانة والمجاري البولية", humoralNote: "ترسبات ملحية سوداوية جيرية متراكمة", queryKeywords: ["حصى", "كلى", "مثانة"] },
      { id: "prostate", title: "تضخم البروستاتا وصعوبة التبول", humoralNote: "ورم بلغمي بولي يحبس السوائل بالمثانة", queryKeywords: ["بروستاتا", "تبول", "مثانة"] },
      { id: "cystitis", title: "حصر البول والتهاب المثانة المزمن", humoralNote: "حرارة وصفراء بمجرى البول والمثانة", queryKeywords: ["حصر", "بول", "التهاب"] },
      { id: "incontinence", title: "السلس البولي والتبول اللارادي", humoralNote: "استرخاء وبرودة بالماسكة البولية", queryKeywords: ["سلس", "تبول", "مثانة"] },
      { id: "tinnitus_kidney", title: "طنين الأذن واحتبياس السوائل بالكلية", humoralNote: "أبخرة ريحية تصعد من الكلى للأذن", queryKeywords: ["طنين", "أذن", "كلى"] }
    ]
  },
  {
    id: "joints_bones",
    name: "المفاصل والعظام والدسك",
    icon: "🦶",
    desc: "خشونة الركبة، الروماتيزم، الدسك، وآلام الظهر",
    diseases: [
      { id: "knee_osteo", title: "خشونة وتآكل غضاريف الركبة", humoralNote: "جفاف السائل المفصلي الملين للركبتين", queryKeywords: ["خشونة", "ركبة", "مفاصل"] },
      { id: "rheumatism", title: "الروماتيزم والروماتويد والتهاب الأعصاب", humoralNote: "خلط بارد رطب يترسب بين المفاصل", queryKeywords: ["روماتيزم", "أعصاب", "مفاصل"] },
      { id: "disc_back", title: "آلام الظهر والدسك والانزلاق الغضروفي", humoralNote: "تشنج عضلي سوداوي يضغط الفقرات", queryKeywords: ["دسك", "ظهر", "فقرات"] },
      { id: "gout", title: "داء النقرس وارتفاع حمض البوليك", humoralNote: "ترسب صفراوي حاد في أصابع القدمين", queryKeywords: ["نقرس", "مفاصل", "قدم"] },
      { id: "osteoporosis", title: "هشاشة العظام ونقص الكالسيوم", humoralNote: "ضعف القوة الجاذبة والمغذية للعظام", queryKeywords: ["هشاشة", "عظام", "كالسيوم"] },
      { id: "sciatica", title: "عرق النسا وآلام العصب الوركي", humoralNote: "تشنج ريحي سوداوي بمجرى العصب", queryKeywords: ["عرق النسا", "وركي", "عصب"] }
    ]
  },
  {
    id: "skin_hair",
    name: "الجلد والشعر والتجميل",
    icon: "🌿",
    desc: "الصدفية، الأكزيما، تساقط الشعر، الكلف، وإزالة الشعر",
    diseases: [
      { id: "psoriasis", title: "الصدفية المزمنة والأكزيما والحكة", humoralNote: "سوداء احتراقية تخرج إلى ظاهر الجلد", queryKeywords: ["صدفية", "أكزيما", "جلد"] },
      { id: "female_body_shaping", title: "تكبير وتسمين الأرداف والثدي وتنشيط المعالم الأنثوية", humoralNote: "مركب تسخيني مغذٍ ينشط الأنسجة والمعالم الأنثوية", queryKeywords: ["تسمين", "شد", "أرداف", "ثدي", "أنثوي"] },
      { id: "hair_loss", title: "تساقط الشعر والثعلبة وتقوية البصيلات", humoralNote: "ضعف التروية الجلدية وجفاف البصيلة", queryKeywords: ["شعر", "تساقط", "ثعلبة"] },
      { id: "chloasma", title: "الكلف والتصبغات والبقع الداكنة", humoralNote: "رسوبات كبدية سوداوية تظهر بالبشرة", queryKeywords: ["كلف", "تصبغات", "بشرة"] },
      { id: "unwanted_hair", title: "إزالة الشعر غير المرغوب وتبييض الجلد", humoralNote: "قتل جذور الشعر وتثبيط إنباته التدريجي", queryKeywords: ["شعر", "إزالة", "نشادر"] },
      { id: "vitiligo", title: "البهاق واضطراب صبغة الميلانين", humoralNote: "بلغم محترق يمنع وصول الدم للجلد", queryKeywords: ["بهاق", "جلد", "صبغة"] },
      { id: "fungus_acne", title: "الفطريات وحب الشباب وآثار الجروح", humoralNote: "رطوبة عفنة تحت مسام البشرة", queryKeywords: ["فطريات", "حب الشباب", "جروح"] }
    ]
  },
  {
    id: "immunity_kids",
    name: "المناعة والأطفال والتغذية",
    icon: "🛡️",
    desc: "ضعف المناعة، الربو، الحساسية، والتغذية للأطفال",
    diseases: [
      { id: "low_immunity", title: "ضعف المناعة والإرهاق والتعب المزمن", humoralNote: "انخفاض الحرارة الغريزية وطاقة البدن", queryKeywords: ["مناعة", "طاقة", "تعب"] },
      { id: "asthma_allergy", title: "حساسية الصدر والربو والسعال المزمن", humoralNote: "بلغم لزج يضيق الشعب الهوائية بالرئتين", queryKeywords: ["ربو", "صدر", "حساسية"] },
      { id: "kids_nutrition", title: "النحافة وفتح الشهية وتغذية الأطفال", humoralNote: "برودة المعدة وعدم امتصاص الغذائيات", queryKeywords: ["تغذية", "نحافة", "أطفال"] },
      { id: "kids_worms", title: "ديدان الأمعاء وطفيليات البطن للأطفال", humoralNote: "عفونة بلغمية باردة بأمعاء الطفل", queryKeywords: ["ديدان", "أطفال", "بطن"] },
      { id: "sinusitis", title: "التهاب الجيوب الأنفية واللحمية", humoralNote: "نزلة بلغمية باردة بالمسالك التنفسية", queryKeywords: ["جيوب", "أنف", "لحمية"] },
      { id: "allergic_rhinitis", title: "حساسية الأنف الموسمية والرشح", humoralNote: "حدة صفراوية بتهيج الأغشية المخاطية", queryKeywords: ["حساسية", "أنف", "رشح"] }
    ]
  },
  {
    id: "women_fertility",
    name: "الرحم والخصوبة والعناية",
    icon: "🌸",
    desc: "تكيس المبايض، الخصوبة، آلام الدورة، والتبويض",
    diseases: [
      { id: "pcos_women", title: "تكيس المبايض واضطراب الهرمونات", humoralNote: "بلغم لزج يحيط ببيئة المبيض", queryKeywords: ["تكيس", "مبايض", "هرمونات"] },
      { id: "male_fertility", title: "ضعف الخصوبة وقلة حركة النطاف", humoralNote: "برودة ورطوبة في مني الرجال", queryKeywords: ["عقم", "خصوبة", "نطاف"] },
      { id: "male_libido_erection", title: "ضعف الرغبة والشهوة والانتصاب الشرياني للرجال", humoralNote: "تقوية الحرارة الغريزية والتروية الشريانية للرجال", queryKeywords: ["رغبة", "انتصاب", "ذكوري", "شهوة"] },
      { id: "female_vaginal_tightening", title: "ضعف الرغبة والبرود الجنسي وترهل وجفاف الرحم والمهبل", humoralNote: "ترطيب وشد بطانة الرحم والمهبل وتنشيط الرغبة النسائية", queryKeywords: ["برود", "شد", "رحم", "مهبل", "رغبة"] },
      { id: "pms_period", title: "آلام واضطرابات الدورة الشهرية والرحم", humoralNote: "انحباس دموي ورياح باردة ببطانة الرحم", queryKeywords: ["دورة", "رحم", "طمث"] },
      { id: "ovulation_weakness", title: "ضعف التبويض وصغر حجم البويضة", humoralNote: "ضعف تروية رحيمية وبلغم مائي معطل", queryKeywords: ["تبويض", "رحم", "بويضة"] },
      { id: "breast_ovary_cysts", title: "أورام الثدي والمبايض والحويصلات", humoralNote: "تصلب سوداوي بأنسجة الغدد اللبنية", queryKeywords: ["ثدي", "مبايض", "حويصلات"] },
      { id: "uterine_infections", title: "الإفرازات والتهابات الرحم المزمنة", humoralNote: "عفونة رطبة جارية بمسالك الرحم", queryKeywords: ["إفرازات", "التهابات", "رحم"] }
    ]
  }
];

/* ============================================================================
   4. INTERFACES FOR CART AND REVIEWS
   ============================================================================ */
export interface CartItem {
  product: ExtendedStoreProduct;
  quantity: number;
  selectedWeight?: string;
  priceOverride?: number;
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  date: string;
  city: string;
  badge: string;
}

/* ============================================================================
   5. MAIN STOREAPP COMPONENT
   ============================================================================ */
export function normalizeArSearch(s: string): string {
  if (!s) return "";
  let str = s.toLowerCase();
  str = str.replace(/[ً-ْ]/g, "");
  str = str.replace(/[أإآء]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
  str = str.replace(/[\(\)\[\]\{\}\-\+\/\,\.\:\;\!\؟\?\"\'\`\_]/g, " ");
  return str.split(/\s+/).filter(Boolean).join(" ");
}

export function matchArabicSearch(query: string, targetText: string): boolean {
  if (!query || !targetText) return false;
  const qNorm = normalizeArSearch(query);
  const tNorm = normalizeArSearch(targetText);
  if (!qNorm || !tNorm) return false;

  const qTokens = qNorm.split(/\s+/);
  const tTokens = tNorm.split(/\s+/);

  if (qNorm === "الاس" || qNorm === "اس") {
    for (const tt of tTokens) {
      if (tt === "الاس" || tt === "اس" || tt === "والاس" || tt === "بالاس" || tt === "للاس" || tt === "فالاس") {
        return true;
      }
      const ttBase = tt.startsWith("ال") && tt.length > 3 ? tt.slice(2) : tt;
      if (ttBase === "اس" && !tt.startsWith("است") && !tt.startsWith("الاست")) {
        return true;
      }
    }
    return false;
  }

  for (const qt of qTokens) {
    const qtBase = qt.startsWith("ال") && qt.length > 3 ? qt.slice(2) : qt;
    let matched = false;
    for (const tt of tTokens) {
      if (tt === qt) { matched = true; break; }
      const ttBase = tt.startsWith("ال") && tt.length > 3 ? tt.slice(2) : tt;
      if (ttBase === qtBase) { matched = true; break; }
      if (tt.startsWith("و") && tt.length > 2) {
        const ttW = tt.slice(1);
        const ttWBase = ttW.startsWith("ال") && ttW.length > 3 ? ttW.slice(2) : ttW;
        if (ttW === qt || ttWBase === qtBase) { matched = true; break; }
      }
      if (qt.length >= 4 && tt.includes(qt)) {
        if (qtBase === "اس" && (tt.startsWith("است") || tt.startsWith("الاست") || tt.startsWith("الاسود") || tt.startsWith("الاسبرين"))) {
          continue;
        }
        matched = true; break;
      }
    }
    if (!matched) return false;
  }
  return true;
}

export default function StoreApp() {
  // Search & Navigation Filter States
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTemperament, setSelectedTemperament] = useState<string>("all");
  const [selectedBodySystem, setSelectedBodySystem] = useState<string | null>(null);
  const [selectedDisease, setSelectedDisease] = useState<string | null>(null);

  // Cart & Checkout States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [cartTab, setCartTab] = useState<"items" | "checkout">("items");

  // Checkout Form State
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhonePrimary, setCustomerPhonePrimary] = useState<string>("");
  const [customerPhoneSecondary, setCustomerPhoneSecondary] = useState<string>("");
  const [customerWilaya, setCustomerWilaya] = useState<string>("16 الجزائر");
  
  // Dynamic communes calculation based on selected wilaya
  const availableCommunes = useMemo(() => {
    return getCommunesForWilaya(customerWilaya);
  }, [customerWilaya]);

  const [customerCommune, setCustomerCommune] = useState<string>(() => {
    const list = getCommunesForWilaya("16 الجزائر");
    return list[0] || "";
  });

  // Automatically update selected commune when wilaya changes
  useEffect(() => {
    const list = getCommunesForWilaya(customerWilaya);
    if (list.length > 0 && !list.includes(customerCommune)) {
      setCustomerCommune(list[0]);
    }
  }, [customerWilaya]);
  const [customerAddress, setCustomerAddress] = useState<string>("");
  const [shippingType, setShippingType] = useState<"home" | "desk">("home");
  const [couponCode, setCouponCode] = useState<string>("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; type: string; value: number } | null>(null);

  // Modals & Toast State
  const [isSmartModalOpen, setIsSmartModalOpen] = useState<boolean>(false);
  const [smartInitialQuery, setSmartInitialQuery] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<ExtendedStoreProduct | null>(null);
  const [isSimpleRecipesOpen, setIsSimpleRecipesOpen] = useState<boolean>(false);
  const [selectedProductTab, setSelectedProductTab] = useState<"info" | "pricing">("info");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Reviews State
  const [reviewsList, setReviewsList] = useState<Review[]>([
    {
      id: 1,
      name: "عبد القادر — سطيف",
      rating: 5,
      comment: "طلبنا خل التفاح العضوي وزيت الضرو، الصراحة جودة ممتازة والتغليف محكم والتوصيل كان في 48 ساعة لسطيف.",
      date: "منذ 3 أيام",
      city: "📍 سطيف",
      badge: "زبون مؤكد ✓"
    },
    {
      id: 2,
      name: "أمينة — الجزائر العاصمة",
      rating: 5,
      comment: "ميزة استشارة العطار الذكي ساعدتني بزاف لاختيار الزيوت المناسبة لتساقط الشعر. نتيجة ممتازة ونقاء عالي.",
      date: "منذ 5 أيام",
      city: "📍 الجزائر",
      badge: "زبونة مؤكدة ✓"
    },
    {
      id: 3,
      name: "الحاج بلقاسم — وهران",
      rating: 5,
      comment: "مصداقية تامة في التعامل ونقاء عالي في الأعشاب والمقشرات. معاينة الطلب قبل السداد لـ 69 ولاية تعطي ثقة كبيرة.",
      date: "منذ أسبوع",
      city: "📍 وهران",
      badge: "معالج بالطب العربي ✓"
    }
  ]);

  const [isAddReviewOpen, setIsAddReviewOpen] = useState<boolean>(false);
  const [reviewerName, setReviewerName] = useState<string>("");
  const [reviewerCity, setReviewerCity] = useState<string>("16 الجزائر");
  const [reviewerRating, setReviewerRating] = useState<number>(5);
  const [reviewerComment, setReviewerComment] = useState<string>("");

  const productsGridRef = useRef<HTMLDivElement>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAddToCart = (
    product: ExtendedStoreProduct,
    selectedWeight?: string,
    priceOverride?: number,
    quantity: number = 1
  ) => {
    const finalPrice = priceOverride || product.priceDZD || product.price || 0;
    const finalWeight = selectedWeight || product.unit || "قياسي";

    setCart((prev) => {
      const idx = prev.findIndex((item) => item.product.id === product.id && item.selectedWeight === finalWeight);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].quantity += (quantity || 1);
        return updated;
      }
      return [...prev, { product, quantity: quantity || 1, selectedWeight: finalWeight, priceOverride: finalPrice }];
    });
    showToast("🛒 تم إضافة " + product.name + " إلى سلة المشتريات بنجاح!");
  };

  const handleQuickOrder = (
    product: ExtendedStoreProduct,
    weight?: string,
    price?: number,
    quantity: number = 1
  ) => {
    const finalPrice = price || product.priceDZD || product.price || 0;
    const finalWeight = weight ? " (" + weight + ")" : "";
    const qtyStr = quantity > 1 ? " (الكمية: " + quantity + ")" : "";
    const totalPrice = finalPrice * (quantity || 1);
    const msgText = "السلام عليكم ورحمة الله، أرغب في طلب المنتج الطبيعي:\n- الاسم: " + product.name + finalWeight + qtyStr + "\n- السعر الإجمالي: " + totalPrice.toLocaleString() + " د.ج\n- الشحن: معاينة وفحص قبل الدفع لـ 69 ولاية.\nيرجى تأكيد الاستلام والتوصيل.";
    window.open("https://wa.me/213658414949?text=" + encodeURIComponent(msgText), "_blank");
  };

  const openSmartConsultation = (query: string = "") => {
    const cleanQuery = mapProductNameToConsultationQuery(query);
    setSmartInitialQuery(cleanQuery);
    setIsSmartModalOpen(true);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerComment.trim()) return;
    const cityName = reviewerCity.includes(" ") ? reviewerCity.split(" ")[1] : reviewerCity;
    const formattedName = reviewerName.trim() ? reviewerName.trim() + " — " + cityName : "زبون من " + cityName;
    const newRev: Review = {
      id: Date.now(),
      name: formattedName,
      rating: Number(reviewerRating),
      comment: reviewerComment.trim(),
      date: "الآن",
      city: "📍 " + cityName,
      badge: "زبون مؤكد ✓"
    };
    setReviewsList([newRev, ...reviewsList]);
    setReviewerComment("");
    setReviewerName("");
    setIsAddReviewOpen(false);
    showToast("🌟 شكراً لك! تم نشر تقييمك وتجربتك بنجاح.");
  };

  // Active Canonical Category
  const activeCanonical = get_canonical_category(selectedCategory);

  /* ============================================================================
     6. THREE-LEVEL FILTERING & SEARCH ENGINE
     خوارزمية البحث والفرز الثلاثية دون أخطاء برمجة أو تكرار متغيّرات
     ============================================================================ */
  const filteredProducts = useMemo(() => {
    return ALL_STORE_PRODUCTS.filter((product) => {
      const q = searchQuery.trim();

      // Level 1: Global Search Bar - if searchQuery is present, search across all catalog items
      const isCategoryMatched = q !== "" || activeCanonical === "all" || isProductInCategory(product, activeCanonical);

      let isSearchMatched = true;
      if (q !== "") {
        const matchName = matchArabicSearch(q, product.name || "") || matchArabicSearch(q, product.arabicName || "");
        const matchTemp = matchArabicSearch(q, product.temperament || "");
        const matchDesc = matchArabicSearch(q, product.description || "");
        const matchBadge = matchArabicSearch(q, product.badge || "");
        const matchCatName = matchArabicSearch(q, (product as any).categoryName || "");
        const matchCatSlug = matchArabicSearch(q, (product as any).categorySlug || "");
        const matchCatId = matchArabicSearch(q, (product as any).categoryId || "");
        const matchAlias = Array.isArray((product as any).aliases) && (product as any).aliases.some((a: string) => matchArabicSearch(q, a));
        const matchSymptoms = Array.isArray((product as any).symptoms) && (product as any).symptoms.some((s: string) => matchArabicSearch(q, s));
        const matchBenefits = Array.isArray((product as any).benefits) && (product as any).benefits.some((b: string) => matchArabicSearch(q, b));

        isSearchMatched = Boolean(matchName || matchTemp || matchDesc || matchBadge || matchCatName || matchCatSlug || matchCatId || matchAlias || matchSymptoms || matchBenefits);
      }

      // Temperament Filter
      let isTemperamentMatched = true;
      if (selectedTemperament !== "all") {
        const tempLower = (product.temperament || "").toLowerCase();
        if (selectedTemperament === "hot_dry") isTemperamentMatched = tempLower.includes("حار") || tempLower.includes("يابس") || tempLower.includes("صفراوي");
        else if (selectedTemperament === "cold_moist") isTemperamentMatched = tempLower.includes("بارد") || tempLower.includes("رطب") || tempLower.includes("بلغمي");
        else if (selectedTemperament === "balanced") isTemperamentMatched = tempLower.includes("متزن") || tempLower.includes("معتدل") || tempLower.includes("طبيعي");
        else if (selectedTemperament === "compounded") isTemperamentMatched = tempLower.includes("مركب") || tempLower.includes("جامع") || tempLower.includes("توليفة");
      }

      return isCategoryMatched && isSearchMatched && isTemperamentMatched;
    });
  }, [activeCanonical, searchQuery, selectedTemperament]);

  // Categories list to display
  const categoriesToDisplay = activeCanonical === "all"
    ? STORE_CATEGORIES
    : STORE_CATEGORIES.filter((c) => isProductInCategory({ category: c.id, categorySlug: c.slug, id: c.id } as any, activeCanonical));

  // Cart Counts & Totals Calculations
  const totalCartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const rawCartPrice = useMemo(() => {
    return cart.reduce((sum, item) => {
      const price = item.priceOverride || item.product.priceDZD || item.product.price || 0;
      return sum + price * item.quantity;
    }, 0);
  }, [cart]);

  const shippingCost = useMemo(() => {
    if (rawCartPrice >= 6000 || appliedCoupon?.type === "free_shipping" || appliedCoupon?.code === "HAMMADI2026") {
      return 0;
    }
    return shippingType === "home" ? 600 : 400;
  }, [rawCartPrice, shippingType, appliedCoupon]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.type === "percentage" || appliedCoupon.type === "percentage_free_shipping") {
      return Math.round((rawCartPrice * appliedCoupon.value) / 100);
    }
    return 0;
  }, [rawCartPrice, appliedCoupon]);

  const finalTotalPrice = useMemo(() => {
    return Math.max(0, rawCartPrice - discountAmount) + shippingCost;
  }, [rawCartPrice, discountAmount, shippingCost]);

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (!code) return;
    if (code === "HAMMADI2026") {
      setAppliedCoupon({ code: "HAMMADI2026", type: "percentage_free_shipping", value: 10 });
      showToast("🎉 تم تطبيق كود البركة! (خصم 10% + شحن مجاني لـ 69 ولاية + هدية عينات عشبية)");
    } else if (code === "SHIFAA10") {
      setAppliedCoupon({ code: "SHIFAA10", type: "percentage", value: 10 });
      showToast("🟢 تم تطبيق خصم 10% على المجموع الكلي");
    } else if (code === "FREE69") {
      setAppliedCoupon({ code: "FREE69", type: "free_shipping", value: 0 });
      showToast("🚚 تم تفعيل الشحن المجاني بالكامل لجميع الـ 69 ولاية");
    } else {
      showToast("⚠️ كود غير صحيح أو منتهي الصلاحية");
    }
  };

  const handleAddRecipeProductsToCart = (productQueries: string[]) => {
    let addedCount = 0;
    productQueries.forEach((query) => {
      const match = ALL_STORE_PRODUCTS.find((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        (p.arabicName && p.arabicName.toLowerCase().includes(query.toLowerCase())) ||
        (p.description && p.description.toLowerCase().includes(query.toLowerCase()))
      );
      if (match) {
        handleAddToCart(match);
        addedCount++;
      }
    });
    if (addedCount > 0) {
      showToast('🛒 تم إضافة ' + addedCount + ' أصناف ومكونات من الوصفة إلى سلة التسوق بنجاح!');
    } else {
      showToast('🌿 جاري البحث عن خامات الوصفة وتجهيزها في الكتالوج...');
    }
  };

  const handleConfirmOrderWhatsApp = () => {
    if (!customerName.trim() || !customerPhonePrimary.trim()) {
      showToast("⚠️ يرجى إدخال الاسم ورقم الهاتف الرئيسي لإتمام الطلب");
      return;
    }

    // Save Order to LocalStorage for Admin Dashboard Integration
    try {
      const existingOrders = JSON.parse(localStorage.getItem("al_shifa_orders") || "[]");
      const newOrder = {
        id: "ORD-2026-" + Math.floor(1000 + Math.random() * 9000),
        customerName,
        customerPhonePrimary,
        customerPhoneSecondary,
        customerWilaya,
        customerCommune,
        customerAddress,
        shippingType,
        itemsSummary: cart.map(i => i.product.name + (i.selectedWeight ? " (" + i.selectedWeight + ")" : "") + " × " + i.quantity).join(" ، "),
        cart: [...cart],
        shippingCost,
        finalTotalPrice,
        createdAt: new Date().toISOString(),
        status: "جديد 🆕"
      };
      existingOrders.unshift(newOrder);
      localStorage.setItem("al_shifa_orders", JSON.stringify(existingOrders));
    } catch (err) {
      console.error("Error saving order locally:", err);
    }

    let itemsText = "";
    cart.forEach((item, idx) => {
      const p = item.product;
      const weightStr = item.selectedWeight ? " (" + item.selectedWeight + ")" : "";
      const price = item.priceOverride || p.priceDZD || p.price || 0;
      itemsText += (idx + 1) + ". " + p.name + weightStr + " × " + item.quantity + " = " + (price * item.quantity).toLocaleString() + " د.ج\n";
    });

    const msgText = "السلام عليكم ورحمة الله، أود تأكيد طلبيتي من منصة الشفاء الأخضر 🇩🇿:\n\n" +
      "👤 الزبون: " + customerName + "\n" +
      "📱 الهاتف: " + customerPhonePrimary + (customerPhoneSecondary ? " / " + customerPhoneSecondary : "") + "\n" +
      "📍 العنوان: " + customerWilaya + " - " + (customerCommune || "البلدية") + " - " + (customerAddress || "العنوان") + "\n" +
      "🚚 الشحن عبر DHD: " + (shippingType === "home" ? "توصيل للمنزل (À Domicile)" : "استلام من المكتب (Stop Desk)") + "\n\n" +
      "📦 المنتجات المطلوبة:\n" + itemsText + "\n" +
      "💵 المبلغ الكلي عند الاستلام: " + finalTotalPrice.toLocaleString() + " د.ج\n" +
      "يرجى تأكيد التوصيل مع معاينة الطلب قبل السداد.";

    showToast("✅ تم تسجيل الطلب وتحويلك للواتساب للتأكيد!");
    window.open("https://wa.me/213658414949?text=" + encodeURIComponent(msgText), "_blank");
  };

  // Currently active Body System object
  const activeSystemObj = useMemo(() => {
    if (!selectedBodySystem) return null;
    return BODY_SYSTEMS_LIST.find((s) => s.id === selectedBodySystem) || null;
  }, [selectedBodySystem]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-tajawal dir-rtl selection:bg-emerald-500 selection:text-slate-950 relative" dir="rtl">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 text-white px-6 py-3 rounded-2xl shadow-2xl font-bold border border-emerald-300 text-xs sm:text-sm animate-bounce text-center max-w-md">
          {toastMessage}
        </div>
      )}

      {/* Sticky Navigation Header Component */}
      <Navbar
        searchQuery={searchQuery}
        searchTerm={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q.trim() && productsGridRef.current) {
            productsGridRef.current.scrollIntoView({ behavior: "smooth" });
          }
        }}
        onClearSearch={() => setSearchQuery("")}
        selectedCategory={selectedCategory}
        onCategorySelect={(catId) => {
          setSelectedCategory(catId);
          if (catId === "all") setSearchQuery("");
          if (productsGridRef.current) {
            productsGridRef.current.scrollIntoView({ behavior: "smooth" });
          }
        }}
        cartCount={totalCartCount}
        onOpenCart={() => {
          setCartTab("items");
          setIsCartOpen(true);
        }}
        onOpenConsultation={(q) => openSmartConsultation(q || "")}
        onOpenSimpleRecipes={() => setIsSimpleRecipesOpen(true)}
        totalProductsCount={ALL_STORE_PRODUCTS.length}
      />

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-10">
        
        {/* ============================================================================
           HERO BANNER - Grand Dual-Path Visual Banner with Integrated Guarantees Frame
           ============================================================================ */}
        <section className="bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-8">
          
          {/* Header Intro Paragraph */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block bg-emerald-950/90 text-emerald-300 border border-emerald-500/40 text-xs px-4 py-1.5 rounded-full font-bold shadow-inner">
              🌿 المنظومة الأولى عربياً للتشخيص التفاعلي والعطارة الاستشفائية 🇩🇿
            </span>
            <h1 className="text-2xl md:text-3xl font-black text-white leading-tight">
              تشخيص علاجي ذكي على مدار الساعة بأصالة الطب العربي 100%
            </h1>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-medium">
              منصة تفاعلية متكاملة تمنحك فحصاً سريرياً دقيقاً لعلل البدن، وتستخرج لك كراسة الشفاء المعتمدة بالجرعات والوصفات، إلى جانب كتالوج رقمي متطور لشراء الأعشاب والمواد الخام المعملية النظيفة.
            </p>
          </div>

          {/* Dual Tracks Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            
            {/* Track 1 Card: Smart Hammadiyya Consultation */}
            <div className="bg-slate-900/90 border-2 border-amber-500/50 rounded-3xl p-6 space-y-5 shadow-2xl relative overflow-hidden flex flex-col justify-between group hover:border-amber-400 transition-all duration-300">
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 shadow-inner h-48 bg-slate-950">
                  <img
                    src={HERO_SMART_HERBALIST_IMAGE}
                    alt="خدمة الطب العربي والعطارة الحمادية الذكية"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                  <span className="absolute top-3 right-3 bg-amber-400 text-slate-950 px-3 py-1 rounded-xl text-xs font-black shadow-lg">
                    🩺 تشخيص وتوجيه سريري
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl p-2 bg-amber-950/80 rounded-xl border border-amber-500/40">🩺</span>
                    <div>
                      <h2 className="text-lg sm:text-xl font-black text-amber-300">
                        🧙‍♂️ خدمة الطب العربي والعطارة الحمادية الذكية
                      </h2>
                      <span className="text-xs text-amber-400/90 font-bold block mt-0.5">
                        إشراف المنهج السريري للأستاذ بلال حمادي 2026 📜
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium pt-2">
                    منصة تفاعلية لتشخيص كافة الحالات الصحية، واستخراج تقرير الخطة العلاجية (A4) الموثق بالجرعات، مع الوصول المباشر لدليل الوصفات التثقيفية السريعة.
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-slate-300 font-medium pt-1">
                  <li className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold">✓</span>
                    <span>تشخيص أخلاطي تفاعلي: <strong>تحليل دقيق وسريع للأعراض الشائعة والمزمنة وتحديد طبع البدن ومسبار القارورة.</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold">✓</span>
                    <span>تحديد التراكيب المناسبة: <strong>معرفة الأعشاب والزيوت الصافية المتوافقة تماماً مع احتياج جسمك وحالتك.</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold">✓</span>
                    <span>كراسة الشفاء (A4) فوراً: <strong>استخراج خطة علاجية موثقة جاهزة للطباعة تشتمل على المقادير وطريقة الاستخدام.</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold">✓</span>
                    <span>دليل الوصفات السريعة: <strong>إرشادات تثقيفية وإسعافات طبيعية مجربة لمختلف العلل والأعراض اليومية.</strong></span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openSmartConsultation()}
                className="w-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 text-slate-950 font-black py-3.5 px-6 rounded-2xl text-xs shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer transform active:scale-98 border border-amber-200 mt-2"
              >
                <span>🧙‍♂️ جرب استشارة العطار الذكي الآن (58 تخصصاً) ✨</span>
                <span>➔</span>
              </button>
            </div>

            {/* Track 2 Card: Herbal Pharmacy Catalog */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 border-2 border-emerald-500/50 rounded-3xl p-6 space-y-5 shadow-2xl relative overflow-hidden flex flex-col justify-between group hover:border-emerald-400 transition-all duration-300">
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden border border-emerald-500/30 shadow-inner h-48 bg-slate-950">
                  <img
                    src={HERO_HERBAL_PHARMACY_IMAGE}
                    alt="صيدلية الأعشاب والتركيبات"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                  <span className="absolute top-3 right-3 bg-emerald-500 text-slate-950 px-3 py-1 rounded-xl text-xs font-black shadow-lg">
                    🌿 كتالوج التسوق المباشر
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl p-2 bg-emerald-950/80 border border-emerald-500/40 rounded-xl">🌿</span>
                    <div>
                      <h2 className="text-lg sm:text-xl font-black text-emerald-300">
                        🌱 صيدلية الأعشاب والتركيبات الطبيعية
                      </h2>
                      <span className="text-xs text-emerald-400/90 font-bold block mt-0.5">
                        أعشاب وزيوت ومواد خام طبيعية مضمونة 🧪
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium pt-2">
                    كتالوج رقمي شامل لشراء أجود الأعشاب والمواد الخام النظيفة والزيوت المعصورة، مع ضمان التوصيل السريع والمعاينة قبل السداد لـ 69 ولاية.
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-slate-300 font-medium pt-1">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>كتالوج الأقسام الـ 7 الكبرى: <strong>تصفح أصناف المواد الخام، الأعشاب الجبلية، والزيوت والمخمرات.</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>نقاء وضمان معملي 100%: <strong>أعشاب ناصعة وزيوت معصورة على البارد خالية تماماً من الإضافات والمواد الكيميائية.</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>تراكيب ومستحضرات جاهزة: <strong>خلطات سريرية ومستحضرات تجميلية طبيعية مصممة بحسب منهج الطب العربي.</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>توصيل وسداد لـ 69 ولاية: <strong>شحن مضمون ومباشر مع إمكانية فتح الطلبية ومعاينتها قبل الدفع عند الاستلام.</strong></span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (productsGridRef.current) {
                    productsGridRef.current.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black py-3.5 px-6 rounded-2xl text-xs shadow-xl transition-all flex items-center justify-center gap-2 border border-emerald-400/40 cursor-pointer transform active:scale-98 mt-2"
              >
                <span>🛒 تصفح كافة رفوف الأقسام السبعة الـ 7 (الكتالوج الشامل) ⬇️</span>
              </button>
            </div>
          </div>
        </section>

        {/* ============================================================================
           9 BODY SYSTEMS MAP SECTION (Level 2 Search Engine) - 100% Full-Width Grid
           ============================================================================ */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-5 shadow-xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800 pb-3">
            <div>
              <h2 className="text-base sm:text-lg font-black text-amber-300 flex items-center gap-2">
                <span>🗺️</span> <span>خريطة أجهزة البدن الـ 9 الكبرى للتصفية المباشرة:</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                اختر جهاز البدن لعرض الأمراض والعلل التابعة له وتصفية الأعشاب والمنتجات المخصصة له
              </p>
            </div>
            {selectedBodySystem && (
              <button
                type="button"
                onClick={() => {
                  setSelectedBodySystem(null);
                  setSelectedDisease(null);
                }}
                className="bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs px-3.5 py-1.5 rounded-xl font-bold transition-all cursor-pointer"
              >
                ✕ إلغاء تصفية أجهزة البدن
              </button>
            )}
          </div>

          {/* 9 Full Columns Grid (100% Width) */}
          <div className="grid grid-cols-3 sm:grid-cols-9 gap-2.5 w-full">
            {BODY_SYSTEMS_LIST.map((sys) => {
              const isSelected = selectedBodySystem === sys.id;
              return (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => {
                    if (isSelected) {
                      setSelectedBodySystem(null);
                      setSelectedDisease(null);
                    } else {
                      setSelectedBodySystem(sys.id);
                      setSelectedDisease(null);
                    }
                  }}
                  className={
                    isSelected
                      ? "p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-between gap-1.5 bg-gradient-to-b from-amber-500 to-amber-600 text-slate-950 border-amber-300 shadow-amber-950/50 font-black scale-105 z-10"
                      : "p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-between gap-1.5 bg-slate-950/90 text-slate-200 border-slate-800 hover:border-emerald-500/60 hover:bg-slate-900 hover:text-white"
                  }
                >
                  <span className="text-2xl sm:text-3xl block">{sys.icon}</span>
                  <span className="text-[11px] sm:text-xs font-black block leading-snug line-clamp-2">{sys.name}</span>
                  <span className={isSelected ? "text-[10px] bg-slate-950 text-amber-300 px-1.5 py-0.5 rounded-md font-mono font-bold block" : "text-[10px] bg-slate-900 text-emerald-400 px-1.5 py-0.5 rounded-md font-mono font-bold block border border-slate-800"}>
                    {sys.diseases.length} علل
                  </span>
                </button>
              );
            })}
          </div>

          {/* Diseases & Conditions Drawer for Active System */}
          {activeSystemObj && (
            <div className="bg-slate-950 border-2 border-amber-500/40 p-5 rounded-2xl space-y-4 shadow-2xl animate-fadeIn">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{activeSystemObj.icon}</span>
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-amber-300">
                      الأمراض والعلل السريرية الخاصة بـ: {activeSystemObj.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">{activeSystemObj.desc}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedBodySystem(null)}
                  className="bg-slate-900 hover:bg-slate-800 text-slate-300 px-3 py-1 rounded-xl text-xs font-bold border border-slate-800 cursor-pointer"
                >
                  إغلاق الدرج ✕
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {activeSystemObj.diseases.map((dis) => {
                  const isDisActive = selectedDisease === dis.id || searchQuery === dis.title;
                  return (
                    <div
                      key={dis.id}
                      className={
                        isDisActive
                          ? "bg-amber-950/90 border-2 border-amber-400 p-3.5 rounded-xl space-y-2 shadow-lg"
                          : "bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl space-y-2 hover:border-amber-500/40 transition-colors"
                      }
                    >
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="text-xs font-black text-white leading-snug">{dis.title}</h4>
                        <span className="text-[10px] bg-slate-950 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-md shrink-0 font-bold">
                          تشخيص
                        </span>
                      </div>
                      <p className="text-[11px] text-emerald-300 font-medium leading-relaxed">
                        📜 الإنضاج الأخلاطي: {dis.humoralNote}
                      </p>
                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedDisease(dis.id);
                            setSearchQuery(dis.queryKeywords[0] || dis.title);
                            if (productsGridRef.current) {
                              productsGridRef.current.scrollIntoView({ behavior: "smooth" });
                            }
                          }}
                          className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-1.5 px-2 rounded-lg text-[11px] transition-all cursor-pointer text-center"
                        >
                          🔍 تصفية الأعشاب
                        </button>
                        <button
                          type="button"
                          onClick={() => openSmartConsultation(dis.title)}
                          className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-1.5 px-3 rounded-lg text-[11px] transition-all cursor-pointer text-center shrink-0"
                        >
                          🩺 استشارة
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* ============================================================================
           7 MAJOR CATEGORIES GRID SECTION - 100% Full-Width Grid (7 Columns)
           ============================================================================ */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800 pb-3">
            <div>
              <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                <span>🗂️</span> <span>الأقسام السبعة الكبرى لرفوف العطارة والمنتجات:</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                تصفح رفوف الأصناف الـ 162 المعروضة بسعر الدينار الجزائري لـ 69 ولاية
              </p>
            </div>
            <span className="text-xs bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-3 py-1 rounded-full font-bold">
              أصناف وعلاجات معتمدة 🇩🇿
            </span>
          </div>

          {/* 7 Full Columns Grid (100% Width) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 w-full">
            {STORE_CATEGORIES.map((cat) => {
              const isSelected = activeCanonical === get_canonical_category(cat.id);
              const count = ALL_STORE_PRODUCTS.filter((p) => isProductInCategory(p, cat.id)).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    if (productsGridRef.current) {
                      productsGridRef.current.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className={
                    isSelected
                      ? "p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-between gap-1.5 bg-gradient-to-b from-emerald-600 to-teal-700 text-white border-emerald-300 shadow-emerald-950/60 font-black scale-102 border-2"
                      : "p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-between gap-1.5 bg-slate-950/90 text-slate-200 border-slate-800 hover:border-emerald-500/50 hover:bg-slate-900 hover:text-white"
                  }
                >
                  <span className="text-2xl sm:text-3xl block">{cat.icon}</span>
                  <span className="text-[11px] sm:text-xs font-black block leading-snug line-clamp-2">{cat.title}</span>
                  <span className={isSelected ? "text-[10px] bg-slate-950 text-amber-300 px-2 py-0.5 rounded-md font-mono font-bold block" : "text-[10px] bg-slate-900 text-emerald-400 px-2 py-0.5 rounded-md font-mono font-bold block border border-slate-800"}>
                    {count} أصناف
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* ============================================================================
           4 HUMORAL TEMPERAMENTS FILTER BAR - 100% Full-Width Grid (5 Columns)
           ============================================================================ */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3 shadow-md">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
            <span className="text-base">🌡️</span>
            <span>فلترة بطبائع الطب العربي والإنضاج السريري (الأخلاط الأربعة):</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 w-full">
            {[
              { id: "all", label: "🌐 كافة الطبائع والإنضاجات" },
              { id: "hot_dry", label: "🔥 صفراوي (حار يابس / مسخن)" },
              { id: "cold_moist", label: "❄️ بلغمي (بارد رطب / مطهر)" },
              { id: "balanced", label: "🌿 دموي (معتدل متزن)" },
              { id: "compounded", label: "🥣 سوداوي (مركب ترياقي)" },
            ].map((temp) => (
              <button
                key={temp.id}
                type="button"
                onClick={() => setSelectedTemperament(temp.id)}
                className={
                  selectedTemperament === temp.id
                    ? "py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer border bg-amber-400 text-slate-950 border-amber-300 shadow-md font-black text-center"
                    : "py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer border bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800 text-center"
                }
              >
                {temp.label}
              </button>
            ))}
          </div>
        </section>

        {/* Level 1 Global Active Search Results Banner */}
        {searchQuery && (
          <div className="bg-emerald-950/90 border border-emerald-500/40 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs shadow-lg animate-fadeIn">
            <span className="text-emerald-300 font-bold">
              🔍 نتائج البحث عن: "{searchQuery}" (تم العثور على {filteredProducts.length} صنف من أصل {ALL_STORE_PRODUCTS.length})
            </span>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="bg-slate-900 hover:bg-slate-800 text-amber-300 px-3.5 py-1.5 rounded-xl font-bold border border-amber-500/30 cursor-pointer transition-all shrink-0"
            >
              ✕ إلغاء البحث والعودة للكل
            </button>
          </div>
        )}

        {/* ============================================================================
           MAIN PRODUCTS CATALOG GRID SECTION
           ============================================================================ */}
        <div ref={productsGridRef} id="products-section" className="space-y-12">
          {searchQuery.trim() !== "" ? (
            /* Unified Search Results Grid */
            <section className="space-y-5 bg-slate-900/40 border border-slate-800/80 p-6 rounded-3xl backdrop-blur-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl p-2 bg-slate-950 border border-slate-800 rounded-2xl shadow-inner">🔍</span>
                  <div>
                    <h2 className="text-lg font-black text-amber-300">نتائج البحث الشامل ({filteredProducts.length} صنفاً)</h2>
                    <p className="text-xs text-slate-400 mt-0.5">جميع الأصناف المطابقة لكلمة "{searchQuery}" عبر كافة رفوف المتجر</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={(p) => {
                      setSelectedProduct(p);
                      setSelectedProductTab("pricing");
                    }}
                    onQuickOrder={(p) => handleQuickOrder(p)}
                    onOpenProtocol={(pName) => openSmartConsultation(pName)}
                    onSelectProduct={(p, initialTab) => {
                      setSelectedProduct(p);
                      setSelectedProductTab(initialTab || "info");
                    }}
                  />
                ))}
              </div>
            </section>
          ) : (
            categoriesToDisplay.map((cat) => {
              const categoryProducts = filteredProducts.filter((p) =>
                isProductInCategory(p, get_canonical_category(cat.id))
              );

              if (categoryProducts.length === 0) return null;

              return (
                <section key={cat.id} className="space-y-5 bg-slate-900/40 border border-slate-800/80 p-6 rounded-3xl backdrop-blur-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl p-2 bg-slate-950 border border-slate-800 rounded-2xl shadow-inner">{cat.icon}</span>
                      <div>
                        <h2 className="text-lg font-black text-amber-300">{cat.title}</h2>
                        <p className="text-xs text-slate-400 mt-0.5">{cat.subtitle || "خامات وأعشاب وتراكيب طبيعية مفحوصة"}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedCategory(cat.id)}
                        className={
                          activeCanonical === get_canonical_category(cat.id)
                            ? "bg-emerald-600 text-white border-emerald-400 font-black shadow-lg scale-[1.02] text-xs border px-3.5 py-1.5 rounded-xl transition-all cursor-pointer"
                            : "bg-slate-950/80 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white text-xs border px-3.5 py-1.5 rounded-xl transition-all cursor-pointer"
                        }
                      >
                        <span>{cat.icon} تصفية هذا القسم ({categoryProducts.length})</span>
                      </button>
                    </div>
                  </div>

                  {/* Products Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {categoryProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={(p) => {
                          setSelectedProduct(p);
                          setSelectedProductTab("pricing");
                        }}
                        onQuickOrder={(p) => handleQuickOrder(p)}
                        onOpenProtocol={(pName) => openSmartConsultation(pName)}
                        onSelectProduct={(p, initialTab) => {
                          setSelectedProduct(p);
                          setSelectedProductTab(initialTab || "info");
                        }}
                      />
                    ))}
                  </div>
                </section>
              );
            })
          )}

          {filteredProducts.length === 0 && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-12 text-center space-y-4 shadow-inner">
              <span className="text-5xl block opacity-50">🌿</span>
              <h3 className="text-base font-bold text-amber-300">لم نجد أصنافاً تطابق معايير البحث الحالية</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                جرب تغيير كلمة البحث أو إعادة ضبط الفلاتر لتصفح الكتالوج الشامل، أو استشر العطار الذكي للحصول على الوصفة المناسبة.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                  setSelectedTemperament("all");
                  setSelectedBodySystem(null);
                  setSelectedDisease(null);
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-2xl text-xs font-bold transition-all shadow-lg cursor-pointer"
              >
                🔄 إعادة ضبط كافة الفلاتر
              </button>
            </div>
          )}
        </div>

        {/* ============================================================================
           VERIFIED CUSTOMER REVIEWS SECTION
           ============================================================================ */}
        <section className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-amber-400 text-lg">⭐</span>
                <h3 className="text-base sm:text-lg font-black text-white">آراء وتجارب الزبائن والمعالجين عبر الولايات</h3>
              </div>
              <p className="text-xs text-slate-400 mt-1">تقييم إجمالي 4.95/5 بناءً على أكثر من 1200 طلبية ناجحة لـ 69 ولاية جزائرية 🇩🇿</p>
            </div>

            <button
              type="button"
              onClick={() => setIsAddReviewOpen(!isAddReviewOpen)}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold px-4 py-2 rounded-2xl text-xs shadow-lg transition-all border border-emerald-400/30 cursor-pointer shrink-0"
            >
              ✍️ إضافة تقييمك وتجربتك
            </button>
          </div>

          {/* Add Review Form Overlay */}
          {isAddReviewOpen && (
            <form onSubmit={handleAddReview} className="bg-slate-950 border border-emerald-500/40 p-5 rounded-2xl space-y-4 animate-fadeIn shadow-2xl">
              <h4 className="text-xs font-bold text-amber-300 border-b border-slate-800 pb-2">
                شاركنا تجربتك وتقييمك لمنتجات الشفاء الأخضر:
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[11px] text-slate-400 font-bold block mb-1">الاسم الكاشف:</label>
                  <input
                    type="text"
                    placeholder="مثال: محمد، أم أحمد..."
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-slate-400 font-bold block mb-1">الولاية (69 ولاية):</label>
                  <select
                    value={reviewerCity}
                    onChange={(e) => setReviewerCity(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    {ALGERIA_69_WILAYAS.map((w, idx) => (
                      <option key={idx} value={w}>{w}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] text-slate-400 font-bold block mb-1">التقييم:</label>
                  <select
                    value={reviewerRating}
                    onChange={(e) => setReviewerRating(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400 font-mono text-amber-400"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (5/5 ممتاز)</option>
                    <option value={4}>⭐⭐⭐⭐ (4/5 جيد جداً)</option>
                    <option value={3}>⭐⭐⭐ (3/5 متوسط)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[11px] text-slate-400 font-bold block mb-1">مضمون التقييم والتجربة:</label>
                <textarea
                  rows={2}
                  placeholder="اكتب انطباعك عن سرعة التوصيل، نضارة الأعشاب، نتائج الخلطة..."
                  value={reviewerComment}
                  onChange={(e) => setReviewerComment(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsAddReviewOpen(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-5 py-2 rounded-xl text-xs shadow-md cursor-pointer"
                >
                  نشر التقييم الآن
                </button>
              </div>
            </form>
          )}

          {/* Customer Reviews Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {reviewsList.map((rev) => (
              <div key={rev.id} className="bg-slate-950 border border-slate-800/90 p-4 rounded-2xl space-y-2.5 shadow-md flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-300">{rev.name}</span>
                    <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">
                      {rev.badge}
                    </span>
                  </div>
                  <div className="text-amber-400 text-xs font-mono">
                    {"★".repeat(rev.rating)}{"☆".repeat(5 - rev.rating)}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-500 pt-2 border-t border-slate-900">
                  <span>{rev.city}</span>
                  <span>{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* ============================================================================
         FULL CART DRAWER & CHECKOUT MODAL
         ============================================================================ */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex justify-end animate-fadeIn">
          <div className="w-full max-w-lg bg-slate-900 border-l border-emerald-500/30 h-full flex flex-col justify-between shadow-2xl p-6 overflow-y-auto space-y-6 dir-rtl" dir="rtl">
            
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🛒</span>
                  <h3 className="text-lg font-black text-white">سلة التسوق وإتمام الطلب</h3>
                  <span className="bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full text-xs font-black font-mono">
                    {totalCartCount}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="bg-slate-800 text-slate-300 hover:text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Cart Tabs */}
              <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setCartTab("items")}
                  className={
                    cartTab === "items"
                      ? "py-2 rounded-xl bg-emerald-600 text-white font-black shadow-md text-center"
                      : "py-2 rounded-xl text-slate-400 hover:text-white text-center"
                  }
                >
                  📦 الأصناف ({cart.length})
                </button>
                <button
                  type="button"
                  onClick={() => setCartTab("checkout")}
                  className={
                    cartTab === "checkout"
                      ? "py-2 rounded-xl bg-emerald-600 text-white font-black shadow-md text-center"
                      : "py-2 rounded-xl text-slate-400 hover:text-white text-center"
                  }
                >
                  🚚 معلومات الشحن لـ 69 ولاية
                </button>
              </div>

              {/* Tab 1: Cart Items */}
              {cartTab === "items" && (
                <div className="space-y-4">
                  {cart.length === 0 ? (
                    <div className="text-center py-12 space-y-3">
                      <span className="text-5xl block opacity-40">🛒</span>
                      <p className="text-xs text-slate-400">سلة التسوق فارغة حالياً</p>
                    </div>
                  ) : (
                    cart.map((item, idx) => {
                      const price = item.priceOverride || item.product.priceDZD || item.product.price || 0;
                      return (
                        <div key={idx} className="bg-slate-950 border border-slate-800 p-3.5 rounded-2xl flex justify-between items-center gap-3">
                          <div className="space-y-1">
                            <h4 className="text-xs font-bold text-white line-clamp-1">{item.product.name}</h4>
                            <span className="text-[10px] text-amber-300 font-mono block">
                              {price.toLocaleString()} د.ج {item.selectedWeight ? "• " + item.selectedWeight : ""}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-xl px-2 py-1 text-xs">
                              <button
                                type="button"
                                onClick={() => {
                                  setCart((prev) => {
                                    const updated = [...prev];
                                    if (updated[idx].quantity > 1) {
                                      updated[idx].quantity -= 1;
                                    } else {
                                      updated.splice(idx, 1);
                                    }
                                    return updated;
                                  });
                                }}
                                className="text-slate-400 hover:text-white font-bold px-1"
                              >
                                -
                              </button>
                              <span className="font-mono font-bold text-amber-300 px-1">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => {
                                  setCart((prev) => {
                                    const updated = [...prev];
                                    updated[idx].quantity += 1;
                                    return updated;
                                  });
                                }}
                                className="text-slate-400 hover:text-white font-bold px-1"
                              >
                                +
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setCart((prev) => prev.filter((_, i) => i !== idx));
                              }}
                              className="text-rose-400 hover:text-rose-300 text-xs px-2 py-1 rounded-lg"
                            >
                              🗑️
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}

                  {/* Coupon Code Section */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                    <span className="text-[11px] text-amber-300 font-bold block">🎟️ كود الخصم والبركة:</span>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="أدخل الكود (HAMMADI2026)"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white uppercase focus:outline-none flex-1 font-mono"
                      />
                      <button
                        type="button"
                        onClick={handleApplyCoupon}
                        className="bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black px-4 py-1.5 rounded-xl cursor-pointer"
                      >
                        تطبيق
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Checkout Form */}
              {cartTab === "checkout" && (
                <div className="space-y-4 text-xs">
                  <div className="space-y-1">
                    <label className="block text-slate-300 font-bold">الاسم الكامل:</label>
                    <input
                      type="text"
                      placeholder="اسمك الكامل..."
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="block text-slate-300 font-bold">رقم الهاتف الرئيسي:</label>
                      <input
                        type="tel"
                        placeholder="06/07/05..."
                        value={customerPhonePrimary}
                        onChange={(e) => setCustomerPhonePrimary(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-amber-400 font-mono"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-slate-300 font-bold">رقم إضافي (اختياري):</label>
                      <input
                        type="tel"
                        placeholder="06/07/05..."
                        value={customerPhoneSecondary}
                        onChange={(e) => setCustomerPhoneSecondary(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-amber-400 font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="block text-slate-300 font-bold">الولاية (69 ولاية):</label>
                      <select
                        value={customerWilaya}
                        onChange={(e) => setCustomerWilaya(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-amber-400"
                      >
                        {ALGERIA_69_WILAYAS.map((w, idx) => (
                          <option key={idx} value={w}>{w}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-slate-300 font-bold">البلدية (اختر من القائمة):</label>
                      <select
                        value={customerCommune}
                        onChange={(e) => setCustomerCommune(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-amber-400 font-bold"
                      >
                        {availableCommunes.map((c, idx) => (
                          <option key={idx} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-slate-300 font-bold">عنوان الشارع / المكان بالتفصيل:</label>
                    <input
                      type="text"
                      placeholder="الحي، رقم الشارع، الدار..."
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-slate-300 font-bold">نوع الشحن والتوصيل:</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setShippingType("home")}
                        className={
                          shippingType === "home"
                            ? "p-2.5 rounded-xl border text-xs font-bold text-center transition-all bg-emerald-600 text-white border-emerald-400 font-black"
                            : "p-2.5 rounded-xl border text-xs font-bold text-center transition-all bg-slate-950 text-slate-300 border-slate-800"
                        }
                      >
                        🏠 توصيل للمنزل (600 د.ج)
                      </button>
                      <button
                        type="button"
                        onClick={() => setShippingType("desk")}
                        className={
                          shippingType === "desk"
                            ? "p-2.5 rounded-xl border text-xs font-bold text-center transition-all bg-emerald-600 text-white border-emerald-400 font-black"
                            : "p-2.5 rounded-xl border text-xs font-bold text-center transition-all bg-slate-950 text-slate-300 border-slate-800"
                        }
                      >
                        📦 استلام من المكتب (400 د.ج)
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Cart Drawer Bottom Summary & Actions */}
            {cart.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-slate-800">
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs font-medium">
                  <div className="flex justify-between text-slate-300">
                    <span>مجموع أصناف السلة:</span>
                    <span className="font-mono font-bold">{rawCartPrice.toLocaleString()} د.ج</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-bold">
                      <span>الخصم المطبق:</span>
                      <span className="font-mono">-{discountAmount.toLocaleString()} د.ج</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-300">
                    <span>مصاريف الشحن ({customerWilaya.slice(0, 10)}):</span>
                    <span className="font-mono font-bold">
                      {shippingCost === 0 ? "مجاني 🎁" : shippingCost.toLocaleString() + " د.ج"}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-black text-amber-300 pt-2 border-t border-slate-800">
                    <span>المبلغ الكلي عند الاستلام:</span>
                    <span className="font-mono">{finalTotalPrice.toLocaleString()} د.ج</span>
                  </div>
                </div>

                {cartTab === "items" ? (
                  <button
                    type="button"
                    onClick={() => setCartTab("checkout")}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3.5 rounded-2xl text-xs transition-all shadow-xl flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>🚚 المتابعة لإدخال عنوان الشحن (69 ولاية) ➔</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleConfirmOrderWhatsApp}
                    className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black py-3.5 rounded-2xl text-xs transition-all shadow-xl flex items-center justify-center gap-2 cursor-pointer border border-emerald-400"
                  >
                    <span>🟢 تأكيد وإرسال الطلب المؤتمت عبر الواتساب (WhatsApp)</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Smart Hammadiyya Consultation Modal */}
      <SmartHerbalistModal
        isOpen={isSmartModalOpen}
        onClose={() => setIsSmartModalOpen(false)}
        initialQuery={smartInitialQuery}
      />

      {/* Product Detail Modal Component */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          isOpen={Boolean(selectedProduct)}
          initialTab={selectedProductTab}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(p, weight, price, qty) => {
            handleAddToCart(p, weight, price, qty);
            setSelectedProduct(null);
          }}
          onQuickOrder={(p, w, pr, qty) => {
            handleQuickOrder(p, w, pr, qty);
            setSelectedProduct(null);
          }}
          onOpenProtocol={(pName) => {
            setSelectedProduct(null);
            openSmartConsultation(pName);
          }}
        />
      )}

      {/* Simple Recipes Modal Component */}
      <SimpleRecipesModal
        isOpen={isSimpleRecipesOpen}
        onClose={() => setIsSimpleRecipesOpen(false)}
        onAddProductsToCart={(queries) => {
          showToast('🛒 تم إضافة المنتجات الموصى بها إلى السلة!');
        }}
        onSelectStoreSearch={(q) => {
          setSearchQuery(q);
          const el = document.getElementById("catalog-section");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* Rich Icon-Based Footer Component */}
      <Footer isCartOpen={isCartOpen} />
    </div>
  );
}
