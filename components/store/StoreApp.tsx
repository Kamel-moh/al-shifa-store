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

/* ============================================================================
   تعريف ExtendedStoreProduct محلياً لتفادي خطأ Module has no exported member
   ============================================================================ */
export type ExtendedStoreProduct = (StoreProduct | any) & {
  category?: string;
  weightVariants?: Array<{ weight: string; price?: number }>;
  unit?: string;
  shortDescription?: string;
  origin?: string;
  benefits?: string[];
  usage?: string;
  ingredients?: string[];
  rating?: number | string;
  isExternalOnly?: boolean;
  image?: string;
  img?: string;
  categoryIcon?: string;
  [key: string]: any;
};

/* ============================================================================
   1.1 SUPPORTED COUNTRIES & CURRENCIES (نظام السداد والعملات المترجمة جغرافياً)
   ============================================================================ */
export interface CountryOption {
  code: string;
  name: string;
  flag: string;
  currency: string;
  currencySymbol: string;
  exchangeRateDZD: number;
  codAvailable: boolean;
  inspectionGuarantee: boolean;
}

export const SUPPORTED_COUNTRIES: CountryOption[] = [
  { code: "DZ", name: "الجزائر", flag: "🇩🇿", currency: "DZD", currencySymbol: "د.ج", exchangeRateDZD: 1.0, codAvailable: true, inspectionGuarantee: true },
  { code: "MA", name: "المغرب", flag: "🇲🇦", currency: "MAD", currencySymbol: "د.م.", exchangeRateDZD: 0.075, codAvailable: true, inspectionGuarantee: true },
  { code: "TN", name: "تونس", flag: "🇹🇳", currency: "TND", currencySymbol: "د.ت", exchangeRateDZD: 0.023, codAvailable: true, inspectionGuarantee: true },
  { code: "SA", name: "السعودية", flag: "🇸🇦", currency: "SAR", currencySymbol: "ر.س", exchangeRateDZD: 0.028, codAvailable: false, inspectionGuarantee: false },
  { code: "AE", name: "الإمارات", flag: "🇦🇪", currency: "AED", currencySymbol: "د.إ", exchangeRateDZD: 0.027, codAvailable: false, inspectionGuarantee: false },
  { code: "QA", name: "قطر", flag: "🇶🇦", currency: "QAR", currencySymbol: "ر.ق", exchangeRateDZD: 0.027, codAvailable: false, inspectionGuarantee: false },
  { code: "KW", name: "الكويت", flag: "🇰🇼", currency: "KWD", currencySymbol: "د.ك", exchangeRateDZD: 0.0023, codAvailable: false, inspectionGuarantee: false },
  { code: "OM", name: "عُمان", flag: "🇴🇲", currency: "OMR", currencySymbol: "ر.ع.", exchangeRateDZD: 0.0028, codAvailable: false, inspectionGuarantee: false },
  { code: "BH", name: "البحرين", flag: "🇧🇭", currency: "BHD", currencySymbol: "د.ب", exchangeRateDZD: 0.0027, codAvailable: false, inspectionGuarantee: false },
  { code: "JO", name: "الأردن والشام", flag: "🇯🇴", currency: "JOD", currencySymbol: "د.أ", exchangeRateDZD: 0.0053, codAvailable: false, inspectionGuarantee: false },
  { code: "GLOBAL", name: "باقي دول العالم", flag: "🌍", currency: "USD", currencySymbol: "$", exchangeRateDZD: 0.0075, codAvailable: false, inspectionGuarantee: false },
];

export function formatPriceForCountry(priceInDZD: number, country: CountryOption): string {
  const converted = Math.round(priceInDZD * country.exchangeRateDZD);
  return `${converted.toLocaleString()} ${country.currencySymbol}`;
}

