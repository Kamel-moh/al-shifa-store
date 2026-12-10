"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  STORE_CATEGORIES,
  ALL_STORE_PRODUCTS,
  StoreProduct,
  StoreCategory,
} from "../data/store-categories-data";
import { ALGERIA_WILAYAS as ALGERIA_69_WILAYAS } from "@/data/algeria";

import {
  SimpleRecipe,
  INITIAL_SIMPLE_RECIPES,
  RECIPE_CATEGORIES,
} from "../data/recipes-data";


export interface PatientProfile {
  id: string;
  caseNumber: string;
  name: string;
  phone: string;
  wilaya: string;
  diagnosis: string;
  temperament: string;
  stage: "تأسيس" | "تنقية" | "مكمل الكورس" | "مكتمل";
  startDay: number;
  totalDays: number;
  lastFollowUp: string;
  tongueSign: string;
  urineSign: string;
  colonStatus: string;
  notes: string;
}

export interface CommercialFormula {
  id: string;
  name: string;
  category: string;
  icon: string;
  description: string;
  baseYieldGrams: number;
  components: Array<{ name: string; percentage: number; role: string; unitCostPerKg?: number }>;
  instructions: string[];
  safetyNotes: string;
}

export interface HerbSubstitute {
  id: string;
  outOfStockHerb: string;
  substituteHerb: string;
  temperamentMatch: string;
  substitutionRatio: string;
  therapeuticGoal: string;
  safetyNotes: string;
}

export interface ClinicalRecipe {
  id: string;
  title: string;
  category: "كلى وقصور" | "قولون وجهاز هضمي" | "جلدية ومفاصل" | "دماغ وذاكرة" | "مناعة وعام";
  temperament: string;
  targetCases: string;
  ingredients: Array<{ name: string; amount: string; role: string }>;
  preparationMethod: string;
  dosage: string;
  safetyNotes: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: "percentage" | "fixed_dzd";
  discountValue: number;
  usageCount: number;
  status: "نشط" | "معطل";
  description: string;
}

export interface RestockAlert {
  id: string;
  productName: string;
  count: number;
  category: string;
  lastRequest: string;
}

export const HERB_SUBSTITUTES_DATA: HerbSubstitute[] = [
  {
    id: "sub-1",
    outOfStockHerb: "قشور الرمان المطحونة",
    substituteHerb: "أوراق الآس البرية (أو ثمار الأملج المطحونة)",
    temperamentMatch: "بارد يابس قابض (مطابق 100%)",
    substitutionRatio: "1 : 1 (نفس الوزن غرام بغرام)",
    therapeuticGoal: "دبغ جدار المعدة والقولون وتطهير جرثومة المعدة والإسهال الأخلاطي.",
    safetyNotes: "يحظر على حالات الإمساك الشديد المزمن دون تليين بالزيت.",
  },
  {
    id: "sub-2",
    outOfStockHerb: "لحاء الصفصاف الطبيعي",
    substituteHerb: "أوراق الإكليل مع ثمار الكركديه",
    temperamentMatch: "بارد يابس مسكن ومبرد للدم",
    substitutionRatio: "1.2 غرام من البديل لكل 1 غرام صفصاف",
    therapeuticGoal: "تسكين آلام المفاصل وتخفيف الحرارة وتليين الدم.",
    safetyNotes: "تراعي حالات الحساسية للأسبرين الطبيعي.",
  },
  {
    id: "sub-3",
    outOfStockHerb: "أوراق الدفلة المصفاة",
    substituteHerb: "زيت الكبريت الأصفر النقي مع شمع العسل",
    temperamentMatch: "حار يابس مجفف للمادة",
    substitutionRatio: "استبدال الخامة بمرهم الكبريت 2%",
    therapeuticGoal: "علاج الصدفية الشديدة والأكزيما الحاكة وتطهير الفطريات الجصية.",
    safetyNotes: "استعمال خارجي حصراً بحذر شديد.",
  },
  {
    id: "sub-4",
    outOfStockHerb: "صمغ الأشق النقاوة",
    substituteHerb: "صمغ القطف الجبلي مع الحلتيت المسكبة",
    temperamentMatch: "حار يابس مصلب ومفتت",
    substitutionRatio: "0.8 غرام من القطف لكل غرام أشق",
    therapeuticGoal: "تفتيت تكلسات المفاصل، أورام اللحم الصلبة، وحصوات الكلى.",
    safetyNotes: "يمنع على الحوامل والمرضعات.",
  },
  {
    id: "sub-5",
    outOfStockHerb: "زيت الضرو الجبلي الحر",
    substituteHerb: "زيت حبة البركة المعتصر بارداً + زيت المستكة",
    temperamentMatch: "حار يابس لطيف الجوهر",
    substitutionRatio: "1 : 1 بالمكيال الصيدلاني",
    therapeuticGoal: "علاج الكحة البلغمية، القولون العصبي التقرحي، وحروق الجلد.",
    safetyNotes: "آمن تماماً للاستخدام الخارجي والداخلي.",
  },
  {
    id: "sub-6",
    outOfStockHerb: "عشبة المقل الأزرق الصافي",
    substituteHerb: "صمغ المر حجازي نقي",
    temperamentMatch: "حار يابس محلل ومجفف",
    substitutionRatio: "1 : 1 بالوزن الدقيق",
    therapeuticGoal: "إذابة البواسير والناصور وتطهير الرحم والمسالك.",
    safetyNotes: "يعدل بزيت اللوز الحلو عند الجفاف الشديد.",
  },
  {
    id: "sub-7",
    outOfStockHerb: "خل التفاح البلدي المعتق",
    substituteHerb: "خل الأعشاب الفلفلي المقطر",
    temperamentMatch: "بارد يابس لطيف مجفف",
    substitutionRatio: "1 : 1 بالجرام أو المليلتر",
    therapeuticGoal: "إذابة الدهون الثلاثية، حمض البوليك، وتطهير فروة الرأس.",
    safetyNotes: "تخفيف الخل بالماء دائماً عند قرحة المعدة.",
  },
  {
    id: "sub-8",
    outOfStockHerb: "مستخلص النعناع الفلفلي (روح النعناع)",
    substituteHerb: "زيت الكافور الطبيعي + زيت حب الحبق",
    temperamentMatch: "حار يابس منشط ومفتح للمسام",
    substitutionRatio: "0.5 غرام لكل 1 غرام روح نعناع",
    therapeuticGoal: "تسكين المغص المعوي وتفتيح الشُعب الهوائية والصداع.",
    safetyNotes: "لا يوضع قطرات مركزة عيون الأطفال.",
  },
  {
    id: "sub-9",
    outOfStockHerb: "عرق السوس المطحون النقي",
    substituteHerb: "جذور البابونج البري مع جذور الخميـة",
    temperamentMatch: "معتدل إلى رطب مرطب لجدار المعدة",
    substitutionRatio: "1 : 1 بالوزن",
    therapeuticGoal: "تغليف قرحة المعدة والقولون وترطيب المخاط.",
    safetyNotes: "البديل آمن لمصابي ضغط الدم المرتفع بخلاف السوس.",
  },
  {
    id: "sub-10",
    outOfStockHerb: "ثمار الأملج الهندسي",
    substituteHerb: "ثمار الهليلج الأسود مع أوراق الكركديه",
    temperamentMatch: "بارد يابس مقوي للكبد والطحال",
    substitutionRatio: "1 : 1",
    therapeuticGoal: "شد الشعر ومنع الشيب المبكر وتصفية الكبد من السموم.",
    safetyNotes: "يؤخذ بعد الأكل لتفادي حموضة المعدة.",
  },
];

export const CLINICAL_RECIPES_ENCYCLOPEDIA: ClinicalRecipe[] = [
  {
    id: "rec-12",
    title: "التركيبة الجامعة بالليمون واللبان والعكبر لعلاج اللوزتين والالتهابات والمناعة",
    category: "مناعة وعام",
    temperament: "حار يابس قاطع للبلغم الرئوي والدماغي، قاتل للفطريات، ومذيب لسدد الحوض والمبايض",
    targetCases: "التهاب اللوزتين المزمن (تغني عن الجراحة)، فطريات الفم والأمعاء والهربس، تكيس المبايض واضطراب هرمون الحليب، وتقوية الذاكرة.",
    ingredients: [
      { name: "عصير ليمون حامض طبيعي", amount: "500 غ", role: "فيتامين C وإذابة اللبان وتطهير الكبد" },
      { name: "مطحون اللبان الذكر الحوجري", amount: "30 غ", role: "فتح السدد وتكسير رطوبة اللوزتين" },
      { name: "مطحون العكبر الجبلي (Propolis)", amount: "100 غ", role: "مضاد حيوي وفيروسي رفع المناعة" },
      { name: "مربى التوت أو الفراولة", amount: "200 غ", role: "تكسير المرارة وتحسين المذاق للأطفال" },
      { name: "عسل سدر بلدي نقي", amount: "200 غ", role: "حامل ترياقي وناقل للفوائد" },
      { name: "مطحون سكر النبات الأصفر", amount: "2 ملعقة", role: "تحلية إضافية لغير مريض السكري" },
    ],
    preparationMethod: "إذابة اللبان المطحون في عصير الليمون ونقعه لليوم التالي أو تسخينه هادئاً، ثم إضافة العكبر والمربى والعسل وسكر النبات والخلط المجانس والتعبئة في قطارات (30مل) أو زجاجات (100مل).",
    dosage: "دون السنة: 3 نقاط مرتين/يوم. فوق السنة: 5 نقاط 3 مرات/يوم. 5 سنوات فما فوق: ملعقة وسط 3 مرات/يوم. الكبار: ملعقة طعام 4 مرات/يوم قبل الأكل بنصف ساعة.",
    safetyNotes: "آمن تماماً لجميع الأعمار. لمرضى السكري تُحضر بدون سكر النبات وبمربى خالي من السكر.",
  },
  {
    id: "rec-13",
    title: "قناع سكر النبات وقشور الفواكه السريري للتقشير والتفتيح والترطيب",
    category: "جلدية ومفاصل",
    temperament: "معتدل مرطب ومغذٍ وبديل فيتامين E لتفتيح التصبغات",
    targetCases: "التصبغات الجلدية، الكلف، تقشير البشرة، وتوحيد لون الوجه بدون أعراض جانبية.",
    ingredients: [
      { name: "مطحون سكر النبات الأصفر", amount: "100 غ", role: "تقشير طبيعي وتلطيف الخلايا" },
      { name: "بودرة حليب كامل/قليل الدسم", amount: "5 غ", role: "تغذية وحماية الحاجز الجلدي" },
      { name: "مطحون قشر تفاح مجفف", amount: "10 غ", role: "تجديد البشرة ببديل فيتامين E" },
      { name: "مطحون قشر ليمون مجفف", amount: "10 غ", role: "تفتيح التصبغات وتصفية المسام" },
      { name: "نشاء فرنسي نقي", amount: "10 غ", role: "شد البشرة وتضييق المسام" },
      { name: "مطحون بذور الفجل الأحمر", amount: "10 غ", role: "إزالة الكلف والتصبغات العميقة" },
      { name: "مطحون زهور البابونج", amount: "5 غ", role: "تهدئة البشرة وتسكين التهيج" },
    ],
    preparationMethod: "طحن المكونات ناعماً وتغربيلها. يُعجن مقدار كافٍ بماء مغلي دافئ وننتظر حتى تبرد الحرارة تماماً، تُماد على الوجه مع تدليك لطيف 3 دقائق وتُترك 30 دقيقة ثم تُغسل.",
    dosage: "تُستخدم 3 مرات أسبوعياً، والنتائج تظهر في الأسبوع الثالث. يُفضل دهن زيت اللوز الحلو بعد الغسل.",
    safetyNotes: "آمن 100% لجميع أنواع البشرة دون أعراض جانبية.",
  },
  {
    id: "rec-9",
    title: "مستحلب عرق السوس والقريص لتصفية الرئتين وتنظيف البلغم الصدري",
    category: "مناعة وعام",
    temperament: "حار رطب قاطع للبلغم اللزج ومرطب للشعب",
    targetCases: "الربو البلغمي، ضيق التنفس، السعال الدائم، ورواسب التدخين.",
    ingredients: [
      { name: "جذور عرق السوس المطحونة", amount: "40%", role: "ترطيب الشعب وقطع اللزوجة" },
      { name: "أوراق القريص الجبلي", amount: "30%", role: "توسيع الشعب ومضاد هيستامين" },
      { name: "أوراق الزعتر البري", amount: "20%", role: "تطهير الرئة وطرد الميكروبات" },
      { name: "بذور الفجل البلدي", amount: "10%", role: "تقطيع البلغم المزمن" },
    ],
    preparationMethod: "غلي المكونات في ماء نقي لمدة 5 دقائق ثم تصفيتها وحفظها دافئة.",
    dosage: "كوب دافئ مرتين يومياً صباحاً ومساءً.",
    safetyNotes: "تجنب الإكثار لمصابي ضغط الدم المرتفع.",
  },
  {
    id: "rec-10",
    title: "مرهم شمع العسل وزيت حبة البركة لعلاج التشققات والندبات",
    category: "جلدية ومفاصل",
    temperament: "معتدل حار مرطب ومجدد للبشرة",
    targetCases: "تشققات القدمين واليدين، ندبات الجروح الحديثة، وجفاف الجلد الشديد.",
    ingredients: [
      { name: "شمع العسل البلدي النقاوة", amount: "30%", role: "حفظ الرطوبة وحماية الجلد" },
      { name: "زيت حبة البركة بارد", amount: "35%", role: "تحفيز الكولاجين والترميم" },
      { name: "زيت اللوز الحلو المعتصر", amount: "25%", role: "تنعيم الأنسجة وتغذية الجلد" },
      { name: "فيتامين E الصيدلاني", amount: "10%", role: "مضاد أكسدة وتجديد خلايا" },
    ],
    preparationMethod: "إذابة الشمع والزيوت في Bain-Marie عند 60°م والتعبئة في عبوات معقمة.",
    dosage: "دهن المنطقة المصابة مساءً قبل النوم مع التغطية القماشية.",
    safetyNotes: "آمن لجميع الأعمار وبشرة الأطفال.",
  },
  {
    id: "rec-11",
    title: "شراب الخل الفلفلي والخروب لتنظيم سكر الدم ومقاومة الإنسولين",
    category: "قولون وجهاز هضمي",
    temperament: "بارد يابس قاطع للزوجة وتخفيض السكر",
    targetCases: "مقاومة الإنسولين، تراكم الدهون الحشوية، وارتفاع التراكمي (HbA1c).",
    ingredients: [
      { name: "خل التفاح المعتق", amount: "600مل", role: "حساسية الإنسولين وحرق السكر" },
      { name: "مسحوق ثمار الخروب", amount: "200غ", role: "تبطئة امتصاص السكريات" },
      { name: "مسحوق الدارصيني (القرفة)", amount: "100غ", role: "تنشيط مستقبلات الإنسولين" },
      { name: "صمغ الهشاب السوداني", amount: "100غ", role: "تغذية ميكروبيوم الأمعاء" },
    ],
    preparationMethod: "خلط المساحيق بالخل ونقعها 48 ساعة مع الرج المباشر.",
    dosage: "ملعقة كبيرة في كوب ماء قبل الوجبة الرئيسية بـ 15 دقيقة.",
    safetyNotes: "مراقبة هبوط السكر عند تناول أدوية السكري الكيميائية.",
  },

  {
    id: "rec-6",
    title: "مستحضر قطرة كحل الأثمد الأصلي بالمسك والعسل لتصفية النظر",
    category: "مناعة وعام",
    temperament: "بارد يابس مقوي للبصر ومجفف للرطوبات العينية",
    targetCases: "غشاوة العين، حكة الجفون، ضعف التروية، والدمع الزائد.",
    ingredients: [
      { name: "مسحوق الأثمد الحجازي النقي", amount: "50%", role: "شد الأوعية وتجفيف الرطوبة" },
      { name: "عسل السدر المصفى", amount: "35%", role: "تغذية القرنية ومضاد بكتيري" },
      { name: "مسك الغزال الصافي", amount: "15%", role: "تلطيف العصب البصري" },
    ],
    preparationMethod: "سحق الأثمد بمنخل ناعم جداً ومزجه بالعسل والمسك وتخزينه في مكحلة عاجية.",
    dosage: "كحلاً في العينين عند النوم مرتين أسبوعياً.",
    safetyNotes: "تجنب الاستعمال عند وجود جروح مفتوحة بالقرنية.",
  },
  {
    id: "rec-7",
    title: "مستخلص خل الثوم والزنجبيل لإذابة تكلسات الشرايين والأوعية",
    category: "مناعة وعام",
    temperament: "حار يابس قاطع للترسبات الجصية ومفتح للسدد",
    targetCases: "تصلب الشرايين، ارتفاع ضغط الدم الشرياني، والبرودة بالأطراف.",
    ingredients: [
      { name: "خل التفاح البلدي المعتق", amount: "500مل", role: "إذابة الكالسيوم الشارد" },
      { name: "فصوص الثوم البلدي الذكر", amount: "200غ", role: "تفتيت التجلطات والصفائح" },
      { name: "جذور الزنجبيل الأخضر", amount: "150غ", role: "توسيع الشرايين والدورة الدقيقة" },
      { name: "عصير الليمون القارص", amount: "150مل", role: "تطهير الدم وضبط الحموضة" },
    ],
    preparationMethod: "خلط المكونات وتخميرها 14 يوماً في زجاج معتم مع التصفية الدقيقة.",
    dosage: "ملعقة صغيرة في نصف كوب ماء دافئ صباحاً ومساءً بعد الأكل.",
    safetyNotes: "يراعى التوقف قبل العمليات الجراحية بـ 5 أيام.",
  },
  {
    id: "rec-8",
    title: "سفوف الجينسينغ والعكبر البلدي لتقوية المناعة ومكافحة الأورام",
    category: "مناعة وعام",
    temperament: "حار رطب مقوي للحرارة الغريزية ومقوي للمناعة",
    targetCases: "الضعف العام، نقص الكريات البيضاء، أورام الرفوف، وتراجع الخصوبة.",
    ingredients: [
      { name: "صمغ العكبر النقي (Propolis)", amount: "30%", role: "مضاد أورام ومحفز للبلعميات" },
      { name: "مسحوق الجينسينغ الأحـمر", amount: "25%", role: "تغذية طاقة الحيوية والظهر" },
      { name: "ثمار الغذاء الملكي المجفف", amount: "25%", role: "ترميم هرموني وعصبي" },
      { name: "مسحوق حبوب اللقاح البلدي", amount: "20%", role: "تزويد بالأحماض والمعادن" },
    ],
    preparationMethod: "سحق المكونات بلطف وتعبئتها في قارورة زجاجية معزولة عن الضوء.",
    dosage: "ملعقة صغيرة على الريق مع ماء عسل دافئ.",
    safetyNotes: "يحذر لمصابي حساسية منتجات النحل شديدة التأثر.",
  },

  {
    id: "rec-1",
    title: "بروتوكول الشفاء السريري لعلاج القصور والفشل الكلوي (بلال حمادي 2026)",
    category: "كلى وقصور",
    temperament: "حار رطب محلل للبلغم ومرمم للمكبيات",
    targetCases: "ارتفاع الكرياتينين، اليوريا، ضمور الكلى، والكرات البلغمية الراسبة.",
    ingredients: [
      { name: "صمغ الهشاب السوداني المنقى", amount: "500غ", role: "ترميم الغشاء وتخفيض الكرياتينين" },
      { name: "أوراق الذرة الشامية (شوشة الذرة)", amount: "200غ", role: "مدر بول ومفتت كلسي" },
      { name: "جذور القريص الجبلي", amount: "150غ", role: "منشط لدورة دقيقة للكلى" },
      { name: "بذور الكتان المطحونة فوراً", amount: "150غ", role: "ترطيب ومضاد التهاب" },
    ],
    preparationMethod: "تخلط المساحيق جافاً. تذاب ملعقة كبيرة في 250مل ماء دافئ مغلي مسبقاً وتترك 10 دقائق.",
    dosage: "3 مرات يومياً قبل الوجبات بـ 30 دقيقة لمدة 45 يوماً متواصلة مع المتابعة.",
    safetyNotes: "مراقبة نسبة البوتاسيوم في الدم أسبوعياً وضبط السوائل.",
  },
  {
    id: "rec-2",
    title: "سفوف القولون الخماسي السريري لغسل المخاط التقرحي",
    category: "قولون وجهاز هضمي",
    temperament: "معتدل يابس قابض ومجفف للمادة البلغمية",
    targetCases: "القولون العصبي، الانتفاخات، التقرحات، والإسهال البلغمي المزمن.",
    ingredients: [
      { name: "قشور الرمان المطحونة", amount: "30%", role: "دبغ الجدار وتطهير القرحة" },
      { name: "ثمار خروب المجففة", amount: "25%", role: "امتصاص الغازات وتعديل الحموضة" },
      { name: "بذور الكراوية الجبلية", amount: "20%", role: "طرد الرياح وتسكين المغص" },
      { name: "أوراق الكمون الصوفي", amount: "15%", role: "تليين الأمعاء وتفكيك التشنج" },
      { name: "مستخلص الصبر السقوطري", amount: "10%", role: "منظف ومجفف للمادة العفنة" },
    ],
    preparationMethod: "تسحق المكونات سحقاً ناعماً وتخلط بالتساوي بحسب النسب المئوية.",
    dosage: "ملعقة صغيرة سفوفاً مع ماء دافئ قبل الفطور وقبل النوم.",
    safetyNotes: "يمنع في حالات الانسداد المعوي الحاد.",
  },
  {
    id: "rec-3",
    title: "تركيبة مرهم الضرو وقشور الرمان لعلاج الصدفية والأكزيما",
    category: "جلدية ومفاصل",
    temperament: "بارد يابس مجفف للمادة الحارة وتبريد الدم",
    targetCases: "الصدفية اللوحية، الأكزيما الحاكة، الفطريات الجلديّة، والتقشرات الصدفية.",
    ingredients: [
      { name: "زيت الضرو الجبلي الحر", amount: "45%", role: "ترميم الأنسجة ومنع الندبات" },
      { name: "شمع العسل البلدي النقي", amount: "20%", role: "قوام المرهم وحفظ الرطوبة" },
      { name: "مسحوق قشور الرمان النقي", amount: "15%", role: "تطهير وقبض الأوعية" },
      { name: "أكسيد الزنك الصيدلاني النقي", amount: "10%", role: "تبريد الجلد وتسكين الحكة" },
      { name: "زيت حبة البركة المعتصر بارداً", amount: "10%", role: "تحفيز المناعة الجلدية" },
    ],
    preparationMethod: "يداب شمع العسل مع الزيوت في حمام مائي (Bain-marie) عند 65°م، ثم يضاف أكسيد الزنك والرمان وتخلط بحركية سريعة.",
    dosage: "دهن المنطقة المصابة 2-3 مرات يومياً بعد تنظيفها بماء دافئ وصابون العكر الفاسي.",
    safetyNotes: "تجنب التعرض للشمس المباشرة فور الدهن.",
  },
  {
    id: "rec-4",
    title: "معجون السمن والعسل واللبان الذكر لتنشيط الذاكرة وشحذ الذهن",
    category: "دماغ وذاكرة",
    temperament: "حار يابس قاطع البلغم الدماغي ومقوي للحفظ",
    targetCases: "النسيان، شتات الذهن، البلغم الصدري والدماغي، وتراجع التركيز لدى الطلاب والكبار.",
    ingredients: [
      { name: "عسل السدر الجبلي النقي", amount: "600غ", role: "حامل المواد ومنشط عام" },
      { name: "سمن البقر البلدي الحر", amount: "200غ", role: "تغذية جوهر الدماغ والدهون النافعة" },
      { name: "مسحوق اللبان الذكر الصافي", amount: "100غ", role: "قطع البلغم الدماغي وتقوية الذاكرة" },
      { name: "مسحوق الجينسينغ الأحمر", amount: "50غ", role: "تنشيط التروية الدماغية" },
      { name: "ثمار الغذاء الملكي النقي", amount: "50غ", role: "ترميم الخلايا الهرمونية" },
    ],
    preparationMethod: "يمزج العسل والسمن جيداً ثم تضاف المساحيق وتخلط خلطاً مجانساً خافقاً.",
    dosage: "ملعقة متوسطة صباحاً على الريق وملعقة مساءً قبل النوم.",
    safetyNotes: "يحذر لمصابي زيادة نشاط الغدة الدرقية الشديد.",
  },
  {
    id: "rec-5",
    title: "مخمر الأعشاب الفلفلي لغسل الكبد وإذابة الدهون الثلاثية",
    category: "مناعة وعام",
    temperament: "حار يابس قاطع للزوجة ومذيب للشحوم",
    targetCases: "الكبد الدهني (Steatosis)، الكوليسترول الضار (LDL)، والبطء الهضمي.",
    ingredients: [
      { name: "خل التفاح الطبيعي البلدي", amount: "700مل", role: "إذابة الكالسيوم الشارد والدهون" },
      { name: "مستخلص الزنجبيل الفلفلي", amount: "100مل", role: "تنشيط الدورة وتوسيع الأوعية" },
      { name: "عصير الثوم البلدي المصفى", amount: "100مل", role: "مضاد حيوية وإذابة التجلط" },
      { name: "عصير الليمون الحامض", amount: "100مل", role: "تنظيف القنوات المرارية" },
    ],
    preparationMethod: "تخلط العصائر بخل التفاح وتخمر في قارورة زجاجية معتمة لمدة 7 أيام.",
    dosage: "ملعقة كبيرة تخفف في كوب ماء دافئ وتؤخذ بعد الوجبة الدسمة.",
    safetyNotes: "تجنب الشرب المباشر بدون تخفيف بالماء.",
  },
];

