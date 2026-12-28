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
  if (name.includes("روح الخل") || name.includes("الزوائد الجلدية") || name.includes("الثآليل") || name.includes("مسمار القدم")) {
    return "الجلد والشعر والتجميل";
  }
  if (name.includes("السحايا") || name.includes("أغشية الدماغ") || name.includes("مغلي أعشاب تبريد الدماغ")) {
    return "الأعصاب والعين والتروية";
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
  image?: string;
  name: string;
  icon: string;
  desc: string;
  diseases: DiseaseCondition[];
}

export interface DiseaseCondition {
  id: string;
  title: string;
  humoralNote: string;
  queryKeywords: string[];
}

export interface BodySystem {
  id: string;
  image?: string;
  name: string;
  icon: string;
  desc: string;
  diseases: DiseaseCondition[];
}

export const BODY_SYSTEMS_LIST: BodySystem[] = [
  {
    id: "heart_blood",
    image: "/images/systems/sys_heart_blood.png",
    name: "القلب والدم والأوعية",
    icon: "🫀",
    desc: "ضغط الدم، التجلط، الدوالي، تصلب الشرايين، الكوليسترول، والأنيميا",
    diseases: [
      { id: "heart_valves", title: "ضعف عضلة القلب واعتلال الصمامات", humoralNote: "ضعف حرارة غريزية وتراكم سوداء على القلب", queryKeywords: ["قلب", "صمامات", "خفقان", "عضلة القلب"] },
      { id: "hypertension", title: "ضغط الدم المرتفع وتصلب الشرايين", humoralNote: "حار يابس يربك الأوعية الدموية ويحبس السموم", queryKeywords: ["ضغط", "مرتفع", "شرايين", "تصلب"] },
      { id: "hypotension", title: "هبوط الضغط وضعف التروية الشريانية", humoralNote: "بارد رطب يسبب الخمول والتعب وضيق التروية", queryKeywords: ["هبوط", "ضغط", "تروية", "خمول"] },
      { id: "anemia", title: "فقر الدم الحاد وضعف الهيموجلوبين", humoralNote: "برودة في الكبد ونقص توليد الدم النقي", queryKeywords: ["فقر الدم", "أنيميا", "دم", "هيموجلوبين"] },
      { id: "cholesterol", title: "ارتفاع الكولسترول والثرومبين الثلاثي", humoralNote: "بلغم لزج يضيق مجاري الدم ويترسب بالدورة", queryKeywords: ["كولسترول", "كوليسترول", "دهون ثلاثية", "دم"] }
    ]
  },
  {
    id: "digestive_colon",
    image: "/images/systems/sys_digestive_colon.png",
    name: "الهضم والقولون والمعدة",
    icon: "🫁",
    desc: "القولون العصبي، جرثومة المعدة، حموضة الكبد، الإمساك، والبواسير",
    diseases: [
      { id: "stomach_germ", title: "جرثومة المعدة (الهيلكوباكتر) والحموضة والارتجاع", humoralNote: "عفونة صفراوية وخلل في جدار المخاطية", queryKeywords: ["جرثومة", "معدة", "حموضة", "ارتجاع", "هيلكوباكتر"] },
      { id: "colon", title: "القولون العصبي والانتفاخ وغازات البطن", humoralNote: "رياح سوداوية وتشنج معوي حار يمنع الهضم", queryKeywords: ["قولون", "غازات", "انتفاخ", "قولون عصبي"] },
      { id: "ulcerative_colitis", title: "القولون التقرّحي وقرحة الأمعاء والنزيف الهضمي", humoralNote: "حدة صفراوية تآكلية في الجدار المخاطي", queryKeywords: ["تقرحي", "قرحة", "نزيف", "أمعاء"] },
      { id: "fatty_liver", title: "الكبد الدهني وتنشيط إنزيمات الكبد", humoralNote: "انسداد كبدي بلغمي دهني يثقل الكبد", queryKeywords: ["كبد", "دهني", "إنزيمات", "يرقان"] },
      { id: "gallstones", title: "حصى المرارة وانسداد القنوات الصفراوية", humoralNote: "تكلس سوداوي صفراوي بالقنوات الصفراوية", queryKeywords: ["مرارة", "حصى", "صفراوية"] },
      { id: "haemorrhoids", title: "البواسير والشرخ الشرجي والدوالي", humoralNote: "رسوبات سوداوية تضغط أوردة المقعدة", queryKeywords: ["بواسير", "شرخ", "شرجي", "نزيف"] },
      { id: "ibs_diarrhea", title: "القولون العصبي مفرط الإسهال والاستطلاق", humoralNote: "ضعف الماسكة واستطلاق الأمعاء البلغمي", queryKeywords: ["إسهال", "استطلاق", "أمعاء"] }
    ]
  },
  {
    id: "nervous_eye",
    image: "/images/systems/sys_nervous_eye.png",
    name: "الأعصاب والعين والتروية",
    icon: "🧠",
    desc: "الشقيقة، ضعف النظر، الأرق، التوتر، التصلب، باركنسون، واللقوة",
    diseases: [
      { id: "stroke_brain", title: "الجلطات وتقوية التروية الدماغية والذاكرة", humoralNote: "انسداد بلغمي سوداوي بمجاري الدم الدماغية", queryKeywords: ["جلطة", "تروية", "دماغ", "مخ"] },
      { id: "meningitis", title: "التهاب السحايا وأغشية الدماغ والحرارة المرتفعة", humoralNote: "ورم حار بأغشية الدماغ من غلبة الدم والصفراء المحترقة ويتطلب التبريد الباطني والموضعي وفصد القيفال", queryKeywords: ["سحايا", "التهاب السحايا", "أغشية الدماغ", "حرارة الرأس", "صداع حاد", "عناب", "شعير", "بنفسج"] },
      { id: "migraine", title: "الشقيقة والصداع النصفي المزمن", humoralNote: "أبخرة صفراوية تصعد إلى الرأس والأعصاب", queryKeywords: ["شقيقة", "صداع", "رأس"] },
      { id: "eye_weakness", title: "ضعف النظر وإجهاد العين والماء الأبيض", humoralNote: "رطوبات زجاجية يابسة تضعف العصب البصري", queryKeywords: ["نظر", "عين", "ماء أبيض", "رؤية"] },
      { id: "insomnia_anxiety", title: "الأرق والتوتر واعتلال المزاج والوسواس", humoralNote: "يبوسة دماغية سوداوية تمنع السكون والراحة", queryKeywords: ["أرق", "توتر", "وسواس", "مزاج", "نوم"] },
      { id: "memory_loss", title: "النسيان وضعف التركيز للطلاب وكبار السن", humoralNote: "برودة وبلغم يغطي تلافيف خلايا الدماغ", queryKeywords: ["نسيان", "ذاكرة", "تركيز"] },
      { id: "tinnitus", title: "طنين الأذن وضعف السمع والدوخة الدهليزوية", humoralNote: "رياح احتباسية وطنين في قوقعة الأذن", queryKeywords: ["طنين", "أذن", "سمع", "دوخة"] },
      { id: "epilepsy_seizures", title: "الصرع والتشنجات العصبية والدماغية", humoralNote: "انسداد رطوبي بلغمي حاد بمجاري الأعصاب", queryKeywords: ["صرع", "تشنج", "دماغ"] },
      { id: "ear_infections", title: "التهاب وتقطير الأذن الوسطى وآلام الصماخ والدوخة", humoralNote: "التهاب بلغمي حار بالصماخ والأذن", queryKeywords: ["أذن", "وسطى", "صماخ"] },
      { id: "multiple_sclerosis", title: "التصلب اللويحي والمتعدد والتصلب العصبي", humoralNote: "تصلب وجمود بلغمي سوداوي بالغلاف العصبي", queryKeywords: ["تصلب", "التصلب", "لويحي", "تصلب لويحي", "تصلب عصبي", "تصلب متعدد"] },
      { id: "parkinsons_disease", title: "مرض باركنسون والشلل الرعاش واضطراب الحركة", humoralNote: "يبوسة سوداوية يابسة بمراكز الحركة والحس", queryKeywords: ["باركنسون", "باركينسون", "الباركنسون", "رعاش", "شلل رعاش"] },
      { id: "bells_palsy_facial", title: "الشلل الوجهي واللقوة وانحراف الفم والعصب السابع", humoralNote: "انسداد استرخائي بالمسار العصبي السريع", queryKeywords: ["لقوة", "اللقوة", "عصب سابع", "انحراف الفم", "شلل وجهي"] },
      { id: "snoring", title: "الشخير وانسداد مجرى النفس البلغمي", humoralNote: "ارتخاء وانسداد بلغمي باللهاة والحلق", queryKeywords: ["شخير", "نفس", "اختناق"] }
    ]
  },
  {
    id: "endocrine_tumors",
    image: "/images/systems/sys_endocrine_tumors.png",
    name: "الغدد والأورام والتكيسات",
    icon: "🦋",
    desc: "الدرقية، الصهدة، السكري، البرولاكتين، والأورام الصلبة",
    diseases: [
      { id: "thyroid_hypo", title: "خمول الغدة الدرقية وزيادة الوزن", humoralNote: "برودة وبلغم يقلل عمليات الأيض والحرق", queryKeywords: ["خمول", "غدة", "درقية", "وزن"] },
      { id: "thyroid_hyper", title: "فرط نشاط الغدة الدرقية والجحوظ والتوهج الحراري (الصهدة)", humoralNote: "حرارة صفراوية ملتهبة تسرع الخفقان والحرارة", queryKeywords: ["صهدة", "الصهدة", "فرط", "غدة", "توهج", "جحوظ"] },
      { id: "diabetes", title: "السكري التراكمي ومقاومة الإنسولين", humoralNote: "احتراق صفراوي سوداوي يضعف البنكرياس", queryKeywords: ["سكري", "تراكمي", "إنسولين", "سكر"] },
      { id: "pcos_prolactin", title: "فرط نشاط الغدة النخامية وارتفاع البرولاكتين", humoralNote: "انسداد نخامي ورطوبة بالأرحام والمبايض", queryKeywords: ["برولاكتين", "حليب", "نخامية", "تكيس"] },
      { id: "cancer_tumors", title: "الأورام والسرطانات والتكيسات الصلبة", humoralNote: "احتراق سوداوي تكتلي بالخلايا والأنسجة", queryKeywords: ["ورم", "سرطان", "تكيس", "كتلة"] }
    ]
  },
  {
    id: "fertility_care",
    image: "/images/systems/sys_fertility_care.png",
    name: "الخصوبة والعقم والعناية",
    icon: "👶",
    desc: "عقم الرجال والنساء، ضعف الانتصاب، البروستاتا، والتكيسات",
    diseases: [
      { id: "infertility_men", title: "عقم الرجال وضعف النطفة والحيوانات المنوية", humoralNote: "برودة وركود بالمسالك الخصوية والحيوانية", queryKeywords: ["عقم", "رجال", "نطفة", "حيوانات منوية"] },
      { id: "male_libido_erection", title: "ضعف الرغبة والشهوة والانتصاب الشرياني للرجال", humoralNote: "ضعف حرارة غريزية وتأخر التروية الذكرية", queryKeywords: ["انتصاب", "ضعف", "شهوة", "رغبة", "نعاظ"] },
      { id: "prostate", title: "تضخم البروستاتا واحتباس البول لرجال", humoralNote: "انسداد بلغمي حار بغدة البروستاتا", queryKeywords: ["بروستاتا", "تضخم", "بول"] },
      { id: "varicocele_epididymitis", title: "دوالي الخصيتين وتورم البربخ واحتقان الخصية", humoralNote: "احتقان أوردة الخصية وجمود الدم", queryKeywords: ["دوالي الخصية", "بربخ", "خصية"] },
      { id: "infertility_women", title: "تأخر الحمل وعقم النساء وضعف التبويض", humoralNote: "برودة بالأرحام وضعف القوة المولدية", queryKeywords: ["عقم نساء", "تبويض", "حمل", "عقم"] },
      { id: "recurrent_miscarriage", title: "الإسقاط المتكرر وحفظ الأجنة وتقوية الرحم البارد", humoralNote: "ضعف الماسكة الرحمية وبرودة البنية", queryKeywords: ["إسقاط", "إجهاض", "رحم", "أجنة"] },
      { id: "fibroids_endometriosis", title: "ألياف الرحم واللحميات الرحمية والبطانة المهاجرة", humoralNote: "تكتل سوداوي بنسيج الرحم الداخلي", queryKeywords: ["ألياف", "رحم", "بطانة مهاجرة"] },
      { id: "fallopian_blockage", title: "انسداد قنوات فالوب والالتصاقات الرحمية", humoralNote: "التصاق بلغمي يابس بأنابيب فالوب", queryKeywords: ["فالوب", "انسداد", "التصاقات"] },
      { id: "female_vaginal_tightening", title: "ضعف الرغبة والبرود الجنسي وترهل وجفاف الرحم والمهبل", humoralNote: "ارتخاء وارتشاح بلغمي بالنسيج الرحمي", queryKeywords: ["برود", "مهبل", "رحم", "جفاف"] },
      { id: "female_body_shaping", title: "تكبير وتسمين الأرداف والثدي وتنشيط المعالم الأنثوية", humoralNote: "تغذية النسيج الأنثوي بالحرارة والدم", queryKeywords: ["تكبير", "ثدي", "أرداف", "أنثوية"] }
    ]
  },
  {
    id: "urinary_kidney",
    image: "/images/systems/sys_urinary_kidney.png",
    name: "الكلى والمجاري البولية",
    icon: "🫘",
    desc: "حصى الكلى، الفشل الكلوي، والتحكم في المثانة",
    diseases: [
      { id: "kidney", title: "حصى الكلى وتصريف زلال البول والمجاري البولية", humoralNote: "ترسبات سوداوية جيرية بالكلى والمثانة", queryKeywords: ["حصى", "كلى", "بول", "زلال"] },
      { id: "kidney_failure", title: "برنامج علاج القصور والفشل الكلوي واستسقاء الكبد", humoralNote: "تراكم سموم وكرياتينين حاد بالكليتين", queryKeywords: ["قصور", "فشل كلوي", "كرياتينين", "كلى"] },
      { id: "urinary_incontinence", title: "سلس البول وضعف المثانة للأطفال والكبار", humoralNote: "برودة وارتخاء بعضلات عاصرة المثانة", queryKeywords: ["سلس", "مثانة", "تبول"] }
    ]
  },
  {
    id: "joints_bones",
    image: "/images/systems/sys_joints_bones.png",
    name: "المفاصل والعظام والدسك",
    icon: "🦶",
    desc: "آلام المفاصل، الدسك، عرق النسا، النقرس، وضمور العضلات",
    diseases: [
      { id: "joint_pain", title: "المفاصل والعظام والدسك وتآكل الغضاريف", humoralNote: "يبوسة وتآكل بالغضاريف وركود بلغمي", queryKeywords: ["مفاصل", "عظام", "غضاريف"] },
      { id: "varicose_veins", title: "الدوالي وثقل الساقين وتصلب الأوردة", humoralNote: "تجلط سوداوي بالأوردة السفلية", queryKeywords: ["دوالي", "ساقين", "أوردة"] },
      { id: "gout", title: "النقرس وارتفاع حمض البوليك وآلام الإبهام", humoralNote: "ترسب حاد لحمض اليوريك بالمفاصل", queryKeywords: ["نقرس", "حمض بوليك", "إبهام"] },
      { id: "rheumatism_rheumatoid", title: "الروماتيزم والروماتويد والتهاب المفاصل المزمن", humoralNote: "التهاب خلطي حار بالمفاصل والأنسجة", queryKeywords: ["روماتيزم", "روماتويد", "التهاب مفاصل"] },
      { id: "sciatica", title: "عرق النسا والتشنج العصبي الوركي", humoralNote: "انضغط عصبي سوداوي بالمسار الوركي", queryKeywords: ["عرق النسا", "نسا", "وركي"] },
      { id: "disc_herniation", title: "الانزلاق الغضروفي والدسك وآلام الظهر والفقرات", humoralNote: "بروز وانضغاط بالفقرات القطنية والعنقية", queryKeywords: ["دسك", "انزلاق", "فقرات", "ظهر"] },
      { id: "muscular_dystrophy", title: "ضمور العضلات واعتلال النسيج العضلي العصبي", humoralNote: "نقص تروية وضمور بلغمي سوداوي بالعضلات", queryKeywords: ["ضمور", "الضمور", "ضمور عضلات", "وهن عضلات"] }
    ]
  },
  {
    id: "skin_hair",
    image: "/images/systems/sys_skin_hair.png",
    name: "الجلد والشعر والتجميل",
    icon: "🌿",
    desc: "تساقط الشعر، الإكزيما، الصدفية، البهاق، الحزام الناري، والسمكية",
    diseases: [
      { id: "hair_loss", title: "تساقط الشعر والصلع وتنشيط البصيلات", humoralNote: "ضعف التروية الجلدي للبصيلات والشعر", queryKeywords: ["تساقط", "شعر", "صلع", "بصيلات"] },
      { id: "skin_eczema", title: "الإكزيما والصدفية والحكة الجلدية", humoralNote: "حكة وحدّة صفراوية تخرج للبشرة", queryKeywords: ["إكزيما", "أكزيما", "حكة", "جلد"] },
      { id: "psoriasis", title: "الصدفية المستعصية ورقاع الجلد", humoralNote: "قشور سوداوية يابسة بجلد الجسد", queryKeywords: ["صدفية", "الصدفية", "قشور"] },
      { id: "vitiligo", title: "البهاق وتصبغات الجلد وفقدان الميلانين", humoralNote: "احتراق سوداوي يغير صبغة الميلانين", queryKeywords: ["بهاق", "البهاق", "تصبغات"] },
      { id: "alopecia", title: "الثعلبة البقعية وتفريغ الشعر الجلدي", humoralNote: "انحصار دمي موضع بإفراط الشعر", queryKeywords: ["ثعلبة", "الثعلبة"] },
      { id: "hair_removal_whitening", title: "مركب النشادر وزيت السعد لإزالة الشعر وتبييض البشرة", humoralNote: "إضعاف بصيلات الشعر الزائد وتبييض الجلد", queryKeywords: ["إزالة شعر", "زيت سعد", "نشادر"] },
      { id: "skin_peeling_whitening_mask", title: "قناع سكر النبات وقشور الفواكه لتفتيح وتقشير البشرة", humoralNote: "تقشير وتصفية الطبقة السطحية للبشرة", queryKeywords: ["تقشير", "تفتيح", "بشرة", "قناع"] },
      { id: "shingles_herpes", title: "الحزام الناري والهربس العصبي والطفح المؤلم", humoralNote: "التهاب ناري صفراوي بمسار الأعصاب الجلدية", queryKeywords: ["حزام ناري", "الحزام الناري", "هربس", "طفح عصبي"] },
      { id: "ichthyosis_skin", title: "مرض السمكية والتحرشف والجفاف الجلدي الوراثي", humoralNote: "يبوسة وتجلد قشري جاف بجلد البدن", queryKeywords: ["سمكية", "السمكية", "تحرشف", "جفاف جلدي"] },
      { id: "skin_tags_warts", title: "الزوائد الجلدية والثآليل ومسمار القدم والشامات", humoralNote: "رطوبة سوداوية أو بلغمية تجمدت بالجلد وتتطلب الكيّ الموضعي بـ روح الخل والبيتادين", queryKeywords: ["زوائد جلدية", "ثآليل", "ثؤلول", "شامات", "مسمار القدم", "كالو", "عين السمكة", "روح الخل", "بيتادين"] }
    ]
  },
  {
    id: "immunity_children",
    image: "/images/systems/sys_immunity_children.png",
    name: "المناعة والأطفال والتغذية",
    icon: "🛡️",
    desc: "مناعة الأطفال، التوحد، الربو، اللوزتين، الإعياء، والذئبة الحمراء",
    diseases: [
      { id: "children_immunity", title: "ضعف مناعة الأطفال وفقدان الشهية والنمو", humoralNote: "ضعف الحرارة الغريزية والهضم الصبياني", queryKeywords: ["مناعة أطفال", "شهية", "نمو", "أطفال"] },
      { id: "autism_adhd", title: "التوحد وفرط الحركة وتشتت الانتباه وتسمم المعادن", humoralNote: "تراكم سموم وفضول على محور الدماغ والأمعاء", queryKeywords: ["توحد", "التوحد", "فرط حركة", "تشتت", "تسمم معادن", "أوتيزم"] },
      { id: "asthma_respiratory", title: "حساسية الصدر والربو وضيق التنفس", humoralNote: "بلغم لزج يضيق الشعيبات الهوائية", queryKeywords: ["ربو", "صدر", "حساسية", "ضيق تنفس"] },
      { id: "sinusitis", title: "التهاب الجيوب الأنفية والانسداد المزمن", humoralNote: "احتباس مخاطي بالجيوب الأنفية", queryKeywords: ["جيوب", "أنف", "انسداد"] },
      { id: "chronic_fatigue", title: "الإعياء المزمن والفشلة وضعف البدن", humoralNote: "هبوط القوة الحيوية والحرارة الغريزية", queryKeywords: ["إعياء", "فشلة", "ضعف بدني", "خمول"] },
      { id: "master_formula", title: "التركيبة الجامعة الشاملة لجميع أمراض البدن", humoralNote: "تعديل الأخلاط الأربعة وتطهير البدن الشامل", queryKeywords: ["جامعة", "أخلاط", "تركيبة شاملة"] },
      { id: "jamia_lemon_propolis_tonsils", title: "التركيبة الجامعة بالليمون واللبان والعكبر لعلاج اللوزتين", humoralNote: "تطهير وتفريغ التهابات الحلق واللوزتين", queryKeywords: ["لوزتين", "حلق", "عكبر", "لبان"] },
      { id: "lupus_autoimmune", title: "الذئبة الحمراء واعتلال المناعة الذاتية الشامل", humoralNote: "اضطراب خلطي مناعي بالمفاصل والأجهزة", queryKeywords: ["ذئبة", "الذئبة", "ذئبة حمراء", "مناعة ذاتية"] }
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
  str = str.replace(/باركينسون/g, "باركنسون");
  str = str.replace(/[^\u0600-\u06FFa-zA-Z0-9]/g, " ");
  return str.split(/\s+/).filter(Boolean).join(" ");
}

export function stripArPrefix(w: string): string {
  if (!w) return "";
  let norm = normalizeArSearch(w);
  if (norm.startsWith("وال") && norm.length > 4) norm = norm.slice(3);
  else if (norm.startsWith("بال") && norm.length > 4) norm = norm.slice(3);
  else if (norm.startsWith("كال") && norm.length > 4) norm = norm.slice(3);
  else if (norm.startsWith("فال") && norm.length > 4) norm = norm.slice(3);
  else if (norm.startsWith("لل") && norm.length > 3) norm = norm.slice(2);
  else if (norm.startsWith("ال") && norm.length > 3) norm = norm.slice(2);
  else if (norm.startsWith("و") && norm.length > 2) norm = norm.slice(1);
  return norm;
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

export const ARABIC_SEARCH_CONCEPT_MAP: Record<string, string[]> = {
  "السحايا": ["meningitis", "prod-meningitis-barley-cooling-tea", "rec-meningitis-barley-cooling-protocol", "سحايا", "التهاب السحايا", "أغشية الدماغ", "شعير", "عناب", "ورد", "بنفسج", "فصد القيفال", "عكبر", "تمر هندي"],
  "التهاب السحايا": ["meningitis", "prod-meningitis-barley-cooling-tea", "rec-meningitis-barley-cooling-protocol", "سحايا", "التهاب السحايا", "أغشية الدماغ", "شعير", "عناب", "ورد", "بنفسج", "فصد القيفال", "عكبر", "تمر هندي"],
  "التهاب اغشية الدماغ": ["meningitis", "prod-meningitis-barley-cooling-tea", "rec-meningitis-barley-cooling-protocol", "سحايا", "التهاب السحايا", "أغشية الدماغ", "شعير", "عناب", "ورد", "بنفسج", "فصد القيفال", "عكبر", "تمر هندي"],
  "الزوائد الجلدية": ["skin_tags_warts", "prod-skin-tags-warts-remedy", "rec-skin-tags-warts-remedy", "زوائد جلدية", "ثآليل", "ثؤلول", "شامات", "مسمار القدم", "كالو", "عين السمكة", "روح الخل", "بيتادين"],
  "زوائد جلدية": ["skin_tags_warts", "prod-skin-tags-warts-remedy", "rec-skin-tags-warts-remedy", "زوائد جلدية", "ثآليل", "ثؤلول", "شامات", "مسمار القدم", "كالو", "عين السمكة", "روح الخل", "بيتادين"],
  "الثآليل": ["skin_tags_warts", "prod-skin-tags-warts-remedy", "rec-skin-tags-warts-remedy", "زوائد جلدية", "ثآليل", "ثؤلول", "شامات", "مسمار القدم", "كالو", "عين السمكة", "روح الخل", "بيتادين"],
  "ثآليل": ["skin_tags_warts", "prod-skin-tags-warts-remedy", "rec-skin-tags-warts-remedy", "زوائد جلدية", "ثآليل", "ثؤلول", "شامات", "مسمار القدم", "كالو", "عين السمكة", "روح الخل", "بيتادين"],
  "ثؤلول": ["skin_tags_warts", "prod-skin-tags-warts-remedy", "rec-skin-tags-warts-remedy", "زوائد جلدية", "ثآليل", "ثؤلول", "شامات", "مسمار القدم", "كالو", "عين السمكة", "روح الخل", "بيتادين"],
  "الشامات": ["skin_tags_warts", "prod-skin-tags-warts-remedy", "rec-skin-tags-warts-remedy", "زوائد جلدية", "ثآليل", "ثؤلول", "شامات", "مسمار القدم", "كالو", "عين السمكة", "روح الخل", "بيتادين"],
  "مسمار القدم": ["skin_tags_warts", "prod-skin-tags-warts-remedy", "rec-skin-tags-warts-remedy", "زوائد جلدية", "ثآليل", "ثؤلول", "شامات", "مسمار القدم", "كالو", "عين السمكة", "روح الخل", "بيتادين"],
  "عين السمكة": ["skin_tags_warts", "prod-skin-tags-warts-remedy", "rec-skin-tags-warts-remedy", "زوائد جلدية", "ثآليل", "ثؤلول", "شامات", "مسمار القدم", "كالو", "عين السمكة", "روح الخل", "بيتادين"],
  "روح الخل": ["skin_tags_warts", "prod-skin-tags-warts-remedy", "rec-skin-tags-warts-remedy", "زوائد جلدية", "ثآليل", "ثؤلول", "شامات", "مسمار القدم", "كالو", "عين السمكة", "روح الخل", "بيتادين"],
  
  
  
  "قرح الفراش": ["bedsores_ulcers", "sijil", "قرحة فراش", "طريح الفراش", "تسلخات", "قرح"],
  "قرحة فراش": ["bedsores_ulcers", "sijil", "قرحة فراش", "طريح الفراش", "تسلخات", "قرح"],
  "طريح الفراش": ["bedsores_ulcers", "sijil", "قرحة فراش", "طريح الفراش", "تسلخات", "قرح"],
  "الغرغرينا": ["gangrene_arterial", "sijil", "غرغرينا", "قدم سكري", "نخر", "تقرحات شريانية"],
  "غرغرينا": ["gangrene_arterial", "sijil", "غرغرينا", "قدم سكري", "نخر", "تقرحات شريانية"],
  "قدم سكري": ["gangrene_arterial", "sijil", "غرغرينا", "قدم سكري", "نخر", "تقرحات شريانية"],
  "السجيل": ["sijil", "سجيل", "بودرة سجيل", "تركيبة سجيل", "قرح الفراش", "غرغرينا", "بواسير"],
  "سجيل": ["sijil", "سجيل", "بودرة سجيل", "تركيبة سجيل", "قرح الفراش", "غرغرينا", "بواسير"],
  "بودرة سجيل": ["sijil", "سجيل", "بودرة سجيل", "تركيبة سجيل", "قرح الفراش", "غرغرينا", "بواسير"],
  "تقرحات السرطان": ["breast_ulcerated", "sijil", "سرطان الثدي المتقرح", "أورام جلدية مفتوحة"],
  "سرطان الثدي المتقرح": ["breast_ulcerated", "sijil", "أورام جلدية مفتوحة", "تقرحات"],
  "البواسير": ["haemorrhoids", "sijil", "بواسير", "نواسير", "شرخ نازف", "فازلين"],
  "النواسير": ["haemorrhoids", "sijil", "بواسير", "نواسير", "شرخ نازف", "فازلين"],
  "الشرخ النازف": ["haemorrhoids", "sijil", "بواسير", "نواسير", "شرخ نازف", "فازلين"],
  "امراض النساء": ["نساء", "النساء", "مراه", "المراه", "انثى", "الرحم", "رحم", "مبيض", "مبايض", "دوره", "طمث", "هرمونات", "برولاكتين", "خصوبه", "عقم", "حمل", "نفاس"],
  "امراض الجلد": ["جلد", "جلدي", "بشره", "صدفيه", "اكزيما", "حروق", "جروح", "تثليل", "فطريات", "بهاق", "برص", "تفتيح", "تبريمه", "عكر", "عرقسوس", "عرق السوس", "حكه"],
  "امراض الانف": ["انف", "الانف", "جيوب", "انسداد", "شخير", "زكام", "شم", "رعاف", "كاليبتوس", "منثول", "نعناع"],
  "الفشل الكلوي": ["كلى", "كلوي", "قصور", "فشل", "كرياتينين", "بول", "مدر", "شعير", "تلبينه", "عنصل", "صمغ عربي"],
  "ارتفاع الضغط": ["ضغط", "الضغط", "شرايين", "قلب", "وعائي", "ثوم", "زهر الزيتون", "خلة", "سكنجبين"],
  "الدوالي": ["دوالي", "اورده", "وريد", "احتقان", "ساقين", "سرو", "ضرو"],
  "الاطفال": ["اطفال", "طفل", "رضيع", "مناعه", "زهر البرتقال", "لوز"],
  "الصرع": ["صرع", "تشنج", "دماغ", "اعصاب", "عود الصليب", "فوانيا"],
  "الطاقة": ["طاقه", "ارهاق", "خمول", "نشاط", "جنسنج", "موميان", "شيلاجيت", "عسل ملكي"],
  "الدورة الشهرية": ["دوره", "طمث", "حيض", "تكيس", "مبايض", "بردقوش", "ميرميه", "هرمونات", "برولاكتين"],
  "الربو": ["ربو", "تنفس", "شعب", "سكنجبين", "عنصل", "نشادر", "لبان"]
};

export function calculateRelevanceScore(query: string, product: any): { matched: boolean; score: number } {
  const qNorm = normalizeArSearch(query);
  const qBase = stripArPrefix(query);
  if (!qNorm) return { matched: true, score: 0 };

  const pName = normalizeArSearch((product.name || "") + " " + (product.arabicName || ""));
  const pBadge = normalizeArSearch(product.badge || "");
  const pDesc = normalizeArSearch(product.description || "");
  const pCatName = normalizeArSearch((product as any).categoryName || "");
  const pSymptoms = Array.isArray(product.symptoms) ? product.symptoms.map((s: any) => normalizeArSearch(s)).join(" ") : "";
  const pBenefits = Array.isArray(product.benefits) ? product.benefits.map((b: any) => normalizeArSearch(b)).join(" ") : "";
  const pFull = `${pName} ${pBadge} ${pDesc} ${pCatName} ${pSymptoms} ${pBenefits}`;

  const directMatch = matchArabicSearch(query, pFull) || 
                     (Array.isArray(product.aliases) && product.aliases.some((a: string) => matchArabicSearch(query, a))) ||
                     (Array.isArray(product.symptoms) && product.symptoms.some((s: string) => matchArabicSearch(query, s))) ||
                     (Array.isArray(product.benefits) && product.benefits.some((b: string) => matchArabicSearch(query, b)));

  let concepts: string[] = [];
  for (const [cKey, cTerms] of Object.entries(ARABIC_SEARCH_CONCEPT_MAP)) {
    const cKeyNorm = normalizeArSearch(cKey);
    const cKeyBase = stripArPrefix(cKey);
    if (cKeyBase === qBase || cKeyNorm.includes(qNorm) || qNorm.includes(cKeyNorm)) {
      concepts.push(...cTerms);
    }
  }

  if (qBase === "اطفال") {
    if (pFull.includes("تخسيس") || pFull.includes("تنحيف") || pFull.includes("شهوه") || pFull.includes("تضخيم") || pFull.includes("ارداف")) {
      return { matched: false, score: 0 };
    }
  }

  let score = 0;
  if (directMatch) {
    score += 100;
  }

  if (pName.includes(qBase) || pBadge.includes(qBase)) {
    score += 200;
  }

  for (const term of concepts) {
    const tNorm = normalizeArSearch(term);
    if (!tNorm) continue;
    if (pName.includes(tNorm)) score += 120;
    else if (pBadge.includes(tNorm)) score += 90;
    else if (pFull.includes(tNorm)) score += 40;
  }

  return { matched: score > 0, score };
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
  const [isSearchRouterOpen, setIsSearchRouterOpen] = useState<boolean>(false);
  const [isVisitorGuideOpen, setIsVisitorGuideOpen] = useState<boolean>(false);

  useEffect(() => {
    const q = searchQuery.trim();
    if (q !== "") {
      const timer = setTimeout(() => {
        setIsSearchRouterOpen(true);
      }, 700);
      return () => clearTimeout(timer);
    } else {
      setIsSearchRouterOpen(false);
    }
  }, [searchQuery]);
  const [reviewerName, setReviewerName] = useState<string>("");
  const [reviewerCity, setReviewerCity] = useState<string>("16 الجزائر");
  const [reviewerRating, setReviewerRating] = useState<number>(5);
  const [reviewerComment, setReviewerComment] = useState<string>("");

  const productsGridRef = useRef<HTMLDivElement>(null);
  const diseasesDrawerRef = useRef<HTMLDivElement>(null);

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
    const q = searchQuery.trim();
    let list = ALL_STORE_PRODUCTS.filter((product) => {
      const isCategoryMatched = activeCanonical === "all" || isProductInCategory(product, activeCanonical);

      let isSearchMatched = true;
      if (q !== "") {
        const { matched } = calculateRelevanceScore(q, product);
        isSearchMatched = matched;
      }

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

    if (q !== "") {
      list = list.map(p => ({ p, res: calculateRelevanceScore(q, p) }))
                 .sort((a, b) => b.res.score - a.res.score)
                 .map(item => item.p);
    }

    return list;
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

  const handleAddRecipeProductsToCart = (productQueries: string[], recipe?: any) => {
    if ((!productQueries || productQueries.length === 0) && !recipe) return;

    const norm = (s: string) => {
      if (!s) return "";
      let str = s.toLowerCase().trim();
      str = str.replace(/[\u064B-\u0652]/g, "");
      str = str.replace(/[أإآٱ]/g, "ا");
      str = str.replace(/ة/g, "ه");
      str = str.replace(/[ىئ]/g, "ي");
      str = str.replace(/[ضظذ]/g, "ض");
      str = str.replace(/[^\w\s]/g, " ");
      return str.replace(/\s+/g, " ").trim();
    };

    const STOP_WORDS = new Set([
      "زيت", "ماء", "مطحون", "خل", "شراب", "معجون", "مقطر", "نقي", "اصلي", 
      "بلدي", "جبلي", "حب", "بذور", "اوراق", "عشبة", "مستخلص", "سريري", 
      "معقم", "تركيبة", "وصفة", "توليفة", "طازج", "ممتاز", "جرام", "مل"
    ]);

    let addedCount = 0;
    const addedProductIds = new Set<string>();

    const queriesToTest = [...(productQueries || [])];
    if (recipe && recipe.relatedReadyProduct && recipe.relatedReadyProduct.name) {
      queriesToTest.unshift(recipe.relatedReadyProduct.name);
    }

    queriesToTest.forEach((query) => {
      const qNorm = norm(query);
      if (qNorm.length < 2) return;

      // Tier 1: Direct exact or substring match on product name or arabicName
      let match = ALL_STORE_PRODUCTS.find((p) => {
        const pNormName = norm(p.name);
        const pNormAr = norm(p.arabicName || "");
        return pNormName === qNorm || pNormAr === qNorm || 
               (qNorm.length >= 4 && (pNormName.includes(qNorm) || pNormAr.includes(qNorm) || qNorm.includes(pNormName)));
      });

      // Tier 2: Token match (matching all or major significant words)
      if (!match) {
        const qWords = qNorm.split(/\s+/).filter((w) => !STOP_WORDS.has(w) && w.length >= 3);
        if (qWords.length > 0) {
          match = ALL_STORE_PRODUCTS.find((p) => {
            const pNormName = norm(p.name);
            const pNormAr = norm(p.arabicName || "");
            return qWords.every((w) => pNormName.includes(w) || pNormAr.includes(w));
          });
        }
      }

      // Tier 3: Key word fallback
      if (!match) {
        const qWords = qNorm.split(/\s+/).filter((w) => !STOP_WORDS.has(w) && w.length >= 3);
        for (const w of qWords) {
          match = ALL_STORE_PRODUCTS.find((p) => {
            const pNormName = norm(p.name);
            const pNormAr = norm(p.arabicName || "");
            return pNormName.includes(w) || pNormAr.includes(w);
          });
          if (match) break;
        }
      }

      if (match && !addedProductIds.has(match.id)) {
        handleAddToCart(match);
        addedProductIds.add(match.id);
        addedCount++;
      }
    });

    // Fallback: Synthesize recipe item if 0 catalog items matched
    if (addedCount === 0 && (recipe || productQueries.length > 0)) {
      const recipeTitle = recipe?.title || productQueries[0] || "وصفة طبيعية استشفائية";
      const synthProduct: ExtendedStoreProduct = {
        id: "recipe-formula-" + (recipe?.id || Date.now()),
        name: "تركيبة ووصفة: " + recipeTitle,
        arabicName: "تركيبة ووصفة: " + recipeTitle,
        price: 3200,
        priceDZD: 3200,
        unit: "كورس علاج وتوليفة مكتملة",
        category: "ready_formulas",
        categorySlug: "ready-formulas",
        description: recipe?.method || "مجموع مكونات وخامات الوصفة الطبيعية المجهزة سريرياً من الشفاء الأخضر 2026",
        badge: "وصفة مكتملة 🧪",
        origin: "مختبر الشفاء الأخضر 🇩🇿",
      };
      handleAddToCart(synthProduct);
      addedCount = 1;
    }

    if (addedCount > 0) {
      showToast("🛒 تمت إضافة " + addedCount + " أصناف ومكونات مطابقة للوصفة إلى السلة بنجاح!");
    } else {
      showToast("🌿 جاري تحضير خامات الوصفة وتحديث توافرها في المتجر...");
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
          setSearchQuery(""); // تصفير البحث عند اختيار أي قسم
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
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-r from-amber-200 via-amber-400 to-emerald-300 bg-clip-text text-transparent leading-tight py-1">
              تشخيص علاجي ذكي وموثق.. يجمع بين حكمة وأصالة الطب العربي ودقة العلوم الحديثة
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
                  <p className="text-sm text-slate-300 leading-relaxed font-medium pt-2">
                    منصة تفاعلية لتشخيص كافة الحالات الصحية، واستخراج تقرير الخطة العلاجية (A4) الموثق بالجرعات، مع الوصول المباشر لدليل الوصفات التثقيفية السريعة.
                  </p>
                </div>

                <ul className="space-y-2 text-sm text-slate-300 font-medium pt-1">
                  <li className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold">✓</span>
                    <span>تحليل دقيق وسريع للأعراض الشائعة والمزمنة وتحديد طبع البدن ومسبار القارورة.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold">✓</span>
                    <span>معرفة الأعشاب والزيوت الصافية المتوافقة تماماً مع احتياج جسمك وحالتك.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold">✓</span>
                    <span>استخراج خطة علاجية موثقة جاهزة للطباعة تشتمل على المقادير وطريقة الاستخدام.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold">✓</span>
                    <span>إرشادات تثقيفية وإسعافات طبيعية مجربة لمختلف العلل والأعراض اليومية.</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openSmartConsultation()}
                className="w-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 text-slate-950 font-black py-3.5 px-6 rounded-2xl text-xs shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer transform active:scale-98 border border-amber-200 mt-2"
              >
                <span>🧙‍♂️ جرب استشارة العطار الذكي الآن (70 تخصصاً) ✨</span>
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
                  <p className="text-sm text-slate-300 leading-relaxed font-medium pt-2">
                    كتالوج رقمي شامل لشراء أجود الأعشاب والمواد الخام النظيفة والزيوت المعصورة، مع ضمان التوصيل السريع والمعاينة قبل السداد لـ 69 ولاية.
                  </p>
                </div>

                <ul className="space-y-2 text-sm text-slate-300 font-medium pt-1">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>تصفح أصناف المواد الخام، الأعشاب الجبلية، والزيوت والمخمرات.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>أعشاب ناصعة وزيوت معصورة على البارد خالية تماماً من الإضافات والمواد الكيميائية.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>خلطات سريرية ومستحضرات تجميلية طبيعية مصممة بحسب منهج الطب العربي.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>شحن مضمون ومباشر مع إمكانية فتح الطلبية ومعاينتها قبل الدفع عند الاستلام.</span>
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
          {/* 🛡️ سطر الضمانات الموحد تحت العطار الذكي وصيدلية الأعشاب */}
          <div className="mt-6 bg-slate-900/90 border border-amber-500/40 rounded-2xl p-4 shadow-xl flex flex-col items-center gap-3 text-center text-xs sm:text-sm text-amber-200 font-bold backdrop-blur-sm">
            <div className="flex flex-wrap items-center justify-center gap-4 w-full">
              <div className="flex items-center gap-2">
                <span className="text-base">🛡️</span>
                <span>ضمان النقاء والجودة 100%</span>
              </div>
              <span className="hidden sm:inline text-amber-500/40">•</span>
              <div className="flex items-center gap-2">
                <span className="text-base">📦</span>
                <span>حق معاينة وفحص الطرد قبل الدفع</span>
              </div>
              <span className="hidden sm:inline text-amber-500/40">•</span>
              <div className="flex items-center gap-2">
                <span className="text-base">🇩🇿</span>
                <span>توصيل سريع ومضمون لـ 69 ولاية جزائرية</span>
              </div>
              <span className="hidden sm:inline text-amber-500/40">•</span>
              <div className="flex items-center gap-2">
                <span className="text-base">📜</span>
                <span>إشراف المنهج السريري للأستاذ بلال حمادي 2026</span>
              </div>
            </div>

            {/* 📖 زر مرشد الاستخدام والدليل السريري التفاعلي (في المنتصف تماماً) */}
            <div className="w-full flex items-center justify-center text-center pt-3 border-t border-amber-500/20 mt-2">
              <button
                type="button"
                onClick={() => setIsVisitorGuideOpen(true)}
                className="mx-auto flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-500 hover:from-amber-400 hover:to-emerald-400 text-slate-950 font-black px-5 py-2.5 rounded-xl shadow-xl transition-all cursor-pointer animate-pulse text-center"
              >
                <span className="text-base">📖</span>
                <span>مرشد الاستخدام والدليل السريري التفاعلي الشامل للزائر والمرضى (دليل الإبحار)</span>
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
              <h2 className="text-base sm:text-lg font-black text-amber-300 flex items-center gap-2 whitespace-nowrap">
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

          {/* 3x3 Compact Grid for 9 Body Systems with Visual Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 w-full items-stretch">
            {BODY_SYSTEMS_LIST.map((sys) => {
              const isSelected = selectedBodySystem === sys.id;
              const sysImg = sys.image || ("/images/systems/sys_" + sys.id + ".png");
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
                      if (diseasesDrawerRef.current) {
                        setTimeout(() => {
                          diseasesDrawerRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                        }, 100);
                      }
                    }
                  }}
                  className={
                    isSelected
                      ? "group relative overflow-hidden rounded-2xl border-2 border-amber-400 bg-slate-900 text-right transition-all duration-300 shadow-xl shadow-amber-500/20 ring-2 ring-amber-400/50 scale-[1.02] cursor-pointer flex flex-col justify-between p-0 min-w-0"
                      : "group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/90 text-right transition-all duration-300 hover:border-amber-500/50 hover:bg-slate-900 cursor-pointer shadow-md flex flex-col justify-between p-0 min-w-0"
                  }
                >
                  <div className="relative h-28 w-full overflow-hidden bg-slate-900">
                    <img
                      src={sysImg}
                      alt={sys.name}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                    <div className="absolute top-2.5 right-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-amber-500/40 bg-slate-950/80 text-lg shadow-md backdrop-blur-md">
                        {sys.icon}
                      </span>
                    </div>
                    <div className="absolute top-2.5 left-2.5">
                      <span className={isSelected ? "inline-block rounded-lg bg-amber-400 px-2 py-0.5 text-[10px] font-black text-slate-950 font-mono shadow-md" : "inline-block rounded-lg border border-amber-500/40 bg-slate-950/80 px-2 py-0.5 text-[10px] font-bold text-amber-300 backdrop-blur-md font-mono"}>
                        {sys.diseases.length} علل
                      </span>
                    </div>
                  </div>
                  <div className="p-3 bg-slate-950/90 border-t border-slate-800/80 flex-1 flex flex-col justify-between space-y-1">
                    <div className="flex items-center justify-between">
                      <h3 className={isSelected ? "text-xs sm:text-sm font-black text-amber-300 truncate" : "text-xs sm:text-sm font-black text-slate-100 group-hover:text-amber-300 transition-colors truncate"}>
                        {sys.name}
                      </h3>
                      <span className="text-[10px] text-amber-400 shrink-0 font-bold opacity-80">
                        {isSelected ? "▲ المحدد" : "🎯 تصفية"}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 line-clamp-1 leading-tight">
                      {sys.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Diseases & Conditions Drawer for Active System */}
          {activeSystemObj && (
            <div ref={diseasesDrawerRef} className="bg-slate-950 border-2 border-amber-500/40 p-5 rounded-2xl space-y-4 shadow-2xl animate-fadeIn">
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

          {/* 7 Categories Cards in 2 Rows (Matching Proportions) */}
          <div className="space-y-3 w-full">
            {/* Row 1: First 4 Categories */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 w-full">
              {STORE_CATEGORIES.slice(0, 4).map((cat) => {
                const isSelected = activeCanonical === get_canonical_category(cat.id);
                const count = ALL_STORE_PRODUCTS.filter((p) => isProductInCategory(p, cat.id)).length;
                const catImg = (cat as any).image || (cat as any).img || ("/images/categories/" + (cat.slug || cat.id) + ".png");
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setSearchQuery("");
                      if (productsGridRef.current) {
                        productsGridRef.current.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className={
                      isSelected
                        ? "group relative overflow-hidden rounded-2xl border-2 border-emerald-400 bg-slate-900 text-right transition-all duration-300 shadow-xl shadow-emerald-950/60 scale-[1.02] cursor-pointer flex flex-col justify-between p-0 min-w-0"
                        : "group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/90 text-right transition-all duration-300 hover:border-emerald-500/50 hover:bg-slate-900 cursor-pointer shadow-md flex flex-col justify-between p-0 min-w-0"
                    }
                  >
                    <div className="relative h-28 w-full overflow-hidden bg-slate-900">
                      <img
                        src={catImg}
                        alt={cat.title}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                      <div className="absolute top-2.5 right-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-500/40 bg-slate-950/80 text-lg shadow-md backdrop-blur-md">
                          {cat.icon}
                        </span>
                      </div>
                      <div className="absolute top-2.5 left-2.5">
                        <span className={isSelected ? "inline-block rounded-lg bg-emerald-400 px-2 py-0.5 text-[10px] font-black text-slate-950 font-mono shadow-md" : "inline-block rounded-lg border border-emerald-500/40 bg-slate-950/80 px-2 py-0.5 text-[10px] font-bold text-emerald-300 backdrop-blur-md font-mono"}>
                          {count} أصناف
                        </span>
                      </div>
                    </div>
                    <div className="p-3 bg-slate-950/90 border-t border-slate-800/80 flex-1 flex items-center justify-between">
                      <h3 className={isSelected ? "text-xs sm:text-sm font-black text-emerald-300 leading-snug line-clamp-2" : "text-xs sm:text-sm font-black text-slate-100 group-hover:text-emerald-300 transition-colors leading-snug line-clamp-2"}>
                        {cat.title}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Row 2: Remaining 3 Categories (Centered) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-4xl mx-auto">
              {STORE_CATEGORIES.slice(4).map((cat) => {
                const isSelected = activeCanonical === get_canonical_category(cat.id);
                const count = ALL_STORE_PRODUCTS.filter((p) => isProductInCategory(p, cat.id)).length;
                const catImg = (cat as any).image || (cat as any).img || ("/images/categories/" + (cat.slug || cat.id) + ".png");
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setSearchQuery("");
                      if (productsGridRef.current) {
                        productsGridRef.current.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className={
                      isSelected
                        ? "group relative overflow-hidden rounded-2xl border-2 border-emerald-400 bg-slate-900 text-right transition-all duration-300 shadow-xl shadow-emerald-950/60 scale-[1.02] cursor-pointer flex flex-col justify-between p-0 min-w-0"
                        : "group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/90 text-right transition-all duration-300 hover:border-emerald-500/50 hover:bg-slate-900 cursor-pointer shadow-md flex flex-col justify-between p-0 min-w-0"
                    }
                  >
                    <div className="relative h-28 w-full overflow-hidden bg-slate-900">
                      <img
                        src={catImg}
                        alt={cat.title}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                      <div className="absolute top-2.5 right-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-500/40 bg-slate-950/80 text-lg shadow-md backdrop-blur-md">
                          {cat.icon}
                        </span>
                      </div>
                      <div className="absolute top-2.5 left-2.5">
                        <span className={isSelected ? "inline-block rounded-lg bg-emerald-400 px-2 py-0.5 text-[10px] font-black text-slate-950 font-mono shadow-md" : "inline-block rounded-lg border border-emerald-500/40 bg-slate-950/80 px-2 py-0.5 text-[10px] font-bold text-emerald-300 backdrop-blur-md font-mono"}>
                          {count} أصناف
                        </span>
                      </div>
                    </div>
                    <div className="p-3 bg-slate-950/90 border-t border-slate-800/80 flex-1 flex items-center justify-between">
                      <h3 className={isSelected ? "text-xs sm:text-sm font-black text-emerald-300 leading-snug line-clamp-2" : "text-xs sm:text-sm font-black text-slate-100 group-hover:text-emerald-300 transition-colors leading-snug line-clamp-2"}>
                        {cat.title}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>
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
          <div className="space-y-4 my-6 animate-fadeIn" dir="rtl">
            {/* Main Search Bar Info Header */}
            <div className="bg-slate-900/90 border border-emerald-500/40 rounded-3xl p-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-emerald-300 font-bold text-xs sm:text-sm flex items-center gap-1.5">
                  <span>🔍</span> <span>نتائج البحث عن:</span> <span className="text-amber-300 font-black text-sm sm:text-base bg-amber-950/60 px-3 py-1 rounded-xl border border-amber-500/30 font-mono">"{searchQuery}"</span>
                </span>
                <span className="bg-emerald-900/80 text-emerald-200 text-xs px-3 py-1 rounded-full border border-emerald-500/30 font-bold shadow-inner">
                  تم العثور على {filteredProducts.length} صنف من أصل {ALL_STORE_PRODUCTS.length}
                </span>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end flex-wrap">
                <button
                  type="button"
                  onClick={() => setIsSearchRouterOpen(true)}
                  className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:to-teal-500 text-white px-3.5 py-2 rounded-2xl font-black border border-emerald-400/50 cursor-pointer transition-all text-xs flex items-center gap-1.5 shadow-lg hover:scale-[1.02]"
                >
                  <span>🎯</span>
                  <span>التوجيه العلاجي الذكي 🩺</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsSimpleRecipesOpen(true)}
                  className="bg-slate-800 hover:bg-slate-700 text-emerald-300 px-3 py-2 rounded-2xl font-bold border border-emerald-500/40 cursor-pointer transition-all text-xs flex items-center gap-1 shadow-sm"
                >
                  <span>🍃</span>
                  <span>وصفات سريعة</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setSelectedTemperament("all");
                  }}
                  className="bg-slate-950 hover:bg-slate-800 text-amber-300 px-3 py-2 rounded-2xl font-bold border border-amber-500/30 cursor-pointer transition-all shrink-0 text-xs shadow-sm"
                >
                  ✕ إلغاء البحث والعودة للكل
                </button>
              </div>
            </div>

            {/* 3 Guided Clinical Pathways Banner */}
            <div className="bg-slate-900/80 border-2 border-amber-500/40 rounded-3xl p-5 shadow-2xl backdrop-blur-md space-y-4">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl p-1.5 bg-amber-950/80 rounded-xl border border-amber-500/40 text-amber-300">🩺</span>
                  <div>
                    <h3 className="text-amber-300 font-black text-sm sm:text-base">
                      دليل التوجيه السريري الموجه لـ "{searchQuery}":
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5">
                      حرصاً على سلامتك ودقة شفاؤك، اختر المسار الأنسب لحالتك الصحية من المسارات التالية:
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSearchRouterOpen(true)}
                  className="text-xs font-bold text-amber-400 hover:text-amber-300 underline self-end sm:self-center cursor-pointer"
                >
                  فتح النافذة التوجيهية المنبثقة ➔
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Pathway 1: Clinical Diagnosis */}
                <div 
                  onClick={() => {
                    setIsSearchRouterOpen(false);
                    openSmartConsultation(searchQuery);
                  }}
                  className="bg-slate-950/90 border border-emerald-500/50 hover:border-emerald-400 p-4 rounded-2xl transition-all duration-300 hover:shadow-emerald-950/50 hover:shadow-xl cursor-pointer flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl p-1.5 bg-emerald-950 rounded-xl border border-emerald-500/30">🩺</span>
                      <h4 className="font-black text-emerald-300 text-sm group-hover:text-amber-300 transition-colors">
                        1. التشخيص السريري الآلي
                      </h4>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      💡 <strong>متى تختار هذا المسار؟</strong> للحالات المرضية المزمنة؛ للحصول على بروتوكول متكامل بجرعات دقيقة وطبائع الأخلاط مع استخراج <strong>كراسة الشفاء A4</strong>.
                    </p>
                  </div>
                  <div className="bg-emerald-950/80 border border-emerald-500/30 rounded-xl p-2 text-[10px] text-emerald-200 font-bold flex justify-between items-center group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                    <span>العطار الذكي A4</span>
                    <span>دقيق ومكتمل ➔</span>
                  </div>
                </div>

                {/* Pathway 2: Ready Formulas */}
                <div 
                  onClick={() => {
                    setIsSearchRouterOpen(false);
                    setSelectedCategory("ready_formulas");
                    if (productsGridRef.current) {
                      productsGridRef.current.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="bg-slate-950/90 border border-amber-500/50 hover:border-amber-400 p-4 rounded-2xl transition-all duration-300 hover:shadow-amber-950/50 hover:shadow-xl cursor-pointer flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl p-1.5 bg-amber-950 rounded-xl border border-amber-500/30">🥣</span>
                      <h4 className="font-black text-amber-300 text-sm group-hover:text-emerald-300 transition-colors">
                        2. الخلطات والترياقات الجاهزة
                      </h4>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      💡 <strong>متى تختار هذا المسار؟</strong> لشراء معجون أو سفوف أو باقة علاجات مكتملة وموزونة بدقة أُعدت في المختبر للاستعمال المباشر.
                    </p>
                  </div>
                  <div className="bg-amber-950/80 border border-amber-500/30 rounded-xl p-2 text-[10px] text-amber-200 font-bold flex justify-between items-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <span>موزونة ومجهزة بالمختبر</span>
                    <span>جاهز للاستعمال ➔</span>
                  </div>
                </div>

                {/* Pathway 3: Single Herbs & Oils */}
                <div 
                  onClick={() => {
                    setIsSearchRouterOpen(false);
                    setSelectedCategory("herbs");
                    if (productsGridRef.current) {
                      productsGridRef.current.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="bg-slate-950/90 border border-teal-500/50 hover:border-teal-400 p-4 rounded-2xl transition-all duration-300 hover:shadow-teal-950/50 hover:shadow-xl cursor-pointer flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl p-1.5 bg-teal-950 rounded-xl border border-teal-500/30">🌿</span>
                      <h4 className="font-black text-teal-300 text-sm group-hover:text-amber-300 transition-colors">
                        3. الأعشاب والزيوت المفردة
                      </h4>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      💡 <strong>متى تختار هذا المسار؟</strong> لشراء نبات طبي مفرد أو زيت معصور نقي لتستخدمه كمادة خام في المنزل أو لتجربة وصفة شعبية.
                    </p>
                  </div>
                  <div className="bg-teal-950/80 border border-teal-500/30 rounded-xl p-2 text-[10px] text-teal-200 font-bold flex justify-between items-center group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                    <span>مفردات وزيوت نقية</span>
                    <span>مواد خام ➔</span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}
        

        {/* ============================================================================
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
                    onAddToCart={(p) => handleAddToCart(p)}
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
                        onAddToCart={(p) => handleAddToCart(p)}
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
        onAddToCart={(item: any) => {
          const productToAdd: ExtendedStoreProduct = {
            id: item.id || ("herbalist-protocol-" + Date.now()),
            name: item.name || "البروتوكول العلاجي التخصصي من العطار الذكي",
            arabicName: item.name || "البروتوكول العلاجي التخصصي من العطار الذكي",
            price: item.priceDZD || item.price || 0,
            priceDZD: item.priceDZD || item.price || 0,
            unit: item.selectedWeight || item.weight || "كورس علاج متكامل",
            category: "ready_formulas",
            categorySlug: "ready-formulas",
            description: item.description || "بروتوكول سريري متكامل مخصص في العطار الذكي وفق منهج الأستاذ بلال حمادي 2026",
            badge: "كورس سريري 🩺",
            origin: "مختبر الشفاء الأخضر 🇩🇿",
          };
          handleAddToCart(productToAdd, item.selectedWeight || item.weight, item.priceDZD || item.price, item.quantity || 1);
          showToast("🛒 تم إضافة " + productToAdd.name + " إلى سلة التسوق بنجاح!");
        }}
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
        onAddProductsToCart={(queries, recipe) => handleAddRecipeProductsToCart(queries, recipe)}
        onSelectStoreSearch={(q) => {
          setSearchQuery(q);
          const el = document.getElementById("catalog-section");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* Rich Icon-Based Footer Component */}
      
      {/* ============================================================================
         VISITOR & PATIENT INTERACTIVE ONBOARDING GUIDE MODAL (COMPREHENSIVE ONBOARDING GUIDE)
         ============================================================================ */}
      {isVisitorGuideOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-slate-900 border-2 border-amber-500/60 rounded-3xl p-6 sm:p-8 max-w-4xl w-full space-y-6 shadow-2xl relative my-8 text-slate-100 max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl p-2.5 bg-slate-950 border border-amber-500/40 rounded-2xl shadow-inner">📖</span>
                <div>
                  <h2 className="text-lg sm:text-2xl font-black text-amber-300">
                    مرشد الاستخدام والدليل السريري التفاعلي الشامل للزائر والمرضى 🇩🇿
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    المرجع المعتمد للإبحار والاستفادة التامة من خدمات العطارة الاستشفائية والتشخيص الرقمي بالمنصة
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsVisitorGuideOpen(false)}
                className="bg-slate-800 hover:bg-slate-700 text-amber-300 p-2 px-3 rounded-2xl text-xs sm:text-sm font-black cursor-pointer border border-slate-700 transition-all"
              >
                ✕ إغلاق
              </button>
            </div>

            {/* Guide Content Sections */}
            <div className="space-y-6 text-xs sm:text-sm leading-relaxed">
              
              {/* Section 1: Smart Herbalist Consultation */}
              <div className="bg-slate-950/90 border border-amber-500/40 rounded-2xl p-5 space-y-3 shadow-lg">
                <div className="flex items-center gap-2 text-amber-300 font-black text-sm sm:text-base border-b border-slate-800 pb-2">
                  <span>🧙‍♂️</span>
                  <h3>1. العطار الذكي والتشخيص السريري التفاعلي (66 تخصصاً استشفائياً)</h3>
                </div>
                <p className="text-slate-300">
                  منظومة فحص سريري مؤتمتة بكتالوج تشخيصي يغطي 66 تخصصاً وطبعاً أبدانياً. تقوم الخدمة بتحليل الأعراض الشائعة والمزمنة، وتحديد طبع البدن السائد (حار، بارد، رطب، يابس، صفراوي، بلغمي)، ثم استخراج <strong>كراسة الشفاء السريرية الرقمية (A4 + QR)</strong> بالجرعات والوصفات المعتمدة وطريقة الاستخدام السليمة.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsVisitorGuideOpen(false);
                      setIsSmartModalOpen(true);
                    }}
                    className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-4 py-2 rounded-xl text-xs shadow cursor-pointer transition-all"
                  >
                    🩺 بدء التشخيص الفوري بـ العطار الذكي ➔
                  </button>
                </div>
              </div>

              {/* Section 2: 9 Body Systems Map */}
              <div className="bg-slate-950/90 border border-emerald-500/40 rounded-2xl p-5 space-y-3 shadow-lg">
                <div className="flex items-center gap-2 text-emerald-300 font-black text-sm sm:text-base border-b border-slate-800 pb-2">
                  <span>🗺️</span>
                  <h3>2. خريطة أجهزة البدن الـ 9 الكبرى للتصفية المباشرة (على سطر واحد أفقياً)</h3>
                </div>
                <p className="text-slate-300">
                  شريط تفاعلي منظم يجمع كافة أجهزة الجسد الرئيسية التسعة (القلب والدورة الدموية، القولون والمعدة، الكلى والمسالك، العظام والمفاصل، الجلدية والتجميل، الشعر والفروة، صحة الأطفال، الأعصاب والذاكرة، والصحة الأنثوية). يعرض الأجهزة التسعة كاملة جنب إلى جنب بضغطات زر مباشرة لتصفية المنتجات والأعشاب المخصصة لكل عضو دون عناء.
                </p>
              </div>

              {/* Section 3: Herbal Pharmacy Catalog */}
              <div className="bg-slate-950/90 border border-teal-500/40 rounded-2xl p-5 space-y-3 shadow-lg">
                <div className="flex items-center gap-2 text-teal-300 font-black text-sm sm:text-base border-b border-slate-800 pb-2">
                  <span>🌿</span>
                  <h3>3. صيدلية الأعشاب والكتالوج الرقمي الشامل (181 صنفاً معتمداً)</h3>
                </div>
                <p className="text-slate-300">
                  كتالوج العطارة الاستشفائية مقسم إلى 7 أقسام كبرى: الخلطات والتركيبات الجاهزة الشافية، الأعشاب والنباتات الطبية والورقية، الزيوت المعصورة على البارد والهيدروسولات، الخل العضوي والمخمرات، المراهم والصابون وزبدة الطاقة، المواد الخام لمستلزمات التجميل، والأدلة والتركيبات الرقمية (PDF). يمكنك الفرز بحسب القسم أو بحسب طبع المادة العلاجية.
                </p>
              </div>

              {/* Section 4: Simple Recipes & Home Remedies */}
              <div className="bg-slate-950/90 border border-amber-500/40 rounded-2xl p-5 space-y-3 shadow-lg">
                <div className="flex items-center gap-2 text-amber-300 font-black text-sm sm:text-base border-b border-slate-800 pb-2">
                  <span>📖</span>
                  <h3>4. دليل الوصفات والمجربات المنزلية السريعة (85 وصفة شفائية)</h3>
                </div>
                <p className="text-slate-300">
                  مكتبة متكاملة للوصفات والمجربات المنزلية الآمنة مع أوزان ومقادير وطريقة تحضير واضحة (مثل التلبينة النبوية، إكسير السكنجبين الدافئ، قطارات العين والجيوب الأنفية، ووصفات التنحيف والتسمين). يتيح لك الدليل إضافة مكونات الوصفة مباشرة لسلة التسوق بضغطة زر.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsVisitorGuideOpen(false);
                      setIsSimpleRecipesOpen(true);
                    }}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-4 py-2 rounded-xl text-xs shadow cursor-pointer transition-all"
                  >
                    📖 تصفح كتاب الوصفات والمجربات السريعة ➔
                  </button>
                </div>
              </div>

              {/* Section 5: Smart Search Guide */}
              <div className="bg-slate-950/90 border border-blue-500/40 rounded-2xl p-5 space-y-3 shadow-lg">
                <div className="flex items-center gap-2 text-blue-300 font-black text-sm sm:text-base border-b border-slate-800 pb-2">
                  <span>🔍</span>
                  <h3>5. محرك البحث الذكي المرن والتطبيع التلقائي للمرادفات</h3>
                </div>
                <p className="text-slate-300">
                  شريط البحث الرئيسي مزود بمحرك تطبيع واستيعاب للمرادفات الشعبية والسريرية. يمكنك البحث بأي عرض أو اسم شائع (مثل: <em>"تنحيف"</em>، <em>"تسمين"</em>، <em>"قولون"</em>، <em>"جرثومة"</em>، <em>"سندروس"</em>، <em>"بهمن"</em>، <em>"مفاصل"</em>) وسيقوم المحرك بفرز ومطابقة الأصناف المخصصة لها فوراً عبر كافة رفوف المتجر دون إظهار نتائج عشوائية غير مطابقة.
                </p>
              </div>

              {/* Section 6: Guarantees & Shipping to 69 Wilayas */}
              <div className="bg-slate-950/90 border border-emerald-500/40 rounded-2xl p-5 space-y-3 shadow-lg">
                <div className="flex items-center gap-2 text-emerald-300 font-black text-sm sm:text-base border-b border-slate-800 pb-2">
                  <span>🇩🇿</span>
                  <h3>6. الضمانات الشاملة والتوصيل المباشر لـ 69 ولاية جزائرية</h3>
                </div>
                <p className="text-slate-300">
                  نوفر خدمة الشحن السريع والتوصيل المباشر للمنزل والمكتب لجميع ولايات الجزائر الـ 69، مع <strong>حق المعاينة وفتح الطرد وفحصه مع موظف التوصيل قبل دفع المستحقات</strong>، وضمان النقاء والجودة 100% للأعشاب والزيوت المعصورة.
                </p>
              </div>

            </div>

            {/* Footer Close */}
            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={() => setIsVisitorGuideOpen(false)}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-6 py-2.5 rounded-xl text-xs shadow-lg cursor-pointer transition-all"
              >
                فهمت ذلك، إغلاق الدليل والبدء بالتصفح ➔
              </button>
            </div>

          </div>
        </div>
      )}


            {/* SMART SEARCH ROUTER MODAL */}
      {isSearchRouterOpen && searchQuery.trim() !== "" && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-slate-900 border-2 border-emerald-500/60 rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-6 shadow-2xl relative my-8 text-right font-sans" dir="rtl">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl p-2 bg-emerald-950/80 rounded-2xl border border-emerald-500/40">🩺</span>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-amber-300">
                    دليل التوجيه العلاجي الذكي لـ: «{searchQuery}»
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    حرصاً على سلامتك ودقة شفاؤك، اختر المسار الأنسب لحالتك الصحية:
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsSearchRouterOpen(false)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 w-9 h-9 rounded-full text-sm font-bold flex items-center justify-center transition-all cursor-pointer border border-slate-700"
              >
                ✕
              </button>
            </div>

            {/* Guided Pathways Cards */}
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
              
              {/* Pathway 1 */}
              <div 
                onClick={() => {
                  setIsSearchRouterOpen(false);
                  openSmartConsultation(searchQuery);
                }}
                className="bg-slate-950 border border-emerald-500/50 hover:border-emerald-400 p-4 sm:p-5 rounded-2xl cursor-pointer transition-all hover:bg-slate-800/80 space-y-2 group shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl p-2 bg-emerald-950 rounded-xl border border-emerald-500/30">🩺</span>
                    <h4 className="font-black text-emerald-300 text-sm sm:text-base group-hover:text-amber-300 transition-colors">
                      1. التشخيص السريري الآلي (العطار الذكي)
                    </h4>
                  </div>
                  <span className="bg-emerald-900/80 text-emerald-200 text-xs px-3 py-1 rounded-xl font-bold border border-emerald-500/30 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                    دقيق ومكتمل ➔
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  💡 <strong>متى تختار هذا المسار؟</strong> للحالات المرضية المزمنة أو المركبة؛ للحصول على بروتوكول متكامل بجرعات دقيقة وطبائع الأخلاط (بلغم، صفراء، سوداء، دم) مع استخراج <strong>كراسة الشفاء A4</strong> المعتمدة بالجرعات والجدول الغذائي وموانع الاستعمال.
                </p>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-2.5 text-[11px] text-slate-400 flex items-center gap-1.5">
                  <span>📌</span> <span>يناسب حالات: (الأورام والتكتلات، القشور والقصور الكلوي، القولون المزمن، والاضطرابات الهرمونية).</span>
                </div>
              </div>

              {/* Pathway 2 */}
              <div 
                onClick={() => {
                  setIsSearchRouterOpen(false);
                  setSelectedCategory("ready_formulas");
                  if (productsGridRef.current) {
                    productsGridRef.current.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="bg-slate-950 border border-amber-500/50 hover:border-amber-400 p-4 sm:p-5 rounded-2xl cursor-pointer transition-all hover:bg-slate-800/80 space-y-2 group shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl p-2 bg-amber-950 rounded-xl border border-amber-500/30">🥣</span>
                    <h4 className="font-black text-amber-300 text-sm sm:text-base group-hover:text-emerald-300 transition-colors">
                      2. الخلطات والترياقات الجاهزة (المجربات السريعة)
                    </h4>
                  </div>
                  <span className="bg-amber-950/80 text-amber-300 text-xs px-3 py-1 rounded-xl font-bold border border-amber-500/30 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    جاهز للاستعمال ➔
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  💡 <strong>متى تختار هذا المسار؟</strong> إذا كنت تبحث عن <strong>مستحضر معجون أو سفوف أو باقة علاجات مكتملة</strong> أُعدّت في المختبر وموزونة بدقة لتأخذها جاهزة للاستعمال المباشر، دون الحاجة لوزن الأعشاب أو خلطها بنفسك.
                </p>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-2.5 text-[11px] text-slate-400 flex items-center gap-1.5">
                  <span>📌</span> <span>يناسب حالات: (شراء معجون الترياق الأعظم، تلبينة الشعير، سفوف القولون الخماسي، أو باقات التخسيس والتنظيف).</span>
                </div>
              </div>

              {/* Pathway 3 */}
              <div 
                onClick={() => {
                  setIsSearchRouterOpen(false);
                  setSelectedCategory("herbs");
                  if (productsGridRef.current) {
                    productsGridRef.current.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="bg-slate-950 border border-teal-500/50 hover:border-teal-400 p-4 sm:p-5 rounded-2xl cursor-pointer transition-all hover:bg-slate-800/80 space-y-2 group shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl p-2 bg-teal-950 rounded-xl border border-teal-500/30">🌿</span>
                    <h4 className="font-black text-teal-300 text-sm sm:text-base group-hover:text-amber-300 transition-colors">
                      3. الأعشاب والزيوت المفردة
                    </h4>
                  </div>
                  <span className="bg-teal-950/80 text-teal-300 text-xs px-3 py-1 rounded-xl font-bold border border-teal-500/30 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                    مواد خام ونقية ➔
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  💡 <strong>متى تختار هذا المسار؟</strong> إذا كنت تبحث عن <strong>نبات طبي مفرد، صمغ، أو زيت معصور على البارد</strong> لتستخدمه كمادة خام في المنزل أو لتجربة وصفة شعبية ميسرة تعرفها مسبقاً.
                </p>
                <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-2.5 text-[11px] text-slate-400 flex items-center gap-1.5">
                  <span>📌</span> <span>يناسب حالات: (شراء عشبة الزعرور، صمغ الأشق، زيت حبة البركة، مقطر البابونج، أو المواد الخام).</span>
                </div>
              </div>

            </div>

            {/* Modal Footer Dismiss Action */}
            <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-3">
              <span className="text-xs text-slate-400 font-medium">
                تم العثور على {filteredProducts.length} صنفاً مطابقاً عبر كافة رفوف المتجر
              </span>
              <button
                type="button"
                onClick={() => setIsSearchRouterOpen(false)}
                className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-5 py-2.5 rounded-xl text-xs transition-all border border-slate-700 cursor-pointer text-center"
              >
                إغلاق النافذة وتصفح جميع النتائج بدون تصفية ➔
              </button>
            </div>

          </div>
        </div>
      )}

      <Footer isCartOpen={isCartOpen} />
    </div>
  );
}