/* ============================================================================
   1. ALGERIA 69 WILAYAS CONSTANT ARRAY (التغطية الشاملة لولايات الجزائر الـ 69)
   ============================================================================ */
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

  if (name.includes("رمان") || name.includes("الرمان")) {
    return "جرثومة المعدة والحرقة والحموضة";
  }
  if (name.includes("لحاء الصفصاف") || name.includes("الصفصاف الأبيض")) {
    return "المفاصل والعظام والدسك وتآكل الغضاريف";
  }
  if (name.includes("إزالة الشعر") || name.includes("زيت السعد") || name.includes("النشادر")) {
    return "الجلد والشعر والتجميل";
  }
  if (name.includes("مرهم الصدفية") || name.includes("الأكزيما")) {
    return "الصدفية المزمنة والأكزيما والحكة";
  }
  if (name.includes("الدوالي") || name.includes("الأوردة")) {
    return "الدوالي وتجلط الأوردة والساقين";
  }
  if (name.includes("البواسير") || name.includes("الشروخ")) {
    return "الهضم والقولون والمعدة";
  }
  if (name.includes("معجون العكبر") || name.includes("طلع النخل")) {
    return "الخصوبة والعقم والعناية";
  }
  if (name.includes("الضرو")) {
    return "المفاصل والعظام والدسك وتآكل الغضاريف";
  }
  if (name.includes("عرق السوس")) {
    return "الجلد والشعر والتجميل";
  }

  let cleanName = name
    .replace(/\(بديل الأسبرين\)/g, "")
    .replace(/\(خالي من العسل\)/g, "")
    .replace(/\(500غ\)/g, "")
    .replace(/\(زنجران\)/g, "")
    .replace(/البلدي/g, "")
    .replace(/بلدي/g, "")
    .replace(/المطحونة/g, "")
    .replace(/مطحونة/g, "")
    .replace(/مطحون/g, "")
    .replace(/طازج/g, "")
    .replace(/نقي/g, "")
    .replace(/الصافية/g, "")
    .replace(/الصافي/g, "")
    .replace(/الملكي/g, "")
    .replace(/الفاخر/g, "")
    .replace(/عشبة/g, "")
    .replace(/زيت/g, "")
    .replace(/مركب/g, "")
    .replace(/مقطر/g, "")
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
    name: "القلب والدم والأوعية والطحال",
    icon: "🫀",
    desc: "ضغط الدم، التجلط، الدوالي، تصلب الشرايين، الكوليسترول، والتلاسيميا",
    diseases: [
      { id: "htn", title: "ضغط الدم المرتفع وتصلب الشرايين", humoralNote: "حار يابس صفراوي يربك الأوعية ويحبس السموم", queryKeywords: ["ضغط", "شرايين", "دورة دموية"] },
      { id: "hypotension", title: "هبوط الضغط وضعف التروية الدموية", humoralNote: "بارد رطب يسبب الخمول وضعف النبض والتروية", queryKeywords: ["ضغط", "تروية", "ضعف"] },
      { id: "varicose", title: "الدوالي وتجلط الأوردة والساقين", humoralNote: "انسداد سوداوي وجمود في حركة الدم الوريدي", queryKeywords: ["دوالي", "أوردة", "ساقين"] },
      { id: "cholesterol", title: "ارتفاع الكوليسترول والدهون الثلاثية", humoralNote: "بلغم لزج يضيق مجاري الدم ويترسب بالدورة", queryKeywords: ["كوليسترول", "دهون", "دم"] },
      { id: "heart_weakness", title: "ضعف عضلة القلب والخفقان والتروية", humoralNote: "ضعف حرارة غريزية وتراكم سوداء على القلب", queryKeywords: ["قلب", "خفقان", "تقوية"] },
      { id: "thalassemia_anemia", title: "فقر الدم الشديد والتلاسيميا والمنجلي والصفائح", humoralNote: "سدد الطحال وفساد مزاج الكبد ونخاع العظم", queryKeywords: ["تلاسيميا", "أنيميا", "فقر دم", "صفائح"] },
    ],
  },
  {
    id: "digestive_colon",
    name: "الهضم والقولون والمعدة والكبد",
    icon: "🫁",
    desc: "القولون العصبي والتقرحي، جرثومة المعدة، دهون الكبد، والإمساك",
    diseases: [
      { id: "hpylori", title: "جرثومة المعدة (إتش بيلوري) والحرقة والحموضة", humoralNote: "عفونة صفراوية وخلل في جدار المخاطية", queryKeywords: ["جرثومة", "معدة", "حموضة", "رمان"] },
      { id: "ulcer", title: "قرحة المعدة والارتجاع المريئي المزمن", humoralNote: "حدة صفراوية تآكلية في الجدار المخاطي", queryKeywords: ["قرحة", "ارتجاع", "معدة"] },
      { id: "ibs", title: "القولون العصبي والانتفاخ والغازات", humoralNote: "رياح سوداوية وتشنج معوي حار يمنع الهضم", queryKeywords: ["قولون", "غازات", "انتفاخ"] },
      { id: "ulcerative_colitis", title: "القولون التقرحي وداء كرون والنزيف المعوي", humoralNote: "حرارة صفراوية محترقة ببطانة الأمعاء", queryKeywords: ["تقرحي", "كرون", "نزيف", "أمعاء"] },
      { id: "fatty_liver", title: "دهون الكبد واليرقان وتنقية السموم", humoralNote: "انسداد كبدي بلغمي يثقل الخلية الكبدية", queryKeywords: ["كبد", "ترياق", "تنقية"] },
      { id: "constipation", title: "الإمساك المزمن وسوء الامتصاص وكسل الأمعاء", humoralNote: "يبوسة سوداوية وبرودة في حركة القولون", queryKeywords: ["إمساك", "أمعاء", "ملين"] },
    ],
  },
  {
    id: "nervous_brain",
    name: "الأعصاب والدماغ والصحة النفسية",
    icon: "🧠",
    desc: "الشقيقة، الصرع، الشلل، التصلب، التوحد، الوسواس، والذاكرة",
    diseases: [
      { id: "migraine", title: "الشقيقة والصداع النصفي المزمن", humoralNote: "أبخرة صفراوية تصعد إلى الرأس والأعصاب", queryKeywords: ["صداع", "شقيقة", "رأس"] },
      { id: "epilepsy", title: "الصرع وكهرباء الرأس والشحنات الزائدة", humoralNote: "انسداد مسالك الروح وأبخرة البلغم والسوداء", queryKeywords: ["صرع", "كهرباء", "شحنات"] },
      { id: "stroke_paralysis", title: "السكتات الدماغية والشلل (الفالج واللقوة)", humoralNote: "استرخاء الأعصاب وانسداد الممرات الدماغية", queryKeywords: ["سكتة", "شلل", "فالج", "لقوة"] },
      { id: "ms_parkinson", title: "التصلب اللويحي والمتعدد وباركنسون", humoralNote: "انصباب خلط بلغمي غليظ على منشأ الأعصاب", queryKeywords: ["تصلب", "باركنسون", "أعصاب"] },
      { id: "autism_adhd", title: "التوحد وفرط الحركة وتشتت الانتباه (ADHD)", humoralNote: "اعتلال الكبد الدماغي وتراكم الأبخرة بالرأس", queryKeywords: ["توحد", "فرط حركة", "انتباه"] },
      { id: "anxiety_insomnia", title: "الوسواس القهري والأرق والاكتئاب والخلعة", humoralNote: "احتراق سوداوي ويبوسة في رطوبات الدماغ", queryKeywords: ["وسواس", "أرق", "توتر", "خلعة"] },
    ],
  },
  {
    id: "endocrine_tumors",
    name: "الغدد الصماء والتمثيل الغذائي والسرطانات",
    icon: "🦋",
    desc: "السكري، الغرغرينا، الدرقية، أورام النخامية، والسرطانات الـ 6",
    diseases: [
      { id: "diabetes", title: "مرض السكري (النمط 1 و 2) ومقاومة الأنسولين", humoralNote: "سوء مزاج حار يابس بمسالك البنكرياس والكبد", queryKeywords: ["سكر", "سكري", "بنكرياس", "تراكمي"] },
      { id: "gangrene_ulcers", title: "القدم السكرية والغرغرينا والتقرحات المزمنة", humoralNote: "انسداد الشرايين الطرفية ونقص التروية", queryKeywords: ["غرغرينا", "تقرحات", "قدم سكرية"] },
      { id: "hypothyroid", title: "خمول الغدة الدرقية وزيادة الوزن والبطء", humoralNote: "برودة بلغمية تبطئ حرق الدهون والأيض", queryKeywords: ["درقية", "غدة", "خمول"] },
      { id: "hyperthyroid", title: "فرط نشاط الغدة الدرقية والجحوظ والخفقان", humoralNote: "حدة صفراوية مسرعة للنبض والحرق", queryKeywords: ["درقية", "نشاط", "جحوظ"] },
      { id: "pituitary_tumors", title: "أورام وقصور الغدة النخامية والسرج الفارغ", humoralNote: "انسداد السلة العظمية وارتفاع الهرمون", queryKeywords: ["نخامية", "ورم", "سرج"] },
      { id: "cancer_tumors", title: "الأورام والسرطانات والكتل الصلبة (الأنواع الـ 6)", humoralNote: "احتباس سوداوي واحتراق الأخلاط العفنة بالبدن", queryKeywords: ["ورم", "سرطان", "كتل", "تكتل"] },
    ],
  },
  {
    id: "reproductive_fertility",
    name: "الخصوبة والعقم والنساء والرجال",
    icon: "👶",
    desc: "تكيس المبايض، بطانة الرحم، البروستاتا، عقم الرجال والنساء",
    diseases: [
      { id: "pcos", title: "تكيس المبايض واضطراب الهرمونات للدورة", humoralNote: "بلغم غليظ يتحجر على مبيض الأنثى", queryKeywords: ["تكيس", "مبايض", "هرمونات"] },
      { id: "endometriosis_fibroids", title: "بطانة الرحم المهاجرة والألياف والنزيف", humoralNote: "احتراق دموية وسوداوية ببطانة الرحم", queryKeywords: ["بطانة", "ألياف", "نزيف", "رحم"] },
      { id: "prostate", title: "ضعف وتضخم البروستاتا الحميد وصعوبة التبول", humoralNote: "احتقان وسدد بلغمي بولي بعنق المثانة", queryKeywords: ["بروستاتا", "تبول", "مثانة"] },
      { id: "male_infertility", title: "ضعف الحيوانات المنوية وقلة الحركة والعدد", humoralNote: "برودة في المني ونقص الحرارة الغريزية", queryKeywords: ["عقم", "خصوبة", "نطاف", "حيوانات"] },
      { id: "female_infertility", title: "ضعف التبويض والتصاقات فالوب والعقم", humoralNote: "ضعف تروية رحيمية وسدد قنوات فالوب", queryKeywords: ["تبويض", "التصاقات", "عقم", "بويضة"] },
      { id: "pelvic_infections", title: "الالتهابات الرحمية والإفرازات المزمنة", humoralNote: "عفونة ورطوبات فضلية ببطانة الرحم", queryKeywords: ["التهابات", "إفرازات", "رحم"] },
    ],
  },
  {
    id: "renal_urinary",
    name: "الكلى والمسالك والجهاز البولي",
    icon: "🫘",
    desc: "القصور الكلوي، حصى الكلى والمثانة، المسالك، والسلس البولي",
    diseases: [
      { id: "kidney_failure", title: "القصور والفشل الكلوي وارتفاع الكرياتينين", humoralNote: "برودة كلوية واحتراق الفلاتر العصبية", queryKeywords: ["كلوي", "قصور", "كرياتينين"] },
      { id: "stones", title: "حصى الكلى والمثانة والترسبات الرملية", humoralNote: "ترسبات ملحية سوداوية وصفراوية متراكمة", queryKeywords: ["حصى", "كلى", "مثانة"] },
      { id: "uti", title: "التهابات المسالك البولية وحرقة البول المزمنة", humoralNote: "حرارة صفراوية وعفونة بكتيرية بالمثانة", queryKeywords: ["مسالك", "حرقة", "بول"] },
      { id: "incontinence", title: "السلس البولي وعدم التحكم ومساكات المثانة", humoralNote: "استرخاء العضلات العاصرة والقوة الماسكة", queryKeywords: ["سلس", "تبول", "مسك"] },
      { id: "bladder_retention", title: "احتباس البول وسدد عنق المثانة", humoralNote: "ورم وسدد صفراوي أو سوداوي مجوف", queryKeywords: ["احتباس", "سدد", "مثانة"] },
      { id: "dropsy_edema", title: "استسقاء الكلى واحتباس السوائل بالبدن", humoralNote: "ضعف القوة الدافعة والجاذبة بالكلية", queryKeywords: ["استسقاء", "احتباس سوائل", "تورم"] },
    ],
  },
  {
    id: "joints_bones",
    name: "المفاصل والعظام والجهاز الهيكلي",
    icon: "🦶",
    desc: "الروماتيزم، خشونة الركبة، الدسك وعرق النسا، النقرس، والهشاشة",
    diseases: [
      { id: "rheumatism_rheumatoid", title: "التهاب المفاصل والروماتيزم والروماتويد", humoralNote: "انصباب الفضول البلغمية بين المفاصل", queryKeywords: ["روماتيزم", "روماتويد", "مفاصل"] },
      { id: "knee_osteo", title: "احتكاك وخشونة الركبة والورك والسوفان", humoralNote: "جفاف السائل المفصلي الملين للغضاريف", queryKeywords: ["خشونة", "ركبة", "غضاريف"] },
      { id: "disc_sciatica", title: "عرق النسا وآلام الدسك والفقرات والظهر", humoralNote: "ضغط العصب الوركي وتشنج العضلات", queryKeywords: ["دسك", "عرق النسا", "ظهر", "فقرات"] },
      { id: "gout", title: "داء النقرس وارتفاع حمض البوليك (Uric Acid)", humoralNote: "ترسب صفراوي سوداوي بأصابع القدمين", queryKeywords: ["نقرس", "حمض البوليك", "قدم"] },
      { id: "osteoporosis", title: "هشاشة العظام وضعف الهيكل العظمي", humoralNote: "نقص القوة الغاذية وجفاف النخاع العظمي", queryKeywords: ["هشاشة", "عظام", "ضعف"] },
      { id: "muscle_atrophy", title: "الضمور العضلي والوهن العضلي الشديد", humoralNote: "ضعف وصول التروية والحرارة الغريزية", queryKeywords: ["ضمور", "وهن", "عضلات"] },
    ],
  },
  {
    id: "ent_dental",
    name: "الأنف والأذن والحنجرة والأسنان",
    icon: "👂",
    desc: "تسوس الأسنان، بحة الصوت، طنين الأذن، الجيوب الأنفية، والنظر",
    diseases: [
      { id: "dental_gums", title: "تسوس الأسنان وتآكل اللثة وقلاع الفم", humoralNote: "أبخرة المعدة والحرارة الصفراوية بالفم", queryKeywords: ["أسنان", "لثة", "فم", "تسوس"] },
      { id: "throat_vocal", title: "بحة الصوت وارتخاء الأحبال الصوتية واللوزتين", humoralNote: "انصباب الفضول النزلية من الرأس", queryKeywords: ["صوت", "أحبال", "حنجرة", "لوزتين"] },
      { id: "tinnitus_hearing", title: "طنين الأذن ودوي الرأس وضعف السمع", humoralNote: "أبخرة سوداوية ورياح غليظة داخلية", queryKeywords: ["طنين", "أذن", "سمع"] },
      { id: "sinus_nose", title: "حساسية الأنف والجيوب الأنفية والرعاف", humoralNote: "تحرك الفضول الدموية والصفراوية بالرأس", queryKeywords: ["جيوب", "أنف", "حساسية"] },
      { id: "eye_vision", title: "ضعف النظر والعشى الليلي والماء الأبيض", humoralNote: "رطوبات زجاجية وأبخرة صاعدة للعين", queryKeywords: ["نظر", "عين", "رؤية"] },
      { id: "strabismus_eye_strain", title: "إجهاد العين وضبابية الرؤية والحول", humoralNote: "تشنج واسترخاء العضلات البصرية", queryKeywords: ["ضبابية", "حول", "عين"] },
    ],
  },
  {
    id: "skin_hair_immunity",
    name: "الجلد والشعر والتجميل والمناعة",
    icon: "🌿",
    desc: "الصدفية، البهاق، تساقط الشعر، الحروق، الذئبة الحمراء، والملاريا",
    diseases: [
      { id: "psoriasis_eczema", title: "الصدفية المزمنة والأكزيما والحكة الجلدية", humoralNote: "سوداء احتراقية تخرج لظاهر الجلد", queryKeywords: ["صدفية", "أكزيما", "حكة", "جلد"] },
      { id: "vitiligo_chloasma", title: "البهاق وتصبغات البشرة والكلف", humoralNote: "رسوبات كبدية وسوداوية على صبغة الجلد", queryKeywords: ["بهاق", "كلف", "تصبغات"] },
      { id: "hair_loss_alopecia", title: "تساقط الشعر الشديد والثعلبة وتقوية البصيلات", humoralNote: "جفاف البصيلات وضعف التروية الجلدية", queryKeywords: ["شعر", "تساقط", "ثعلبة", "بصيلات"] },
      { id: "warts_burns_scars", title: "الثآليل ومسمار القدم والحروق والندوب", humoralNote: "زيادة الأملاح والحرارة الفارسية", queryKeywords: ["حروق", "ندوب", "ثآليل", "جلد"] },
      { id: "immunity_lupus", title: "ضعف المناعة العامة والذئبة الحمراء والإنهاك", humoralNote: "انخفاض الحرارة الغريزية وهيجان الدم", queryKeywords: ["مناعة", "ذئبة", "تعب"] },
      { id: "malaria_epidemics", title: "داء الملاريا وحمى الضنك والأوبئة الطارئة", humoralNote: "طفيليات الدم والأخلاط العفنة الطارئة", queryKeywords: ["ملاريا", "أوبئة", "حمى"] },
    ],
  },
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
export default function StoreApp() {
  // Search & Navigation Filter States
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTemperament, setSelectedTemperament] = useState<string>("all");
  const [selectedBodySystem, setSelectedBodySystem] = useState<string | null>(null);
  const [selectedDisease, setSelectedDisease] = useState<string | null>(null);

  // Country & Currency Selection State
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(SUPPORTED_COUNTRIES[0]);

  // Cart & Checkout States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [cartTab, setCartTab] = useState<"items" | "checkout">("items");

  // Checkout Form State
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhonePrimary, setCustomerPhonePrimary] = useState<string>("");
  const [customerPhoneSecondary, setCustomerPhoneSecondary] = useState<string>("");
  const [customerWilaya, setCustomerWilaya] = useState<string>("16 الجزائر");
  const [customerCommune, setCustomerCommune] = useState<string>("");
  const [customerAddress, setCustomerAddress] = useState<string>("");
  const [shippingType, setShippingType] = useState<"home" | "desk">("home");
  const [couponCode, setCouponCode] = useState<string>("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; type: string; value: number } | null>(null);

  // Modals & Toast State
  const [isSmartModalOpen, setIsSmartModalOpen] = useState<boolean>(false);
  const [smartInitialQuery, setSmartInitialQuery] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<ExtendedStoreProduct | null>(null);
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

  const handleAddToCart = (product: ExtendedStoreProduct, selectedWeight?: string, priceOverride?: number) => {
    const finalPrice = priceOverride || product.priceDZD || product.price || 0;
    const finalWeight = selectedWeight || product.unit || "قياسي";

    setCart((prev) => {
      const idx = prev.findIndex((item) => item.product.id === product.id && item.selectedWeight === finalWeight);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].quantity += 1;
        return updated;
      }
      return [...prev, { product, quantity: 1, selectedWeight: finalWeight, priceOverride: finalPrice }];
    });
    showToast("🛒 تم إضافة " + product.name + " إلى سلة المشتريات بنجاح!");
  };

  const handleQuickOrder = (product: ExtendedStoreProduct, weight?: string, price?: number) => {
    const finalPrice = price || product.priceDZD || product.price || 0;
    const finalWeight = weight ? " (" + weight + ")" : "";
    const msgText = "السلام عليكم ورحمة الله، أرغب في طلب المنتج الطبيعي:\n- الاسم: " + product.name + finalWeight + "\n- السعر: " + finalPrice.toLocaleString() + " د.ج\n- الشحن: معاينة وفحص قبل الدفع لـ 69 ولاية.\nيرجى تأكيد الاستلام والتوصيل.";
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
      const q = searchQuery.toLowerCase().trim();

      // Level 1: Global Search Bar - if searchQuery is present, search across all 162 items
      const isCategoryMatched = q !== "" || activeCanonical === "all" || isProductInCategory(product, activeCanonical);

      let isSearchMatched = true;
      if (q !== "") {
        const matchName = (product.name && product.name.toLowerCase().includes(q)) || (product.arabicName && product.arabicName.toLowerCase().includes(q));
        const matchTemp = product.temperament && product.temperament.toLowerCase().includes(q);
        const matchDesc = product.description && product.description.toLowerCase().includes(q);
        const matchBadge = product.badge && product.badge.toLowerCase().includes(q);
        const matchCatName = (product as any).categoryName && (product as any).categoryName.toLowerCase().includes(q);
        const matchCatSlug = (product as any).categorySlug && (product as any).categorySlug.toLowerCase().includes(q);
        const matchCatId = (product as any).categoryId && (product as any).categoryId.toLowerCase().includes(q);
        const matchAlias = Array.isArray((product as any).aliases) && (product as any).aliases.some((a: string) => a.toLowerCase().includes(q));
        const matchSymptoms = Array.isArray((product as any).symptoms) && (product as any).symptoms.some((s: string) => s.toLowerCase().includes(q));
        const matchBenefits = Array.isArray((product as any).benefits) && (product as any).benefits.some((b: string) => b.toLowerCase().includes(q));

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

  const handleConfirmOrderWhatsApp = () => {
    if (!customerName.trim() || !customerPhonePrimary.trim()) {
      showToast("⚠️ يرجى إدخال الاسم ورقم الهاتف الرئيسي لإتمام الطلب");
      return;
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
      "🌍 الدولة والمنطقة: " + selectedCountry.flag + " " + selectedCountry.name + "\n" +
      "📍 العنوان التفصيلي: " + customerWilaya + " - " + (customerCommune || "البلدية") + " - " + (customerAddress || "العنوان") + "\n" +
      "🚚 نوع الشحن: " + (shippingType === "home" ? "توصيل للمنزل (À Domicile)" : "استلام من المكتب (Stop Desk)") + "\n" +
      "💵 نظام السداد: " + (selectedCountry.codAvailable ? "الدفع عند الاستلام (مع حق فتح المعاينة والتفتيش 📦)" : "الدفع الإلكتروني / بطاقة بنكية دولية 💳") + "\n\n" +
      "📦 المنتجات المطلوبة:\n" + itemsText + "\n" +
      "💰 المبلغ الكلي عند الاستلام: " + formatPriceForCountry(finalTotalPrice, selectedCountry) + "\n" +
      "يرجى تأكيد الشحن المباشر.";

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
              🌿 المنظومة السريرية والعطارة الرقمية المتكاملة 🇩🇿 2026
            </span>
            <h1 className="text-2xl md:text-3xl font-black text-white leading-tight">
              أصالة التداوي بالطب العربي ونقاء الأعشاب والزيوت المضمونة 100%
            </h1>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-medium">
              مرحبًا بكم في منصة <strong className="text-emerald-400">الشفاء الأخضر</strong> — الجمع المبتكر بين كتالوج العطارة الطبيعية والمواد الخام النظيفة، وبين خوارزمية التشخيص السريري وفق منهج الأستاذ بلال حمادي.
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
                    فرز سريري وتشخيص أخلاطي لـ 54 تخصصاً مرضياً مع استخراج كراسة الشفاء A4 الموثقة بالجرعات والوصفات.
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-slate-300 font-medium pt-1">
                  <li className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold">✓</span>
                    <span>تشخيص سريري مبسط لـ <strong>54 تخصصاً علاجيّاً</strong></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold">✓</span>
                    <span>تحليل طبع البدن ومسبار القارورة الأخلاطي لجس النبض</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold">✓</span>
                    <span>بحث لحظي بالكلمات المفتاحية والأعراض وتوجيه فوري</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openSmartConsultation()}
                className="w-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 text-slate-950 font-black py-3.5 px-6 rounded-2xl text-xs shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer transform active:scale-98 border border-amber-200 mt-2"
              >
                <span>🧙‍♂️ جرب استشارة العطار الذكي الآن (54 تخصصاً) ✨</span>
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
                        162 صنفاً طبيعياً مفحوصاً ومضموناً 🧪
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium pt-2">
                    رفوف العطارة الشاملة: مواد خام معملية، أعشاب جبلية ناصعة، زيوت معصورة على البارد، خل عضوي بالمخمرات، تراكيب سريرية جاهزة، ومستلزمات تجميل معملية ناصعة النقاء.
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-slate-300 font-medium pt-1">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>كتالوج <strong>الأقسام الـ 7 الكبرى</strong> الشاملة (162 صنفاً)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>162 صنفاً عطارياً معصورة ومفحوصة مخبرياً</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>توصيل سريع مع معاينة الطلب قبل السداد لـ 69 ولاية</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                  if (productsGridRef.current) {
                    productsGridRef.current.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black py-3.5 px-6 rounded-2xl text-xs shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer transform active:scale-98 border border-emerald-400/40 mt-2"
              >
                <span>🛒 تصفح كافة رفوف الأقسام السبعة الـ 7 (162 صنفاً)</span>
                <span>⬇️</span>
              </button>
            </div>

          </div>

          {/* Integrated Guarantees & Trust Badges Bar Inside Banner Frame */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-bold pt-4 border-t border-emerald-500/20">
            <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl flex items-center gap-3 text-slate-200 shadow-inner">
              <span className="text-3xl">📦</span>
              <div>
                <span className="block text-white font-black">الدفع عند الاستلام</span>
                <span className="text-[10px] text-slate-400 font-medium">معاينة وفحص قبل الدفع</span>
              </div>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl flex items-center gap-3 text-emerald-400 shadow-inner">
              <span className="text-3xl">🌱</span>
              <div>
                <span className="block text-emerald-300 font-black">خامات نقية 100%</span>
                <span className="text-[10px] text-slate-400 font-medium">معصورة ومستخلصة بكر</span>
              </div>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl flex items-center gap-3 text-amber-300 shadow-inner">
              <span className="text-3xl">🇩🇿</span>
              <div>
                <span className="block text-amber-200 font-black">شحن لـ 69 ولاية</span>
                <span className="text-[10px] text-slate-400 font-medium">توصيل للمنزل والمكتب</span>
              </div>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl flex items-center gap-3 text-teal-300 shadow-inner">
              <span className="text-3xl">📜</span>
              <div>
                <span className="block text-teal-200 font-black">المنهج الحمادي 2026</span>
                <span className="text-[10px] text-slate-400 font-medium">توثيق سريري وأخلاطي</span>
              </div>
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
              162 صنفاً معتمداً 🇩🇿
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
          {categoriesToDisplay.map((cat) => {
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
                      onAddToCart={handleAddToCart}
                      onQuickOrder={(p) => handleQuickOrder(p)}
                      onOpenProtocol={(pName) => openSmartConsultation(pName)}
                      onSelectProduct={(p) => setSelectedProduct(p)}
                    />
                  ))}
                </div>
              </section>
            );
          })}

          {filteredProducts.length === 0 && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-12 text-center space-y-4 shadow-inner">
              <span className="text-5xl block opacity-50">🌿</span>
              <h3 className="text-base font-bold text-amber-300">لم نجد أصنافاً تطابق معايير البحث الحالية</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                جرب تغيير كلمة البحث أو إعادة ضبط الفلاتر لتصفح كتالوج الـ 162 صنفاً، أو استشر العطار الذكي للحصول على الوصفة المناسبة.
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
                    <label className="block text-slate-300 font-bold">🌍 الدولة والعملة المعتمدة:</label>
                    <select
                      value={selectedCountry.code}
                      onChange={(e) => {
                        const found = SUPPORTED_COUNTRIES.find((c) => c.code === e.target.value);
                        if (found) setSelectedCountry(found);
                      }}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-amber-400 font-bold"
                    >
                      {SUPPORTED_COUNTRIES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.flag} {c.name} ({c.currencySymbol} - {c.codAvailable ? "دفع عند الاستلام المعاين" : "بطاقة إلكترونية"})
                        </option>
                      ))}
                    </select>
                  </div>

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
                      <label className="block text-slate-300 font-bold">البلدية:</label>
                      <input
                        type="text"
                        placeholder="اسم البلدية..."
                        value={customerCommune}
                        onChange={(e) => setCustomerCommune(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-amber-400"
                      />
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
                    <span className="font-mono">{formatPriceForCountry(finalTotalPrice, selectedCountry)}</span>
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
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(p) => {
            handleAddToCart(p);
            setSelectedProduct(null);
          }}
          onQuickOrder={(p, w, pr) => {
            handleQuickOrder(p, w, pr);
            setSelectedProduct(null);
          }}
          onOpenProtocol={(pName) => {
            setSelectedProduct(null);
            openSmartConsultation(pName);
          }}
        />
      )}

      {/* Rich Icon-Based Footer Component */}
      <Footer />
    </div>
  );
}