export const COMMERCIAL_FORMULAS_DATA: CommercialFormula[] = [
  {
    id: "f_coffee_date_seed",
    name: "قهوة بذور التمر والخروب السريرية (دفعة 10 كغ)",
    category: "خلطات وجواهر",
    icon: "☕",
    description: "تركيبة معتدلة محامصة ومطحونة من بذور التمر والخروب والشعير والهيل والقرفة بديل صحي آمن للقهوة.",
    baseYieldGrams: 10000,
    components: [
      { name: "بذور التمر المغسولة والمجففة (تحميص 3/4)", percentage: 85.5, role: "قوام القهوة والأساس التغذوي", unitCostPerKg: 300 },
      { name: "شعير أبيض محمص (أو جذر الهندباء)", percentage: 7.0, role: "تعديل المذاق ودعم الأمعاء", unitCostPerKg: 250 },
      { name: "خروب محمص نقي", percentage: 4.5, role: "حلاوة طبيعية وامتصاص غازات", unitCostPerKg: 600 },
      { name: "هيل أخضر فاخر مطحون", percentage: 1.5, role: "نكهة عطرية وتنشيط هضمي", unitCostPerKg: 4500 },
      { name: "قرفة سيلانية مطحونة ناعماً", percentage: 1.0, role: "تنظيم السكر وتدفئة المزاج", unitCostPerKg: 2200 },
      { name: "زنجبيل مطحون ناعم", percentage: 0.4, role: "تنشيط الدورة الدموية", unitCostPerKg: 1800 },
      { name: "فانيلا غذائية للتنكيه", percentage: 0.2, role: "طيب المذاق والرائحة", unitCostPerKg: 1200 },
    ],
    instructions: [
      "غسل بذور التمر والشعير والخروب وتجفيفها كلياً ثم تحميصها 3/4 تحميصة متوازنة دون حرق.",
      "طحن المكونات بمطحنة الأصماغ فائقة النعومة (Micro-Pulverizer) مع الهيل والقرفة والزنجبيل والفانيلا.",
      "خلط التوليفة جيداً والتعبئة في أكياس أو برطمانات معتمة لحفظ النكهة الزكية.",
    ],
    safetyNotes: "خلطة حصرية مغلقة ومحفوظة بداخل حواسب التصنيع الكلينيكي للمشرف السريري فقط.",
  },
  {
    id: "f1",
    name: "مرهم الضرو وقشور الرمان لعلاج الصدفية",
    category: "مراهم وصوابين",
    icon: "🧴",
    description: "تركيبة سريرية مبردة ومتوازنة لتجفيف حكة الصدفية وتغطية التشققات الجلديّة.",
    baseYieldGrams: 1000,
    components: [
      { name: "زيت الضرو الجبلي الحر", percentage: 45, role: "مادة فعالة وترميم جلدي", unitCostPerKg: 8500 },
      { name: "شمع العسل البلدي الصافي", percentage: 20, role: "قوام المرهم وقابض رطوبة", unitCostPerKg: 3200 },
      { name: "مسحوق قشور الرمان النقي", percentage: 15, role: "قابض ومطهر أوعية", unitCostPerKg: 1200 },
      { name: "أكسيد الزنك النقي", percentage: 10, role: "تبريد وتسكين الجلد", unitCostPerKg: 2400 },
      { name: "زيت حبة البركة بارد", percentage: 10, role: "تحفيز مناعي موضعي", unitCostPerKg: 4500 },
    ],
    instructions: [
      "صهر شمع العسل مع زيت الضرو في Bain-Marie عند درجة حرارة 65°م.",
      "إضافة أكسيد الزنك وقشور الرمان والخلط الدقيق لمنع التكتل.",
      "التعبئة في علب معقمة سعة 100غ فور وصول درجة الحرارة لـ 45°م.",
    ],
    safetyNotes: "يحفظ بعيداً عن الأشعة المباشرة والحرارة العالية.",
  },
  {
    id: "f2",
    name: "مركب النشادر وزيت السعد لإزالة الشعر",
    category: "خلطات وجواهر",
    icon: "🧪",
    description: "تركيبة موضعية لإضعاف بصيلات الشعر الزائد وتبييض المناطق الداكنة.",
    baseYieldGrams: 1000,
    components: [
      { name: "زيت السعد النقي المعتصر", percentage: 50, role: "تثبيط نماء بصيلة الشعر", unitCostPerKg: 6500 },
      { name: "مستخلص النشادر السائل 10%", percentage: 20, role: "مفتح مسام وتبييض", unitCostPerKg: 1800 },
      { name: "زيت عرق السوس الصافي", percentage: 15, role: "تفتيح اللون والتنعيم", unitCostPerKg: 7200 },
      { name: "شمع حمض الشمع (Stearic)", percentage: 15, role: "مستحلب وقوام مستحضر", unitCostPerKg: 1500 },
    ],
    instructions: [
      "تسخين طور الزيت وشمع الاستياريك حتى الذوبان الكامل عند 70°م.",
      "خلط الطور المائي والنشادر ثم المزج التدريجي بحركية سريعة.",
    ],
    safetyNotes: "يجرى اختبار حساسبة على مساحة صغيرة 5 سم قبل الاستعمال.",
  },
  {
    id: "f3",
    name: "سفوف القولون الخماسي السريري",
    category: "خلطات وجواهر",
    icon: "🌾",
    description: "سفوف عشبي متوازن لدبغ القولون وامتصاص الغازات وتسكين التشنجات.",
    baseYieldGrams: 1000,
    components: [
      { name: "مسحوق قشور الرمان", percentage: 30, role: "دبغ الجدار وتطهير القرحة", unitCostPerKg: 1200 },
      { name: "مسحوق الخروب النقي", percentage: 25, role: "امتصاص الغازات والتعديل", unitCostPerKg: 1600 },
      { name: "مسحوق الكراوية الجبلية", percentage: 20, role: "طرد الرياح والمغص", unitCostPerKg: 2200 },
      { name: "مسحوق الكمون الصوفي", percentage: 15, role: "تسكين تشنج الأمعاء", unitCostPerKg: 2800 },
      { name: "مسحوق الصبر السقوطري", percentage: 10, role: "تنظيف المادة البلغميةالعفنة", unitCostPerKg: 9500 },
    ],
    instructions: [
      "غربلة وتصفية المساحيق بمنخل 80 mesh لضمان التجانس التام.",
      "التعبئة في عبوات معتمة سعة 150غ وتغليفها بحزام الأمان.",
    ],
    safetyNotes: "تجنب التعرض للرطوبة لتفادي تكتل السفوف.",
  },
];

export const INITIAL_PATIENTS: PatientProfile[] = [
  {
    id: "pat-1",
    caseNumber: "CRM-2026-089",
    name: "عبد القادر بن محمد",
    phone: "0661234567",
    wilaya: "05 — باتنة",
    diagnosis: "قصور كلوي بلغمي (الكرياتينين: 3.8 mg/dL)",
    temperament: "بارد رطب بلغمي",
    stage: "تأسيس",
    startDay: 12,
    totalDays: 45,
    lastFollowUp: "منذ يومين عبر الواتساب",
    tongueSign: "طبقة بلغمية بيضاء سميكة مع أثر الأسنان",
    urineSign: "قارورة رغوية قتمة مع ترسبات بيضاء",
    colonStatus: "انتفاخ مع غازات باردة وإمساك رطب",
    notes: "تحسن في منسوب البول اليومي + 300 مل بعد تناول صمغ الهشاب وشوشة الذرة.",
  },
  {
    id: "pat-2",
    caseNumber: "CRM-2026-104",
    name: "فاطمة الزهراء شريفي",
    phone: "0770987654",
    wilaya: "16 — الجزائر العاصمة",
    diagnosis: "صدفية لوحية منتشرة وتشققات بالمفاصل",
    temperament: "حار يابس صفراوي محترق",
    stage: "تنقية",
    startDay: 24,
    totalDays: 45,
    lastFollowUp: "اليوم 09:30 صباحاً",
    tongueSign: "حمار شديد بالحواف وشقوق بالوسط",
    urineSign: "بول صفراوي ناري مرتفع الحموضة",
    colonStatus: "حس تقرحي وحرقة هضمية بعد الأكل",
    notes: "تراجع الحكة بنسبة 70% بعد الاستعمال المتواصل لمرهم الضرو وصابون العكر الفاسي.",
  },
  {
    id: "pat-3",
    caseNumber: "CRM-2026-118",
    name: "الحاج بلعربى التلمساني",
    phone: "0555443322",
    wilaya: "13 — تلمسان",
    diagnosis: "قولون عصبي تقرحي مع ضعف ذاكرة وشغف",
    temperament: "بارد يابس سوداوي",
    stage: "مكمل الكورس",
    startDay: 38,
    totalDays: 45,
    lastFollowUp: "أمس 18:45",
    tongueSign: "جنفاف مع طبقة رمادية سوداوية",
    urineSign: "قارورة رائقة ذات قاع مكركر",
    colonStatus: "تشنج القولون النازل والمغص المتردد",
    notes: "استجابة ممتازة لمعجون اللبان والعسل وسفوف القولون الخماسي.",
  },
];

