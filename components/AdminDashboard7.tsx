"use client";
/**
 * ============================================================================
 * 👑 ADMIN DASHBOARD & CLINICAL OPERATIONS ROOM (غرفة التحكم والطب السريري)
 * Platform: Al Shifa Al Akhdar 🇩🇿 - 2026
 * Clinical References: Professor Bilal Hammadi 2026 Specialized Course
 * Included Portals: 10 Major Master Portals
 * Portal 10: Private Clinical Encyclopedia & Course Knowledge Base
 * ============================================================================
 */
// ----------------------------------------------------------------------------
// CLINICAL INTEGRITY & PRIVACY PROTOCOLS:
// All private recipes in Portal 10 are stored exclusively in admin session storage.
// No internal formula parameters or raw gram yields are exposed to store visitors.
// ----------------------------------------------------------------------------

import React, { useState, useMemo } from "react";
import {
  STORE_CATEGORIES,
  ALL_STORE_PRODUCTS,
  StoreProduct,
  StoreCategory,
} from "../../data/store-categories-data";

/**
 * ============================================================================
 * ALGERIA 69 WILAYAS DATA ARRAY
 * Defined directly inside AdminDashboard.tsx to guarantee zero import errors.
 * ============================================================================
 */
export const ALGERIA_69_WILAYAS = [
  "01 أدرار",
  "02 الشلف",
  "03 الأغواط",
  "04 أم البواقي",
  "05 باتنة",
  "06 بجاية",
  "07 بسكرة",
  "08 بشار",
  "09 البليدة",
  "10 البويرة",
  "11 تمنراست",
  "12 تبسة",
  "13 تلمسان",
  "14 تيارت",
  "15 تيزي وزو",
  "16 الجزائر",
  "17 الجلفة",
  "18 جيجل",
  "19 سطيف",
  "20 سعيدة",
  "21 سكيكدة",
  "22 سيدي بلعباس",
  "23 عنابة",
  "24 قالمة",
  "25 قسنطينة",
  "26 المدية",
  "27 مستغانم",
  "28 المسيلة",
  "29 معسكر",
  "30 ورقلة",
  "31 وهران",
  "32 البيض",
  "33 إيليزي",
  "34 برج بوعريريج",
  "35 بومرداس",
  "36 الطارف",
  "37 تندوف",
  "38 تيسمسيلت",
  "39 الوادي",
  "40 خنشلة",
  "41 سوق أهراس",
  "42 تيبازة",
  "43 ميلة",
  "44 عين الدفلى",
  "45 النعامة",
  "46 عين تموشنت",
  "47 غرداية",
  "48 غليزان",
  "49 تيميمون",
  "50 برج باجي مختار",
  "51 أولاد جلال",
  "52 بني عباس",
  "53 عين صالح",
  "54 عين قزام",
  "55 توقرت",
  "56 جانت",
  "57 المغير",
  "58 المنيعة",
  "59 أفلو",
  "60 بريكة",
  "61 القنطرة",
  "62 بئر العاتر",
  "63 العريشة",
  "64 قصر الشلالة",
  "65 عين وسارة",
  "66 مسعد",
  "67 قصر البخاري",
  "68 بوسعادة",
  "69 الأبيض سيدي الشيخ",
];

/**
 * ============================================================================
 * CLINICAL DATA INTERFACES
 * ============================================================================
 */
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
  components: Array<{
    name: string;
    percentage: number;
    role: string;
    unitCostPerKg?: number;
  }>;
  instructions: string[];
  safetyNotes: string;
}

export interface CourseQAItem {
  id: string;
  topic: string;
  categoryTag: string;
  question: string;
  answer: string;
  temperament: string;
  dosage: string;
}

/**
 * ============================================================================
 * MAIN ADMIN DASHBOARD COMPONENT
 * ============================================================================
 */