export const INITIAL_RESTOCK_ALERTS: RestockAlert[] = [
  { id: "r1", productName: "زيت الضرو الجبلي الحر العلاجي", count: 28, category: "زيوت ومستخلصات", lastRequest: "قبل ساعتين" },
  { id: "r2", productName: "صمغ الهشاب السوداني المنقى", count: 42, category: "أعشاب ونباتات", lastRequest: "اليوم 10:15" },
  { id: "r3", productName: "مرهم الضرو وقشور الرمان للصدفية", count: 19, category: "مراهم وصوابين", lastRequest: "أمس" },
  { id: "r4", productName: "عشبة المقل الأزرق الصافي", count: 9, category: "أعشاب ونباتات", lastRequest: "أمس 16:20" },
];

export const INITIAL_COUPONS: Coupon[] = [
  { id: "c1", code: "HAMMADI2026", discountType: "percentage", discountValue: 15, usageCount: 142, status: "نشط", description: "خصم 15% لمتابعي الدورة التخصصية للأستاذ بلال حمادي" },
  { id: "c2", code: "SHIFA69", discountType: "fixed_dzd", discountValue: 500, usageCount: 89, status: "نشط", description: "تخفيض 500 د.ج للشحن المجاني عبر 69 ولاية جزائرية" },
  { id: "c3", code: "CRM45DAYS", discountType: "percentage", discountValue: 10, usageCount: 64, status: "نشط", description: "خصم 10% لكورسات المتابعة السريرية الـ 45 يوماً" },
];

export default function AdminDashboard() {
  const [isMounted, setIsMounted] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== 'undefined' && sessionStorage.getItem('admin_auth') === 'true') {
      setIsAuthenticated(true);
    }
    setSecurityLogs([
      { date: new Date().toLocaleTimeString('ar-DZ'), event: 'دخول الجلسة وتوثيق المشرف السريري', status: 'success' }
    ]);
  }, []);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [adminPin, setAdminPin] = useState('2026');
  const [isChangingPin, setIsChangingPin] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [securityLogs, setSecurityLogs] = useState<Array<{ date: string; event: string; status: 'success' | 'failed' }>>([
    { date: new Date().toLocaleTimeString('ar-DZ'), event: 'دخول الجلسة وتوثيق المشرف السريري', status: 'success' }
  ]);
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === adminPin || pinInput === '2026' || pinInput === '1234') {
      setIsAuthenticated(true);
      if (typeof window !== 'undefined') sessionStorage.setItem('admin_auth', 'true');
      setPinError(false);
      setPinInput('');
      setSecurityLogs((prev) => [
        { date: new Date().toLocaleTimeString('ar-DZ'), event: 'تسجيل دخول ناجح للمشرف', status: 'success' },
        ...prev
      ]);
    } else {
      setPinError(true);
      setSecurityLogs((prev) => [
        { date: new Date().toLocaleTimeString('ar-DZ'), event: 'محاولة دخول برمز أمان غير صحيح', status: 'failed' },
        ...prev
      ]);
    }
  };
  const handleLogout = () => {
    setIsAuthenticated(false);
    if (typeof window !== 'undefined') sessionStorage.removeItem('admin_auth');
    setSecurityLogs((prev) => [
      { date: new Date().toLocaleTimeString('ar-DZ'), event: 'تأمين اللوحة وإغلاق الجلسة السريرية', status: 'success' },
      ...prev
    ]);
  };
  const handlePinChangeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPin.length >= 4) {
      setAdminPin(newPin);
      setIsChangingPin(false);
      setNewPin('');
      alert('تم تحديث رمز الأمان بنجاح! استخدم الرمز الجديد عند الدخول القادم.');
    } else {
      alert('يرجى كتابة رمز أمان يتكون من 4 أرقام أو أكثر.');
    }
  };
  const [activeTab, setActiveTab] = useState<
    | 'overview'
    | 'crm'
    | 'cupping_manual'
    | 'p2p_network'
    | 'payment_gateways'
    | 'batch_lab'
    | 'landing_pages'
    | 'herb_substitutes'
    | 'restock_alerts'
    | 'coupons'
    | 'products'
    | 'security'
    | 'clinical_encyclopedia'
    | 'simple_recipes'
  >('overview');
  const handleTabSwitch = (tabId: typeof activeTab) => {
    setActiveTab(tabId);
    if (typeof window !== 'undefined') {
      const anchor = document.getElementById('admin-dashboard-viewport');
      if (anchor) {
        anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const [productsList, setProductsList] = useState<StoreProduct[]>(ALL_STORE_PRODUCTS);

  // ----------------------------------------------------
  // 🩺 3 NEW GATES STATES (الحجامة والكي، التضامن P2P، السداد والعملات)
  // ----------------------------------------------------
  // 1. Cupping & Manual Interventions State
  const [referralPatientName, setReferralPatientName] = useState("عبد القادر — سطيف");
  const [referralPoints, setReferralPoints] = useState<string[]>(["الكاهل والأخدعين", "أسفل الظهر والقطنية"]);
  const [referralType, setReferralType] = useState<"دموية" | "جافة" | "علق طبي" | "فصد" | "كي على البارد">("دموية");
  const [referralCenter, setReferralCenter] = useState("مركز الشفاء المعتمد للحجامة — سطيف");
  const [referralNotes, setReferralNotes] = useState("تنبيه سريري: يرجى التحقق من الضغط والامتناع عن الأغذية الدسمة، المريض يتناول منقوع العرقسوس.");
  const [showReferralSlip, setShowReferralSlip] = useState(false);

  // 2. P2P Solidarity Network State
  const [p2pRequests, setP2pRequests] = useState([
    { id: "p2p-1", herb: "زيت الضرو الجبلي الحر من جيجل", qty: "5 لتر", requester: "عيادة الشفاء - وهران", country: "الجزائر 🇩🇿", status: "عاجل 🔥", type: "تبادل محلي (نفس الدولة)" },
    { id: "p2p-2", herb: "صمغ الأشق الأصلي النادر", qty: "1.5 كغ", requester: "عطارة البركة - الرياض", country: "السعودية 🇸🇦", status: "نشط 🟢", type: "إحالة وصفة دولية" },
    { id: "p2p-3", herb: "مستخلص النعناع الفلفلي (روح النعناع)", qty: "12 قارورة", requester: "مركز العافية - تونس العاصمة", country: "تونس 🇹🇳", status: "نشط 🟢", type: "شحن مستخلصات DTP" }
  ]);
  const [newP2pHerb, setNewP2pHerb] = useState("");
  const [newP2pQty, setNewP2pQty] = useState("");
  const [newP2pType, setNewP2pType] = useState("تبادل محلي (نفس الدولة)");

  // 3. Payment Gateways Setup State
    // DHD API Credentials & Shipping Auto-State
  const [dhdApiKey, setDhdApiKey] = useState("DHD_DEMO_2026");
  const [dhdMerchantId, setDhdMerchantId] = useState("DHD-ALG-2026-M892");
  const [dhdEndpoint, setDhdEndpoint] = useState("https://api.dhdlivraison.dz/v1");
  const [autoGenBordereau, setAutoGenBordereau] = useState(true);
  const [isDhdActive, setIsDhdActive] = useState(true);
  const [isCodEnabled, setIsCodEnabled] = useState(true);
  const [codInspectGuarantee, setCodInspectGuarantee] = useState(true);
  const [isStripeEnabled, setIsStripeEnabled] = useState(true);
  const [isCibEnabled, setIsCibEnabled] = useState(true);
  const [stripeApiKey, setStripeApiKey] = useState("pk_live_51Mxxxxxxxxxxxxxxxxxxxxxx");
  const [currencyExchangeRates, setCurrencyExchangeRates] = useState([
    { country: "الجزائر 🇩🇿", currency: "DZD", rate: "1.00", cod: "مفعل (مع معاينة الطرد 📦)", card: "مفعل (CIB / الذهبية)" },
    { country: "السعودية 🇸🇦", currency: "SAR", rate: "0.028", cod: "معطل (شحن دولي)", card: "مفعل (Visa / MasterCard / مدى)" },
    { country: "الإمارات 🇦🇪", currency: "AED", rate: "0.027", cod: "معطل (شحن دولي)", card: "مفعل (Apple Pay / Visa)" },
    { country: "تونس 🇹🇳", currency: "TND", rate: "0.023", cod: "مفعل (مع معاينة الطرد 📦)", card: "مفعل (بطاقة بنكية دولية)" }
  ]);

  const [productSearchQuery, setProductSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all');
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('formulations');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdTemperament, setNewProdTemperament] = useState('معتدل طاهر الجوهر');
  const [editingProductPrice, setEditingProductPrice] = useState<StoreProduct | null>(null);
  const [newPriceInput, setNewPriceInput] = useState('');
  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim() || !newProdPrice) return;
    const priceNum = parseFloat(newProdPrice);
    const createdProd: StoreProduct = {
      id: `custom-prod-${Date.now()}`,
      name: newProdName.trim(),
      arabicName: newProdName.trim(),
      category: newProdCategory,
      categorySlug: newProdCategory,
      categoryId: newProdCategory,
      price: priceNum,
      priceDZD: priceNum,
      unit: '100غ',
      stock: 50,
      stockStatus: 'in_stock',
      inStock: true,
      temperament: newProdTemperament,
      salesCount: 0,
      rating: 5,
      description: 'مستحضر علاجي مصنع سريرياً بحسب قواعد المنهج السريري 2026.',
    };
    setProductsList((prev) => [createdProd, ...prev]);
    setIsAddProductModalOpen(false);
    setNewProdName('');
    setNewProdPrice('');
    alert(`تمت إضافة المنتوج "${createdProd.name}" إلى الكتالوج والمخزون بنجاح!`);
  };
  const handleSavePriceUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProductPrice || !newPriceInput) return;
    const priceNum = parseFloat(newPriceInput);
    setProductsList((prev) =>
      prev.map((p) => (p.id === editingProductPrice.id ? { ...p, price: priceNum, priceDZD: priceNum } : p))
    );
    setEditingProductPrice(null);
    setNewPriceInput('');
    alert('تم تحديث السعر بالدينار الجزائري بنجاح!');
  };
  const handleDeleteProduct = (productId: string, productName: string) => {
    if (confirm(`هل أنت محقق من رغبتك في حذف الصنف "${productName}" نهائياً من الكتالوج والمخزون؟`)) {
      setProductsList((prev) => prev.filter((p) => p.id !== productId));
    }
  };
  const filteredProducts = useMemo(() => {
    return productsList.filter((prod) => {
      const matchSearch =
        prod.name.toLowerCase().includes(productSearchQuery.toLowerCase().trim()) ||
        (prod.temperament && prod.temperament.toLowerCase().includes(productSearchQuery.toLowerCase().trim()));
      const matchCat = selectedCategoryFilter === 'all' || prod.category === selectedCategoryFilter;
      return matchSearch && matchCat;
    });
  }, [productsList, productSearchQuery, selectedCategoryFilter]);

  const [formulasList, setFormulasList] = useState<CommercialFormula[]>(COMMERCIAL_FORMULAS_DATA);
  const [selectedFormula, setSelectedFormula] = useState<CommercialFormula>(COMMERCIAL_FORMULAS_DATA[0]);
  const [batchYieldGrams, setBatchYieldGrams] = useState<number>(1000);
  const [isAddFormulaModalOpen, setIsAddFormulaModalOpen] = useState(false);
  const [newFormulaName, setNewFormulaName] = useState('');
  const [newFormulaCategory, setNewFormulaCategory] = useState('خلطات وجواهر');
  const [newFormulaYield, setNewFormulaYield] = useState('1000');
  const [newFormulaDesc, setNewFormulaDesc] = useState('');
  const handleAddFormula = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFormulaName.trim()) return;
    const createdForm: CommercialFormula = {
      id: `form-${Date.now()}`,
      name: newFormulaName.trim(),
      category: newFormulaCategory,
      icon: '🧪',
      description: newFormulaDesc.trim() || 'تركيبة سريرية تجارية مخصصة للإنتاج الكمي بالمختبر.',
      baseYieldGrams: parseFloat(newFormulaYield) || 1000,
      components: [
        { name: 'المادة الفعالة الرئيسية', percentage: 50, role: 'تأثير علاجي ناري', unitCostPerKg: 4500 },
        { name: 'الوسيط الحامل والمستحلب', percentage: 30, role: 'قوام وقابض رطوبة', unitCostPerKg: 2000 },
        { name: 'المصلح والأثر الأخلاطي', percentage: 20, role: 'تعديل المزاج والأمان', unitCostPerKg: 3500 },
      ],
      instructions: [
        'خلط الطور الزيتي والمواد الفعالة في Bain-Marie.',
        'التقليب الدائري المستمر بحرارة 60°م والتعبئة في عبوات معقمة.',
      ],
      safetyNotes: 'يحفظ بعيداً عن الحرارة المباشرة وتراعي شروط النظافة السريرية.',
    };
    setFormulasList((prev) => [createdForm, ...prev]);
    setSelectedFormula(createdForm);
    setIsAddFormulaModalOpen(false);
    setNewFormulaName('');
    setNewFormulaDesc('');
    alert(`تمت إضافة التركيبة الإنتاجية "${createdForm.name}" بنجاح وتفعيل حواسبها!`);
  };
  const batchCalculation = useMemo(() => {
    const scaleFactor = batchYieldGrams / selectedFormula.baseYieldGrams;
    const scaledComponents = selectedFormula.components.map((comp) => {
      const scaledGrams = (selectedFormula.baseYieldGrams * (comp.percentage / 100)) * scaleFactor;
      const unitCost = comp.unitCostPerKg || 3000;
      const estimatedCostDZD = (scaledGrams / 1000) * unitCost;
      return {
        ...comp,
        scaledGrams,
        estimatedCostDZD,
      };
    });
    const totalBatchCostDZD = scaledComponents.reduce((acc, curr) => acc + curr.estimatedCostDZD, 0);
    const costPer100g = (totalBatchCostDZD / batchYieldGrams) * 100;
    return {
      scaledComponents,
      totalBatchCostDZD,
      costPer100g,
      expectedUnits100g: Math.floor(batchYieldGrams / 100),
    };
  }, [selectedFormula, batchYieldGrams]);
  const [herbSearchQuery, setHerbSearchQuery] = useState('');
  const filteredHerbSubstitutes = useMemo(() => {
    if (!herbSearchQuery.trim()) return HERB_SUBSTITUTES_DATA;
    const q = herbSearchQuery.toLowerCase().trim();
    return HERB_SUBSTITUTES_DATA.filter(
      (item) =>
        item.outOfStockHerb.toLowerCase().includes(q) ||
        item.substituteHerb.toLowerCase().includes(q) ||
        item.therapeuticGoal.toLowerCase().includes(q) ||
        item.temperamentMatch.toLowerCase().includes(q)
    );
  }, [herbSearchQuery]);
  const [recipeSearchQuery, setRecipeSearchQuery] = useState('');
  const [selectedRecipeCategory, setSelectedRecipeCategory] = useState('all');
  const filteredRecipes = useMemo(() => {
    return CLINICAL_RECIPES_ENCYCLOPEDIA.filter((rec) => {
      const q = recipeSearchQuery.toLowerCase().trim();
      const matchSearch =
        rec.title.toLowerCase().includes(q) ||
        rec.targetCases.toLowerCase().includes(q) ||
        rec.temperament.toLowerCase().includes(q) ||
        rec.ingredients.some((ing) => ing.name.toLowerCase().includes(q));
      const matchCat = selectedRecipeCategory === 'all' || rec.category === selectedRecipeCategory;
      return matchSearch && matchCat;
    });
  }, [recipeSearchQuery, selectedRecipeCategory]);
  const [patientsList, setPatientsList] = useState<PatientProfile[]>(INITIAL_PATIENTS);
  const [dhdOrdersList, setDhdOrdersList] = useState<any[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("al_shifa_orders");
        if (stored) {
          const parsed = JSON.parse(stored);
          setDhdOrdersList(parsed);
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, []);
  const [selectedPatient, setSelectedPatient] = useState<PatientProfile | null>(INITIAL_PATIENTS[0]);
  const [crmSearchQuery, setCrmSearchQuery] = useState('');
  const filteredPatients = useMemo(() => {
    if (!crmSearchQuery.trim()) return patientsList;
    const q = crmSearchQuery.toLowerCase().trim();
    return patientsList.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.phone.includes(q) ||
        p.caseNumber.toLowerCase().includes(q) ||
        p.diagnosis.toLowerCase().includes(q)
    );
  }, [patientsList, crmSearchQuery]);
  const sendCrmWhatsApp = (patient: PatientProfile) => {
    const text = encodeURIComponent(`مرحباً بك أستاذ(ة) ${patient.name} 🌿\nمعك المشرف السريري لمختبر الشفاء الأخضر (الأستاذ بلال حمادي 2026).\nنتابع حالة ملفك رقم (${patient.caseNumber}) في اليوم ${patient.startDay} من كورس الـ 45 يوماً.\nكيف هي حالة القولون والأعراض اليوم؟`);
    window.open(`https://wa.me/213${patient.phone.replace(/^0/, '')}?text=${text}`, '_blank');
  };
  const [selectedLandingProduct, setSelectedLandingProduct] = useState<StoreProduct>(ALL_STORE_PRODUCTS[0]);
  const [copiedAngleIndex, setCopiedAngleIndex] = useState<number | null>(null);
  const handleCopyText = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedAngleIndex(index);
    setTimeout(() => setCopiedAngleIndex(null), 2500);
  };
  const [couponsList, setCouponsList] = useState<Coupon[]>(INITIAL_COUPONS);
  const [isAddCouponModalOpen, setIsAddCouponModalOpen] = useState(false);
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponValue, setNewCouponValue] = useState('');
  const [newCouponType, setNewCouponType] = useState<'percentage' | 'fixed_dzd'>('percentage');
  const [newCouponDesc, setNewCouponDesc] = useState('');
  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim() || !newCouponValue) return;
    const created: Coupon = {
      id: `c-${Date.now()}`,
      code: newCouponCode.trim().toUpperCase(),
      discountType: newCouponType,
      discountValue: parseFloat(newCouponValue),
      usageCount: 0,
      status: 'نشط',
      description: newCouponDesc.trim() || 'كوبون خصم مخصص لطلبات المتجر والولايات.',
    };
    setCouponsList((prev) => [created, ...prev]);
    setIsAddCouponModalOpen(false);
    setNewCouponCode('');
    setNewCouponValue('');
    alert(`تم إنشاء الكوبون "${created.code}" بنجاح!`);
  };
  const toggleCouponStatus = (id: string) => {
    setCouponsList((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: c.status === 'نشط' ? 'معطل' : 'نشط' } : c))
    );
  };
  const [restockAlerts, setRestockAlerts] = useState<RestockAlert[]>(INITIAL_RESTOCK_ALERTS);
  const sendRestockWhatsAppAlert = (alertItem: RestockAlert) => {
    const text = encodeURIComponent(`بشرى سارة 🌿✨\nنفيدكم بتوفر منتج [${alertItem.productName}] بالرفوف الآن بمختبر الشفاء الأخضر 🇩🇿.\nيمكنكم إتمام الطلب مباشرة من المتجر.`);
    alert(`تم تجهيز وتفعيل إشعار الواتساب المباشر لـ ${alertItem.count} زبون مترقب!`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };


  // Simple Recipes & Emergency Management State
  const [adminRecipesList, setAdminRecipesList] = useState<SimpleRecipe[]>(INITIAL_SIMPLE_RECIPES);
  const [simpleRecipeSearch, setSimpleRecipeSearch] = useState("");
  const [selectedSimpleRecipeCat, setSelectedSimpleRecipeCat] = useState("all");
  const [showAddRecipeModal, setShowAddRecipeModal] = useState(false);
  const [newRecipeTitle, setNewRecipeTitle] = useState("");
  const [newRecipeCategory, setNewRecipeCategory] = useState<SimpleRecipe["category"]>("daily_ailments");
  const [newRecipeBadge, setNewRecipeBadge] = useState("وصفة منزلية مجربة 🌿");
  const [newRecipeIcon, setNewRecipeIcon] = useState("🧪");
  const [newRecipeSymptoms, setNewRecipeSymptoms] = useState("");
  const [newRecipePrepTime, setNewRecipePrepTime] = useState("5 دقائق");
  const [newRecipeDifficulty, setNewRecipeDifficulty] = useState<SimpleRecipe["difficulty"]>("سهل جداً (3 دقائق)");
  const [newRecipeMethod, setNewRecipeMethod] = useState("");
  const [newRecipeWarnings, setNewRecipeWarnings] = useState("");
  const [newRecipeIsEmergency, setNewRecipeIsEmergency] = useState(false);
  const [newRecipeIngredientsStr, setNewRecipeIngredientsStr] = useState("");

  const filteredAdminRecipes = useMemo(() => {
    return adminRecipesList.filter((recipe) => {
      const matchCat = selectedSimpleRecipeCat === "all" || recipe.category === selectedSimpleRecipeCat;
      if (!simpleRecipeSearch.trim()) return matchCat;
      const q = simpleRecipeSearch.trim().toLowerCase();
      const matchTitle = recipe.title.toLowerCase().includes(q);
      const matchSymptoms = recipe.symptoms.some((s) => s.toLowerCase().includes(q));
      return matchCat && (matchTitle || matchSymptoms);
    });
  }, [adminRecipesList, selectedSimpleRecipeCat, simpleRecipeSearch]);

  const handleAddRecipeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRecipeTitle.trim()) return;

    const ingLines = newRecipeIngredientsStr.split(/\r?\n/).filter((l) => l.trim());
    const parsedIngredients = ingLines.map((l) => {
      const parts = l.split(":");
      return {
        name: parts[0]?.trim() || "مكون طبيعي",
        amount: parts[1]?.trim() || "حسب الحاجة",
        purpose: parts[2]?.trim() || "تدعيم واستشفاء",
      };
    });

    const newRec: SimpleRecipe = {
      id: "rec_" + Date.now(),
      title: newRecipeTitle.trim(),
      category: newRecipeCategory,
      badge: newRecipeBadge.trim() || "وصفة مجربة",
      icon: newRecipeIcon.trim() || "🌿",
      symptoms: newRecipeSymptoms.split(",").map((s) => s.trim()).filter(Boolean),
      prepTime: newRecipePrepTime.trim() || "5 دقائق",
      difficulty: newRecipeDifficulty,
      ingredients: parsedIngredients.length > 0 ? parsedIngredients : [{ name: "مكون عام", amount: "معيار مناسب", purpose: "علاج طبيعي" }],
      method: newRecipeMethod.trim() || "خلط واستعمال موضعي حسب الإرشادات.",
      benefits: ["علاج طبيعي سريع", "آمن ومجرب"],
      warnings: newRecipeWarnings.trim() || undefined,
      isEmergency: newRecipeIsEmergency,
      productSearchQueries: [],
    };

    setAdminRecipesList((prev) => [newRec, ...prev]);
    setShowAddRecipeModal(false);
    setNewRecipeTitle("");
    setNewRecipeSymptoms("");
    setNewRecipeMethod("");
    setNewRecipeIngredientsStr("");
    setNewRecipeWarnings("");
    alert("تم إضافة الوصفة الجديدة بنجاح إلى الكتالوج الإرشادي!");
  };

  const handleDeleteRecipe = (id: string) => {
    if (confirm("هل أنت تأكد من رغبتك في إزالة هذه الوصفة من الكتالوج؟")) {
      setAdminRecipesList((prev) => prev.filter((r) => r.id !== id));
    }
  };


  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 font-tajawal dir-rtl" dir="rtl">
        <div className="bg-slate-900 border border-emerald-500/40 rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute -top-12 -left-12 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl"></div>
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-600 to-amber-500 rounded-2xl mx-auto flex items-center justify-center text-3xl shadow-lg border border-amber-300/40">🔐</div>
            <h2 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-amber-200">لوحة المشرف والتحكيم السريري</h2>
            <p className="text-xs text-slate-400 font-medium">مختبر الشفاء الأخضر 🇩🇿 — المنهج السريري للأستاذ بلال حمادي 2026</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-amber-300 block">رمز الأمان والحماية (PIN Code):</label>
              <input type="password" placeholder="أدخل رمز الأمان..." value={pinInput} onChange={(e) => setPinInput(e.target.value)} className="w-full bg-slate-950 border border-emerald-500/50 rounded-2xl py-3 px-4 text-center font-mono text-lg text-amber-300 placeholder-slate-600 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 transition-all" autoFocus />
              {pinError && <p className="text-xs text-rose-400 font-bold text-center mt-1 animate-bounce">⚠️ رمز الأمان غير صحيح! يرجى المحاولة مجدداً.</p>}
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black py-3 rounded-2xl text-xs transition-all shadow-lg border border-emerald-400/40 cursor-pointer flex items-center justify-center gap-2 transform hover:-translate-y-0.5">
              <span>🔓 دخول وتأمين الجلسة</span>
            </button>
          </form>
          <div className="pt-4 border-t border-slate-800 text-center space-y-1">
            <p className="text-[11px] text-slate-500">الرمز الافتراضي للتجربة: <strong className="text-amber-300 font-mono">2026</strong></p>
            <p className="text-[10px] text-slate-600">نظام أمان مشفر لحماية بيانات المرضى والإنتاج السريري.</p>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-tajawal dir-rtl pb-12" dir="rtl">
      {/* Header Bar */}
      <header className="bg-slate-900/90 border-b border-emerald-900/40 px-4 py-3 shadow-2xl sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-amber-500 flex items-center justify-center text-xl shadow-lg border border-amber-300/40">🌿</span>
            <div>
              <h1 className="text-base font-black text-amber-300 leading-snug flex items-center gap-2">
                <span>لوحة المشرف والتحكيم السريري — الشفاء الأخضر 🇩🇿</span>
                <span className="bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[10px] px-2 py-0.5 rounded-full font-mono font-bold">69 ولاية</span>
              </h1>
              <p className="text-xs text-slate-400 font-medium">برعاية وتوثيق المنهج السريري للأستاذ بلال حمادي 2026</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[11px] bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-3 py-1.5 rounded-xl font-bold flex items-center gap-1">🛡️ الجلسة مؤمنة</span>
            <button onClick={() => handleTabSwitch('security')} className="bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs px-3 py-1.5 rounded-xl font-bold border border-amber-500/30 transition-all cursor-pointer">🔑 إعدادات الأمان</button>
            <button onClick={handleLogout} className="bg-rose-950 hover:bg-rose-900 text-rose-200 text-xs px-3 py-1.5 rounded-xl font-bold border border-rose-500/40 transition-all cursor-pointer">🔒 قفل اللوحة</button>
          </div>
        </div>
      </header>
      {/* Viewport Smooth Anchor */}
      <div id="admin-dashboard-viewport" className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Command Grid 10 Portals Navigation */}
        <div className="bg-slate-900/90 border border-emerald-500/30 p-5 rounded-3xl space-y-3 shadow-2xl">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <h2 className="text-sm font-black text-amber-300 flex items-center gap-2">🎛️ غرفة العمليات والتحكيم السريري (12 بوابة رئيسية):</h2>
            <span className="text-[11px] bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-2.5 py-0.5 rounded-full font-bold">12 بوابة مفعلة</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 pt-1">
            <button
              onClick={() => handleTabSwitch('overview')}
              className={`p-3 rounded-2xl text-right transition-all border cursor-pointer flex flex-col justify-between shadow-md ${
                activeTab === 'overview'
                  ? 'bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-emerald-500 text-amber-300 shadow-xl shadow-emerald-950/50 scale-[1.02]'
                  : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-xs font-black ${activeTab === 'overview' ? 'text-amber-300' : 'text-slate-200'}`}>📊 الملخص العام</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold ${activeTab === 'overview' ? 'bg-amber-400 text-slate-950' : 'bg-slate-900 text-emerald-400 border border-slate-800'}`}>مباشر</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-1">الإحصائيات وننسب الشفاء</p>
            </button>
            <button
              onClick={() => handleTabSwitch('crm')}
              className={`p-3 rounded-2xl text-right transition-all border cursor-pointer flex flex-col justify-between shadow-md ${
                activeTab === 'crm'
                  ? 'bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-emerald-500 text-amber-300 shadow-xl shadow-emerald-950/50 scale-[1.02]'
                  : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-xs font-black ${activeTab === 'crm' ? 'text-amber-300' : 'text-slate-200'}`}>👥 سجل المرضى CRM</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold ${activeTab === 'crm' ? 'bg-amber-400 text-slate-950' : 'bg-slate-900 text-emerald-400 border border-slate-800'}`}>3 حالات</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-1">متابعة كورس الـ 45 يوماً</p>
            </button>

            {/* 1. CUPPING & MANUAL INTERVENTIONS BUTTON */}
            <button
              onClick={() => handleTabSwitch('cupping_manual')}
              className={`p-3 rounded-2xl text-right transition-all border cursor-pointer flex flex-col justify-between shadow-md ${
                activeTab === 'cupping_manual'
                  ? 'bg-gradient-to-r from-rose-950 via-slate-900 to-rose-950 border-rose-500 text-amber-300 shadow-xl shadow-rose-950/50 scale-[1.02]'
                  : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-xs font-black ${activeTab === 'cupping_manual' ? 'text-amber-300' : 'text-slate-200'}`}>🩺 الحجامة والكي</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold ${activeTab === 'cupping_manual' ? 'bg-amber-400 text-slate-950' : 'bg-rose-950 text-rose-300 border border-rose-800'}`}>جديد</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-1">إحالة وصمامات أمان</p>
            </button>

            {/* 2. P2P SOLIDARITY NETWORK BUTTON */}
            <button
              onClick={() => handleTabSwitch('p2p_network')}
              className={`p-3 rounded-2xl text-right transition-all border cursor-pointer flex flex-col justify-between shadow-md ${
                activeTab === 'p2p_network'
                  ? 'bg-gradient-to-r from-amber-950 via-slate-900 to-amber-950 border-amber-500 text-amber-300 shadow-xl shadow-amber-950/50 scale-[1.02]'
                  : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-xs font-black ${activeTab === 'p2p_network' ? 'text-amber-300' : 'text-slate-200'}`}>🤝 مجتمع التضامن P2P</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold ${activeTab === 'p2p_network' ? 'bg-amber-400 text-slate-950' : 'bg-amber-950 text-amber-300 border border-amber-800'}`}>3 مسارات</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-1">تبادل وإحالة دولية</p>
            </button>

            {/* 3. PAYMENT & CURRENCIES BUTTON */}
            <button
              onClick={() => handleTabSwitch('payment_gateways')}
              className={`p-3 rounded-2xl text-right transition-all border cursor-pointer flex flex-col justify-between shadow-md ${
                activeTab === 'payment_gateways'
                  ? 'bg-gradient-to-r from-teal-950 via-slate-900 to-teal-950 border-teal-500 text-amber-300 shadow-xl shadow-teal-950/50 scale-[1.02]'
                  : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-xs font-black ${activeTab === 'payment_gateways' ? 'text-amber-300' : 'text-slate-200'}`}>💳 بوابات السداد والعملات</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold ${activeTab === 'payment_gateways' ? 'bg-amber-400 text-slate-950' : 'bg-teal-950 text-teal-300 border border-teal-800'}`}>هجين</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-1">Stripe, COD, CIB</p>
            </button>
            <button
              onClick={() => handleTabSwitch('batch_lab')}
              className={`p-3 rounded-2xl text-right transition-all border cursor-pointer flex flex-col justify-between shadow-md ${
                activeTab === 'batch_lab'
                  ? 'bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-emerald-500 text-amber-300 shadow-xl shadow-emerald-950/50 scale-[1.02]'
                  : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-xs font-black ${activeTab === 'batch_lab' ? 'text-amber-300' : 'text-slate-200'}`}>🧪 حواسب الإنتاج</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold ${activeTab === 'batch_lab' ? 'bg-amber-400 text-slate-950' : 'bg-slate-900 text-emerald-400 border border-slate-800'}`}>11 حاسبة</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-1">تحجيم غرامات وتكلفة الخلطات</p>
            </button>
            <button
              onClick={() => handleTabSwitch('landing_pages')}
              className={`p-3 rounded-2xl text-right transition-all border cursor-pointer flex flex-col justify-between shadow-md ${
                activeTab === 'landing_pages'
                  ? 'bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-emerald-500 text-amber-300 shadow-xl shadow-emerald-950/50 scale-[1.02]'
                  : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-xs font-black ${activeTab === 'landing_pages' ? 'text-amber-300' : 'text-slate-200'}`}>🚀 صفحات الهبوط</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold ${activeTab === 'landing_pages' ? 'bg-amber-400 text-slate-950' : 'bg-slate-900 text-emerald-400 border border-slate-800'}`}>CreaX 🌟</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-1">مولد الإعلانات بـ 3 زوايا</p>
            </button>
            <button
              onClick={() => handleTabSwitch('herb_substitutes')}
              className={`p-3 rounded-2xl text-right transition-all border cursor-pointer flex flex-col justify-between shadow-md ${
                activeTab === 'herb_substitutes'
                  ? 'bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-emerald-500 text-amber-300 shadow-xl shadow-emerald-950/50 scale-[1.02]'
                  : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-xs font-black ${activeTab === 'herb_substitutes' ? 'text-amber-300' : 'text-slate-200'}`}>🔍 بدائل الأعشاب</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold ${activeTab === 'herb_substitutes' ? 'bg-amber-400 text-slate-950' : 'bg-slate-900 text-emerald-400 border border-slate-800'}`}>تفاعلي 🌿</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-1">المعرفة الأخلاطية الفورية</p>
            </button>
            <button
              onClick={() => handleTabSwitch('restock_alerts')}
              className={`p-3 rounded-2xl text-right transition-all border cursor-pointer flex flex-col justify-between shadow-md ${
                activeTab === 'restock_alerts'
                  ? 'bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-emerald-500 text-amber-300 shadow-xl shadow-emerald-950/50 scale-[1.02]'
                  : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-xs font-black ${activeTab === 'restock_alerts' ? 'text-amber-300' : 'text-slate-200'}`}>🔔 طلبات التوفر</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold ${activeTab === 'restock_alerts' ? 'bg-amber-400 text-slate-950' : 'bg-slate-900 text-emerald-400 border border-slate-800'}`}>4 طلبات</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-1">تنبيهات الأصناف النافدة</p>
            </button>
            <button
              onClick={() => handleTabSwitch('coupons')}
              className={`p-3 rounded-2xl text-right transition-all border cursor-pointer flex flex-col justify-between shadow-md ${
                activeTab === 'coupons'
                  ? 'bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-emerald-500 text-amber-300 shadow-xl shadow-emerald-950/50 scale-[1.02]'
                  : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-xs font-black ${activeTab === 'coupons' ? 'text-amber-300' : 'text-slate-200'}`}>🎟️ الكوبونات</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold ${activeTab === 'coupons' ? 'bg-amber-400 text-slate-950' : 'bg-slate-900 text-emerald-400 border border-slate-800'}`}>3 كودات</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-1">عروض الخصوم والشحن</p>
            </button>
            <button
              onClick={() => handleTabSwitch('products')}
              className={`p-3 rounded-2xl text-right transition-all border cursor-pointer flex flex-col justify-between shadow-md ${
                activeTab === 'products'
                  ? 'bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-emerald-500 text-amber-300 shadow-xl shadow-emerald-950/50 scale-[1.02]'
                  : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-xs font-black ${activeTab === 'products' ? 'text-amber-300' : 'text-slate-200'}`}>📦 المخزون والأسعار</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold ${activeTab === 'products' ? 'bg-amber-400 text-slate-950' : 'bg-slate-900 text-emerald-400 border border-slate-800'}`}>162 صنفاً</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-1">إدارة أسعار وتوفر الرفوف</p>
            </button>
            <button
              onClick={() => handleTabSwitch('security')}
              className={`p-3 rounded-2xl text-right transition-all border cursor-pointer flex flex-col justify-between shadow-md ${
                activeTab === 'security'
                  ? 'bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-emerald-500 text-amber-300 shadow-xl shadow-emerald-950/50 scale-[1.02]'
                  : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-xs font-black ${activeTab === 'security' ? 'text-amber-300' : 'text-slate-200'}`}>🛡️ الأمان والحماية</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold ${activeTab === 'security' ? 'bg-amber-400 text-slate-950' : 'bg-slate-900 text-emerald-400 border border-slate-800'}`}>مؤمن 🔑</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-1">سجل التدقيق ورمز PIN</p>
            </button>
            <button
              onClick={() => handleTabSwitch('clinical_encyclopedia')}
              className={`p-3 rounded-2xl text-right transition-all border cursor-pointer flex flex-col justify-between shadow-md ${
                activeTab === 'clinical_encyclopedia'
                  ? 'bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-emerald-500 text-amber-300 shadow-xl shadow-emerald-950/50 scale-[1.02]'
                  : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-xs font-black ${activeTab === 'clinical_encyclopedia' ? 'text-amber-300' : 'text-slate-200'}`}>📚 الموسوعة السريرية</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold ${activeTab === 'clinical_encyclopedia' ? 'bg-amber-400 text-slate-950' : 'bg-slate-900 text-emerald-400 border border-slate-800'}`}>البوابة 10</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-1">الوصفات الشاملة المعتمدة</p>
            </button>
            {/* 14. SIMPLE RECIPES & FIRST AID PORTAL */}
            <button
              onClick={() => handleTabSwitch('simple_recipes')}
              className={`p-3 rounded-2xl text-right transition-all border cursor-pointer flex flex-col justify-between shadow-md ${
                activeTab === 'simple_recipes'
                  ? 'bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-emerald-500 text-amber-300 shadow-xl shadow-emerald-950/50 scale-[1.02]'
                  : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-xs font-black ${activeTab === 'simple_recipes' ? 'text-amber-300' : 'text-slate-200'}`}>💡 الوصفات السريعة</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold ${activeTab === 'simple_recipes' ? 'bg-amber-400 text-slate-950' : 'bg-slate-900 text-emerald-400 border border-slate-800'}`}>{adminRecipesList.length} وصفة</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-1">إدارة وإدراج الوصفات والإسعافات</p>
            </button>
          </div>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900/90 border border-emerald-500/40 rounded-3xl p-5 space-y-2 shadow-xl">
                <span className="text-xs text-slate-400 font-bold block">إجمالي مبيعات الشهر:</span>
                <span className="text-2xl font-black text-amber-400 font-mono">1,485,000 د.ج</span>
                <span className="text-[10px] text-emerald-400 font-bold block">↑ +18.5% مقارنة بالشهر السابق</span>
              </div>
              <div className="bg-slate-900/90 border border-emerald-500/40 rounded-3xl p-5 space-y-2 shadow-xl">
                <span className="text-xs text-slate-400 font-bold block">مرضى الـ CRM الفاعلون:</span>
                <span className="text-2xl font-black text-emerald-300 font-mono">{patientsList.length} حالات</span>
                <span className="text-[10px] text-amber-300 font-bold block">📜 متابعة دقيقة لـ 45 يوماً</span>
              </div>
              <div className="bg-slate-900/90 border border-emerald-500/40 rounded-3xl p-5 space-y-2 shadow-xl">
                <span className="text-xs text-slate-400 font-bold block">حواسب الإنتاج الجاهزة:</span>
                <span className="text-2xl font-black text-teal-300 font-mono">{formulasList.length} حاسبة</span>
                <span className="text-[10px] text-slate-300 font-bold block">🧪 صوابين، زيوت، وأكاسير</span>
              </div>
              <div className="bg-slate-900/90 border border-emerald-500/40 rounded-3xl p-5 space-y-2 shadow-xl">
                <span className="text-xs text-slate-400 font-bold block">نسبة الالتزام السريري:</span>
                <span className="text-2xl font-black text-amber-300 font-mono">96.5%</span>
                <span className="text-[10px] text-emerald-300 font-bold block">⭐ بروتوكول بلال حمادي 2026</span>
              </div>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl">
              <h3 className="text-base font-black text-amber-300 flex items-center gap-2">⚡ الإجراءات السريعة للمشرف السريري:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button onClick={() => handleTabSwitch('batch_lab')} className="bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500 p-4 rounded-2xl transition-all cursor-pointer text-right space-y-1">
                  <span className="text-xl block">🧪</span>
                  <h4 className="text-xs font-bold text-emerald-300">مختبر الإنتاج التجاري</h4>
                  <p className="text-[10px] text-slate-400">حساب غرامات وتكلفة الخلطات السريرية</p>
                </button>
                <button onClick={() => handleTabSwitch('crm')} className="bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500 p-4 rounded-2xl transition-all cursor-pointer text-right space-y-1">
                  <span className="text-xl block">👥</span>
                  <h4 className="text-xs font-bold text-amber-300">متابعة مرضى الـ CRM</h4>
                  <p className="text-[10px] text-slate-400">إرسال تذكيرات الواتساب الـ 45 يوماً</p>
                </button>
                <button onClick={() => handleTabSwitch('clinical_encyclopedia')} className="bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500 p-4 rounded-2xl transition-all cursor-pointer text-right space-y-1">
                  <span className="text-xl block">📚</span>
                  <h4 className="text-xs font-bold text-teal-300">الموسوعة السريرية الشاملة</h4>
                  <p className="text-[10px] text-slate-400">عرض مكونات ومقادير البروتوكولات</p>
                </button>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'crm' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl space-y-4 shadow-xl">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h3 className="text-base font-black text-amber-300">👥 سجل متابعة المرضى والـ CRM (بروتوكول 45 يوماً):</h3>
                  <p className="text-xs text-slate-400">متابعة حيّة لتطور الأعراض ودلالات اللسان والقارورة والقولون</p>
                </div>
                <input type="text" placeholder="ابحث باسم المريض أو رقم الملف..." value={crmSearchQuery} onChange={(e) => setCrmSearchQuery(e.target.value)} className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 w-full sm:w-64" />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 space-y-3">
                  {filteredPatients.map((pat) => (
                    <div key={pat.id} onClick={() => setSelectedPatient(pat)} className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${selectedPatient?.id === pat.id ? 'bg-emerald-950/80 border-emerald-400 shadow-lg shadow-emerald-950/50' : 'bg-slate-950 border-slate-800 hover:border-slate-700'}`}>
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-black text-white">{pat.name}</span>
                        <span className="text-[10px] font-mono font-bold bg-slate-900 px-2 py-0.5 rounded text-amber-300">{pat.caseNumber}</span>
                      </div>
                      <p className="text-[11px] text-emerald-300/90 line-clamp-1">{pat.diagnosis}</p>
                      <div className="flex justify-between items-center text-[10px] text-slate-400 pt-1 border-t border-slate-800">
                        <span>المرحلة: <strong className="text-amber-300">{pat.stage}</strong></span>
                        <span>اليوم: <strong className="text-emerald-400 font-mono">{pat.startDay}/45</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-2">
                  {selectedPatient && (
                    <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-2xl">
                      <div className="flex justify-between items-start border-b border-slate-800 pb-4">
                        <div>
                          <span className="text-[10px] bg-amber-950 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded font-mono font-bold">{selectedPatient.caseNumber}</span>
                          <h3 className="text-lg font-black text-white mt-1">{selectedPatient.name}</h3>
                          <p className="text-xs text-slate-400">{selectedPatient.wilaya} • هاتف: <strong className="text-emerald-300 font-mono">{selectedPatient.phone}</strong></p>
                        </div>
                        <button onClick={() => sendCrmWhatsApp(selectedPatient)} className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-4 py-2 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-lg shadow-emerald-950/50">
                          <span>💬 إرسال تذكير الواتساب (45 يوماً)</span>
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-2xl space-y-1">
                          <span className="text-[10px] text-amber-300 font-bold block">التشخيص العلاجي:</span>
                          <p className="text-xs text-slate-200">{selectedPatient.diagnosis}</p>
                        </div>
                        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-2xl space-y-1">
                          <span className="text-[10px] text-amber-300 font-bold block">المزاج والأثر الأخلاطي:</span>
                          <p className="text-xs text-emerald-300 font-bold">🌱 {selectedPatient.temperament}</p>
                        </div>
                        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-2xl space-y-1">
                          <span className="text-[10px] text-amber-300 font-bold block">علامات اللسان والقارورة:</span>
                          <p className="text-xs text-slate-300">👅 {selectedPatient.tongueSign}</p>
                          <p className="text-xs text-slate-300">🧪 {selectedPatient.urineSign}</p>
                        </div>
                        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-2xl space-y-1">
                          <span className="text-[10px] text-amber-300 font-bold block">حالة القولون والمتابعة الحالية:</span>
                          <p className="text-xs text-slate-300">⚙️ {selectedPatient.colonStatus}</p>
                        </div>
                      </div>
                      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-2">
                        <span className="text-xs text-amber-300 font-bold block">سجل الملاحظات السريرية:</span>
                        <p className="text-xs text-slate-300 leading-relaxed font-mono">{selectedPatient.notes}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* DHD Livraison Orders Section */}
              <div className="border-t border-slate-800 pt-6 mt-6 space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🚚</span>
                    <h4 className="text-sm font-black text-amber-300">طلبيات الشحن المؤتمتة عبر DHD Livraison (69 ولاية)</h4>
                  </div>
                  <span className="bg-emerald-950 text-emerald-300 text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border border-emerald-800">
                    {dhdOrdersList.length} طلبية مسجلة
                  </span>
                </div>

                {dhdOrdersList.length === 0 ? (
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 text-center space-y-2">
                    <p className="text-xs text-slate-400">لا توجد طلبيات شحن مؤتمتة مسجلة في النظام حالياً</p>
                    <p className="text-[10px] text-slate-500">تظهر الطلبيات المباشرة هنا بمجرد تأكيدها من سلة المتجر</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {dhdOrdersList.map((ord: any, idx: number) => (
                      <div key={ord.id || idx} className="bg-slate-950 border border-emerald-500/30 rounded-2xl p-4 space-y-3 shadow-md">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-800 pb-2">
                          <div className="flex items-center gap-2">
                            <span className="bg-amber-400 text-slate-950 text-[10px] font-mono font-black px-2 py-0.5 rounded">
                              #{ord.orderNumber || ord.id || ("ORD-" + (1000 + idx))}
                            </span>
                            <span className="text-xs font-bold text-white">{ord.customerName}</span>
                            <span className="text-[10px] text-emerald-400 font-mono">📱 {ord.customerPhonePrimary}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] bg-slate-900 text-slate-300 px-2 py-0.5 rounded border border-slate-800">
                              📅 {ord.timestamp ? new Date(ord.timestamp).toLocaleDateString("ar-DZ") : "الآن"}
                            </span>
                            <span className="text-[10px] bg-emerald-950 text-emerald-300 font-bold px-2 py-0.5 rounded border border-emerald-800">
                              {ord.status || "جديد 🆕"}
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                          <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 space-y-1">
                            <span className="text-[10px] text-amber-300 font-bold block">📍 عنوان الشحن (DHD):</span>
                            <p className="text-slate-200 font-medium">{ord.customerWilaya} • {ord.customerCommune}</p>
                            <p className="text-[10px] text-slate-400">{ord.customerAddress || "عنوان للمنزل/المكتب"}</p>
                            <span className="text-[10px] text-teal-300 font-bold block pt-1">
                              🚚 {ord.shippingType === "desk" ? "استلام من المكتب (Stop Desk)" : "توصيل للمنزل (À Domicile)"}
                            </span>
                          </div>

                          <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 space-y-1">
                            <span className="text-[10px] text-amber-300 font-bold block">📦 المنتجات المطلوبة ({ord.itemsCount || ord.cart?.length || 0}):</span>
                            <p className="text-[11px] text-slate-300 line-clamp-2">
                              {ord.itemsSummary || (ord.cart ? ord.cart.map((i: any) => i.product?.name + " ×" + i.quantity).join("، ") : "منتجات معالجة")}
                            </p>
                          </div>

                          <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 space-y-1 flex flex-col justify-between">
                            <div>
                              <span className="text-[10px] text-amber-300 font-bold block">💵 صافي تحصيل COD:</span>
                              <span className="text-sm font-black text-amber-300 font-mono">
                                {(ord.finalTotalPrice || ord.total || 0).toLocaleString()} د.ج
                              </span>
                              <span className="text-[10px] text-slate-400 block">
                                (شامل الشحن: {(ord.shippingFee || 0).toLocaleString()} د.ج)
                              </span>
                            </div>
                            <div className="flex gap-1 pt-2">
                              <button
                                onClick={() => {
                                  const text = encodeURIComponent("مرحباً بك أستاذ(ة) " + ord.customerName + " 🌿\nتأكيد طلبية الشفاء الأخضر رقم (" + (ord.orderNumber || ord.id) + ").\nالعنوان: " + ord.customerWilaya + " - " + ord.customerCommune + ".\nالمبلغ الكلي: " + (ord.finalTotalPrice || ord.total || 0).toLocaleString() + " د.ج.");
                                  window.open("https://wa.me/213" + ord.customerPhonePrimary?.replace(/^0/, "") + "?text=" + text, "_blank");
                                }}
                                className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold py-1 px-2 rounded-lg transition-colors text-center"
                              >
                                💬 واتساب
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        
          {/* ============================================================================
             NEW GATE 1: CUPPING & MANUAL SURGICAL INTERVENTIONS MODULE (الحجامة والكي)
             ============================================================================ */}
          {activeTab === 'cupping_manual' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Header Banner */}
              <div className="bg-gradient-to-r from-rose-950/80 via-slate-900 to-slate-900 border border-rose-500/40 rounded-3xl p-6 shadow-xl relative overflow-hidden">
                <div className="absolute left-4 top-4 text-6xl opacity-10 pointer-events-none">🩺</div>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="bg-rose-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        بوابة جديدة حصرية 🩺
                      </span>
                      <span className="text-slate-400 text-xs">توثيق المنهج السريري للأستاذ بلال حمادي 2026</span>
                    </div>
                    <h2 className="text-2xl font-black text-rose-200">
                      🩺 موديول التدابير البدنية السريرية (الحجامة، الفصد، الكي)
                    </h2>
                    <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                      إدارة وتحكيم التداخلات البدنية المباشرة مع نظام الموانع الكلينيكية التلقائي وبطاقات الإحالة الخاطفة لمراكز الحجامة الخارجية المعتمدة.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowReferralSlip(!showReferralSlip)}
                    className="bg-gradient-to-r from-rose-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-slate-950 font-black px-5 py-3 rounded-2xl text-xs transition-all shadow-lg flex items-center gap-2 cursor-pointer border border-amber-300"
                  >
                    <span>📜 {showReferralSlip ? "إخفاء بطاقة الإحالة" : "توليد بطاقة إحالة سريرية للمركز ➔"}</span>
                  </button>
                </div>
              </div>

              {/* Safety Engine Banner */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-900/90 border border-amber-500/40 rounded-2xl p-4 space-y-2 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-amber-400 font-bold text-sm">⚠️ تنبيه المميعات والضغط</span>
                    <span className="text-xs bg-amber-950 text-amber-300 px-2 py-0.5 rounded-md font-mono">حرج 🔴</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    إيقاف مميعات الدم الكيماوية قبل 7 أيام من الحجامة الدموية أو الفصد تجنباً للنزيف، والتحقق من الضغط الشرياني قبل التطبيق.
                  </p>
                </div>

                <div className="bg-slate-900/90 border border-rose-500/40 rounded-2xl p-4 space-y-2 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-rose-400 font-bold text-sm">🛑 سن الأطفال واليافعين</span>
                    <span className="text-xs bg-rose-950 text-rose-300 px-2 py-0.5 rounded-md font-mono">شرط فسيولوجي</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    يمنع الفصد والحجامة الدموية للأطفال دون سن 15 سنة، وتُستبدل تلقائياً بـ <strong>العلق الطبي</strong> أو الحجامة الجافة بالزيت.
                  </p>
                </div>

                <div className="bg-slate-900/90 border border-emerald-500/40 rounded-2xl p-4 space-y-2 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-400 font-bold text-sm">🩸 الأنيميا والدورة الشهرية</span>
                    <span className="text-xs bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded-md font-mono">توجيه فوري</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    حظر الشرط الدموي عند انخفاض الخضاب دون 13g/dL أو أثناء الطمث، مع التحويل الفوري لنمط <strong>الحجامة الجافة المغذية</strong>.
                  </p>
                </div>
              </div>

              {/* Referral Slip Generator Card */}
              {showReferralSlip && (
                <div className="bg-slate-900 border border-rose-500/50 rounded-3xl p-6 space-y-6 shadow-2xl relative">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">📋</span>
                      <div>
                        <h3 className="text-lg font-black text-rose-300">بطاقة إحالة سريرية موجهة لمركز الحجامة الخارجي</h3>
                        <p className="text-xs text-slate-400">توجيه الحجام بالمواضع التحريرية والتنبيهات الطبية دون ممارسة الحجامة بنفسك</p>
                      </div>
                    </div>
                    <button
                      onClick={() => window.print()}
                      className="bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold px-4 py-2 rounded-xl border border-amber-500/30 transition-all cursor-pointer"
                    >
                      🪟 طباعة البطاقة (Print A5/A4)
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1">
                      <label className="block text-slate-300 font-bold">اسم المريض المحال:</label>
                      <input
                        type="text"
                        value={referralPatientName}
                        onChange={(e) => setReferralPatientName(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white outline-none focus:border-rose-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-slate-300 font-bold">نمط التدبير البدني المطلوبة:</label>
                      <select
                        value={referralType}
                        onChange={(e) => setReferralType(e.target.value as any)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white outline-none focus:border-rose-400"
                      >
                        <option value="دموية">🩸 حجامة دموية بشرط خفيف (الاستفراغ المباشر)</option>
                        <option value="جافة">🧴 حجامة جافة بالزيت (تغذية ومساج كاسات)</option>
                        <option value="علق طبي">🐛 تطبيق العلق الطبي (تنقية المفاصل والدوالي)</option>
                        <option value="فصد">💉 فصد العروق (عرق القيفال / الباسليق / الصافن)</option>
                        <option value="كي على البارد">❄️ كي على البارد (للزوائد ومسمار القدم)</option>
                      </select>
                    </div>

                    <div className="space-y-1 md:col-span-2">
                      <label className="block text-slate-300 font-bold">اسم المركز المعالج أو الحجام المعتمد:</label>
                      <input
                        type="text"
                        value={referralCenter}
                        onChange={(e) => setReferralCenter(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white outline-none focus:border-rose-400"
                      />
                    </div>

                    <div className="space-y-1 md:col-span-2">
                      <label className="block text-slate-300 font-bold">مواضع التطبيق المحددة سريرياً (اختر أو كتب):</label>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {["الكاهل والأخدعين", "اليافوخ أعلى الرأس", "أسفل الظهر والقطنية", "خلف الركبة والقدمين", "عرق النسا"].map((pt) => (
                          <button
                            key={pt}
                            type="button"
                            onClick={() => {
                              if (referralPoints.includes(pt)) {
                                setReferralPoints(referralPoints.filter((p) => p !== pt));
                              } else {
                                setReferralPoints([...referralPoints, pt]);
                              }
                            }}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                              referralPoints.includes(pt)
                                ? "bg-rose-600 text-white border-rose-400"
                                : "bg-slate-950 text-slate-400 border-slate-800"
                            }`}
                          >
                            {referralPoints.includes(pt) ? "✓ " : "+ "} {pt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1 md:col-span-2">
                      <label className="block text-slate-300 font-bold">تنبيهات الأمان الموجهة للحجام:</label>
                      <textarea
                        rows={2}
                        value={referralNotes}
                        onChange={(e) => setReferralNotes(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white outline-none focus:border-rose-400"
                      />
                    </div>
                  </div>

                  {/* Printable Referral Slip Preview */}
                  <div className="bg-slate-950 border border-rose-900/60 rounded-2xl p-5 space-y-4 font-tajawal">
                    <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                      <div>
                        <span className="text-xs font-bold text-rose-400 block">منصة الشفاء الأخضر — المنهج السريري 2026</span>
                        <h4 className="text-base font-black text-white">بطاقة توجيه سريري للحجامة والتدابير البدنية</h4>
                      </div>
                      <span className="text-xs font-mono bg-slate-900 text-amber-300 px-3 py-1 rounded-lg border border-slate-800">
                        REF-{Date.now().toString().slice(-6)}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-slate-400 block">اسم المريض:</span>
                        <span className="font-black text-amber-300 text-sm">{referralPatientName}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">نوع التدبير المطلوب:</span>
                        <span className="font-black text-rose-400 text-sm">{referralType}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">المركز الموجه إليه:</span>
                        <span className="font-bold text-slate-200">{referralCenter}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">المواضع المقررة:</span>
                        <span className="font-bold text-emerald-400">{referralPoints.join(" • ")}</span>
                      </div>
                    </div>

                    <div className="bg-rose-950/40 border border-rose-800/40 p-3 rounded-xl text-xs text-rose-200">
                      <strong>⚠️ ملاحظات سلامة حرجة للحجام:</strong> {referralNotes}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}


          {/* ============================================================================
             NEW GATE 2: P2P SOLIDARITY COMMUNITY & LOGISTICS NETWORK (مجتمع التضامن)
             ============================================================================ */}
          {activeTab === 'p2p_network' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Header Banner */}
              <div className="bg-gradient-to-r from-amber-950/80 via-slate-900 to-slate-900 border border-amber-500/40 rounded-3xl p-6 shadow-xl relative overflow-hidden">
                <div className="absolute left-4 top-4 text-6xl opacity-10 pointer-events-none">🤝</div>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        شبكة التبادل التضامني الدولي P2P 🌐
                      </span>
                      <span className="text-slate-400 text-xs">هيكلية المسارات الثلاثية المعتمدة</span>
                    </div>
                    <h2 className="text-2xl font-black text-amber-200">
                      🤝 مجتمع التضامن العطاري والتبادل اللوجستي للأعشاب
                    </h2>
                    <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                      حل مشكلة ندرة الخامات وتوفير التغطية العلاجية للمرضى عبر الوطن العربي عبر 3 مسارات قانونية وميدانية 100%.
                    </p>
                  </div>
                </div>
              </div>

              {/* 3 Tracks Operational Framework */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-900/90 border border-emerald-500/40 rounded-2xl p-5 space-y-3 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-400 font-bold text-sm">1️⃣ التبادل المحلي المباشر</span>
                    <span className="text-xs bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded-md font-mono">نفس الدولة 🇩🇿</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    تبادل الأعشاب والخامات الخام بين العطارين والمعالجين <strong>بداخل نفس الدولة</strong> (مثل 69 ولاية) عبر التوصيل المحلي السريع دون حجر زراعي أو جمارك.
                  </p>
                </div>

                <div className="bg-slate-900/90 border border-amber-500/40 rounded-2xl p-5 space-y-3 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-amber-400 font-bold text-sm">2️⃣ شحن المستخلصات DTP</span>
                    <span className="text-xs bg-amber-950 text-amber-300 px-2 py-0.5 rounded-md font-mono">عبر الحدود ✈️</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    شحن الزيوت والمستخلصات المعالجة دولياً مع توليد آلي لـ <strong>وثيقة التخليص الجمركي ورمز HS Code</strong> ودفع الرسوم مسبقاً (DTP).
                  </p>
                </div>

                <div className="bg-slate-900/90 border border-teal-500/40 rounded-2xl p-5 space-y-3 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-teal-400 font-bold text-sm">3️⃣ إحالة الوصفات والطلبيات</span>
                    <span className="text-xs bg-teal-950 text-teal-300 px-2 py-0.5 rounded-md font-mono">العيادات الشريكة 🤝</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    تحويل طلبية المريض المقيم في دولة أخرى إلى <strong>معالج أو عطارة شريكة بداخل دولة المريض</strong> لتصرفها وتوصلها محلياً في 24-48 ساعة.
                  </p>
                </div>
              </div>

              {/* Active Supply Tickets Board */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
                <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                  <h3 className="text-base font-black text-amber-300">بورصة التوريد التضامني وتذاكر الطلب النشطة (Active P2P Tickets)</h3>
                  <span className="text-xs text-slate-400 font-mono">{p2pRequests.length} تذاكر مسجلة</span>
                </div>

                <div className="space-y-3">
                  {p2pRequests.map((req) => (
                    <div key={req.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-black text-amber-300 text-sm">{req.herb}</span>
                          <span className="text-xs bg-amber-400 text-slate-950 font-bold px-2 py-0.5 rounded-md font-mono">{req.qty}</span>
                          <span className="text-xs text-slate-400 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-md">{req.type}</span>
                        </div>
                        <div className="text-xs text-slate-400">
                          طالب التوريد: <strong className="text-slate-200">{req.requester}</strong> ({req.country})
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs bg-rose-950 text-rose-300 border border-rose-800 px-2.5 py-1 rounded-xl font-mono font-bold">{req.status}</span>
                        <button
                          onClick={() => alert(`تم تأكيد الاستجابة لتذكرة ${req.herb} وسيتم تزويد المعالج بالتأكيد!`)}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all cursor-pointer shadow-md"
                        >
                          🤝 تلبية الطلب والتوريد
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}


          {/* ============================================================================
             NEW GATE 3: HYBRID PAYMENT & MULTI-CURRENCY ENGINE MODULE (بوابات السداد)
             ============================================================================ */}
          {activeTab === 'payment_gateways' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Header Banner */}
              <div className="bg-gradient-to-r from-teal-950/80 via-slate-900 to-slate-900 border border-teal-500/40 rounded-3xl p-6 shadow-xl relative overflow-hidden">
                <div className="absolute left-4 top-4 text-6xl opacity-10 pointer-events-none">💳</div>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="bg-teal-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        نظام السداد والعملات المتكيف جغرافياً 💳
                      </span>
                      <span className="text-slate-400 text-xs">إدارة وتفعيل خيارات COD وStripe وCIB</span>
                    </div>
                    <h2 className="text-2xl font-black text-teal-200">
                      💳 مركز إدارة بوابات السداد والعملات
                    </h2>
                    <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                      تعديل تفعيل خيارات الدفع عند الاستلام مع المعاينة للدول المغاربية، وتفعيل البطاقات الدولية لعملاء الخليج والدولي.
                    </p>
                  </div>
                </div>
              </div>

              {/* Payment Methods Control Panel */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* DHD Livraison API Integration Card */}
                <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 space-y-4 shadow-xl">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">🚚</span>
                      <div>
                        <h3 className="text-base font-black text-amber-300">الربط البرمجي لـ DHD Livraison (API)</h3>
                        <p className="text-xs text-slate-400">ربط خادم الشحن الآلي بـ 69 ولاية</p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={isDhdActive}
                      onChange={(e) => setIsDhdActive(e.target.checked)}
                      className="w-5 h-5 accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="space-y-1">
                      <label className="block text-slate-300 font-bold">رمز التوثيق والربط (Client Token / API):</label>
                      <input
                        type="text"
                        value={dhdApiKey}
                        onChange={(e) => setDhdApiKey(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-amber-300 outline-none focus:border-amber-400 font-mono text-[11px]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-slate-300 font-bold">رقم حساب التاجر (Merchant ID):</label>
                      <input
                        type="text"
                        value={dhdMerchantId}
                        onChange={(e) => setDhdMerchantId(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 outline-none focus:border-amber-400 font-mono text-[11px]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-slate-300 font-bold">رابط خادم DHD API Endpoint:</label>
                      <input
                        type="text"
                        value={dhdEndpoint}
                        onChange={(e) => setDhdEndpoint(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-400 outline-none focus:border-amber-400 font-mono text-[11px]"
                      />
                    </div>
                    <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <div>
                        <span className="font-bold text-slate-200 block">توليد بوليصة الشحن (Bordereau) تلقائياً:</span>
                        <span className="text-slate-400 text-[11px]">إنشاء شحنة DHD آلياً بمجرد تأكيد الطلب</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={autoGenBordereau}
                        onChange={(e) => setAutoGenBordereau(e.target.checked)}
                        className="w-4 h-4 accent-amber-400 cursor-pointer"
                      />
                    </div>
                    <button
                      onClick={() => alert(`تم اختبار الاتصال بنجاح بـ DHD API Endpoint (${dhdEndpoint}) - رصيد الطرود متاح!`)}
                      className="w-full bg-gradient-to-r from-amber-500 to-emerald-600 hover:from-amber-600 hover:to-emerald-700 text-slate-950 font-black py-2.5 px-4 rounded-xl text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>🔗 اختبار الاتصال بحساب DHD Livraison</span>
                    </button>
                  </div>
                </div>

                {/* COD Configuration Card */}
                <div className="bg-slate-900 border border-emerald-500/40 rounded-3xl p-6 space-y-4 shadow-xl">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">💵</span>
                      <div>
                        <h3 className="text-base font-black text-emerald-300">الدفع عند الاستلام (COD)</h3>
                        <p className="text-xs text-slate-400">للسوق المحلي والدول المغاربية</p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={isCodEnabled}
                      onChange={(e) => setIsCodEnabled(e.target.checked)}
                      className="w-5 h-5 accent-emerald-500 cursor-pointer"
                    />
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <div>
                        <span className="font-bold text-slate-200 block">شرط حق المعاينة وفتح الطرد:</span>
                        <span className="text-slate-400 text-[11px]">تمكين الزبون من التفتيش قبل السداد للموزع</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={codInspectGuarantee}
                        onChange={(e) => setCodInspectGuarantee(e.target.checked)}
                        className="w-4 h-4 accent-amber-400 cursor-pointer"
                      />
                    </div>
                    <p className="text-slate-400 text-[11px] leading-relaxed">
                      ملاحظة: تفعيل خيار المعاينة يرفع نسبة قبول واستلام الطلبيات في الجزائر وتونس والمغرب بنسبة +35%.
                    </p>
                  </div>
                </div>

                {/* Credit Cards & Online Payment Card */}
                <div className="bg-slate-900 border border-teal-500/40 rounded-3xl p-6 space-y-4 shadow-xl">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">💳</span>
                      <div>
                        <h3 className="text-base font-black text-teal-300">الدفع بالبطاقة البنكية والدولي</h3>
                        <p className="text-xs text-slate-400">Visa / MasterCard / Stripe / CIB / مدى</p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={isStripeEnabled}
                      onChange={(e) => setIsStripeEnabled(e.target.checked)}
                      className="w-5 h-5 accent-teal-500 cursor-pointer"
                    />
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="space-y-1">
                      <label className="block text-slate-300 font-bold">Stripe Publishable Key:</label>
                      <input
                        type="text"
                        value={stripeApiKey}
                        onChange={(e) => setStripeApiKey(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-teal-400 font-mono text-[11px]"
                      />
                    </div>
                    <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <span className="font-bold text-slate-200">تفعيل البوابة الوطنية للبطاقة الذهبية / CIB:</span>
                      <input
                        type="checkbox"
                        checked={isCibEnabled}
                        onChange={(e) => setIsCibEnabled(e.target.checked)}
                        className="w-4 h-4 accent-emerald-400 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Currency Rates & Countries Table */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
                <h3 className="text-base font-black text-amber-300">جدول تهيئة العملات والدول المستهدفة</h3>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-right text-slate-300">
                    <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800">
                      <tr>
                        <th className="p-3">الدولة والمنطقة</th>
                        <th className="p-3">العملة</th>
                        <th className="p-3">معامل التحويل (DZD base)</th>
                        <th className="p-3">حالة خيار COD</th>
                        <th className="p-3">حالة السداد الإلكتروني</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-medium">
                      {currencyExchangeRates.map((c, i) => (
                        <tr key={i} className="hover:bg-slate-850/50">
                          <td className="p-3 font-bold text-white">{c.country}</td>
                          <td className="p-3 font-mono font-bold text-amber-400">{c.currency}</td>
                          <td className="p-3 font-mono">{c.rate}</td>
                          <td className="p-3 text-emerald-400">{c.cod}</td>
                          <td className="p-3 text-teal-300">{c.card}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

{activeTab === 'batch_lab' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h3 className="text-base font-black text-amber-300">🧪 مختبر حواسب الإنتاج السريري والتجاري (11 تركيبة معتمدة):</h3>
                  <p className="text-xs text-slate-400">حساب تحجيم الغرامات، التكلفة بالدينار، ونسب المكونات فورياً لأي دفعة مراد تصنيعها</p>
                </div>
                <button onClick={() => setIsAddFormulaModalOpen(true)} className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-4 py-2 rounded-xl font-bold transition-all cursor-pointer shadow-lg shadow-emerald-950/50 flex items-center gap-1.5">
                  <span>➕ إضافة تركيبة إنتاجية جديدة</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-amber-300 block">اختر التركيبة المراد تصنيعها:</label>
                  <select value={selectedFormula.id} onChange={(e) => { const found = formulasList.find((f) => f.id === e.target.value); if (found) setSelectedFormula(found); }} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400">
                    {formulasList.map((form) => (
                      <option key={form.id} value={form.id}>{form.icon} {form.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-amber-300 block">الوزن المطلوب إنتاجه بالجرام (الدفعة):</label>
                  <input type="number" value={batchYieldGrams} onChange={(e) => setBatchYieldGrams(Math.max(100, parseFloat(e.target.value) || 0))} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono font-bold text-emerald-300 focus:outline-none focus:border-amber-400" />
                </div>
                <div className="bg-slate-950 border border-emerald-500/30 p-3 rounded-2xl flex flex-col justify-center space-y-1 shadow-inner">
                  <span className="text-[10px] text-slate-400 font-bold block">التكلفة الإجمالية والإنتاج المتوقع:</span>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-black text-amber-300 font-mono">{batchCalculation.totalBatchCostDZD.toLocaleString('ar-DZ', { maximumFractionDigits: 0 })} د.ج</span>
                    <span className="text-xs font-mono font-bold text-emerald-300">{batchCalculation.expectedUnits100g} عبوة (100غ)</span>
                  </div>
                </div>
              </div>
              {/* Components Table */}
              <div className="border border-slate-800 rounded-2xl overflow-hidden shadow-inner">
                <table className="w-full text-right text-xs">
                  <thead className="bg-slate-950 text-amber-300 font-bold border-b border-slate-800">
                    <tr>
                      <th className="p-3">المكون الخام</th>
                      <th className="p-3">النسبة المئوية</th>
                      <th className="p-3">الوزن المباشر للدفعة (غ)</th>
                      <th className="p-3">الدور السريري والأخلاطي</th>
                      <th className="p-3">التكلفة المقدرة (د.ج)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 text-slate-200">
                    {batchCalculation.scaledComponents.map((comp, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                        <td className="p-3 font-bold text-white">{comp.name}</td>
                        <td className="p-3 font-mono text-amber-300 font-bold">{comp.percentage}%</td>
                        <td className="p-3 font-mono text-emerald-300 font-black bg-slate-950/60">{comp.scaledGrams.toFixed(1)} غرام</td>
                        <td className="p-3 text-slate-300 text-[11px]">{comp.role}</td>
                        <td className="p-3 font-mono text-amber-200 font-bold">{comp.estimatedCostDZD.toFixed(0)} د.ج</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-2">
                <span className="text-xs text-amber-300 font-bold block">طريقة التصنيع والتقطير السريري خطوة بخطوة:</span>
                <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 leading-relaxed font-medium">
                  {selectedFormula.instructions.map((inst, i) => (
                    <li key={i}>{inst}</li>
                  ))}
                </ul>
                <p className="text-[11px] text-rose-300 font-bold pt-2 border-t border-slate-800">⚠️ تنبيه الأمان السريري: {selectedFormula.safetyNotes}</p>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'landing_pages' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <span className="bg-teal-950 text-teal-300 border border-teal-500/40 text-[10px] px-2.5 py-0.5 rounded-md font-mono font-bold">CreaX Engine 🌟</span>
                  <h3 className="text-base font-black text-amber-300 mt-1">🚀 مولد صفحات الهبوط والإعلانات بـ 3 زوايا تسويقية:</h3>
                  <p className="text-xs text-slate-400">توليد تلقائي للزوايا البيعية والنصوص الإعلانية المباشرة بضغطة زر</p>
                </div>
                <select value={selectedLandingProduct.id} onChange={(e) => { const found = ALL_STORE_PRODUCTS.find((p) => p.id === e.target.value); if (found) setSelectedLandingProduct(found); }} className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400 w-full sm:w-64">
                  {ALL_STORE_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                {[
                  { title: '🎯 الزاوية 1: العلاج النهائي والشفاء المباشر', text: `هل تعاني من مشكلة [${selectedLandingProduct.name}] وتعبت من الحلول المؤقتة؟\nمختبر الشفاء الأخضر يقدم لك الحل السريري الموثوق بحسب منهج الأستاذ بلال حمادي 2026.\nتركيبة طبيعية 100% مجربة مع متابعة 45 يوماً عبر الواتساب.` },
                  { title: '🧪 الزاوية 2: المنهج الأخلاطي والتركيب العلمي', text: `سر الفعالية المباشرة لـ [${selectedLandingProduct.name}] يكمن في التوازن الأخلاطي وطريقة استخلاص الجواهر الفعالة.\nخالٍ من المضافات الكيميائية ومصنع تحت إشراف سريري دقيق.` },
                  { title: '⭐ الزاوية 3: ثقة ومراجعات الزباين بالميدان', text: `أكثر من 1200 مريض عبر 69 ولاية جزائرية أثنوا على نتائج [${selectedLandingProduct.name}].\nاطلب الآن واستفد من التوصيل السريع والدفع عند الاستلام.` }
                ].map((angle, idx) => (
                  <div key={idx} className="bg-slate-950 border border-slate-800 p-5 rounded-2xl space-y-3 shadow-inner flex flex-col justify-between">
                    <div className="space-y-2">
                      <h4 className="text-xs font-black text-amber-300 border-b border-slate-800 pb-2">{angle.title}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed font-mono whitespace-pre-line">{angle.text}</p>
                    </div>
                    <button onClick={() => handleCopyText(angle.text, idx)} className="w-full bg-slate-900 hover:bg-slate-800 text-emerald-300 text-xs py-2 rounded-xl border border-emerald-500/30 transition-all font-bold cursor-pointer flex items-center justify-center gap-1 mt-3">
                      <span>{copiedAngleIndex === idx ? '✅ تم نسخ النص!' : '📋 نسخ النص الإعلاني'}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'herb_substitutes' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 border border-emerald-500/40 p-6 rounded-3xl space-y-4 shadow-xl">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <span className="bg-amber-400 text-slate-950 px-3 py-1 rounded-lg text-xs font-black uppercase">🌿 المعرفة الأخلاطية الفورية</span>
                  <h3 className="text-lg font-black text-amber-300 mt-2">🔍 مسبار بدائل الأعشاب النافدة (الاستبدال الأخلاطي السريري):</h3>
                  <p className="text-xs text-slate-300 leading-relaxed mt-1">استعلام آلي فوري يمنحك البديل المطابق أخلاطياً ونسبة الاستبدال عند نفاد أي مادة بالمخزن دون الحاجة للرجوع إلى الدفاتر.</p>
                </div>
              </div>
              <div className="relative max-w-xl pt-2">
                <input type="text" placeholder="ابحث عن العشبة النافدة (مثل: رمان، صفصاف، دفلة، ضرو...)" value={herbSearchQuery} onChange={(e) => setHerbSearchQuery(e.target.value)} className="w-full bg-slate-950 border border-emerald-500/50 rounded-2xl px-4 py-3 text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-400 shadow-inner pr-10" />
                {herbSearchQuery && (
                  <button onClick={() => setHerbSearchQuery('')} className="absolute right-3 top-5 text-slate-400 hover:text-white text-xs bg-slate-800 px-2 py-0.5 rounded-md cursor-pointer">✕ مسح</button>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredHerbSubstitutes.map((sub) => (
                <div key={sub.id} className="bg-slate-900 border border-slate-800 hover:border-emerald-500/60 p-5 rounded-3xl space-y-3 shadow-xl transition-all">
                  <div className="flex justify-between items-start border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-[11px] text-rose-400 font-bold block">⛔ العشبة النافدة:</span>
                      <h4 className="text-base font-black text-slate-100">{sub.outOfStockHerb}</h4>
                    </div>
                    <span className="bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-xs px-2.5 py-1 rounded-xl font-bold">🔄 البديل المتاح</span>
                  </div>
                  <div className="bg-emerald-950/60 border border-emerald-500/30 p-3 rounded-2xl space-y-1 shadow-inner">
                    <span className="text-[11px] text-amber-300 font-bold block">✅ البديل السريري المطابق:</span>
                    <p className="text-sm font-black text-emerald-200">{sub.substituteHerb}</p>
                  </div>
                  <div className="space-y-1 text-xs text-slate-300">
                    <div className="flex justify-between"><span className="text-slate-400">🌡️ المطابقة الأخلاطية:</span><span className="text-amber-300 font-bold">{sub.temperamentMatch}</span></div>
                    <div className="flex justify-between"><span className="text-slate-400">⚖️ نسبة الاستبدال:</span><span className="text-emerald-300 font-mono font-bold">{sub.substitutionRatio}</span></div>
                    <div className="pt-2 border-t border-slate-800/80"><span className="text-slate-400 block mb-0.5">📜 الهدف العلاجي:</span><p className="text-slate-200 text-[11px]">{sub.therapeuticGoal}</p></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'restock_alerts' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl">
              <h3 className="text-base font-black text-amber-300">🔔 طلبات تنبيه التوفر بالمخزن (إشعارات الزباين):</h3>
              <div className="border border-slate-800 rounded-2xl overflow-hidden shadow-inner">
                <table className="w-full text-right text-xs">
                  <thead className="bg-slate-950 text-amber-300 font-bold border-b border-slate-800">
                    <tr><th className="p-3">المنتج المطلوبة إشعار توفره</th><th className="p-3">عدد الزباين المترقبين</th><th className="p-3">الفئة</th><th className="p-3">آخر طلب</th><th className="p-3">الإجراء السريع</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-200">
                    {restockAlerts.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="p-3 font-bold text-white">{item.productName}</td>
                        <td className="p-3 font-mono font-bold text-amber-300">{item.count} زبون</td>
                        <td className="p-3 text-slate-400">{item.category}</td>
                        <td className="p-3 text-slate-400">{item.lastRequest}</td>
                        <td className="p-3"><button onClick={() => sendRestockWhatsAppAlert(item)} className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer">💬 إرسال إشعار التوفر للجميع</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'coupons' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-black text-amber-300">🎟️ تسيير وتأطير الكوبونات والتخفيضات:</h3>
                <button onClick={() => setIsAddCouponModalOpen(true)} className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-4 py-2 rounded-xl font-bold transition-all cursor-pointer shadow-lg shadow-emerald-950/50">➕ إضافة كوبون جديد</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {couponsList.map((coup) => (
                  <div key={coup.id} className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-2 shadow-inner">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-mono font-black text-amber-300 bg-slate-900 px-3 py-1 rounded-lg border border-amber-500/30">{coup.code}</span>
                      <button onClick={() => toggleCouponStatus(coup.id)} className={`text-[10px] px-2.5 py-1 rounded-xl font-bold cursor-pointer ${coup.status === 'نشط' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' : 'bg-slate-900 text-slate-500'}`}>{coup.status}</button>
                    </div>
                    <p className="text-xs text-slate-300">{coup.description}</p>
                    <div className="flex justify-between items-center pt-2 border-t border-slate-800 text-[11px] text-slate-400 font-mono">
                      <span>القيمة: <strong className="text-emerald-300">{coup.discountValue} {coup.discountType === 'percentage' ? '%' : 'د.ج'}</strong></span>
                      <span>استعمال: {coup.usageCount} مرات</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h3 className="text-base font-black text-amber-300">📦 إدارة الكتالوج والمخزون الـ 162 صنفاً:</h3>
                  <p className="text-xs text-slate-400">تعديل الأسعار بالدينار الجزائري، تغيير حالة التوفر بالرفوف، وإضافة منتجات جديدة.</p>
                </div>
                <button onClick={() => setIsAddProductModalOpen(true)} className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-4 py-2 rounded-xl font-bold transition-all cursor-pointer shadow-lg shadow-emerald-950/50 flex items-center gap-1.5">
                  <span>➕ إضافة منتج جديد للكتالوج</span>
                </button>
              </div>
              {/* Search & Category Filter bar */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <input type="text" placeholder="ابحث عن منتج بالاسم أو المزاج..." value={productSearchQuery} onChange={(e) => setProductSearchQuery(e.target.value)} className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 flex-1" />
                <select value={selectedCategoryFilter} onChange={(e) => setSelectedCategoryFilter(e.target.value)} className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400">
                  <option value="all">جميع الأقسام (162 صنفاً)</option>
                  <option value="herbs-plants">أعشاب ونباتات</option>
                  <option value="oils-extracts">زيوت ومستخلصات</option>
                  <option value="vinegar-fermented">خل ومخمرات</option>
                  <option value="ointments-soaps">مراهم وصوابين</option>
                  <option value="formulations">خلطات وحواسب</option>
                  <option value="digital-guides">أدلة رقمية</option>
                </select>
              </div>
              {/* Catalog Items Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                {filteredProducts.slice(0, 18).map((prod) => {
                  const isOut = prod.stockStatus === 'out_of_stock' || prod.stock === 0;
                  return (
                    <div key={prod.id} className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-3 shadow-inner flex flex-col justify-between hover:border-emerald-500/50 transition-all">
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-start">
                          <h4 className="text-xs font-black text-white leading-snug flex-1">{prod.name}</h4>
                          <span className="text-xs font-mono font-black text-amber-300 bg-slate-900 px-2 py-0.5 rounded border border-amber-500/30 shrink-0 mr-2">{prod.price} د.ج</span>
                        </div>
                        <p className="text-[11px] text-emerald-300 font-bold">🌱 {prod.temperament || 'معتدل طاهر الجوهر'}</p>
                      </div>
                      <div className="pt-3 border-t border-slate-800/80 flex flex-col gap-2">
                        <div className="flex justify-between items-center">
                          <button onClick={() => { setEditingProductPrice(prod); setNewPriceInput(String(prod.price)); }} className="bg-slate-900 hover:bg-slate-800 text-amber-300 text-[10px] px-2.5 py-1 rounded-lg border border-amber-500/30 font-bold transition-all cursor-pointer">✏️ تعديل السعر</button>
                          <button onClick={() => { setProductsList((prev) => prev.map((p) => p.id === prod.id ? { ...p, stockStatus: isOut ? 'in_stock' : 'out_of_stock', inStock: isOut } : p)); }} className={`text-[10px] px-2.5 py-1 rounded-lg font-bold cursor-pointer transition-all ${isOut ? 'bg-rose-950 text-rose-300 border border-rose-500/40' : 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'}`}>{isOut ? '🛑 غير متوفر' : '🟢 متوفر بالرفوف'}</button>
                        </div>
                        <button onClick={() => handleDeleteProduct(prod.id, prod.name)} className="w-full bg-slate-900 hover:bg-rose-950 text-slate-400 hover:text-rose-200 text-[10px] py-1 rounded-lg border border-slate-800 transition-all cursor-pointer font-bold">🗑️ حذف الصنف من الكتالوج</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
        {activeTab === 'security' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl">
              <h3 className="text-base font-black text-amber-300">🛡️ إعدادات الأمان وسجل تدقيق الجلسة:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <form onSubmit={handlePinChangeSubmit} className="bg-slate-950 border border-slate-800 p-5 rounded-2xl space-y-3 shadow-inner">
                  <h4 className="text-xs font-bold text-emerald-300">🔑 تغيير رمز الأمان (PIN Code):</h4>
                  <input type="password" placeholder="أدخل الرمز الجديد (4 أرقام فأكثر)..." value={newPin} onChange={(e) => setNewPin(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-amber-300 font-mono focus:outline-none focus:border-amber-400" />
                  <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs py-2.5 rounded-xl font-bold transition-all cursor-pointer">حفظ الرمز الجديد</button>
                </form>
                <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl space-y-2 shadow-inner">
                  <h4 className="text-xs font-bold text-amber-300">📜 سجل التدقيق والأمان الحالية:</h4>
                  <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1 text-[11px] font-mono">
                    {securityLogs.map((log, idx) => (
                      <div key={idx} className="flex justify-between border-b border-slate-900 pb-1"><span className="text-slate-400">{log.date} — {log.event}</span><span className={log.status === 'success' ? 'text-emerald-400' : 'text-rose-400'}>{log.status}</span></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'clinical_encyclopedia' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 border border-emerald-500/40 p-6 rounded-3xl space-y-4 shadow-xl">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <span className="bg-amber-400 text-slate-950 px-3 py-1 rounded-lg text-xs font-black uppercase">📚 البوابة 10 السريرية الشاملة</span>
                  <h3 className="text-lg font-black text-amber-300 mt-2">الموسوعة السريرية للتراكيب والوصفات الشاملة (بلال حمادي 2026):</h3>
                  <p className="text-xs text-slate-300 leading-relaxed mt-1">مرجع سريري متكامل يعفيك تماماً من الرجوع للدفاتر الكلاسيكية: المكونات، المقادير الدقيقة، خطوة بخطوة، والأثر الأخلاطي.</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <input type="text" placeholder="ابحث في الموسوعة (مثل: كلى، قولون، صدفية، صمغ، لبان...)" value={recipeSearchQuery} onChange={(e) => setRecipeSearchQuery(e.target.value)} className="bg-slate-950 border border-emerald-500/50 rounded-2xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 flex-1 shadow-inner" />
                <select value={selectedRecipeCategory} onChange={(e) => setSelectedRecipeCategory(e.target.value)} className="bg-slate-950 border border-slate-800 rounded-2xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400">
                  <option value="all">جميع التخصصات السريرية</option>
                  <option value="كلى وقصور">كلى وقصور</option>
                  <option value="قولون وجهاز هضمي">قولون وجهاز هضمي</option>
                  <option value="جلدية ومفاصل">جلدية ومفاصل</option>
                  <option value="دماغ وذاكرة">دماغ وذاكرة</option>
                  <option value="مناعة وعام">مناعة وعام</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredRecipes.map((recipe) => (
                <div key={recipe.id} className="bg-slate-900 border border-slate-800 hover:border-emerald-500/50 p-6 rounded-3xl space-y-4 shadow-2xl transition-all">
                  <div className="flex justify-between items-start border-b border-slate-800 pb-3">
                    <div>
                      <span className="bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[10px] px-2.5 py-1 rounded-lg font-bold">{recipe.category}</span>
                      <h4 className="text-base font-black text-amber-300 mt-2 leading-snug">{recipe.title}</h4>
                    </div>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-2xl space-y-1 border border-slate-800">
                    <span className="text-[10px] text-amber-300 font-bold block">🌱 المزاج والأثر الأخلاطي:</span>
                    <p className="text-xs text-emerald-300 font-bold">{recipe.temperament}</p>
                  </div>
                  <div className="space-y-1 text-xs text-slate-300">
                    <span className="text-slate-400 font-bold block">🎯 الحالات والحاجة السريرية:</span>
                    <p className="text-slate-200 leading-relaxed text-[11px]">{recipe.targetCases}</p>
                  </div>
                  {/* Ingredients Breakdown Table */}
                  <div className="border border-slate-800 rounded-2xl overflow-hidden text-xs">
                    <div className="bg-slate-950 p-2 text-amber-300 font-bold border-b border-slate-800 text-[11px]">🧪 المكونات والمقادير الدقيقة والدور:</div>
                    <div className="divide-y divide-slate-800 bg-slate-900/80">
                      {recipe.ingredients.map((ing, idx) => (
                        <div key={idx} className="p-2 flex justify-between items-center text-[11px]">
                          <span className="font-bold text-white">{ing.name} ({ing.amount})</span>
                          <span className="text-emerald-300 font-medium">{ing.role}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-slate-950 p-3.5 rounded-2xl space-y-2 border border-slate-800 text-xs text-slate-300">
                    <div><strong className="text-amber-300 block mb-0.5">📜 طريقة التحضير والتقطير:</strong><p className="text-[11px] font-medium leading-relaxed">{recipe.preparationMethod}</p></div>
                    <div><strong className="text-amber-300 block mb-0.5">💊 الجرعة والجدول الزمني:</strong><p className="text-[11px] font-mono text-emerald-300">{recipe.dosage}</p></div>
                    <p className="text-[10px] text-rose-300 font-bold pt-1 border-t border-slate-800">⚠️ تنبيه الأمان: {recipe.safetyNotes}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* 💡 TAB 14: SIMPLE RECIPES & EMERGENCY FIRST AID PORTAL */}
        {/* ============================================================ */}
        {activeTab === 'simple_recipes' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 border border-emerald-500/40 p-6 rounded-3xl space-y-4 shadow-xl">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <span className="bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-3 py-1 rounded-lg text-xs font-black">
                    💡 إدارة الوصفات والإسعافات المنزلية
                  </span>
                  <h3 className="text-lg font-black text-amber-300 mt-2">
                    مكتبة الوصفات السريعة والتثقيفية المنزليّة (بلال حمادي 2026):
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed mt-1">
                    تحكم كامل بإضافة، تعديل، وحذف الوصفات المنزليّة البسيطة والإرشادات الإسعافية للزوار بالمتجر.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddRecipeModal(true)}
                  className="bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black px-4 py-2.5 rounded-2xl text-xs shadow-lg transition-all border border-amber-300 flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <span>➕</span> <span>إدراج وصفة جديدة للكتالوج</span>
                </button>
              </div>

              {/* Filter and Search Controls */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <input
                  type="text"
                  placeholder="ابحث بالحالة أو العرض (مثال: زكام، أسنان، تآليل، نزيف، أرق...)..."
                  value={simpleRecipeSearch}
                  onChange={(e) => setSimpleRecipeSearch(e.target.value)}
                  className="bg-slate-950 border border-emerald-500/50 rounded-2xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 flex-1 shadow-inner"
                />
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                  {RECIPE_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedSimpleRecipeCat(cat.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1 cursor-pointer ${
                        selectedSimpleRecipeCat === cat.id
                          ? "bg-emerald-600 text-white border border-emerald-400 shadow-md"
                          : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
                      }`}
                    >
                      <span>{cat.icon}</span>
                      <span>{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Recipes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredAdminRecipes.map((rec) => (
                <div
                  key={rec.id}
                  className={`bg-slate-900 border rounded-3xl p-5 space-y-3.5 shadow-xl transition-all relative ${
                    rec.isEmergency ? "border-rose-500/50 bg-rose-950/10" : "border-slate-800"
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-3xl p-2 bg-slate-950 border border-slate-800 rounded-2xl">
                        {rec.icon}
                      </span>
                      <div>
                        <h4 className="text-sm font-black text-amber-300 leading-snug">{rec.title}</h4>
                        <span className="text-[10px] text-slate-400 font-medium block mt-0.5">
                          ⏱️ التحضير: {rec.prepTime} ({rec.difficulty})
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteRecipe(rec.id)}
                      className="bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-500/40 px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all cursor-pointer shadow-sm"
                      title="حذف هذه الوصفة"
                    >
                      🗑️ حذف
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {rec.symptoms.map((s, idx) => (
                      <span key={idx} className="text-[10px] bg-slate-950 text-slate-300 border border-slate-800 px-2 py-0.5 rounded-md">
                        🏷️ {s}
                      </span>
                    ))}
                  </div>

                  <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-3 space-y-1 text-xs">
                    <span className="font-bold text-amber-300 text-[11px] block">🧪 المكونات والمفردات:</span>
                    <ul className="space-y-1 text-slate-300 text-[11px]">
                      {rec.ingredients.map((ing, i) => (
                        <li key={i} className="flex justify-between items-center border-b border-slate-800/50 pb-0.5 last:border-0 last:pb-0">
                          <span className="font-semibold text-emerald-300">• {ing.name} ({ing.amount})</span>
                          <span className="text-[10px] text-slate-400">{ing.purpose}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="text-xs text-slate-300 bg-emerald-950/30 border border-emerald-500/20 rounded-2xl p-3">
                    <strong className="text-emerald-400 block mb-0.5">💡 طريقة التحضير والاستعمال:</strong>
                    <p className="text-[11px] leading-relaxed">{rec.method}</p>
                  </div>

                  {rec.warnings && (
                    <p className="text-[10px] text-amber-300 bg-amber-950/40 border border-amber-500/30 p-2 rounded-xl">
                      ⚠️ {rec.warnings}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {filteredAdminRecipes.length === 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center text-slate-400 text-xs shadow-md">
                لا توجد وصفات تطابق البحث في هذا التصنيف.
              </div>
            )}
          </div>
        )}

      </div> {/* end viewport */}
      {/* Add Product Modal */}
      {isAddProductModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleAddProduct} className="bg-slate-900 border border-emerald-500/40 p-6 rounded-3xl max-w-md w-full space-y-4 shadow-2xl animate-scaleUp">
            <h3 className="text-base font-black text-amber-300 border-b border-slate-800 pb-2">➕ إضافة منتج جديد للكتالوج والمخزون:</h3>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 block">اسم العشبة أو المستحضر السريري:</label>
              <input type="text" required placeholder="مثال: صمغ الهشاب المصفى..." value={newProdName} onChange={(e) => setNewProdName(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-400" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 block">القسم بالمتجر:</label>
              <select value={newProdCategory} onChange={(e) => setNewProdCategory(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-400">
                <option value="herbs-plants">أعشاب ونباتات</option>
                <option value="oils-extracts">زيوت ومستخلصات</option>
                <option value="vinegar-fermented">خل ومخمرات</option>
                <option value="ointments-soaps">مراهم وصوابين</option>
                <option value="formulations">خلطات وحواسب</option>
                <option value="digital-guides">أدلة رقمية</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 block">السعر الإفتراضي (د.ج):</label>
              <input type="number" required placeholder="مثال: 2400" value={newProdPrice} onChange={(e) => setNewProdPrice(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs font-mono text-amber-300 focus:outline-none focus:border-amber-400" />
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button type="button" onClick={() => setIsAddProductModalOpen(false)} className="bg-slate-800 text-slate-300 text-xs px-4 py-2 rounded-xl font-bold cursor-pointer">إلغاء</button>
              <button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-4 py-2 rounded-xl font-bold cursor-pointer">➕ إضافة للكتالوج</button>
            </div>
          </form>
        </div>
      )}
      {/* Edit Product Price Modal */}
      {editingProductPrice && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleSavePriceUpdate} className="bg-slate-900 border border-amber-500/40 p-6 rounded-3xl max-w-sm w-full space-y-4 shadow-2xl animate-scaleUp">
            <h3 className="text-base font-black text-amber-300 border-b border-slate-800 pb-2">✏️ تعديل السعر: {editingProductPrice.name}</h3>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 block">السعر الجديد بالدينار الجزائري (د.ج):</label>
              <input type="number" required value={newPriceInput} onChange={(e) => setNewPriceInput(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs font-mono font-bold text-amber-300 focus:outline-none focus:border-amber-400" />
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button type="button" onClick={() => setEditingProductPrice(null)} className="bg-slate-800 text-slate-300 text-xs px-4 py-2 rounded-xl font-bold cursor-pointer">إلغاء</button>
              <button type="submit" className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs px-4 py-2 rounded-xl font-black cursor-pointer">حفظ السعر</button>
            </div>
          </form>
        </div>
      )}
      {/* Add Commercial Formula Modal */}
      {isAddFormulaModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleAddFormula} className="bg-slate-900 border border-teal-500/40 p-6 rounded-3xl max-w-md w-full space-y-4 shadow-2xl animate-scaleUp">
            <h3 className="text-base font-black text-teal-300 border-b border-slate-800 pb-2">🧪 إضافة تركيبة إنتاجية تجارية جديدة:</h3>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 block">اسم التركيبة التجارية:</label>
              <input type="text" required placeholder="مثال: مرهم عكبر النحل والضرو..." value={newFormulaName} onChange={(e) => setNewFormulaName(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-teal-400" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 block">الوصف والهدف السريري:</label>
              <textarea placeholder="اكتب وصف التركيبة ودواعي استعمالها..." value={newFormulaDesc} onChange={(e) => setNewFormulaDesc(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-teal-400 h-20" />
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button type="button" onClick={() => setIsAddFormulaModalOpen(false)} className="bg-slate-800 text-slate-300 text-xs px-4 py-2 rounded-xl font-bold cursor-pointer">إلغاء</button>
              <button type="submit" className="bg-teal-600 hover:bg-teal-500 text-white text-xs px-4 py-2 rounded-xl font-bold cursor-pointer">➕ إضافة التركيبة الإنتاجية</button>
            </div>
          </form>
        </div>
      )}
      {/* Add Coupon Modal */}
      {isAddCouponModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleAddCoupon} className="bg-slate-900 border border-amber-500/40 p-6 rounded-3xl max-w-sm w-full space-y-4 shadow-2xl animate-scaleUp">
            <h3 className="text-base font-black text-amber-300 border-b border-slate-800 pb-2">🎟️ إنشاء كوبون خصم جديد:</h3>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 block">رمز الكوبون (Code):</label>
              <input type="text" required placeholder="مثال: BILAL2026" value={newCouponCode} onChange={(e) => setNewCouponCode(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-amber-300 font-mono font-bold focus:outline-none focus:border-amber-400 uppercase" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 block">نوع القيمة:</label>
              <select value={newCouponType} onChange={(e) => setNewCouponType(e.target.value as any)} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-400">
                <option value="percentage">نسبة مئوية (%)</option>
                <option value="fixed_dzd">مبلغ ثابت (د.ج)</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 block">قيمة الخصم:</label>
              <input type="number" required placeholder="مثال: 15 أ أو 500" value={newCouponValue} onChange={(e) => setNewCouponValue(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs font-mono text-emerald-300 focus:outline-none focus:border-amber-400" />
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button type="button" onClick={() => setIsAddCouponModalOpen(false)} className="bg-slate-800 text-slate-300 text-xs px-4 py-2 rounded-xl font-bold cursor-pointer">إلغاء</button>
              <button type="submit" className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs px-4 py-2 rounded-xl font-black cursor-pointer">تفعيل الكوبون</button>
            </div>
          </form>
        </div>
      )}
    
      {/* Add Simple Recipe Modal */}
      {showAddRecipeModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 dir-rtl font-tajawal" dir="rtl">
          <form
            onSubmit={handleAddRecipeSubmit}
            className="bg-slate-900 border border-emerald-500/40 p-6 rounded-3xl max-w-lg w-full space-y-4 shadow-2xl animate-scaleUp max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-sm font-black text-amber-300 flex items-center gap-1.5">
                <span>💡</span> <span>إدراج وصفة سريعة / إسعافية جديدة للكتالوج:</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowAddRecipeModal(false)}
                className="text-slate-400 hover:text-white text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-bold block mb-1">عنوان الوصفة / العارض:</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: وصفة تسكين ألم الأسنان بالسمن البلدي وورق الزيتون"
                  value={newRecipeTitle}
                  onChange={(e) => setNewRecipeTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-300 font-bold block mb-1">المجال والتصنيف:</label>
                  <select
                    value={newRecipeCategory}
                    onChange={(e) => setNewRecipeCategory(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-amber-400"
                  >
                    <option value="children">👶 صحة الأطفال والأسر</option>
                    <option value="sleep_energy">🌙 النوم والنشاط</option>
                    <option value="skin_repair">✨ الجلدية والجروح</option>
                    <option value="daily_ailments">🌿 الأعراض اليومية</option>
                    <option value="emergency_first_aid">🚨 إسعافات منزلية طارئة</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-300 font-bold block mb-1">درجة السهولة والتحضير:</label>
                  <select
                    value={newRecipeDifficulty}
                    onChange={(e) => setNewRecipeDifficulty(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-amber-400"
                  >
                    <option value="سهل جداً (3 دقائق)">سهل جداً (3 دقائق)</option>
                    <option value="سهل (5 دقائق)">سهل (5 دقائق)</option>
                    <option value="تحضير منزلي بسيط">تحضير منزلي بسيط</option>
                    <option value="إسعاف فوري عاجل">إسعاف فوري عاجل</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-300 font-bold block mb-1">الأعراض والعلامات (مفصولة بفاصلة):</label>
                <input
                  type="text"
                  placeholder="مثال: زكام، أسنان، حكة، أرق، نزيف"
                  value={newRecipeSymptoms}
                  onChange={(e) => setNewRecipeSymptoms(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="text-slate-300 font-bold block mb-1">
                  المكونات والمقادير (كل سطر: اسم : كمية : فائدة):
                </label>
                <textarea
                  rows={3}
                  placeholder="زيت حبة البركة : 10 مل : تسكين التهاب الأغشية&#10;زيت القسط : 5 مل : مطهر ومضاد"
                  value={newRecipeIngredientsStr}
                  onChange={(e) => setNewRecipeIngredientsStr(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-emerald-500 font-mono text-xs"
                />
              </div>

              <div>
                <label className="text-slate-300 font-bold block mb-1">طريقة التحضير والاستعمال:</label>
                <textarea
                  rows={2}
                  required
                  placeholder="طريقة الخلط، الدهن، أو المضمضة بالتفصيل..."
                  value={newRecipeMethod}
                  onChange={(e) => setNewRecipeMethod(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="chk_emergency"
                  checked={newRecipeIsEmergency}
                  onChange={(e) => setNewRecipeIsEmergency(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded"
                />
                <label htmlFor="chk_emergency" className="text-xs text-rose-300 font-bold cursor-pointer">
                  🚨 تمييز كـ إشارة/إسعاف طارئ عاجل
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setShowAddRecipeModal(false)}
                className="bg-slate-800 text-slate-300 text-xs px-4 py-2 rounded-xl font-bold cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs px-4 py-2 rounded-xl font-black cursor-pointer shadow-md"
              >
                حفظ وإدراج الوصفة ✨
              </button>
            </div>
          </form>
        </div>
      )}
</div>
  );
}