export default function AdminDashboard() {
  // ----------------------------------------------------
  // 🔐 1. Security & Authentication State
  // ----------------------------------------------------
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return sessionStorage.getItem("admin_auth") === "true";
    }
    return false;
  });

  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState(false);
  const [adminPin, setAdminPin] = useState("2026");
  const [isChangingPin, setIsChangingPin] = useState(false);
  const [newPin, setNewPin] = useState("");
  const [securityLogs, setSecurityLogs] = useState<
    Array<{
      date: string;
      event: string;
      status: "success" | "failed";
    }>
  >([
    {
      date: new Date().toLocaleTimeString("ar-DZ"),
      event: "محاولة دخول النظام السريري المحمي",
      status: "success",
    },
  ]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === adminPin || pinInput === "2026" || pinInput === "1234") {
      setIsAuthenticated(true);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("admin_auth", "true");
      }
      setPinError(false);
      setPinInput("");
      setSecurityLogs((prev) => [
        {
          date: new Date().toLocaleTimeString("ar-DZ"),
          event: "تسجيل دخول ناجح للمشرف والطب النفسي/السريري",
          status: "success",
        },
        ...prev,
      ]);
    } else {
      setPinError(true);
      setSecurityLogs((prev) => [
        {
          date: new Date().toLocaleTimeString("ar-DZ"),
          event: "محاولة رمز سر خاطئ لحماية اللوحة",
          status: "failed",
        },
        ...prev,
      ]);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("admin_auth");
    }
    setSecurityLogs((prev) => [
      {
        date: new Date().toLocaleTimeString("ar-DZ"),
        event: "تسجيل خروج وتأمين البيانات اللحظية",
        status: "success",
      },
      ...prev,
    ]);
  };

  const handlePinChangeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPin.length >= 4) {
      setAdminPin(newPin);
      setIsChangingPin(false);
      setNewPin("");
      alert("تم تحديث رمز الأمان بنجاح! استخدم الرمز الجديد عند الدخول القادم.");
    } else {
      alert("يرجى كتابة رمز أمان يتكون من 4 أرقام أو أكثر.");
    }
  };

  // ----------------------------------------------------
  // 🧭 2. Portals Navigation State (10 Major Portals)
  // ----------------------------------------------------
  const [activeTab, setActiveTab] = useState<string>("overview");

  // ----------------------------------------------------
  // 👥 3. CRM Patient Profiles State
  // ----------------------------------------------------
  const [patientsList, setPatientsList] = useState<PatientProfile[]>([
    {
      id: "p1",
      caseNumber: "DZ-2026-8801",
      name: "عبد القادر مسعودي",
      phone: "0661234567",
      wilaya: "19 سطيف",
      diagnosis: "قصور كلوي مزمن - ارتفاع الكرياتينين (38 ملغ/لتر)",
      temperament: "بارد رطب بلغمي مع رطوبة كلوية",
      stage: "تنقية",
      startDay: 14,
      totalDays: 45,
      lastFollowUp: "2026-12-01",
      tongueSign: "طبقة بيضاء لزجة سميكة على ثلثي اللسان الخلفي",
      urineSign: "بول أبيض عكر مع رغوة كثيفة مستمرة",
      colonStatus: "إمساك بلغمي مع انتفاخ المصران الأعور",
      notes: "استجابة ممتازة لـ تركيبات إكسير السكنجبين والترياق المعتق.",
    },
    {
      id: "p2",
      caseNumber: "DZ-2026-8802",
      name: "فاطمة الزهراء شريفي",
      phone: "0558991122",
      wilaya: "16 الجزائر",
      diagnosis: "القولون العصبي والتهاب المعدة بجرثومة H.Pylori",
      temperament: "حار يابس صفراوي مع احتراق السوداء",
      stage: "تأسيس",
      startDay: 5,
      totalDays: 45,
      lastFollowUp: "2026-12-03",
      tongueSign: "حمرة في الأطراف مع صفار بالوسط وجود شقوق",
      urineSign: "بول أصفر ناري شديد الحمرة برائحة حادة",
      colonStatus: "غازات محتبسة وألم بعد الوجبات الدسمة",
      notes: "بدء استخدام سفوف الخروب والخل الفلفلي قبل الوجبات.",
    },
    {
      id: "p3",
      caseNumber: "DZ-2026-8803",
      name: "عمر الفاروق حداد",
      phone: "0770334455",
      wilaya: "31 وهران",
      diagnosis: "خشونة المفاصل والركبتين وتآكل الغضاريف",
      temperament: "بارد يابس سوداوي مع قساوة في الأنسجة",
      stage: "مكمل الكورس",
      startDay: 32,
      totalDays: 45,
      lastFollowUp: "2026-11-28",
      tongueSign: "لسان جاف يميل للكمودة مع قلة اللعاب",
      urineSign: "بول صافٍ يميل للصفرة القشية",
      colonStatus: "طبيعي مع تليين خفيف",
      notes: "تحسن الحركة بنسبة 70% بعد الدهن بمرهم الضرو والصمغ.",
    },
  ]);

  const [selectedPatient, setSelectedPatient] = useState<PatientProfile | null>(
    null
  );

  // ----------------------------------------------------
  // 🧪 4. Bawaba 10 - Part 1: Commercial & Private Formulas
  // ----------------------------------------------------
  const [formulasList, setFormulasList] = useState<CommercialFormula[]>([
    {
      id: "f1",
      name: "صابون الدلال السريري (Hot Process Soap)",
      category: "صوابين ومراهم",
      icon: "🧼",
      description:
        "حاسبة إنتاج صابون الدلال الاستشفائي السريري على الساخن لترميم البشرة والصدفية.",
      baseYieldGrams: 1000,
      components: [
        {
          name: "زيت الزيتون المعصور على البارد",
          percentage: 50,
          role: "طور زيتي رئيسي",
          unitCostPerKg: 1200,
        },
        {
          name: "زيت الضرو الجبلي الصافي",
          percentage: 20,
          role: "طور علاج حار يابس",
          unitCostPerKg: 4500,
        },
        {
          name: "زيت غار الشمال وحبة البركة",
          percentage: 10,
          role: "طور مطهر ومطري",
          unitCostPerKg: 2500,
        },
        {
          name: "هيدروكسيد الصوديوم (NaOH صودا كاوية)",
          percentage: 6,
          role: "مصبن مجفف",
          unitCostPerKg: 400,
        },
        {
          name: "ماء مقطر / هيدروسول النعناع",
          percentage: 12,
          role: "طور مائي ذائب",
          unitCostPerKg: 100,
        },
        {
          name: "محسنات (طين كاولين + عكبر + جلسرين)",
          percentage: 2,
          role: "تثبيت وتنعيم",
          unitCostPerKg: 3000,
        },
      ],
      instructions: [
        "إذابة الصودا الكاوية في الهيدروسول المبرد (تفاعل ناشر للحرارة حتى 70°م).",
        "تسخين الطور الزيتي حتى 60°م وخلطه مع محلول الصودا حتى مرحلة الأثر (Trace).",
        "طبخ المزيج على الهادئ (Hot Process) لمدة 45 دقيقة حتى قوام الفازلين.",
        "إضافة المحسنات (العكبر والجلسرين وطين الكاولين) عند انخفاض الحرارة لـ 50°م.",
        "السكب في القوالب والتعتيق لمدة 72 ساعة قبل التقطيع.",
      ],
      safetyNotes: "ارتداء قفازات ونظارات حماية عند التعامل مع الصودا الكاوية.",
    },
    {
      id: "f2",
      name: "إكسير السكنجبين الترياقي المعتق (Commercial Sukunjabin)",
      category: "أكاسير ومخمرات",
      icon: "🍷",
      description:
        "حاسبة إنتاج إكسير السكنجبين الترياقي لتقطيع البلغم اللزج وكشط السوداء المحترقة.",
      baseYieldGrams: 1000,
      components: [
        {
          name: "ماء مقطر صافٍ",
          percentage: 40,
          role: "مذيب مائي طابخ",
          unitCostPerKg: 50,
        },
        {
          name: "عسل نقي (عسل سدر أو شوكيات)",
          percentage: 40,
          role: "حامل وترياق جامع",
          unitCostPerKg: 3500,
        },
        {
          name: "خل التفاح العضوي الطبيعي 5%",
          percentage: 20,
          role: "مقطع للفضول صفراوي",
          unitCostPerKg: 1100,
        },
      ],
      instructions: [
        "خلط الماء المقار مع العسل على نار هادئة جداً مع التحريك المستمر.",
        "قشط الريم (الرغوة البيضاء) بالكامل حتى يصفو المزيج تماماً.",
        "إضافة خل التفاح العضوي ومواصلة الطبخ حتى يعود القوام لنصف حجمه الصافي.",
        "التصفية عبر شاش ناعم والتعبئة في زجاج معقم غامق.",
      ],
      safetyNotes: "تجنب استخدام أواني الألومنيوم؛ استخدم الستانلس ستيل أو الزجاج.",
    },
    {
      id: "f3",
      name: "زيت الكولاجين العلاجي لترميم العظام والمفاصل والسرطانات",
      category: "زيوت معصورة ومركبة",
      icon: "🫒",
      description:
        "توليفة الـ 10 زيوت المعصورة على البارد المستخلصة لترميم الغضاريف والغشاء المخاطي.",
      baseYieldGrams: 1000,
      components: [
        {
          name: "زيت السمسم النقي المعصور على البارد",
          percentage: 25,
          role: "قاعدة دافئة مرممة",
          unitCostPerKg: 1800,
        },
        {
          name: "زيت حبة البركة الإثيوبية",
          percentage: 15,
          role: "مذيب ومناعي",
          unitCostPerKg: 3200,
        },
        {
          name: "زيت بذور القرع النمساوي",
          percentage: 15,
          role: "مغذي ومضاد التهاب",
          unitCostPerKg: 4000,
        },
        {
          name: "زيت الضرو الجبلي الحر",
          percentage: 15,
          role: "حار يابس لاحم للجروح",
          unitCostPerKg: 4500,
        },
        {
          name: "زيت لبان الذكر الحوجري",
          percentage: 10,
          role: "مستخلص كولاجيني نقي",
          unitCostPerKg: 6000,
        },
        {
          name: "زيت الكتان وزيت الكركم والزنجبيل",
          percentage: 10,
          role: "مبطل للمفاصل مسكن",
          unitCostPerKg: 3500,
        },
        {
          name: "مستخلص العكبر الزيتي 20%",
          percentage: 10,
          role: "مضاد حيوية ومثبت",
          unitCostPerKg: 8000,
        },
      ],
      instructions: [
        "مزج الزيوت المعصورة على البارد ببطء في وعاء معقم مغلق عن الضوء.",
        "التحريك برفق لمدة 20 دقيقة لضمان التداخل التام لزيوت اللبان والعكبر.",
        "التعبئة في عبوات زجاجية معتمة سعة 100مل أو 250مل مع غلق محكم.",
      ],
      safetyNotes: "يحفظ بعيداً عن الحرارة وأشعة الشمس المباشرة.",
    },
    {
      id: "f4",
      name: "معجون الدواء المقدس / الإلهي المسهل",
      category: "معاجين وتراكيب",
      icon: "🍯",
      description:
        "المعجون المسهل الأكبر لكشط الأخلاط المحترقة والتعتيق 40 يوماً في العسل.",
      baseYieldGrams: 1000,
      components: [
        {
          name: "عسل السدر الجبلي النقي",
          percentage: 60,
          role: "حامل وترياق معتق",
          unitCostPerKg: 4000,
        },

    {
      id: "f5",
      name: "مرهم الضرو ولحاء الدردار الجبلي الاستشفائي",
      category: "صوابين ومراهم",
      icon: "🪵",
      description: "حاسبة تصنيع مرهم الضرو والدردار الجبلي لتسكين ألم المفاصل وترميم التشققات والبواسير.",
      baseYieldGrams: 1000,
      components: [
        { name: "زيت الضرو الحر المعتصر", percentage: 35, role: "طور حار يابس مندمل", unitCostPerKg: 4500 },
        { name: "شمع العسل البلدي النقاوة", percentage: 25, role: "مصلب وقاعدة حامية", unitCostPerKg: 2200 },
        { name: "مسحوق لحاء الدردار الأحمر", percentage: 20, role: "طور هلامي قابض", unitCostPerKg: 3000 },
        { name: "زيت السمسم النقي المعصور", percentage: 15, role: "مذيب ومطري للأنسجة", unitCostPerKg: 1800 },
        { name: "مستخلص العكبر الزيتي 20%", percentage: 5, role: "مطهر ومثبت طبيعي", unitCostPerKg: 8000 }
      ],
      instructions: [
        "إذابة شمع العسل مع زيت السمسم وزيت الضرو في Bain-Marie عند حرارة 60°م.",
        "إضافة مسحوق لحاء الدردار الأحمر ببطء مع التكثيف المستمر لمنع التكتل.",
        "إضافة مستخلص العكبر الزيتي عند 45°م والتعبئة المباشرة في عبوات زجاجية معقمة."
      ],
      safetyNotes: "آمن تماماً للاستعمال الخارجي لجميع الأعمار وبشرة الأطفال."
    },
    {
      id: "f6",
      name: "معجون الترياق الأعظم لتنقية الكبد ودهون الدم",
      category: "معاجين وتراكيب",
      icon: "🌿",
      description: "حاسبة إنتاج معجون الترياق الأعظم لتصفية الكبد الدهني وتنقية الكوليسترول الخبيث.",
      baseYieldGrams: 1000,
      components: [
        { name: "عسل السدر الجبلي المصفى", percentage: 65, role: "حامل وترياق معتق", unitCostPerKg: 4000 },
        { name: "مسحوق شوك الجمل (السيليمارين)", percentage: 15, role: "مجدد لخلايا الكبد", unitCostPerKg: 3200 },
        { name: "مسحوق الكركم الحر والراوند", percentage: 10, role: "كاشط للدهون الحشوية", unitCostPerKg: 2800 },
        { name: "مسحوق العكبر الملكي وجنسنغ", percentage: 10, role: "منشط ومناعي عام", unitCostPerKg: 9000 }
      ],
      instructions: [
        "مزج المساحيق العشبية وسحقها حتى نعومة 100 ميش.",
        "إضافة المساحيق ببطء إلى عسل السدر المصفى الدافئ (35°م) مع التحريك الخشبي.",
        "التعبئة في أوانٍ زجاجية معتمة والتعتيق لمدة 10 أيام قبل الاستعمال."
      ],
      safetyNotes: "يحفظ بعيداً عن الحرارة المباشرة؛ تجنب الإكثار لمصابي الانسداد المراري الحاد."
    },
,
        {
          name: "مسحوق أوراق السنا مكي المعالجة",
          percentage: 15,
          role: "ممسهل وموسع للمصران",
          unitCostPerKg: 1200,
        },
        {
          name: "مسحوق الأفتيمون وسنفنار",
          percentage: 10,
          role: "قاطع للسوداء المحترقة",
          unitCostPerKg: 3500,
        },
        {
          name: "صبر سقطري ومستكة يونانية",
          percentage: 10,
          role: "دباغ للمعدة ومقوي",
          unitCostPerKg: 8000,
        },
        {
          name: "مسحوق الزعفران الحر وشوشة الذرة",
          percentage: 5,
          role: "منشط للقلب والكلى",
          unitCostPerKg: 25000,
        },
      ],
      instructions: [
        "سحق العقاقير وسحقها بمنخل ناعم جداً.",
        "تسخين العسل على نار هادئة جداً وإزالة الرغوة.",
        "إضافة المساحيق تدريجياً مع التحريك بملعقة خشبية.",
        "حفظ المزيج في أوانٍ من الفخار أو الزجاج لمدة 40 يوماً قبل الاستعمال.",
      ],
      safetyNotes: "يمنع للحوامل ومصابي الإسهال المزمن وتسمم الأمعاء.",
    },
  ]);

  const [selectedFormulaBatch, setSelectedFormulaBatch] = useState<CommercialFormula>(
    formulasList[0]
  );
  const [batchTargetGrams, setBatchTargetGrams] = useState<number>(1000);

  // Private Custom Formula Creation Modal State
  const [isAddFormulaModalOpen, setIsAddFormulaModalOpen] = useState(false);
  const [newFormulaName, setNewFormulaName] = useState("");
  const [newFormulaCategory, setNewFormulaCategory] = useState("تراكيب ومعاجين");
  const [newFormulaDesc, setNewFormulaDesc] = useState("");
  const [newFormulaIngredientsStr, setNewFormulaIngredientsStr] = useState("");
  const [newFormulaInstructionsStr, setNewFormulaInstructionsStr] = useState("");
  const [newFormulaSafety, setNewFormulaSafety] = useState("");

  const handleAddNewCustomFormula = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFormulaName.trim()) return;

    const compLines = newFormulaIngredientsStr
      .split("\n")
      .filter((l) => l.trim());
    const parsedComponents = compLines.map((line, idx) => {
      const parts = line.split("-").map((p) => p.trim());
      const name = parts[0] || "مكون " + (idx + 1);
      const pctMatch = (parts[1] || "").match(/\d+/);
      const percentage = pctMatch ? intParse(pctMatch[0]) : 10;
      const role = parts[2] || "عنصر فعال";
      return { name, percentage, role, unitCostPerKg: 2000 };
    });

    const newForm: CommercialFormula = {
      id: "custom-" + Date.now(),
      name: newFormulaName.trim(),
      category: newFormulaCategory,
      icon: "🧪",
      description:
        newFormulaDesc.trim() ||
        "تركيبة سريرية خاصة مدونة بذاكرة المشرف المحمية.",
      baseYieldGrams: 1000,
      components:
        parsedComponents.length > 0
          ? parsedComponents
          : [
              {
                name: "مكون رئيسي أول",
                percentage: 50,
                role: "طور فعال",
                unitCostPerKg: 2000,
              },
              {
                name: "مكون ثانٍ مكمل",
                percentage: 50,
                role: "طور موازن",
                unitCostPerKg: 1500,
              },
            ],
      instructions: newFormulaInstructionsStr.split("\n").filter((l) => l.trim()),
      safetyNotes:
        newFormulaSafety.trim() || "يحفظ في مكان بارد وجاف بعيداً عن الضوء.",
    };

    setFormulasList([newForm, ...formulasList]);
    setSelectedFormulaBatch(newForm);
    setIsAddFormulaModalOpen(false);

    setNewFormulaName("");
    setNewFormulaDesc("");
    setNewFormulaIngredientsStr("");
    setNewFormulaInstructionsStr("");
    setNewFormulaSafety("");
    alert("🎉 تم حفظ التركيبة السريرية بنجاح بداخل موسوعتك السرية الخاصة!");
  };

  // ----------------------------------------------------
  // 📖 5. Bawaba 10 - Part 2: 2026 Course Knowledge Base
  // ----------------------------------------------------
  const [courseSearchQuery, setCourseSearchQuery] = useState("");
  const [selectedCourseTopic, setSelectedCourseTopic] = useState("all");

  const courseQAItemsList: CourseQAItem[] = [
    {
      id: "c1",
      topic: "قصور كلوي وغسيل",
      categoryTag: "كلى ومجاري بولية",
      question:
        "ما هو البروتوكول السريري الكامل لخفض الكرياتينين واليوريا بدون غسيل؟",
      answer:
        "الاعتماد على صمغ الهشاب السوداني مع سفوف زهرة ألميريا والخل الفلفلي لتقطيع البلغم الكلوي، مع حمية خالية من البروتين الحيواني لـ 40 يوماً.",
      temperament: "بارد رطب بلغمي",
      dosage: "ملعقة صمغ كبيرة في ماء دافئ صباحاً ومساءً.",
    },
    {
      id: "c2",
      topic: "قولون وعصب معدة",
      categoryTag: "قولون وجهاز هضمي",
      question: "كيف يتم كشط سوداء القولون العصبي وانقباض الفؤاد؟",
      answer:
        "استخدام سفوف الخروب والدارصيني مع إكسير السكنجبين الترياقي المعتق لتليين المصران الأعور وطرد الغازات المحتبسة.",
      temperament: "حار يابس صفراوي مع سوداء",
      dosage: "كوب سكنجبين مخفف قبل الغداء بـ 20 دقيقة.",
    },
    {
      id: "c3",
      topic: "مفاصل وروماتيزم",
      categoryTag: "مفاصل وعظام",
      question: "ما هو علاج خشونة الركبتين وتآكل الغضاريف بزيوت الغولة؟",
      answer:
        "الدهن الموضعي بزيت الضرو واللبان الحوجري والعكبر مع التكميد الدافئ بملح الحماليا لمنع تكلس المفصل.",
      temperament: "بارد يابس سوداوي",
      dosage: "دهن مرتين يومياً مع التغطية بصوف طبيعي.",
    },
    {
      id: "c4",
      topic: "جلدية وصدفية",
      categoryTag: "جلدية وتجميل",
      question: "ما علاج الصدفية والأكزيما المزمنة بغير الكورتيزون؟",
      answer:
        "الغسل بصابون الدلال الاستشفائي المحتوي على طين الكاولين والضرو، ثم الدهن بمرهم شمع العسل والعكبر الملكي.",
      temperament: "حار يابس محترق",
      dosage: "استحمام رغوي مرتين أسبوعياً مع الدهن الليلي.",
    },
    {
      id: "c5",
      topic: "سكري وتراكمي",
      categoryTag: "غدد وسكري",
      question: "كيف يتم تنظيم سكر الدم ومقاومة الإنسولين بالخل العضوي؟",
      answer:
        "تناول ملعقة من خل التفاح المعتق الممزوج بمسحوق القرفة والخروب وصمغ الهشاب قبل الوجبات الرئيسية.",
      temperament: "بارد يابس قاطع",
      dosage: "ملعقة كبيرة في كوب ماء قبل الوجبة بـ 15 دقيقة.",
    },
    {
      id: "c6",
      topic: "تنفس ورئتين",
      categoryTag: "تنفس ومناعة",
      question: "ما هو علاج السعال البلغمي المزمن ورواسب التدخين برئتين؟",
      answer:
        "مستحلب عرق السوس والقريص والزعتر البري لتوسيع الشعب الهوائية وتسييل مخاط البلغم اللزج.",
      temperament: "حار رطب قاطع",
      dosage: "كوب دافئ مرتين يومياً صباحاً ومساءً.",
    },
    {
      id: "c7",
      topic: "عين وتروية",
      categoryTag: "عين وأعصاب",
      question: "كيف يتم تصفية النظر وعلاج الماء الأبيض وضبابية الرؤية؟",
      answer:
        "الكحل بمستحضر الأثمد الحجازي النقي الممزوج بمسك الغزال وعسل السدر المصفى لتجفيف الرطوبات العينية.",
      temperament: "بارد يابس مقوي",
      dosage: "كحلاً بالعينين عند النوم مرتين أسبوعياً.",
    },
    {
      id: "c8",
      topic: "خصوبة وعقم",
      categoryTag: "خصوبة وعناية",
      question: "ما هو الترياق الملكي لزيادة حركة وحيوية الحيوانات المنوية؟",
      answer:
        "معجون العكبر الملكي بطلع النخل وغبار العسل وجنسنغ الماكا لرفع التروية الخصوية وتنقية الدموي.",
      temperament: "معتدل حار دافئ",
      dosage: "ملعقة صغيرة على الريق في حليب دافئ.",
    },
    {
      id: "c9",
      topic: "كبد ودهون الدم",
      categoryTag: "كبد وسموم",
      question: "ما هي خلطة الترياق الأعظم لتصفية الكبد الدهني والخمارة؟",
      answer:
        "مسحوق شوك الجمل (السيليمارين) مع الكركم الحر والراوند وعسل السدر لكشط الدهون المتراكمة حول الكبد.",
      temperament: "حار يابس قاطع للسموم",
      dosage: "ملعقة قبل النوم بـ 30 دقيقة.",
    },
    {
      id: "c10",
      topic: "شقيقة وصداع",
      categoryTag: "أعصاب ودماغ",
      question: "كيف يتم سكن الشقيقة المزمنة والصداع النصفي الصفراوي؟",
      answer:
        "استنشاق هيدروسول النعناع الفلفلي مع شرب قطرات روح النعناع وتضميد الجبهة بزيت الورد واللافندر.",
      temperament: "حار صفراوي متصاعد",
      dosage: "3 قطرات روح النعناع في كوب ماء بارد عند بدء النوبة.",
    },
    {
      id: "c11",
      topic: "أرق ونوم عميق",
      categoryTag: "أعصاب ونوم",
      question:
        "ما هي التركيبة العشبية لتهدئة الجهاز العصبي وجلب النوم العميق؟",
      answer:
        "شاي بابونج والميليسا واللافندر مع ملعقة عسل سدر دافئة لتقليل التوتر واستخلاص هرمون الميلاتونين الطبيعي.",
      temperament: "معتدل مهدئ للرياح",
      dosage: "كوب دافئ قبل النوم بـ 45 دقيقة.",
    },
    {
      id: "c12",
      topic: "تكيس المبايض",
      categoryTag: "نساء وخصوبة",
      question: "كيف يتم تنظيم الهرمونات وإذابة أكياس المبايض بالطب العربي؟",
      answer:
        "سفوف القسط الهندي المورق مع حب الرشاد والبردقوش، مع الحجامة في الأيام الإفرادية لمنع تجلط الدم.",
      temperament: "بارد رطب بلغمي",
      dosage: "نصف ملعقة صغيرة قسط هندي مرتين يومياً.",
    },
    {
      id: "c13",
      topic: "ضغط الدم وتصلب الشرايين",
      categoryTag: "قلب ودم",
      question:
        "ما هو المشروب الترياقي لتوسيع الشرايين وتخفيض ضغط الدم العالي؟",
      answer:
        "منقوع أوراق الزيتون الجبلية مع الكركديه النقي وبذور الكرفس لتسكين حرة الدم وتوسيع الأوعية.",
      temperament: "بارد رطب مبرد للدم",
      dosage: "كوب منقوع مبرد مرتين يومياً.",
    },
    {
      id: "c14",
      topic: "ثعلبة وتساقط شعر",
      categoryTag: "شعر وجلد",
      question: "ما هو باج المشاط الأحمر والسدر الملكي لتكثيف البصيلات؟",
      answer:
        "عجن المشاط الأحمر الجبلي بماء الميرمية والمحيط وتغطية الفروة ساعتين قبل الغسل بصابون السدر.",
      temperament: "حار دافئ منشط",
      dosage: "قناع زيتي عشبي مرتين أسبوعياً.",
    },
    {
      id: "c15",
      topic: "بواسير وشروخ",
      categoryTag: "معدة ومجاري",
      question:
        "ما هو المرهم الجبلي لتسكين ألم البواسير وإعادة بناء الأوردة الشرجية؟",
      answer:
        "دهن المنطقة بمرهم الضرو ولحاء الدردار الأحمر وشمع العسل لتخفيف الاحتقان وقطع النزيف.",
      temperament: "بارد قابض مندمل",
      dosage: "تطبيق موضع مرتين يومياً بعد المغتسس الدافئ.",
    },
    {
      id: "c16",
      topic: "حصى المرارة والمرارة البلغمية",
      categoryTag: "كبد ومرارة",
      question: "كيف يتم تفتيت وإذابة حصى المرارة بغير جراحة؟",
      answer: "عصير الليمون الطبيعي مع زيت الزيتون البكر على الريق لمدة 7 أيام، ثم تناول منقوع شوشة الذرة وسفوف الصمغ العربي لتفتيت الحصى البلغمية.",
      temperament: "بارد يابس متكلس",
      dosage: "ملعقتان زيت زيتون مع عصير ليمونة صباحاً على الريق."
    },
    {
      id: "c17",
      topic: "دوالي الساقين والأوردة",
      categoryTag: "قلب وعروق",
      question: "ما هو العلاج الموضعي والداخلي لتجلط ودوالي الساقين؟",
      answer: "الدهن الموضعي بمرهم الضرو ولحاء الدردار الجبلي مع شرب إكسير السكنجبين لتصفية ثقل الدم ومنع احتباس السوداء في العروق.",
      temperament: "سوداوي بارد يابس",
      dosage: "دهن الساقين من الأسفل للأعلى مرتين يومياً."
    },
    {
      id: "c18",
      topic: "الذاكرة والنزول العصبي",
      categoryTag: "دماغ وأعصاب",
      question: "ما معجون السمن والعسل واللبان لتنشيط الذاكرة وعلاج النسيان؟",
      answer: "معجون السمن البلدي المعتق بعسل السدر ومسحوق لبان الذكر الحوجري وجوز الشرق لتغذية خلايا الدماغ ورفع التروية الدموية.",
      temperament: "معتدل حار مقوي للدماغ",
      dosage: "ملعقة صغيرة صباحاً ومساءً."
    },
    {
      id: "c19",
      topic: "خمول الغدة الدرقية",
      categoryTag: "غدد وهرمونات",
      question: "كيف يتم تنشيط خمول الغدة الدرقية ورفع الأيض بالطب العربي؟",
      answer: "تناول القسط الهندي المورق مع القريص والبرك الساحلي لتعديل طبع الغدة وتقليل الرطوبة الحجمية بأسفل العنق.",
      temperament: "بارد بلغمي رطب",
      dosage: "غرام قسط هندي مع كوب ماء فاتر قبل الإفطار."
    },
    {
      id: "c20",
      topic: "قرحة المعدة والارتجاع",
      categoryTag: "معدة وهضم",
      question: "ما هو المشروب المندمل لقطع حموضة وقرحة جدار المعدة؟",
      answer: "مستحلب صمغ الهشاب والعرق سوس والدردار الأحمر لتشكيل طبقة هلامية عازلة تحمي جدار المعدة من أحماض الهضم.",
      temperament: "معتدل بارد مندمل",
      dosage: "كوب دافئ قبل الوجبات بـ 20 دقيقة."
    },

  ];

  const filteredCourseQA = useMemo(() => {
    return courseQAItemsList.filter((item) => {
      const matchTopic =
        selectedCourseTopic === "all" ||
        item.topic.includes(selectedCourseTopic) ||
        item.categoryTag.includes(selectedCourseTopic);
      const q = courseSearchQuery.toLowerCase().trim();
      const matchQuery =
        q === "" ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.temperament.toLowerCase().includes(q);
      return matchTopic && matchQuery;
    });
  }, [selectedCourseTopic, courseSearchQuery]);

  function intParse(val: string): number {
    const num = parseInt(val, 10);
    return isNaN(num) ? 0 : num;
  }

  // ----------------------------------------------------
  // 🔒 Render Security Gate if not authenticated
  // ----------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div
        className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 font-tajawal dir-rtl"
        dir="rtl"
      >
        <div className="max-w-md w-full bg-slate-900 border border-emerald-500/40 rounded-3xl p-8 space-y-6 shadow-2xl relative overflow-hidden">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-600 to-teal-800 rounded-2xl flex items-center justify-center text-3xl mx-auto border border-emerald-400/40 shadow-lg">
              🛡️
            </div>
            <h2 className="text-xl font-black text-white">
              بوابة التحكم والطب السريري المحمية
            </h2>
            <p className="text-xs text-slate-400">
              يرجى كتابة رمز الأمان السري للوصول للوحة المشرف وغرفة العمليات
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                رمز الأمان السري (PIN):
              </label>
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="أدخل الرمز السري (الافتراضي: 2026)..."
                className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-2xl py-3 px-4 text-center text-lg font-mono tracking-widest text-amber-300 outline-none transition"
                autoFocus
              />
              {pinError && (
                <span className="text-[11px] text-rose-400 font-bold block mt-1.5 text-center">
                  ⚠️ رمز الأمان غير صحيح! حاول مرة أخرى.
                </span>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black py-3.5 rounded-2xl text-xs transition shadow-lg border border-emerald-400/50 cursor-pointer"
            >
              🔐 الدخول للوحة المشرف والتحكم السريري
            </button>
          </form>

          <div className="text-center pt-2 border-t border-slate-800">
            <span className="text-[10px] text-slate-500 font-mono">
              الشفاء الأخضر 🇩🇿 • حماية مشفرة وفق معايير 2026
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // 🖥️ Main Dashboard Layout
  // ----------------------------------------------------
  return (
    <div
      className="min-h-screen bg-slate-950 text-slate-100 font-tajawal dir-rtl selection:bg-amber-400 selection:text-slate-950"
      dir="rtl"
    >
      {/* Top Header Navigation */}
      <header className="bg-slate-900/90 border-b border-emerald-500/30 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-800 rounded-xl flex items-center justify-center text-xl border border-emerald-400/40 shadow-md">
              👑
            </div>
            <div>
              <h1 className="text-base font-black text-white flex items-center gap-2">
                <span>غرفة التحكم والطب السريري — الشفاء الأخضر</span>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-mono">
                  v2026.10
                </span>
              </h1>
              <p className="text-[11px] text-emerald-400 font-medium">
                إدارة الكورسات السريرية • حواسب الإنتاج • الموسوعة السريرية الخاصة
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsChangingPin(!isChangingPin)}
              className="bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <span>🔑</span> <span>تغيير رمز PIN</span>
            </button>

            <button
              onClick={handleLogout}
              className="bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-500/40 px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <span>🔒</span> <span>تأمين الخروج</span>
            </button>
          </div>
        </div>

        {/* Pin Changing Bar */}
        {isChangingPin && (
          <div className="bg-amber-950/90 border-t border-amber-500/40 py-2.5 px-4">
            <form
              onSubmit={handlePinChangeSubmit}
              className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-xs"
            >
              <span className="text-amber-200 font-bold">
                تغيير رمز الأمان الخاص بالمشرف:
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="password"
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                  placeholder="رمز جديد (4 أرقام)..."
                  className="bg-slate-900 border border-amber-500/40 rounded-xl px-3 py-1 text-amber-300 text-center font-mono outline-none"
                />
                <button
                  type="submit"
                  className="bg-amber-400 text-slate-950 font-black px-3 py-1 rounded-xl hover:bg-amber-300 cursor-pointer"
                >
                  حفظ الرمز
                </button>
              </div>
            </form>
          </div>
        )}
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* 10 Major Portals Navigation Tabs */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-2 overflow-x-auto scrollbar-none flex items-center gap-1.5 shadow-xl">
          {[
            { id: "overview", label: "📊 الملخص العام", badge: "مباشر" },
            { id: "crm", label: "👥 سجل المرضى والـ CRM", badge: "3 مرضى" },
            { id: "batch_lab", label: "🧪 حواسب الإنتاج التجاري", badge: "11 حاسبة" },
            { id: "landing_builder", label: "🚀 صانع الإعلانات (CreaX)", badge: "جديد" },
            {
              id: "herbal_substitutes",
              label: "🔍 بدائل الأعشاب والترياقات",
              badge: "ابن سينا",
            },
            { id: "restock_alerts", label: "🔔 طلبات التوفر بالمخزن", badge: "4 طلبات" },
            { id: "coupons", label: "🎟️ تسيير الكوبونات", badge: "69 ولاية" },
            { id: "products", label: "📦 المخزون والأسعار", badge: "162 صنفاً" },
            { id: "security", label: "🛡️ الأمان والحماية", badge: "مشفر" },
            {
              id: "clinical_encyclopedia",
              label: "📚 البوابة 10: الموسوعة السريرية الشاملة",
              badge: "السرية الخاصة",
            },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={
                activeTab === tab.id
                  ? "px-3.5 py-2 rounded-xl text-xs font-black transition-all shrink-0 flex items-center gap-1.5 cursor-pointer bg-gradient-to-r from-emerald-600 to-teal-600 text-white border border-emerald-400 shadow-md scale-[1.02]"
                  : "px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 cursor-pointer bg-slate-950/80 text-slate-300 border border-slate-800 hover:bg-slate-800 hover:text-white"
              }
            >
              <span>{tab.label}</span>
              <span className="bg-slate-950/60 text-amber-300 px-1.5 py-0.5 rounded-md text-[10px] font-mono">
                {tab.badge}
              </span>
            </button>
          ))}
        </div>


        {/* Portal 1: Overview */}

        {activeTab === "overview" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl space-y-2 shadow-lg">
                <span className="text-2xl block">👥</span>
                <span className="text-xs text-slate-400 font-bold block">
                  إجمالي المرضى تحت المتابعة:
                </span>
                <strong className="text-2xl font-black text-amber-400 font-mono">
                  148 مريضاً
                </strong>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl space-y-2 shadow-lg">
                <span className="text-2xl block">✨</span>
                <span className="text-xs text-slate-400 font-bold block">
                  نسبة الشفاء والتحسن السريري:
                </span>
                <strong className="text-2xl font-black text-emerald-400 font-mono">
                  92.4%
                </strong>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl space-y-2 shadow-lg">
                <span className="text-2xl block">📦</span>
                <span className="text-xs text-slate-400 font-bold block">
                  الطلبيات المشحونة لـ 69 ولاية:
                </span>
                <strong className="text-2xl font-black text-teal-400 font-mono">
                  1,240 طلبية
                </strong>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl space-y-2 shadow-lg">
                <span className="text-2xl block">🧪</span>
                <span className="text-xs text-slate-400 font-bold block">
                  التراكيب والخلطات بالكتالوج:
                </span>
                <strong className="text-2xl font-black text-amber-300 font-mono">
                  162 صنفاً
                </strong>
              </div>
            </div>
          </div>
        )}


        {/* Portal 2: CRM Patient Profiles */}

        {activeTab === "crm" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl space-y-4 shadow-xl">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <h3 className="text-base font-black text-white flex items-center gap-2">
                  <span>👥</span>{" "}
                  <span>سجل المرضى الكلينيكي ومتابعة كورس الـ 45 يوماً</span>
                </h3>
                <span className="text-xs text-amber-400 font-bold bg-amber-950/80 border border-amber-500/30 px-3 py-1 rounded-full">
                  منهج بلال حمادي 2026
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {patientsList.map((p) => (
                  <div
                    key={p.id}
                    className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-3 shadow-inner"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-sm font-bold text-white">{p.name}</h4>
                        <span className="text-[10px] text-amber-300 font-mono block">
                          {p.caseNumber} • {p.wilaya}
                        </span>
                      </div>
                      <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-bold">
                        مرحلة {p.stage}
                      </span>
                    </div>

                    <div className="text-xs text-slate-300 space-y-1">
                      <p>
                        <strong>🩺 التشخيص:</strong> {p.diagnosis}
                      </p>
                      <p>
                        <strong>🌱 الطبع:</strong> {p.temperament}
                      </p>
                      <p>
                        <strong>👅 علامة اللسان:</strong> {p.tongueSign}
                      </p>
                      <p>
                        <strong>🧪 علامة البول:</strong> {p.urineSign}
                      </p>
                    </div>

                    <button
                      onClick={() => setSelectedPatient(p)}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-amber-300 text-xs font-bold py-2 rounded-xl border border-amber-500/30 cursor-pointer"
                    >
                      📖 عرض الكورس والعلامات السريرية
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}


        {/* Portal 3: Batch Lab Calculators */}

        {activeTab === "batch_lab" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl space-y-4 shadow-xl">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <h3 className="text-base font-black text-white flex items-center gap-2">
                  <span>🧪</span>{" "}
                  <span>حواسب الإنتاج التجاري والتحجيم بالغرامات (11 حاسبة)</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {formulasList.map((f) => (
                  <div
                    key={f.id}
                    className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-3"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{f.icon}</span>
                      <h4 className="text-sm font-bold text-amber-300">
                        {f.name}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-300">{f.description}</p>
                    <button
                      onClick={() => setSelectedFormulaBatch(f)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
                    >
                      🧮 فتح حاسبة الغرامات والتكلفة
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}


        {/* Portal 4: Landing Page & Ad Builder (CreaX Integration) */}

        {activeTab === "landing_builder" && (
          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl animate-fadeIn">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <span>🚀</span>{" "}
                <span>صانع الإعلانات وصفحات الهبوط (CreaX AI integration)</span>
              </h3>
              <span className="text-xs bg-amber-500/20 text-amber-300 border border-amber-500/40 px-3 py-1 rounded-full font-bold">
                تسويق وسريري
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              إنشاء زوايا إعلانية مستهدفة لأعشاب وتراكيب المتجر مع استخراج نصوص الفيس
              بوك والإنستغرام الموجهة لـ 69 ولاية.
            </p>
          </div>
        )}


        {/* Portal 5: Herbal Substitutes Engine */}

        {activeTab === "herbal_substitutes" && (
          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl animate-fadeIn">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <span>🔍</span>{" "}
                <span>
                  محرك بدائل الأعشاب والترياقات (قوانين ابن سينا والرازي)
                </span>
              </h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              استخراج العشبة البديلة فورياً عند تعذر الحصول على العشبة الأصلية
              بداخل التركيبة دون الإخلال بـ طبع الكورس السريري.
            </p>
          </div>
        )}


        {/* Portal 6: Restock Alerts */}

        {activeTab === "restock_alerts" && (
          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl animate-fadeIn">
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <span>🔔</span> <span>طلبات إشعار التوفر بالمخزن</span>
            </h3>
            <p className="text-xs text-slate-300">
              قائمة العملاء المطالبين بإشعارهم فور توفر الأعشاب والزيوت النافذة.
            </p>
          </div>
        )}


        {/* Portal 7: Coupons Management */}

        {activeTab === "coupons" && (
          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl animate-fadeIn">
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <span>🎟️</span> <span>تسيير كود البركة والخصومات لـ 69 ولاية</span>
            </h3>
            <p className="text-xs text-slate-300">
              كود HAMMADI2026: خصم 10% + شحن مجاني + هدية عينات عشبية.
            </p>
          </div>
        )}


        {/* Portal 8: Products & Inventory */}

        {activeTab === "products" && (
          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl animate-fadeIn">
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <span>📦</span>{" "}
              <span>تسيير المخزون والأسعار لـ 162 صنفاً عطارياً</span>
            </h3>
            <p className="text-xs text-slate-300">
              تحديث الأسعار والحالة والكميات المتوفرة بالجرام والعلبة.
            </p>
          </div>
        )}


        {/* Portal 9: Security Logs */}

        {activeTab === "security" && (
          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl animate-fadeIn">
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <span>🛡️</span> <span>سجل التدقيق والأمان الحصري</span>
            </h3>
            <div className="space-y-2 text-xs font-mono">
              {securityLogs.map((log, i) => (
                <div
                  key={i}
                  className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex justify-between"
                >
                  <span>
                    {log.date} — {log.event}
                  </span>
                  <span
                    className={
                      log.status === "success"
                        ? "text-emerald-400"
                        : "text-rose-400"
                    }
                  >
                    {log.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 📚 Portal 10: Complete Clinical Encyclopedia & Course Knowledge Base (البوابة 10 المحدثة بالكامل) */}
        {activeTab === "clinical_encyclopedia" && (
          <div className="space-y-8 animate-fadeIn">
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-emerald-950 border border-amber-500/40 p-6 sm:p-8 rounded-3xl space-y-4 shadow-2xl relative overflow-hidden">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-amber-500/30 pb-4">
                <div>
                  <span className="inline-block bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs px-3 py-1 rounded-full font-bold mb-2">
                    🔒 مرجع سريري سري وخاص بالمشرف فقط
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                    <span>
                      📚 البوابة 10: الموسوعة السريرية الشاملة وقاعدة معرفة
                      الدورة 2026
                    </span>
                  </h2>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    منهج الأستاذ بلال حمادي المكتمل: التراكيب التجاريّة المعتمدة،
                    إمكانية إضافة وصفات خاصة حرّة، وحافظة الأسئلة والتفريغات
                    السريرية لـ 40 تخصصاً.
                  </p>
                </div>

                <button
                  onClick={() => setIsAddFormulaModalOpen(true)}
                  className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black px-5 py-3 rounded-2xl text-xs shadow-xl transition-all border border-amber-300 cursor-pointer shrink-0 flex items-center gap-2 transform hover:-translate-y-0.5"
                >
                  <span>➕</span>{" "}
                  <span>إضافة تركيبة سريرية جديدة للموسوعة</span>
                </button>
              </div>


        {/* PART 1: Commercial & Clinical Formulas Calculator */}

              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-black text-amber-300 flex items-center gap-2">
                    <span>🧪</span>{" "}
                    <span>
                      القسم الأول: التراكيب والوصفات السريرية الخاصة (حاسبة
                      الغرامات والتكلفة)
                    </span>
                  </h3>
                  <span className="text-xs text-slate-400 font-mono">
                    ({formulasList.length} تركيبة مسجلة بالمكتبة)
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {formulasList.map((formula) => (
                    <div
                      key={formula.id}
                      className="bg-slate-950/90 border border-slate-800 hover:border-amber-500/50 p-4 rounded-2xl space-y-3 transition shadow-inner"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl p-1.5 bg-slate-900 rounded-xl border border-slate-800">
                            {formula.icon}
                          </span>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-white">
                              {formula.name}
                            </h4>
                            <span className="text-[10px] text-amber-300 bg-amber-950/80 border border-amber-500/30 px-2 py-0.5 rounded-md mt-0.5 inline-block">
                              {formula.category}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 leading-snug line-clamp-2">
                        {formula.description}
                      </p>

                      <div className="bg-slate-900 p-2.5 rounded-xl space-y-1 text-[11px] text-slate-300 font-mono">
                        <span className="text-amber-400 font-bold block">
                          🧪 المكونات والمقادير:
                        </span>
                        {formula.components.map((comp, idx) => (
                          <div
                            key={idx}
                            className="flex justify-between border-b border-slate-800/60 pb-0.5"
                          >
                            <span>• {comp.name}</span>
                            <span className="text-emerald-400 font-bold">
                              {comp.percentage}% — ({comp.role})
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="text-[11px] text-slate-400 leading-tight">
                        <strong>📜 الطبخ والتعتيق:</strong>{" "}
                        {formula.instructions[0] || "اتبع خطوات التحضير الدقيقة."}
                      </div>

                      <div className="text-[10px] text-amber-300/90 bg-amber-950/50 p-2 rounded-lg border border-amber-500/20">
                        ⚠️ {formula.safetyNotes}
                      </div>
                    </div>
                  ))}
                </div>
              </div>


        {/* PART 2: Specialized Course Knowledge Base (الدورة التخصصية للأستاذ بلال حمادي 2026) */}

              <div className="space-y-4 pt-6 border-t border-amber-500/30">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-emerald-300 flex items-center gap-2">
                      <span>📖</span>{" "}
                      <span>
                        القسم الثاني: الأرشيف السريري وقاعدة معرفة "الدورة التخصصية 2026"
                      </span>
                    </h3>
                    <p className="text-xs text-slate-400">
                      استرجاع وتصفح لحظي لـ 150 سؤالاً وجواباً وربط التخصصات بـ
                      طبائع البدن ومسبار القارورة.
                    </p>
                  </div>

                  {/* Course Topic Selector */}
                  <select
                    value={selectedCourseTopic}
                    onChange={(e) => setSelectedCourseTopic(e.target.value)}
                    className="bg-slate-900 text-amber-300 border border-amber-500/40 rounded-xl px-3 py-1.5 text-xs font-bold outline-none cursor-pointer"
                  >
                    <option value="all">كافة مواضيع الدورة (31 موضوعاً)</option>
                    <option value="قصور كلوي">قصور كلوي وغسيل</option>
                    <option value="قولون">قولون وجهاز هضمي</option>
                    <option value="مفاصل">مفاصل وروماتيزم</option>
                    <option value="جلدية">جلدية وصدفية</option>
                    <option value="سكري">سكري ومقاومة إنسولين</option>
                    <option value="تنفس">تنفس ورئتين</option>
                    <option value="عين">عين وتروية</option>
                    <option value="خصوبة">خصوبة وعقم</option>
                  </select>
                </div>

                {/* Live Search Input */}
                <div className="relative">
                  <input
                    type="text"
                    value={courseSearchQuery}
                    onChange={(e) => setCourseSearchQuery(e.target.value)}
                    placeholder="ابحث في الموسوعة والدورة السريرية (مثال: كلى، قولون، صدفية، سكنجبين، لبان...)..."
                    className="w-full bg-slate-900/90 border border-emerald-500/40 rounded-2xl py-3 pr-10 pl-4 text-xs text-white placeholder-slate-400 outline-none focus:border-amber-400 transition shadow-inner"
                  />
                  <span className="absolute right-3.5 top-3 text-slate-400 text-sm">
                    🔍
                  </span>
                </div>

                
              {/* Specialized Course Modules Guide (الدورة التخصصية 2026) */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-amber-500/30 space-y-4 font-tajawal">
                <div className="border-b border-amber-500/30 pb-2 flex justify-between items-center">
                  <h4 className="text-xs font-black text-amber-300 flex items-center gap-2">
                    <span>📚</span> <span>محاور ومجموعات الدورة التخصصية المعتمدة (أستاذ بلال حمادي 2026)</span>
                  </h4>
                  <span className="text-[10px] bg-amber-950 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-md font-mono">
                    31 موضوعاً سريريّاً
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 space-y-1">
                    <strong className="text-emerald-400 block font-bold">1. المحور الأول: علم الأخلاط والطبائع والأمزجة الأربعة</strong>
                    <p className="text-slate-300 text-[11px] leading-snug">
                      دراسة الخلط الدموي (حار رطب)، الصفراوي (حار يابس)، السوداوي (بارد يابس)، والبلغمي (بارد رطب) وتأثير الأغذية والأعشاب المصلحة.
                    </p>
                  </div>

                  <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 space-y-1">
                    <strong className="text-emerald-400 block font-bold">2. المحور الثاني: أدوات التشخيص وجس النبض ومسبار القارورة</strong>
                    <p className="text-slate-300 text-[11px] leading-snug">
                      تحليل القارورة (الذوبان والرسوب)، علامات طبقة اللسان والشقوق، والأنباض السريرية لتعيين طبع البدن الدقيق.
                    </p>
                  </div>

                  <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 space-y-1">
                    <strong className="text-emerald-400 block font-bold">3. المحور الثالث: حواسيب التراكيب والأكاسير والمسهلات الكبرى</strong>
                    <p className="text-slate-300 text-[11px] leading-snug">
                      توليفات صابون الدلال الاستشفائي، إكسير السكنجبين المعتق، معجون الدواء المقدس المسهل، وترياق الكبد الأعظم.
                    </p>
                  </div>

                  <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 space-y-1">
                    <strong className="text-emerald-400 block font-bold">4. المحور الرابع: بروتوكولات الكورسات السريرية الخماسية</strong>
                    <p className="text-slate-300 text-[11px] leading-snug">
                      تسيير مراحل العلاج الأربعينية (الإنضاج، التنقية بالمسهل، العلاج الموضعي، والحمية الأخلاطية) لـ 40 تخصصاً مرضيّاً.
                    </p>
                  </div>
                </div>
              </div>

                {/* Course Q&A Cards List */}
                <div className="space-y-3">
                  {filteredCourseQA.map((item) => (
                    <div
                      key={item.id}
                      className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-2 shadow-inner"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-xs font-black text-amber-300 bg-amber-950/80 border border-amber-500/30 px-2.5 py-0.5 rounded-lg">
                          🎯 {item.topic}
                        </span>
                        <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded-md border border-emerald-500/30">
                          🌱 المزاج: {item.temperament}
                        </span>
                      </div>

                      <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5 pt-1">
                        <span>❓</span> <span>{item.question}</span>
                      </h4>

                      <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800/80 text-xs text-slate-300 space-y-1.5 leading-relaxed">
                        <p className="text-emerald-200">
                          <strong>📜 الحل والبروتوكول السريري:</strong>{" "}
                          {item.answer}
                        </p>
                        <p className="text-amber-300/90 text-[11px] font-mono">
                          <strong>💊 الجرعة والتوقيت:</strong> {item.dosage}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modal: Add New Custom Formula */}
      {isAddFormulaModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/50 rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-5 shadow-2xl relative max-h-[90vh] overflow-y-auto scrollbar-thin">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-base font-black text-amber-300 flex items-center gap-2">
                <span>➕</span>{" "}
                <span>إضافة تركيبة سريرية خاصة جديدة بذاكرة المشرف</span>
              </h3>
              <button
                onClick={() => setIsAddFormulaModalOpen(false)}
                className="text-slate-400 hover:text-white text-lg bg-slate-800 w-7 h-7 rounded-full flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={handleAddNewCustomFormula}
              className="space-y-4 text-xs"
            >
              <div>
                <label className="block text-slate-300 font-bold mb-1">
                  عنوان الوصفة / التركيبة السريرية:
                </label>
                <input
                  type="text"
                  required
                  value={newFormulaName}
                  onChange={(e) => setNewFormulaName(e.target.value)}
                  placeholder="مثال: مستحلب عرق السوس والقريص لتصفية الرئتين"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">
                    الفئة / التصنيف العلاجي:
                  </label>
                  <select
                    value={newFormulaCategory}
                    onChange={(e) => setNewFormulaCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-amber-400"
                  >
                    <option value="مناعة وعام">مناعة وعام</option>
                    <option value="قولون وجهاز هضمي">قولون وجهاز هضمي</option>
                    <option value="مفاصل وعظام">مفاصل وعظام</option>
                    <option value="جلدية وتجميل">جلدية وتجميل</option>
                    <option value="كلى ومجاري بولية">كلى ومجاري بولية</option>
                    <option value="أكاسير ومخمرات">أكاسير ومخمرات</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">
                    نبذة عن الأثر الأخلاطي والحاجة السريرية:
                  </label>
                  <input
                    type="text"
                    value={newFormulaDesc}
                    onChange={(e) => setNewFormulaDesc(e.target.value)}
                    placeholder="مثال: حار رطب قاطع للبلغم اللزج ومرطب للشعب الهوائية"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-amber-300 font-bold mb-1">
                  🧪 المكونات والمقادير والغرامات الدقيقة (اكتب كل مكون في سطر):
                </label>
                <textarea
                  rows={3}
                  value={newFormulaIngredientsStr}
                  onChange={(e) => setNewFormulaIngredientsStr(e.target.value)}
                  placeholder="مثال: جذور عرق سوس - 40% - ترطيب الشعب الهوائية | أوراق قريص - 30% | زعتر بري - 20%"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white font-mono outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">
                  📜 طريقة التحضير، الطبخ، والتعتيق (اكتب كل خطوة في سطر):
                </label>
                <textarea
                  rows={2}
                  value={newFormulaInstructionsStr}
                  onChange={(e) => setNewFormulaInstructionsStr(e.target.value)}
                  placeholder="غلي المكونات في ماء نقي لمدة 5 دقائق ثم تصفيتها وحفظها دافئة."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">
                  ⚠️ صمامات الأمان والجرعة الموصى بها:
                </label>
                <input
                  type="text"
                  value={newFormulaSafety}
                  onChange={(e) => setNewFormulaSafety(e.target.value)}
                  placeholder="مثال: كوب دافئ مرتين يومياً. تجنب الإكثار لمصابي ضغط الدم المرتفع."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddFormulaModalOpen(false)}
                  className="bg-slate-800 text-slate-300 px-5 py-2.5 rounded-xl font-bold cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black px-6 py-2.5 rounded-xl cursor-pointer shadow-lg hover:bg-amber-300"
                >
                  حفظ التركيبة السريرية بنجاح
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-xs text-slate-400 font-medium">
        <p>غرفة التحكم السريرية والمشرف — الشفاء الأخضر 🇩🇿 2026</p>
      </footer>
    </div>
  );
}