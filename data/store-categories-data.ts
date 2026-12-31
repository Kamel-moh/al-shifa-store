export interface WeightVariant {
  weight: string;
  price: number;
}

export type ExtendedStoreProduct = StoreProduct & {
  [key: string]: any;
};

export interface StoreProduct {
  id: string;
  name: string;
  arabicName?: string;
  category: string;
  categorySlug?: string;
  categoryId?: string;
  type?: string;
  subcategory?: string;
  price: number;
  priceDZD?: number;
  unit?: string;
  stock?: number;
  stockStatus?: string;
  inStock?: boolean;
  temperament?: string;
  salesCount?: number;
  rating?: number;
  description?: string;
  badge?: string;
  origin?: string;
  benefits?: string[];
  symptoms?: string[];
  safetyNotes?: string;
  weightVariants?: WeightVariant[];
  categoryName?: string;
  arabicCategory?: string;
  image?: string;
  imageUrl?: string;
  img?: string;
  iconImage?: string;
  aliases?: string[];
  [key: string]: any;
}

export interface StoreCategory {
  id: string;
  slug: string;
  categoryId?: string;
  categorySlug?: string;
  name: string;
  arabicName?: string;
  title: string;
  shortName?: string;
  icon: string;
  subtitle: string;
  badge: string;
  color: string;
  productsCount: number;
  productCount: number;
  count: number;
  itemsCount: number;
  image: string;
  imageUrl: string;
  img: string;
  iconImage: string;
  aliases?: string[];
}

export const CANONICAL_ALIASES: Record<string, string[]> = {
  "ready_formulas": [
    "ready_formulas",
    "ready-formulas",
    "ready_formulas_category",
    "الخلطات والتركيبات الجاهزة الشافية",
    "الخلطات والتركيبات الجاهزة",
    "التركيبات الجاهزة",
    "خلطات جاهزة",
    "تركيبات جاهزة",
    "باقات شفائية",
    "باقات جاهزة",
    "خلطات",
    "باقات"
  ],
  "herbs": [
    "herbs",
    "herbs-plants",
    "herbs_plants",
    "الأعشاب الورقية",
    "الأعشاب والنباتات الطبية والورقية",
    "الأعشاب والورقيات",
    "herbal plants & leaves",
    "أعشاب",
    "نباتات"
  ],
  "oils": [
    "oils",
    "oils-distilled",
    "oils_distilled",
    "الزيوت والهيدروسولات",
    "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "pressed oils & hydrosols",
    "زيوت",
    "مقطرات"
  ],
  "vinegar": [
    "vinegar",
    "vinegar-fermented",
    "vinegar_fermented",
    "الخل العضوي والمخمرات",
    "الخل العضوي والمخمرات الطبيعية",
    "organic vinegar & ferments",
    "خل",
    "مخمرات"
  ],
  "formulations": [
    "formulations",
    "ointments-soaps",
    "ointments_soaps",
    "المراهم والصابون",
    "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "herbal ointments & soaps",
    "مراهم",
    "تراكيب",
    "معاجين",
    "صابون"
  ],
  "raw_materials": [
    "raw_materials",
    "raw-materials",
    "مواد الصنع والتركيبات",
    "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "raw materials & ingredients",
    "مواد خام",
    "مواد"
  ],
  "digital_guides": [
    "digital_guides",
    "digital-guides",
    "الأدلة الرقمية pdf",
    "الأدلة الرقمية",
    "الأدلة والتركيبات والتوليفات الرقمية (pdf)",
    "digital guides & recipes",
    "أدلة",
    "كتيبات"
  ]
};

export function get_canonical_category(catStr: any): string {
  if (!catStr || catStr === "all") return "all";
  const s = String(catStr).trim().toLowerCase();
  for (const [key, aliases] of Object.entries(CANONICAL_ALIASES)) {
    if (s === key || aliases.some(a => a.toLowerCase() === s)) {
      return key;
    }
  }
  return s;
}

export function isProductInCategory(product: any, targetCategory: string): boolean {
  if (!product || !targetCategory || targetCategory === "all") return true;
  
  const targetCanon = get_canonical_category(targetCategory);
  if (targetCanon === "all") return true;
  
  const pCat = get_canonical_category(product.category || product.categorySlug || product.categoryId || product.type);
  if (pCat === targetCanon) return true;
  
  if (Array.isArray(product.aliases) && product.aliases.some((a: string) => get_canonical_category(a) === targetCanon)) {
    return true;
  }
  return false;
}


const RAW_STORE_CATEGORIES: StoreCategory[] = [
  {
    "id": "ready_formulas",
    "slug": "ready-formulas",
    "categoryId": "ready_formulas",
    "categorySlug": "ready-formulas",
    "name": "الخلطات والتركيبات الجاهزة الشافية",
    "arabicName": "الخلطات والتركيبات الجاهزة الشافية",
    "title": "الخلطات والتركيبات الجاهزة الشافية",
    "shortName": "الخلطات والتركيبات الجاهزة",
    "icon": "🥣",
    "subtitle": "توليفات سريرية، معاجين شفائية، وباقات علاجية مكتملة وموزونة وفق منهج الأستاذ بلال حمادي 2026",
    "badge": "41 خلطة وتركيبة متوفرة",
    "color": "amber",
    "productsCount": 41,
    "productCount": 41,
    "count": 41,
    "itemsCount": 41,
    "image": "/images/categories/ready-formulas.png",
    "imageUrl": "/images/categories/ready-formulas.png",
    "img": "/images/categories/ready-formulas.png",
    "iconImage": "/images/categories/ready-formulas.png",
    "aliases": [
      "الخلطات والتركيبات الجاهزة",
      "ready_formulas",
      "ready-formulas",
      "خلطات",
      "تركيبات",
      "باقات",
      "🥣"
    ]
  },
  {
    "id": "herbs",
    "slug": "herbs-plants",
    "categoryId": "herbs",
    "categorySlug": "herbs-plants",
    "name": "الأعشاب والنباتات الطبية والورقية",
    "arabicName": "الأعشاب والنباتات الطبية والورقية",
    "title": "الأعشاب والنباتات الطبية والورقية",
    "shortName": "الأعشاب الورقية",
    "icon": "🌱",
    "subtitle": "مفردات عشبية مجففة، صموغ، وتكثيفات نباتية لتنقية الأخلاط الرديئة",
    "badge": "54 منتجاً متوفراً",
    "color": "emerald",
    "productsCount": 54,
    "productCount": 54,
    "count": 54,
    "itemsCount": 54,
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "oils",
    "slug": "oils-distilled",
    "categoryId": "oils",
    "categorySlug": "oils-distilled",
    "name": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "title": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "shortName": "الزيوت والهيدروسولات",
    "icon": "🫒",
    "subtitle": "زيوت على البارد، مقطرات الورد واللبان، وتوليفات مسخنة للباه والذاكرة والمفاصل",
    "badge": "25 زيت وهيدروسول متوفر",
    "color": "amber",
    "productsCount": 25,
    "productCount": 25,
    "count": 25,
    "itemsCount": 25,
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "vinegar",
    "slug": "vinegar-fermented",
    "categoryId": "vinegar",
    "categorySlug": "vinegar-fermented",
    "name": "الخل العضوي والمخمرات الطبيعية",
    "arabicName": "الخل العضوي والمخمرات الطبيعية",
    "title": "الخل العضوي والمخمرات الطبيعية",
    "shortName": "الخل العضوي والمخمرات",
    "icon": "🍎",
    "subtitle": "شراب السكنجبين الترياقي، الخل الملكي، والخل المعتق لفتح سدد الكبد وتطهير القولون",
    "badge": "10 خل ومخمر متوفر",
    "color": "rose",
    "productsCount": 10,
    "productCount": 10,
    "count": 10,
    "itemsCount": 10,
    "image": "/images/categories/vinegar-fermented.png",
    "imageUrl": "/images/categories/vinegar-fermented.png",
    "img": "/images/categories/vinegar-fermented.png",
    "iconImage": "/images/categories/vinegar-fermented.png",
    "aliases": [
      "الخل العضوي والمخمرات",
      "vinegar_fermented",
      "🍎",
      "vinegar",
      "الخل العضوي والمخمرات الطبيعية",
      "vinegar-fermented",
      "Organic Vinegar & Ferments",
      "مخمرات",
      "vinegars-ferments",
      "خل"
    ]
  },
  {
    "id": "formulations",
    "slug": "ointments-soaps",
    "categoryId": "formulations",
    "categorySlug": "ointments-soaps",
    "name": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "title": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "shortName": "المراهم والصابون",
    "icon": "🧼",
    "subtitle": "معاجين العكبر، زبدة الطاقة للرياضيين، مراهم الضرو والصدفية، وصابون الدلال السريري",
    "badge": "31 مرهم وصابون متوفر",
    "color": "teal",
    "productsCount": 31,
    "productCount": 31,
    "count": 31,
    "itemsCount": 31,
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "raw_materials",
    "slug": "raw-materials",
    "categoryId": "raw_materials",
    "categorySlug": "raw-materials",
    "name": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "title": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "shortName": "مواد الصنع والتركيبات",
    "icon": "🧪",
    "subtitle": "قواعد المستحلبات، الفيتامينات النقية، الشموع الطبيعية، وأكسيد الزنك غير النانوي",
    "badge": "19 منتجاً متوفراً",
    "color": "purple",
    "productsCount": 19,
    "productCount": 19,
    "count": 19,
    "itemsCount": 19,
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "digital_guides",
    "slug": "digital-guides",
    "categoryId": "digital_guides",
    "categorySlug": "digital-guides",
    "name": "الأدلة والتركيبات والتوليفات الرقمية (PDF)",
    "arabicName": "الأدلة والتركيبات والتوليفات الرقمية (PDF)",
    "title": "الأدلة والتركيبات والتوليفات الرقمية (PDF)",
    "shortName": "الأدلة الرقمية PDF",
    "icon": "📘",
    "subtitle": "كتيبات التحضير السريري، بروتوكولات القولون، وكراسة الشفاء A4 المشفرة",
    "badge": "6 أدلة رقمية",
    "color": "blue",
    "productsCount": 6,
    "productCount": 6,
    "count": 6,
    "itemsCount": 6,
    "image": "/images/categories/digital-guides.png",
    "imageUrl": "/images/categories/digital-guides.png",
    "img": "/images/categories/digital-guides.png",
    "iconImage": "/images/categories/digital-guides.png",
    "aliases": [
      "digital_guides",
      "digital-recipes",
      "الأدلة الرقمية",
      "Digital Guides & Recipes",
      "digital_recipes",
      "الأدلة والتركيبات والتوليفات الرقمية (PDF)",
      "كتيبات",
      "📘",
      "📑",
      "أدلة",
      "الأدلة الرقمية PDF",
      "digital-guides"
    ]
  }
];

const RAW_ALL_STORE_PRODUCTS: StoreProduct[] = [
  {
    "id": "prod-rf-sijil-powder-bedsores",
    "image": "/images/products/divine_dry_powder.png",
    "imageUrl": "/images/products/divine_dry_powder.png",
    "img": "/images/products/divine_dry_powder.png",
    "name": "تركيبة سجيل السريرية لعلاج قرح الفراش وترميم الأنسجة المنضغطة",
    "arabicName": "تركيبة سجيل السريرية لعلاج قرح الفراش وترميم الأنسجة المنضغطة",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 2800,
    "priceDZD": 2800,
    "unit": "عبوة مطهرة 100غ فائقة التنعيم بالمختبر",
    "stock": 50,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "بارد يابس مجفف للرطوبات العفنة وقاطع للتعفن والروائح",
    "salesCount": 140,
    "rating": 4.98,
    "description": "تركيبة سجيل الترياقية السريرية من مطحون العكبر الجبلي والمرة والصبر الأسود والقسط الهندي والحناء والشبة وأكسيد الزنك. مخصصة لتطهير وتجفيف قرح الفراش الشديدة والتسلخات لدى طريحي الفراش وكبار السن، وكتم الروائح العفنة وسحب التقيحات مع تسريع بناء الأنسجة الجديدة.",
    "badge": "شفاء قرح الفراش 🛏️🌿",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "تجفيف تقرحات قرح الفراش العفنة وتطهير الصديد والتقيحات الخرجية",
      "إزالة الروائح الكريهة وحماية الأنسجة المنضغطة من التنخر النسيجي",
      "تسريع ترميم الأنسجة الجلديّة وإغلاق القروح لدى طريحي الفراش"
    ],
    "safetyNotes": "تُمح المنطقة بمحلول بيكربونات الصوديوم المعقم ثم البوفيدون الأحمر قبل رش البودرة مرتين يومياً.",
    "weightVariants": [
      {
        "weight": "100غ بودرة",
        "price": 2800
      }
    ],
    "symptoms": [
      "قرح الفراش",
      "قرحة فراش",
      "طريح الفراش",
      "تسلخات الجلد",
      "تنخر الأنسجة",
      "سجيل",
      "أكسيد الزنك"
    ],
    "aliases": [
      "قرح الفراش",
      "سجيل",
      "قرحة فراش",
      "طريح الفراش",
      "تسلخات"
    ]
  },
  {
    "id": "prod-rf-sijil-powder-gangrene",
    "image": "/images/products/divine_dry_powder.png",
    "imageUrl": "/images/products/divine_dry_powder.png",
    "img": "/images/products/divine_dry_powder.png",
    "name": "تركيبة سجيل السريرية لعلاج الغرغرينا والتقرحات الشريانية والسكري",
    "arabicName": "تركيبة سجيل السريرية لعلاج الغرغرينا والتقرحات الشريانية والسكري",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 3200,
    "priceDZD": 3200,
    "unit": "عبوة ترياقية مطهرة 100غ فائقة التنعيم",
    "stock": 45,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "حار يابس مفتح ومجفف محارب للتعفن النسيجي والبتار",
    "salesCount": 165,
    "rating": 4.99,
    "description": "تركيبة سجيل السريرية من مطحون الأعشاب السبعة الترياقية وأكسيد الزنك، مجهزة لمقاومة تعفن الأنسجة الشريانية والغرغرينا المفتوحة والأقدام السكرية، وتجفيف الصديد العفن وقطع الروائح وحصار امتداد بتار الأنسجة.",
    "badge": "حصار الغرغرينا 🩸🌿",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "مقاومة تنخر الأنسجة الشريانية وحصار امتداد الغرغرينا",
      "تجفيف التقيحات والصديد العفن وقطع الروائح الكريهة بالقدم السكرية",
      "تحفيز بناء الأنسجة الحية وتنشيط التروية الجدارية"
    ],
    "safetyNotes": "تُمسح المنطقة بمحلول البيكربونات ثم البوفيدون الأحمر وتُرش البودرة مرتين يومياً.",
    "weightVariants": [
      {
        "weight": "100غ بودرة",
        "price": 3200
      }
    ],
    "symptoms": [
      "الغرغرينا",
      "غرغرينا",
      "قدم سكرية",
      "تقرحات شريانية",
      "تنخر الأنسجة",
      "سجيل"
    ],
    "aliases": [
      "الغرغرينا",
      "غرغرينا",
      "سجيل",
      "قدم سكرية"
    ]
  },
  {
    "id": "prod-rf-sijil-powder-breast-cancer",
    "image": "/images/products/divine_dry_powder.png",
    "imageUrl": "/images/products/divine_dry_powder.png",
    "img": "/images/products/divine_dry_powder.png",
    "name": "تركيبة سجيل السريرية لعلاج تقرحات سرطان الثدي والأورام الجلدية",
    "arabicName": "تركيبة سجيل السريرية لعلاج تقرحات سرطان الثدي والأورام الجلدية",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 3500,
    "priceDZD": 3500,
    "unit": "عبوة تخصصية 100غ مطحونة ومغربلة بالمختبر",
    "stock": 40,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "حار يابس مجفف للفضول التقيحية ومكثف للأنسجة",
    "salesCount": 130,
    "rating": 4.97,
    "description": "تركيبة سجيل التخصصية لتطهير وتجفيف تقرحات وإفرازات أورام الثدي والجلد المفتوحة، وكتم الروائح العفنة وحصار انتشار الفضول التقيحية بالموضع مع تسكين تهيج الأنسجة المحيطة بالورم.",
    "badge": "ترميم تقرحات الورم 🎗️🌿",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "تجفيف تقرحات وإفرازات أورام الثدي والجلد المفتوحة",
      "كتم الروائح العفنة وحصار انتشار الفضول التقيحية بالجلد",
      "تطهير القروح وتسكين التهيج النسيجي المحيط بالورم"
    ],
    "safetyNotes": "تُستخدم مع بروتوكول التأسيس الباطني للأورام (صمغ الأشق والقطف العكبر).",
    "weightVariants": [
      {
        "weight": "100غ بودرة",
        "price": 3500
      }
    ],
    "symptoms": [
      "سرطان الثدي المتقرح",
      "تقرحات سرطان الثدي",
      "أورام جلدية مفتوحة",
      "صديد الورم",
      "سجيل"
    ],
    "aliases": [
      "سرطان الثدي المتقرح",
      "تقرحات سرطان الثدي",
      "سجيل"
    ]
  },
  {
    "id": "prod-rf-sijil-powder-haemorrhoids",
    "image": "/images/products/divine_dry_powder.png",
    "imageUrl": "/images/products/divine_dry_powder.png",
    "img": "/images/products/divine_dry_powder.png",
    "name": "مرهم وبودرة سجيل لعلاج البواسير والنواسير والشرخ النازف",
    "arabicName": "مرهم وبودرة سجيل لعلاج البواسير والنواسير والشرخ النازف",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 2900,
    "priceDZD": 2900,
    "unit": "طقم موزع (بودرة 100غ + عبوة فازلين معقم 100غ)",
    "stock": 60,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "بارد قابض يابس لانكماش الأوردة وإيقاف النزيف",
    "salesCount": 180,
    "rating": 4.96,
    "description": "طقم سجيل المزدوج (بودرة سجيل السريرية + فازلين معقم) لخلط وتدهين البواسير والنواسير النازفة والشرخ الشرجي مرتين يومياً. يضمن انكماش الحلمات البارزة وقطع النزيف وإغلاق النواسير المفتوحة.",
    "badge": "إغلاق النواسير والبواسير 💩🌿",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "انكماش حلمات البواسير البارزة وقطع النزيف الشرجي الفوري",
      "إغلاق وتجفيف إفرازات النواسير والشرخ الشرجي",
      "تسكين الآلام والحكة الشرجية وتطهير الموضع"
    ],
    "safetyNotes": "يُخلط جزيء من البودرة مع الفازلين أولاً بأول وتُدهن المنطقة مرتين يومياً.",
    "weightVariants": [
      {
        "weight": "طقم مزدوج",
        "price": 2900
      }
    ],
    "symptoms": [
      "بواسير نازفة",
      "نواسير",
      "شرخ شرجي",
      "نزيف شرجي",
      "مرهم سجيل",
      "فازلين للبواسير"
    ],
    "aliases": [
      "بواسير نازفة",
      "نواسير",
      "مرهم سجيل",
      "شرخ شرجي"
    ]
  },
  {
    "id": "prod-rf-sijil-powder-fungi-skin",
    "image": "/images/products/divine_dry_powder.png",
    "imageUrl": "/images/products/divine_dry_powder.png",
    "img": "/images/products/divine_dry_powder.png",
    "name": "بودرة سجيل المطهرة لعلاج الفطريات والتسلخات وتقرحات الجلد",
    "arabicName": "بودرة سجيل المطهرة لعلاج الفطريات والتسلخات وتقرحات الجلد",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 2600,
    "priceDZD": 2600,
    "unit": "عبوة بودرة جافة 100غ مع محقن رش مطهر",
    "stock": 55,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "بارد يابس مجفف للرطوبات القاتل للفطريات",
    "salesCount": 210,
    "rating": 4.95,
    "description": "بودرة سجيل المطهرة الجافة المخصصة للرش المباشر بين أصابع القدمين وعلى تسلخات الجلد وتقرحات الصدفية والأكزيما. تقضي فوراً على الفطريات المزمنة وتزيل الروائح الكريهة وتجفف التسلخات.",
    "badge": "مطهر الفطريات والتسلخات 🌿✨",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "القضاء الفوري على فطريات بين أصابع القدمين وتسلخات الجلد",
      "قطع الروائح الكريهة الناتجة عن التعرق والرطوبة الفطرية",
      "تجفيف بثور وتقرحات الصدفية والأكزيما وتسكين الحكة"
    ],
    "safetyNotes": "تُرش البودرة جافة ومباشرة على مكان الفطريات والتسلخات 1-2 مرة يومياً.",
    "weightVariants": [
      {
        "weight": "100غ بودرة",
        "price": 2600
      }
    ],
    "symptoms": [
      "فطريات القدمين",
      "تسلخات بين الأصابع",
      "روائح القدمين",
      "تقرحات الصدفية",
      "سجيل"
    ],
    "aliases": [
      "فطريات القدمين",
      "تسلخات الجلد",
      "سجيل",
      "روائح القدمين"
    ]
  },
  {
    "id": "prod-rf-green-healing-detox-bundle",
    "image": "/images/products/green_healing_detox_bundle.png",
    "imageUrl": "/images/products/green_healing_detox_bundle.png",
    "img": "/images/products/green_healing_detox_bundle.png",
    "name": "باقة خلطة 'الشفاء الأخضر' للتطهير البيولوجي وإدمان السموم والكحول",
    "arabicName": "باقة خلطة 'الشفاء الأخضر' للتطهير البيولوجي وإدمان السموم والكحول",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 3400,
    "priceDZD": 3400,
    "unit": "طقم مكتمل (10 أعشاب موزونة 500غ + إكسير السكنجبين + معجون الترياق)",
    "stock": 35,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "حار يابس قاطع لسموم المخدرات ومجدد لخلايا الكبد والدماغ",
    "salesCount": 95,
    "rating": 4.95,
    "description": "باقة ترياقية مكتملة مخصصة للتطهير البيولوجي الشامل وتنقية الدم والكبد والدماغ من رواسب المواد المخدرة والكحول وتراكم الفضول السمية. تضم 10 أعشاب طبية (حبة البركة، شوك الحليب، المليسة، الهندباء، القراص...) مع إكسير السكنجبين الدافئ ومعجون الترياق الأعظم.",
    "badge": "بروتوكول التطهير البيولوجي 🌿🧠",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "تنقية الدم والكبد والدماغ من رواسب الكحول والمواد المخدرة",
      "تجديد خلايا الكبد التالفة وتنشيط إنزيمات التطهير البيولوجي",
      "موازنة كيمياء خلايا الدماغ وتهدئة الأعصاب وتخفيف تشنجات الانسحاب"
    ],
    "safetyNotes": "شرب إكسير السكنجبين الدافئ صباحاً على الريق لتفتيح سدد الكبد والنخامية.",
    "weightVariants": [
      {
        "weight": "طقم مكتمل",
        "price": 3400
      }
    ],
    "symptoms": [
      "إدمان المخدرات",
      "إدمان الكحول",
      "تطهير بيولوجي",
      "سموم الكبد",
      "الشفاء الأخضر",
      "كبد دماغي",
      "شوك الحليب",
      "ديتوكس"
    ],
    "aliases": [
      "إدمان",
      "المخدرات",
      "الكحول",
      "ديتوكس",
      "الشفاء الأخضر",
      "تطهير الكبد",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-rf-path-to-freedom-smoking-bundle",
    "image": "/images/products/path_to_freedom_smoking_bundle.png",
    "imageUrl": "/images/products/path_to_freedom_smoking_bundle.png",
    "img": "/images/products/path_to_freedom_smoking_bundle.png",
    "name": "باقة خلطة 'طريق الخلاص' للإقلاع عن التدخين وتطهير النيكوتين والقطران",
    "arabicName": "باقة خلطة 'طريق الخلاص' للإقلاع عن التدخين وتطهير النيكوتين والقطران",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 3200,
    "priceDZD": 3200,
    "unit": "طقم مكتمل (12 عشبة 500غ + عبوة الجنجل المسائية + شاي حشيشة السعال)",
    "stock": 40,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "حار يابس قاطع لسموم النيكوتين ومطهر للشعيبات الرئوية",
    "salesCount": 110,
    "rating": 4.92,
    "description": "باقة تخصصية ترياقية للإقلاع التام عن التدخين والشيشة وطرد سموم النيكوتين والقطران وتصفية الشعب الهوائية. تحتوي على 12 عشبة طبية مصحوبة بعبوة عشبة الجنجل المهدئة المسائية وشاي حشيشة السعال ومسحوق المليسة والزعتر للمضغ الجاف.",
    "badge": "بروتوكول الإقلاع عن التدخين 🚭",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "قطع الرغبة الملحة في النيكوتين وتغيير طعم التبغ بالفم",
      "تنظيف الرئتين والشعب الهوائية من القطران والترسبات السمية",
      "تهدئة التوتر وأرق الانسحاب المباشر ومساعدة الدماغ على الاسترخاء المسائي"
    ],
    "safetyNotes": "حفظ عشبة الجنجل للجرعة المسائية فقط لمنع النعاس نهاراً.",
    "weightVariants": [
      {
        "weight": "طقم مكتمل",
        "price": 3200
      }
    ],
    "symptoms": [
      "إدمان التدخين",
      "إدمان النيكوتين",
      "قطران الرئة",
      "السجائر والشيشة",
      "أرق الانسحاب",
      "حشيشة السعال",
      "عشبة الجنجل",
      "طريق الخلاص"
    ],
    "aliases": [
      "تدخين",
      "التدخين",
      "إقلاع",
      "نيكوتين",
      "قطران",
      "سجائر",
      "شيشة",
      "طريق الخلاص",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-rf-snoring-oil-tea-bundle",
    "name": "باقة قطارة الشخير الزيتية وتوليفة الشاي المنقي التنفسي",
    "arabicName": "باقة قطارة الشخير الزيتية وتوليفة الشاي المنقي التنفسي",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 2800,
    "priceDZD": 2800,
    "unit": "طقم مكتمل (قطارة + شاي 100غ)",
    "stock": 45,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "حار يابس قاطع للبلغم ومفتح لانسداد المسالك التنفسية",
    "salesCount": 110,
    "rating": 5.0,
    "description": "باقة سريرية متكاملة وفق منهج الأستاذ بلال حمادي 2026، تضم قطارة زيت الحبة السوداء والقسط الهندي المقطرة لفتح مجرى الأنف، مع توليفة الشاي المنقي لتهدئة التنفس وتصفية الصوت ومنع نوبات الشخير واختناق النوم.",
    "badge": "مخصص للشخير 😴",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "تفتيح مجرى الهواء وتسهيل التنفس العميق أثناء النوم",
      "إيقاف صوت الشخير ومنع انقطاع النفس واختناق النوم",
      "قطع البلغم وتهدئة الحبال الصوتية والمجاري التنفسية"
    ],
    "safetyNotes": "يُقطر قطرتان في كل فتحة أنف قبل النوم بساعة، مع شرب كوب شاي دافئ بعد العشاء وإلغاء وجبات السهر المتأخرة.",
    "weightVariants": [
      {
        "weight": "طقم مكتمل",
        "price": 2800
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة",
    "arabicCategory": "الخلطات والتركيبات الجاهزة",
    "image": "/images/products/prod_snoring_bundle.png",
    "imageUrl": "/images/products/prod_snoring_bundle.png",
    "img": "/images/products/prod_snoring_bundle.png",
    "iconImage": "😴",
    "aliases": [
      "شخير",
      "الشخير",
      "انسداد الأنف",
      "انقطاع النفس",
      "صوت النوم",
      "قطارة الشخير",
      "شاي الشخير",
      "vinegar"
    ]
  },
  {
    "id": "prod-rf-male-libido-erection-paste",
    "name": "معجون العسل الموثق والجنسنج والغذاء الملكي للتروية والشهوة الذكرية 500غ",
    "arabicName": "معجون العسل الموثق والجنسنج والغذاء الملكي للتروية والشهوة الذكرية 500غ",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 3800,
    "priceDZD": 3800,
    "unit": "500غ",
    "stock": 35,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "حار يابس مسخن ومقوٍ للحرارة الغريزية ومعدل للبلغم البارد",
    "salesCount": 185,
    "rating": 5.0,
    "description": "معجون سريري ترياقي فاخر من عسل السدر المعتق والجنسنج الأحمر وغذاء الملكات البكر وحبوب اللقاح والقسط الهندي والزنجبيل، لتنشيط التروية الشريانية والسيال العصبي وزيادة الرغبة والشهوة الذكرية وتكثير المنّي.",
    "badge": "تروية وشهوة ذكورية ⚡",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "تنشيط التروية الشريانية والسيال العصبي بالمنطقة العجزية",
      "رفع مستويات الطاقة والشهوة الذكرية وتعديل البرودة البلغمية",
      "تكثير النطاف والمني وتقوية القوة الحيوية للرجال"
    ],
    "safetyNotes": "تُتناول ملعقة صغيرة مرتين يومياً صباحاً على الريق وقبل الجماع أو النوم بساعة.",
    "weightVariants": [
      {
        "weight": "500غ",
        "price": 3800
      },
      {
        "weight": "250غ",
        "price": 2200
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة",
    "arabicCategory": "الخلطات والتركيبات الجاهزة",
    "image": "/images/products/prod_male_libido.png",
    "imageUrl": "/images/products/prod_male_libido.png",
    "img": "/images/products/prod_male_libido.png",
    "iconImage": "⚡",
    "aliases": [
      "انتصاب",
      "ضعف الانتصاب",
      "شهوة",
      "رغبة ذكورية",
      "ضعف جنسي",
      "تروية ذكورية",
      "قوة ذكورية",
      "معجون الجنسنج",
      "vinegar"
    ]
  },
  {
    "id": "prod-form-women-vaginal-tightening-sitz",
    "name": "توليفة مغطس العفص وقشر الرمان والآس لتضييق وشد الرحم والمهبل 200غ",
    "arabicName": "توليفة مغطس العفص وقشر الرمان والآس لتضييق وشد الرحم والمهبل 200غ",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "price": 1800,
    "priceDZD": 1800,
    "unit": "200غ",
    "stock": 50,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "بارد يابس قابض ومجفف للرطوبات والفضول الرحمية",
    "salesCount": 140,
    "rating": 5.0,
    "description": "تركيبة عشبية ومغطس دافئ سريري مكون من العفص وقشر الرمان وورق الآس والخزامى، لكشط وتجفيف الرطوبات والفضول البلغمية بالأرحام، تنظيف الرحم، وإعادة الصلابة والانقباض لأنسجة المهبل والرحم بعد الولادة.",
    "badge": "تضييق وشد الرحم 🌸",
    "origin": "الجزائر / تركيب حصري",
    "benefits": [
      "تضييق وشد أنسجة المهبل والرحم وإعادة انقباضها الطبيعي",
      "تجفيف الرطوبات والفضول البلغمية والإفرازات الباردة الزائدة",
      "تطهير الرحم وتعقيم المنطقة الأنثوية وطرد غازات الرحم"
    ],
    "safetyNotes": "تُغلى 3 ملاعق كبيرة في 3 لتر ماء ويُستخدم كمغطس دافئ لمدة 20 دقيقة مرتين أسبوعياً.",
    "weightVariants": [
      {
        "weight": "200غ",
        "price": 1800
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "🌸",
    "aliases": [
      "تضييق المهبل",
      "تضييق الرحم",
      "شد المهبل",
      "ترهل الرحم",
      "رطوبات الأرحام",
      "مغطس العفص",
      "العفص",
      "قشر الرمان",
      "ointments-soaps",
      "formulations"
    ]
  },
  {
    "id": "prod-form-female-body-shaping-oils",
    "name": "مركب زيوت القطران والحلبة والسمسم لتسمين الأرداف والثدي 150مل + زبدة الشيا",
    "arabicName": "مركب زيوت القطران والحلبة والسمسم لتسمين الأرداف والثدي 150مل + زبدة الشيا",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "price": 2400,
    "priceDZD": 2400,
    "unit": "150مل + 100غ",
    "stock": 40,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "حار معتدل منشط للتغذية الموضعية وجاذب للتروية",
    "salesCount": 160,
    "rating": 5.0,
    "description": "مركب زيوت مسخنة ومغذية من القطران البكر وزيت الحلبة المركّز وزيت السمسم والقثاء والورد مع زبدة الشيا المعتقة، يُدهن موضعياً بعد التمسيد والشفط الدافي لجذب الدم وتنشيط نمو وتسمين خلايا الأرداف والثدي وتجميل المعالم الأنثوية.",
    "badge": "تسمين وتكبير أنثوي ✨",
    "origin": "الجزائر / تركيب حصري",
    "benefits": [
      "جذب التروية الدموية وتنشيط نمو خلايا الأرداف والثدي موضعياً",
      "تسمين وتعبئة المناطق الأنثوية مع شد البشرة ومنع الترهلات",
      "ترطيب وتنعيم الجلد وإكسابه المرونة والامتلاء الطبيعي"
    ],
    "safetyNotes": "تُجرى حجامة جافة (شفط دافئ) لمدة 3-5 دقائق أولاً، ثم يُدلك الموضع بالزيوت الدافئة بحركات دائرية يومياً قبل النوم.",
    "weightVariants": [
      {
        "weight": "150مل + 100غ",
        "price": 2400
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "✨",
    "aliases": [
      "تكبير الأرداف",
      "تكبير الثدي",
      "تسمين الأرداف",
      "تسمين الثدي",
      "زيوت التسمين الموضعي",
      "زبدة الشيا للتسمين",
      "ointments-soaps",
      "formulations"
    ]
  },
  {
    "id": "prod-form-yeast-elixir-face-fattening",
    "name": "زبدة إكسير الخميرة وزيت الحلبة لتسمين الخدود وتعبئة الوجه 100غ",
    "arabicName": "زبدة إكسير الخميرة وزيت الحلبة لتسمين الخدود وتعبئة الوجه 100غ",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "price": 1900,
    "priceDZD": 1900,
    "unit": "100غ",
    "stock": 45,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "معتدل مغذٍ للبشرة ومنشط لامتلاء الخدود",
    "salesCount": 130,
    "rating": 5.0,
    "description": "زبدة تجميلية استشفائية غنية بمسحوق الخميرة الطبيعية وزبدة الشيا وزيت الحلبة وعصارة الورد الاصلي، لتسمين الخدود وتعبئة فراغات الوجه وقفل المسامات المفتوحة وإعطاء النضارة والامتلاء الفوري.",
    "badge": "تسمين الخدود والوجه 🍏",
    "origin": "الجزائر / تركيب حصري",
    "benefits": [
      "تسمين الخدود وتعبئة فراغات الوجه بشكل طبيعي ومتناسق",
      "قفل المسامات المفتوحة وتنعيم وتغذية طبقات البشرة",
      "منح النضارة والامتلاء والحيوية للوجه الشاحب"
    ],
    "safetyNotes": "تُدهن كمية بسيطة بحركات تصاعُدية على الخدود والوجه مسائياً وتُترك طوال الليل.",
    "weightVariants": [
      {
        "weight": "100غ",
        "price": 1900
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "🍏",
    "aliases": [
      "تسمين الخدود",
      "تعبئة الوجه",
      "تسمين الوجه",
      "زبدة الخدود",
      "إكسير الخميرة",
      "ointments-soaps",
      "formulations"
    ]
  },
  {
    "id": "prod-form-male-enhancement-oils",
    "name": "مركب زيوت القطن واللبان والنرجس التخصصي للتروية والتضخيم الذكري 100مل",
    "arabicName": "مركب زيوت القطن واللبان والنرجس التخصصي للتروية والتضخيم الذكري 100مل",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "price": 2200,
    "priceDZD": 2200,
    "unit": "100مل",
    "stock": 35,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "حار يابس محرك للدورة الدموية وجاذب للشرايين",
    "salesCount": 120,
    "rating": 5.0,
    "description": "مركب زيوت مسخنة ومحركة للدورة الدموية مكون من مقادير متساوية من زيت القطن البكر وزيت اللبان الذكر المقطر وزيت النرجس والقرفة، لدهن العضو الذكري والعجان موضعياً لتنشيط التروية الدموية وتغذية الأنسجة وتوسيع الشرايين.",
    "badge": "تروية وتضخيم موضعي 🏋️",
    "origin": "الجزائر / تركيب حصري",
    "benefits": [
      "تنشيط التروية الدموية الموضعية وتوسيع المسارات الشريانية",
      "تغذية الخلايا والأنسجة الذكرية وإحداث الاستجابة السريعة",
      "مقبول وآمن للدهن الموضعي قبل السباحة أو الجماع"
    ],
    "safetyNotes": "يُدهن دهان خفيف دافئ على العضو الذكري والعجان قبل السباحة أو الجماع بساعة ثم يُغسل بماء بارد.",
    "weightVariants": [
      {
        "weight": "100مل",
        "price": 2200
      },
      {
        "weight": "50مل",
        "price": 1300
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "🏋️",
    "aliases": [
      "تضخيم ذكري",
      "تروية ذكورية موضعية",
      "زيوت التضخيم",
      "زيوت الانتصاب الموضعية",
      "زيت القطن",
      "زيت النرجس",
      "ointments-soaps",
      "formulations"
    ]
  },
  {
    "id": "prod-rf-date-seed-coffee",
    "name": "قهوة بذور التمر والخروب السريرية (خالية من الكافيين والسكر)",
    "arabicName": "قهوة بذور التمر والخروب السريرية (خالية من الكافيين والسكر)",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 3500,
    "priceDZD": 3500,
    "unit": "1 كغ",
    "stock": 40,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "معتدل مقوٍ للمعدة والأمعاء ومنشط للتركيز بدون كافيين",
    "salesCount": 95,
    "rating": 5.0,
    "description": "توليفة سريرية محامصة ومطحونة من بذور التمر والخروب والشعير والهيل والقرفة بديل صحي فاخر للقهوة خالي كلياً من الكافيين والسكر.",
    "badge": "جديد حقيقي ☕",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "بديل صحي آمن للقولون العصبي والمنتفخ",
      "زيادة الطاقة والتركيز دون خفقان أو كافيين",
      "دعم حركة الأمعاء والهضم المعتدل"
    ],
    "safetyNotes": "آمنة كلياً لمرضى الضغط والقولون والحوامل.",
    "weightVariants": [
      {
        "weight": "1 كغ",
        "price": 3500
      },
      {
        "weight": "500غ",
        "price": 1800
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة",
    "arabicCategory": "الخلطات والتركيبات الجاهزة",
    "image": "/images/products/coffee_date_seed.png",
    "imageUrl": "/images/products/coffee_date_seed.png",
    "img": "/images/products/coffee_date_seed.png",
    "iconImage": "☕",
    "aliases": [
      "قهوة التمر",
      "قهوة النواة",
      "بديل القهوة",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-rf-triyaq-kabid",
    "name": "معجون الترياق الأعظم لتنقية الكبد والأخلاط الرديئة",
    "arabicName": "معجون الترياق الأعظم لتنقية الكبد والأخلاط الرديئة",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 4200,
    "priceDZD": 4200,
    "unit": "1 كغ",
    "stock": 25,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "جامع معتدل ترياقي لتنقية الدم والكبد",
    "salesCount": 142,
    "rating": 4.9,
    "description": "توليفة سريرية معجونة بالعسل الملكي والأعشاب الترياقية لكشط السموم وتنقية الكبد.",
    "badge": "الأكثر طلباً 🏆",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "تنقية الكبد من السموم",
      "تصفية الدم الصفراوي",
      "تجديد حيوية البدن"
    ],
    "safetyNotes": "آمن لجميع الفئات وتؤخذ ملعقة صباحاً ومساءً.",
    "weightVariants": [
      {
        "weight": "1 كغ",
        "price": 4200
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة الشافية",
    "arabicCategory": "الخلطات والتركيبات الجاهزة الشافية",
    "image": "/images/products/prod_liver_triyaq.png",
    "imageUrl": "/images/products/prod_liver_triyaq.png",
    "img": "/images/products/prod_liver_triyaq.png",
    "iconImage": "🥣",
    "aliases": [
      "الترياق الأعظم",
      "معجون الكبد",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-rf-colon-khomasi",
    "name": "سفوف الأعشاب الخماسي الشافي للقولون العصبي والغازات",
    "arabicName": "سفوف الأعشاب الخماسي الشافي للقولون العصبي والغازات",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 2800,
    "priceDZD": 2800,
    "unit": "250غ",
    "stock": 30,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "معتدل مسكن للانتفاخ والقولون العصبي",
    "salesCount": 188,
    "rating": 4.95,
    "description": "تركيبة سفوف خماسية لطرد الغازات، تسكين انتفاخ البطن، وترميم مخاطية الأمعاء.",
    "badge": "مجرب وفعال ⚡",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "طرد غازات القولون",
      "تسكين المغص المعوي",
      "تسهيل الهضم"
    ],
    "safetyNotes": "تؤخذ ملعقة صغيرة سفوفاً مع الماء الدافئ بعد الوجبات.",
    "weightVariants": [
      {
        "weight": "250غ",
        "price": 2800
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة الشافية",
    "arabicCategory": "الخلطات والتركيبات الجاهزة الشافية",
    "image": "/images/products/prod_colon_khomasi.png",
    "imageUrl": "/images/products/prod_colon_khomasi.png",
    "img": "/images/products/prod_colon_khomasi.png",
    "iconImage": "🥣",
    "aliases": [
      "سفوف القولون",
      "أعشاب خماسية",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-rf-divine-powder",
    "name": "سفوف الدواء الإلهي المقدس الجاف (خالي من العسل)",
    "arabicName": "سفوف الدواء الإلهي المقدس الجاف (خالي من العسل)",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 3400,
    "priceDZD": 3400,
    "unit": "200غ",
    "stock": 20,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "بارد يابس مسهل ومفتح للسدد الجسيمة",
    "salesCount": 115,
    "rating": 4.85,
    "description": "تركيبة مسهلة سريرية لكسر الإمساك التحجري الشديد وفتح سدد الأحشاء بدون عسل.",
    "badge": "تركيبة بروتوكولية 📜",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "تليين الإمساك التحجري",
      "تنقية القولون والدورة مائية",
      "تفتيح سدد البدن"
    ],
    "safetyNotes": "تستعمل وفق تعليمات الاستشارة السريرية لمرضى الإمساك الشديد.",
    "weightVariants": [
      {
        "weight": "200غ",
        "price": 3400
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة الشافية",
    "arabicCategory": "الخلطات والتركيبات الجاهزة الشافية",
    "image": "/images/products/prod_divine_powder.png",
    "imageUrl": "/images/products/prod_divine_powder.png",
    "img": "/images/products/prod_divine_powder.png",
    "iconImage": "🥣",
    "aliases": [
      "الدواء الإلهي",
      "سفوف خالي من العسل",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-rf-memory-ghee",
    "name": "معجون السمن والعسل واللبان الذكر للذاكرة والتروية الدماغية",
    "arabicName": "معجون السمن والعسل واللبان الذكر للذاكرة والتروية الدماغية",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 3800,
    "priceDZD": 3800,
    "unit": "1 كغ",
    "stock": 15,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "حار رطب مقوي للدماغ وجلاء الرطوبات البلغمية",
    "salesCount": 98,
    "rating": 4.9,
    "description": "توليفة سريرية من السمن البلدي المعتق وعسل السدر واللبان الحوجري لتقوية الحفظ والذاكرة.",
    "badge": "مقوي الذاكرة 🧠",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "تقوية الحفظ والتركيز",
      "ترطيب الجملة العصبية",
      "طرد البلغم الدماغي"
    ],
    "safetyNotes": "تؤخذ ملعقة صباحاً على الريق للطلاب والكبار.",
    "weightVariants": [
      {
        "weight": "1 كغ",
        "price": 3800
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة الشافية",
    "arabicCategory": "الخلطات والتركيبات الجاهزة الشافية",
    "image": "/images/products/ghee_honey_frankincense.png",
    "imageUrl": "/images/products/ghee_honey_frankincense.png",
    "img": "/images/products/ghee_honey_frankincense.png",
    "iconImage": "🥣",
    "aliases": [
      "معجون الذاكرة",
      "السمن واللبان",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-rf-propolis-royal",
    "name": "معجون العكبر الملكي بطلع النخل وغذاء الملكات للخصوبة",
    "arabicName": "معجون العكبر الملكي بطلع النخل وغذاء الملكات للخصوبة",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 4500,
    "priceDZD": 4500,
    "unit": "1 كغ",
    "stock": 22,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "حار يابس مقوي للباه والخصوبة وتوليد المني",
    "salesCount": 165,
    "rating": 4.95,
    "description": "معجون خصب ملكي مركز بالعكبر الجبلي وطلع النخل البلدي وغذاء الملكات الصافي.",
    "badge": "مقوي الخصوبة 👶",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "تنشيط حركة وحيوية النطاف",
      "تقوية التبويض للرجال والنساء",
      "رفع الطاقة الغريزية"
    ],
    "safetyNotes": "تؤخذ ملعقة كبرى صباحاً ومساءً.",
    "weightVariants": [
      {
        "weight": "1 كغ",
        "price": 4500
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة الشافية",
    "arabicCategory": "الخلطات والتركيبات الجاهزة الشافية",
    "image": "/images/products/prod_propolis_royal.png",
    "imageUrl": "/images/products/prod_propolis_royal.png",
    "img": "/images/products/prod_propolis_royal.png",
    "iconImage": "🥣",
    "aliases": [
      "معجون العكبر",
      "معجون الخصوبة",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-rf-immunity-triplet",
    "name": "معجون المناعة الثلاثي بالعسل الملكي وحبة البركة",
    "arabicName": "معجون المناعة الثلاثي بالعسل الملكي وحبة البركة",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 3600,
    "priceDZD": 3600,
    "unit": "1 كغ",
    "stock": 28,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "معتدل حافظ للصحة ومقوي للدفاع الطبيعي",
    "salesCount": 130,
    "rating": 4.9,
    "description": "ثلاثية شفائية متكاملة تجمع عسل السدر الحُر وحبة البركة المعصورة والعكبر النقاوة.",
    "badge": "درع المناعة 🛡️",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "مقاومة العدوى والنزلات",
      "تقوية مناعة الأطفال والكبار",
      "تنشيط الكريات البيضاء"
    ],
    "safetyNotes": "مناسب لجميع أفراد العائلة يومياً.",
    "weightVariants": [
      {
        "weight": "1 كغ",
        "price": 3600
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة الشافية",
    "arabicCategory": "الخلطات والتركيبات الجاهزة الشافية",
    "image": "/images/products/prod_immunity_triplet.png",
    "imageUrl": "/images/products/prod_immunity_triplet.png",
    "img": "/images/products/prod_immunity_triplet.png",
    "iconImage": "🥣",
    "aliases": [
      "معجون المناعة",
      "الثلاثي الشافي",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-rf-yellow-bile",
    "name": "سفوف تبريد الصفراء وتصفية الدم المحترق والكبد",
    "arabicName": "سفوف تبريد الصفراء وتصفية الدم المحترق والكبد",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 2900,
    "priceDZD": 2900,
    "unit": "250غ",
    "stock": 18,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "بارد رطب مكسر لحدة الصفراء والحرارة العالية",
    "salesCount": 87,
    "rating": 4.8,
    "description": "سفوف تبريد وتكسير لحرارة الدم المحترق والصفراء وتصفية الشرايين الكبدية.",
    "badge": "مبرد صفراوي ❄️",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "كسر حدة الحرارة الداخلية",
      "تصفية حكة الدم والحبوب",
      "تهدئة فوران الكبد"
    ],
    "safetyNotes": "تؤخذ ملعقة قبل الغداء والعشاء.",
    "weightVariants": [
      {
        "weight": "250غ",
        "price": 2900
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة الشافية",
    "arabicCategory": "الخلطات والتركيبات الجاهزة الشافية",
    "image": "/images/products/prod_yellow_bile.png",
    "imageUrl": "/images/products/prod_yellow_bile.png",
    "img": "/images/products/prod_yellow_bile.png",
    "iconImage": "🥣",
    "aliases": [
      "سفوف الصفراء",
      "تصفية الدم",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-rf-talbina-barley",
    "name": "تلبينة الشعير الملكية بحليب البقر والمكسرات والزبيب (500غ)",
    "arabicName": "تلبينة الشعير الملكية بحليب البقر والمكسرات والزبيب (500غ)",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 1800,
    "priceDZD": 1800,
    "unit": "500غ",
    "stock": 40,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "مغذ مجم لفؤاد المريض ومذهب للحزن والهم",
    "salesCount": 210,
    "rating": 4.98,
    "description": "تلبينة نبوية ملكية مجهزة بنخالة الشعير البلدي والدقيق الكامل مع المكسرات والعسل.",
    "badge": "تجم الفؤاد 🍯",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "تسكين التوتر والأرق",
      "تغدية أصحاب القولون والمعدة",
      "تسكين ألم الفؤاد"
    ],
    "safetyNotes": "تطبخ مع الحليب أو الماء وتتناول دافئة.",
    "weightVariants": [
      {
        "weight": "500غ",
        "price": 1800
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة الشافية",
    "arabicCategory": "الخلطات والتركيبات الجاهزة الشافية",
    "image": "/images/products/prod_talbina_barley.png",
    "imageUrl": "/images/products/prod_talbina_barley.png",
    "img": "/images/products/prod_talbina_barley.png",
    "iconImage": "🥣",
    "aliases": [
      "التلبينة الملكية",
      "تلبينة الشعير",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-rf-mumiya-royal",
    "name": "شراب الموميان الجبلي وغذاء الملكات والعسل الملكي للطاقة",
    "arabicName": "شراب الموميان الجبلي وغذاء الملكات والعسل الملكي للطاقة",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 3900,
    "priceDZD": 3900,
    "unit": "1 كغ",
    "stock": 16,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "حار يابس مجدد للطاقة الغريزية ومقوي للبدن",
    "salesCount": 112,
    "rating": 4.9,
    "description": "تركيبة سريرية من حجر الموميان الأصلي (الشيلاجيت) مع غذاء الملكات والعسل الحُر.",
    "badge": "مجدد الطاقة ⚡",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "علاج الخمول والإعياء المزمن",
      "تجبير العظام والأنسجة",
      "رفع مستويات النشاط"
    ],
    "safetyNotes": "تؤخذ ملعقة صباحاً ومساءً.",
    "weightVariants": [
      {
        "weight": "1 كغ",
        "price": 3900
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة الشافية",
    "arabicCategory": "الخلطات والتركيبات الجاهزة الشافية",
    "image": "/images/products/mumiya_royal_drink.png",
    "imageUrl": "/images/products/mumiya_royal_drink.png",
    "img": "/images/products/mumiya_royal_drink.png",
    "iconImage": "🥣",
    "aliases": [
      "شراب الموميان",
      "الشيلاجيت الملكي",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-rf-skanjabin-squill",
    "name": "شراب إكسير سكنجبين العنصل الترياقي الشافي",
    "arabicName": "شراب إكسير سكنجبين العنصل الترياقي الشافي",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 3200,
    "priceDZD": 3200,
    "unit": "500مل",
    "stock": 25,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "مفتح للسدد الجسيمة وكاشط للبلغم الرئوي والمعوي",
    "salesCount": 145,
    "rating": 4.92,
    "description": "إكسير سكنجبين ترياقي معتق بخل العنصل والخل البلدي والعسل المصفى لفتح سدد الأحشاء.",
    "badge": "إكسير ترياقي 🧪",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "كشط بلغم الرئة والمعدة",
      "تفتح سدد الكبد والطحال",
      "تسهيل التنفس"
    ],
    "safetyNotes": "تخفف ملعقة كبيرة في كاس ماء دافئ على الريق.",
    "weightVariants": [
      {
        "weight": "500مل",
        "price": 3200
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة الشافية",
    "arabicCategory": "الخلطات والتركيبات الجاهزة الشافية",
    "image": "/images/products/skanjabin_squill.png",
    "imageUrl": "/images/products/skanjabin_squill.png",
    "img": "/images/products/skanjabin_squill.png",
    "iconImage": "🥣",
    "aliases": [
      "سكنجبين العنصل",
      "إكسير الشفاء",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-rf-joint-complete",
    "name": "باك التشفية المكتمل لعلاج المفاصل والركب والغضاريف",
    "arabicName": "باك التشفية المكتمل لعلاج المفاصل والركب والغضاريف",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 5800,
    "priceDZD": 5800,
    "unit": "كورس مكتمل",
    "stock": 12,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "تسخيني مسكن لبرودة المفاصل وترميم الغضاريف",
    "salesCount": 178,
    "rating": 4.96,
    "description": "باك علاجي ثلاثي يجمع مرهم الضرو الحر + سفوف المفاصل + زيوت التدهين الغولية.",
    "badge": "باك مكتمل 🦶",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "تسكين آلام خشونة الركبة",
      "ترميم الغضاريف والفقرات",
      "طرد البرودة الروماتيزمية"
    ],
    "safetyNotes": "تدهن المنطقة بالزيوت والمرهم وتؤخذ الملعقة الفموية يومياً.",
    "weightVariants": [
      {
        "weight": "كورس مكتمل",
        "price": 5800
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة الشافية",
    "arabicCategory": "الخلطات والتركيبات الجاهزة الشافية",
    "image": "/images/products/prod_joint_complete.png",
    "imageUrl": "/images/products/prod_joint_complete.png",
    "img": "/images/products/prod_joint_complete.png",
    "iconImage": "🥣",
    "aliases": [
      "باك المفاصل",
      "علاج الركب",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-rf-tabrema-royal",
    "name": "باك تبريمة العروس المغربية الملكي لتفتيح الجسم",
    "arabicName": "باك تبريمة العروس المغربية الملكي لتفتيح الجسم",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 3500,
    "priceDZD": 3500,
    "unit": "باك تجميلي",
    "stock": 35,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "منق ومبيض للبشرة وجلاء التصبغات الجلدية",
    "salesCount": 220,
    "rating": 4.97,
    "description": "تبريمة سريرية صحراوية بالأعشاب المغربية النادرة والنيلة الزرقاء والودع للتفتيح.",
    "badge": "باك العروس 👰",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "تفتيح التصبغات واسوداد الجلد",
      "تنقية وتنعيم البشرة",
      "إزالة الخلايا الميتة"
    ],
    "safetyNotes": "تستعمل مع الصابون البلدي في الحمام مرة أسبوعياً.",
    "weightVariants": [
      {
        "weight": "باك تجميلي",
        "price": 3500
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة الشافية",
    "arabicCategory": "الخلطات والتركيبات الجاهزة الشافية",
    "image": "/images/products/prod_tabrema_bundle.png",
    "imageUrl": "/images/products/prod_tabrema_bundle.png",
    "img": "/images/products/prod_tabrema_bundle.png",
    "iconImage": "🥣",
    "aliases": [
      "تبريمة العروس",
      "باك التفتيح",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-rf-jamia-lemon-propolis",
    "name": "شراب ومعجون التركيبة الجامعة بالليمون واللبان والعكبر الشافي",
    "arabicName": "شراب ومعجون التركيبة الجامعة بالليمون واللبان والعكبر الشافي",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 3500,
    "priceDZD": 3500,
    "unit": "عبوة معتقة (250مل / قطارة أطفال 30مل)",
    "stock": 40,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "حار يابس قاطع للبلغم الرئوي والدماغي ومطهر للالتهابات والسدد",
    "salesCount": 310,
    "rating": 4.99,
    "description": "مركب ترياقي سريري مؤتمت يجمع عصير الليمون الحامض، اللبان الذكر الحوجري، صمغ العكبر الجبلي، مربى التوت، وعسل السدر البلدي لعلاج اللوزتين والمناعة وتكيس المبايض.",
    "badge": "جامعة ترياقية 🌿",
    "origin": "مختبر الشفاء الأخضر 🇩🇿 (الأستاذ بلال حمادي)",
    "benefits": [
      "علاج التهاب اللوزتين المزمن عند الكبار والصغار وتجنب الجراحة",
      "مضاد التهاب وفطريات قوي جداً (الهربس وفطريات الفم والأمعاء)",
      "علاج تكيس المبايض وتنظيم هرمون الحليب (البرولاكتين) لدى النساء",
      "تقوية المناعة العامة والذاكرة وشحذ الذهن"
    ],
    "safetyNotes": "آمن تماماً لجميع الأعمار. للأطفال تُعطى بالقطارة (30 مل محلاة بسكر النبات). لمرضى السكري تُحضر بمربى خالي من السكر وبدون سكر النبات.",
    "weightVariants": [
      {
        "weight": "قطارة أطفال (30مل)",
        "price": 1200
      },
      {
        "weight": "عبوة كبار معتقة (250مل)",
        "price": 3500
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة الشافية",
    "arabicCategory": "الخلطات والتركيبات الجاهزة الشافية",
    "image": "/images/products/jamia_lemon_propolis.png",
    "imageUrl": "/images/products/jamia_lemon_propolis.png",
    "img": "/images/products/jamia_lemon_propolis.png",
    "iconImage": "🥣",
    "aliases": [
      "التركيبة الجامعة",
      "وصفة اللوزتين",
      "شراب العكبر واللبان",
      "جامعة بلال حمادي",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-rf-pcos-prolactin-bardaqosh",
    "name": "كورس مستحلب البردقوش والقريص الملكي ومقطر الميرمية لتعديل الغدة النخامية وتخفيض البرولاكتين",
    "arabicName": "كورس مستحلب البردقوش والقريص الملكي ومقطر الميرمية لتعديل الغدة النخامية وتخفيض البرولاكتين (المحور النخامي - المبيضي 🧠🌸)",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "subcategory": "التركيبات النخامية الهرمونية",
    "price": 1100,
    "priceDZD": 1100,
    "unit": "كورس تخصصي كامل (500غ)",
    "stock": 50,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "بارد رطب بلغمي بالمبيض والغدة (مذيب للتكيسات ومعدل للهرمونات الأنثوية)",
    "salesCount": 245,
    "rating": 4.98,
    "description": "كورس سريري تخصصي وفق منهج الأستاذ بلال حمادي 2026 لتعديل نشاط الغدة النخامية (الغدة الأم)، تخفيض هرمون الحليب (Prolactin)، تذويب تكيسات المبايض، وتنظيم الدورة الشهرية. يتكون من مستحلب البردقوش والقريص الملكي الخالصة ومقطر الميرمية والبابونج المنظم للهرمونات.",
    "badge": "تعديل النخامية والبرولاكتين 🧠🌸",
    "origin": "مختبر الشفاء الأخضر 🇩🇿 (الأستاذ بلال حمادي 2026)",
    "benefits": [
      "تعديل وتنشيط المحور النخامي-المبيضي (الغدة الأم) 🧠🌸",
      "تخفيض نسبة هرمون الحليب (Prolactin) لمستواها الطبيعي بدون كيمياء",
      "إذابة وتفكيك تكيسات المبايض المائية والبلغمية برفق",
      "تنظيم الدورة الشهرية وتحفيز الإباضة والخصوبة الطبيعية",
      "تسكين اضطرابات طنين الأذن والوسواس والرهاب الناتجة عن احتكاس بلغم النخامية"
    ],
    "safetyNotes": "يُشرب يومياً فنجان قبل الوجبات بـ 20 دقيقة. يُمنع تناوله عشوائياً بدون متابعة التحاليل الرقمية (Prolactin و TSH). يُفضل الجمع مع إكسير السكنجبين الدافئ على الريق لتفتيح سدد الكبد.",
    "weightVariants": [
      {
        "weight": "كورس عادي (250غ)",
        "price": 1100
      },
      {
        "weight": "كورس مكثف مع المقطر (500غ)",
        "price": 1900
      }
    ],
    "categoryName": "الخلطات والتركيبات الجاهزة الشافية",
    "arabicCategory": "الخلطات والتركيبات الجاهزة الشافية",
    "image": "/images/products/prod_bardaqosh_pcos.png",
    "imageUrl": "/images/products/prod_bardaqosh_pcos.png",
    "img": "/images/products/prod_bardaqosh_pcos.png",
    "iconImage": "🧠",
    "aliases": [
      "علاج الغدة النخامية",
      "علاج البرولاكتين",
      "هرمون الحليب",
      "مستحلب البردقوش والقريص",
      "مقطر الميرمية",
      "pcos_prolactin",
      "ready_formulas"
    ]
  },
  {
    "id": "prod-hammadi-hair-remover-whitening",
    "name": "مركب النشادر وزيت السعد لإزالة الشعر وتبييض البشرة",
    "arabicName": "مركب النشادر وزيت السعد لإزالة الشعر وتبييض البشرة",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "تجميل وعناية",
    "price": 2400,
    "priceDZD": 2400,
    "unit": "100مل",
    "stock": 50,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل تجميلي يقتل جذور الشعر ويبيض التصبغات",
    "salesCount": 150,
    "rating": 5.0,
    "description": "مركب رمضاني علاجي وتجميلي فريد من روائع الأستاذ بلال حمادي، يقضي على جذور الشعر تدريجياً ويمنع إنباته من الجلسة الثالثة مع تبييض أماكن النزع وعلاج آثار وإلتهابات الجلد (أقوى 10 أضعاف من زيت النمل الأصلي وآمن للحامل والمرضع).",
    "badge": "✨ تركيبة رمضانية",
    "origin": "الجزائر / تركيب حصري",
    "benefits": [
      "حرق بصيلات الشعر والقضاء على جذوره من الجلسة الثالثة",
      "تبييض وإزالة التصبغات في أماكن النزع",
      "آمن تماماً للحوامل والمرضعات ولجميع مناطق الجسم والوجه وحول الفم"
    ],
    "safetyNotes": "يُدهن دهان بسيط فور النزع التقليدي ولمدة 5 أيام متتالية بعد كل نزع.",
    "weightVariants": [
      {
        "weight": "50مل",
        "price": 1400
      },
      {
        "weight": "100مل",
        "price": 2400
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "شعر",
      "إزالة الشعر",
      "تبييض",
      "نزع الشعر",
      "زيت السعد",
      "نشادر",
      "أمونيا",
      "ointments-soaps",
      "formulations"
    ]
  },
  {
    "id": "prod-zang-seder",
    "name": "سدر مطحون فاخر (زنجران)",
    "arabicName": "سدر مطحون فاخر (زنجران)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 450,
    "priceDZD": 450,
    "unit": "100غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل يجفف الفضول ويعزز البصيلات",
    "salesCount": 120,
    "rating": 4.9,
    "description": "سدر نقي مطحون طازج ومغربل بعناية للعناية بالشعر والبشرة وتقوية البصيلات.",
    "badge": "🔥 الأكثر طلباً",
    "origin": "الجزائر",
    "benefits": [
      "تكثيف الشعر وتقويته",
      "تنظيف الفروة من الدهون"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100غ",
        "price": 450
      },
      {
        "weight": "250غ",
        "price": 1000
      },
      {
        "weight": "500غ",
        "price": 1800
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-zang-morshat",
    "name": "المشاط الأحمر الملكي للشعر",
    "arabicName": "المشاط الأحمر الملكي للشعر",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 1600,
    "priceDZD": 1600,
    "unit": "100غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار مطهر ومعطر للفروة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "توليفة عشبية معطرة ومغذية للشعر تضم السدر والصندل والأعشاب الملكية لمنع التساقط.",
    "badge": "🌿 موصى به",
    "origin": "الخليج / الجزائر",
    "benefits": [
      "تعطير الشعر وتطهير الفروة",
      "إعطاء لمعان ورائحة ممتدة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100غ",
        "price": 700
      },
      {
        "weight": "250غ",
        "price": 1600
      },
      {
        "weight": "500غ",
        "price": 3000
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-zang-moringa",
    "name": "مورينغا مطحونة (شجرة الحياة)",
    "arabicName": "مورينغا مطحونة (شجرة الحياة)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 600,
    "priceDZD": 600,
    "unit": "100غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار رطب مقوٍ عام ومغني بالفيتامينات",
    "salesCount": 120,
    "rating": 4.9,
    "description": "شجرة الحياة الغنية بالفيتامينات والمعادن ومضادات الأكسدة لتقوية المناعة وتنشيط الجسم.",
    "badge": "✨ ممتاز",
    "origin": "الجزائر / مصر",
    "benefits": [
      "تقوية المناعة",
      "تزويد الجسم بالطاقة والنضارة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100غ",
        "price": 600
      },
      {
        "weight": "250غ",
        "price": 1300
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-zang-mastic",
    "name": "حبوب المستكة الصافية (درجة أولى)",
    "arabicName": "حبوب المستكة الصافية (درجة أولى)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 850,
    "priceDZD": 850,
    "unit": "10غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس قابض ومقوٍ للمعدة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "حبوب المستكة الصافية الدرجة الأولى لعلاج جرثومة المعدة والتهابات الجهاز الهضمي وتعطير الفم.",
    "badge": "✨ درجة أولى",
    "origin": "اليونان / مستورد",
    "benefits": [
      "علاج جرثومة المعدة والحرقة",
      "تقوية الغشاء المخاطي للمعدة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "10غ",
        "price": 850
      },
      {
        "weight": "20غ",
        "price": 1500
      },
      {
        "weight": "50غ",
        "price": 3400
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-zang-frankincense",
    "name": "لبان ذكر طازج (صمغ نقي)",
    "arabicName": "لبان ذكر طازج (صمغ نقي)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 400,
    "priceDZD": 400,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس يجلو الرطوبات البلغمية",
    "salesCount": 120,
    "rating": 4.9,
    "description": "حبيبات اللبان الذكر الحوجري الصافي المنقوع لإنتاج كولاجين طبيعي للبشرة وتهدئة السعال.",
    "badge": "🌿 طبيعي",
    "origin": "عُمان / الصومال",
    "benefits": [
      "كولاجين طبيعي لشد البشرة",
      "تهدئة السعال وطرد البلغم"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 400
      },
      {
        "weight": "100غ",
        "price": 750
      },
      {
        "weight": "250غ",
        "price": 1700
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-zang-blue-tea",
    "name": "الشاي الأزرق الملكي (زهرة الفراشة)",
    "arabicName": "الشاي الأزرق الملكي (زهرة الفراشة)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 800,
    "priceDZD": 800,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس مضاد للأكسدة ومُفرح",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زهور الفراشة الزرقاء النادرة الغنية بمضادات الأكسدة المفيدة للذاكرة والنظر والتحكم في الإجهاد.",
    "badge": "✨ نادر",
    "origin": "تايلاند",
    "benefits": [
      "تحسين الذاكرة والتركيز",
      "مضاد أكسدة فائق لدعم البشرة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 800
      },
      {
        "weight": "100غ",
        "price": 1500
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-zang-matcha",
    "name": "شاي الماتشا اليابانية الاحتفالية",
    "arabicName": "شاي الماتشا اليابانية الاحتفالية",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 1400,
    "priceDZD": 1400,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس محفز للأيض ومصفٍ للذهن",
    "salesCount": 120,
    "rating": 4.9,
    "description": "بودرة الشاي الأخضر الياباني الأصلي الدرجة الاحتفالية لرفع معدل الأيض وتصفية الذهن وتنشيط الجسم.",
    "badge": "🔥 الأكثر طلباً",
    "origin": "اليابان",
    "benefits": [
      "حرق الدهون وزيادة الأيض",
      "طاقة صافية وممتدة دون خفقان"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 1400
      },
      {
        "weight": "100غ",
        "price": 2600
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-zang-sleep-tea",
    "name": "شاي النوم والراحة De-stress",
    "arabicName": "شاي النوم والراحة De-stress",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 250,
    "priceDZD": 250,
    "unit": "20 كيس",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد رطب مهدئ للأعصاب والقولون",
    "salesCount": 120,
    "rating": 4.9,
    "description": "توليفة أعشاب طبيعية مهدئة تجمع بين البابونج والخزامى والنارجيل للمساعدة على النوم العميق.",
    "badge": "🌙 مهدئ",
    "origin": "الجزائر",
    "benefits": [
      "مساعدة سريعة على الاسترخاء والنوم",
      "تهدئة القولون العصبي والنفسي"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "20 كيس",
        "price": 250
      },
      {
        "weight": "50 كيس",
        "price": 550
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-zang-nila",
    "name": "مسحوق النيلة الزرقاء الصحراوية",
    "arabicName": "مسحوق النيلة الزرقاء الصحراوية",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 250,
    "priceDZD": 250,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل يابس جالي للتصبغات والبقع",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مسحوق النيلة الزرقاء الصحراوية الأصلية المستخرجة ناعمة لتفتيح البشرة والجسم والتخلص من التصبغات.",
    "badge": "✨ الأصلي",
    "origin": "المغرب",
    "benefits": [
      "تفتيح سريع للبشرة والمناطق الداكنة",
      "شد الجلد وتوحيد اللون"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 250
      },
      {
        "weight": "100غ",
        "price": 450
      },
      {
        "weight": "500غ",
        "price": 2000
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-tussilago-farfara",
    "name": "عشبة حشيشة السعال (لقطع التدخين)",
    "arabicName": "عشبة حشيشة السعال (لقطع التدخين)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 1800,
    "priceDZD": 1800,
    "unit": "100غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس لطيف قاطع للتبغ ومطهر للرئتين",
    "salesCount": 120,
    "rating": 4.9,
    "description": "عشبة حشيشة السعال المنقاة ترياق مجرب لتطهير الشعب الهوائية وقطع إدمان التبغ وتصفية الرئتين.",
    "badge": "🌿 ترياق مجرب",
    "origin": "الجزائر / جبال أوراس",
    "benefits": [
      "قطع الرغبة في التدخين",
      "تطهير الرئتين وطرد البلغم"
    ],
    "safetyNotes": "تستعمل كمشروب دافئ مرتين يومياً.",
    "weightVariants": [
      {
        "weight": "100غ",
        "price": 1800
      },
      {
        "weight": "250غ",
        "price": 3800
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-pomegranate-peels",
    "name": "قشور الرمان المطحونة البلدي",
    "arabicName": "قشور الرمان المطحونة البلدي",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 400,
    "priceDZD": 400,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس دابغ للمعدة وقابض للأمعاء",
    "salesCount": 120,
    "rating": 4.9,
    "description": "علاج مجرب لقرحة المعدة وترميم جدار القولون وتثبيت لون الحناء وتجفيف الرطوبات الفاسدة.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "ترميم جدار المعدة والقولون",
      "علاج حموضة المعدة والتقرحات"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 220
      },
      {
        "weight": "100غ",
        "price": 400
      },
      {
        "weight": "250غ",
        "price": 880
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-white-willow-bark",
    "name": "لحاء الصفصاف الأبيض (بديل الأسبرين)",
    "arabicName": "لحاء الصفصاف الأبيض (بديل الأسبرين)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 500,
    "priceDZD": 500,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس مسكن لآلام المفاصل والحرارة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مسكن قوي لآلام المفاصل والظهر والروماتيزم لاحتوائه على الساليسين الطبيعي المسكن.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تسكين آلام المفاصل والروماتيزم",
      "علاج آلام الظهر والفقرات"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 275
      },
      {
        "weight": "100غ",
        "price": 500
      },
      {
        "weight": "250غ",
        "price": 1100
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-slippery-elm-bark",
    "name": "لحاء الدردار الأحمر (Slippery Elm)",
    "arabicName": "لحاء الدردار الأحمر (Slippery Elm)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 650,
    "priceDZD": 650,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد رطب مغلف لجدار المعدة والمريء",
    "salesCount": 120,
    "rating": 4.9,
    "description": "لعاب نباتي يغلف جدار المعدة والشرج والمريء لحمايتها من الحموضة والتقرحات والتشنجات.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تغليف جدار المعدة وحمايتها",
      "تسكين حرقة المريء الشديدة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 350
      },
      {
        "weight": "100غ",
        "price": 650
      },
      {
        "weight": "250غ",
        "price": 1400
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-myrtle-leaves",
    "name": "أوراق الآس البرية (الريحان الجبلي)",
    "arabicName": "أوراق الآس البرية (الريحان الجبلي)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 350,
    "priceDZD": 350,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس قابض ومقوٍ للبصيلات",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تلطيف السعال الجاف والحشرجة وتسكين التهابات المسالك البولية والمعدة وتقوية جذور الشعر.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تلطيف السعال والتهاب الحلق",
      "تقوية بصيلات الشعر وتثبيته"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 190
      },
      {
        "weight": "100غ",
        "price": 350
      },
      {
        "weight": "250غ",
        "price": 770
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-heather-herb",
    "name": "عشبة الخلنج الجبلية (مدر البول)",
    "arabicName": "عشبة الخلنج الجبلية (مدر البول)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 450,
    "priceDZD": 450,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس مطهر للمسالك وقاتل للبكتيريا",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تطهير المسالك البولية وتفريغ حمض البوليك (النقرس) وآلام المثانة والترسبات التكلسية.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تطهير مجرى البول من البكتيريا",
      "تخفيف حمض البوليك والنقرس"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 247
      },
      {
        "weight": "100غ",
        "price": 450
      },
      {
        "weight": "250غ",
        "price": 990
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-arbutus-leaves",
    "name": "أوراق القطلب الجبلي (قاتل الحصى)",
    "arabicName": "أوراق القطلب الجبلي (قاتل الحصى)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 500,
    "priceDZD": 500,
    "unit": "100غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس مفتت للحصى ومطهر للكلى",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تفتيت حصوات الكلى والمثانة وتصريف الترسبات البولية وحمض اليوريك أسيد.",
    "badge": "✨ ترياق الكلى",
    "origin": "الجزائر",
    "benefits": [
      "تفتيت حصى الكلى والمثانة",
      "تطهير مجرى البول وتصريف الأملاح"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100غ",
        "price": 500
      },
      {
        "weight": "250غ",
        "price": 1100
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-oleander-leaves",
    "name": "أوراق الدفلة البرية (للخارج فقط)",
    "arabicName": "أوراق الدفلة البرية (للخارج فقط)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 350,
    "priceDZD": 350,
    "unit": "100غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس شديد التحليل (خارجي فقط)",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تنشيط فروة الرأس ومغسل ممتاز لحمام القدمين وتخفيف الدوالي والآلام الخارجية.",
    "badge": "⚠️ خارجي فقط",
    "origin": "الجزائر",
    "benefits": [
      "تنشيط الدورة الدموية بالفروة",
      "مغسل منعش للقدمين والدوالي"
    ],
    "safetyNotes": "للاستعمال الخارجي فقط – يمنع بلعها.",
    "weightVariants": [
      {
        "weight": "100غ",
        "price": 350
      },
      {
        "weight": "250غ",
        "price": 770
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-eucalyptus-leaves",
    "name": "أوراق الكاليبتوس المعطرة",
    "arabicName": "أوراق الكاليبتوس المعطرة",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 300,
    "priceDZD": 300,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس مفتح للسدد الرئوية والأنفية",
    "salesCount": 120,
    "rating": 4.9,
    "description": "بخار استنشاق لفتح الجيوب الأنفية وتطهير الرئتين وتخفيف الزكام والانسداد الرئوي.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "فتح الانسداد الرئوي والأنفي",
      "تطهير الهواء والجيوب الأنفية"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 165
      },
      {
        "weight": "100غ",
        "price": 300
      },
      {
        "weight": "250غ",
        "price": 660
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-chicory-leaves",
    "name": "أوراق الهندباء الشكوريا الجافة",
    "arabicName": "أوراق الهندباء الشكوريا الجافة",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 450,
    "priceDZD": 450,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس مغسل للكبد ومطهر للمرارة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "غنية بألياف البربيوتيك المغذية لبكتيريا الأمعاء النافعة وبديل صحي خالي من الكافيين للقهوة.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تغذية بكتيريا الأمعاء النافعة",
      "تصفية سموم الكبد والمرارة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 247
      },
      {
        "weight": "100غ",
        "price": 450
      },
      {
        "weight": "250غ",
        "price": 990
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-ammi-visnaga",
    "name": "بذور الخلة البلدية (Ammi Visnaga)",
    "arabicName": "بذور الخلة البلدية (Ammi Visnaga)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 400,
    "priceDZD": 400,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس موسع للحوالب ومفتت للحصى",
    "salesCount": 120,
    "rating": 4.9,
    "description": "موسع مجرب للحوالب والشرايين، يفتت حصوات الكلى ويصرف أملاح اليوريك أسيد.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "توسيع الحوالب وتسهيل نزول الحصى",
      "تطهير المسالك البولية"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 220
      },
      {
        "weight": "100غ",
        "price": 400
      },
      {
        "weight": "250غ",
        "price": 880
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-zaz-herb",
    "name": "عشبة الزاز المغربية الأصيلة",
    "arabicName": "عشبة الزاز المغربية الأصيلة",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 400,
    "priceDZD": 400,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل يابس منعم ومملس للشعر",
    "salesCount": 120,
    "rating": 4.9,
    "description": "عشبة تقليدية لتنعيم الشعر المجهد والجاف وتسهيل التمشيط وإعطائه انسيابية وملمساً حريرياً.",
    "badge": "",
    "origin": "المغرب",
    "benefits": [
      "تنعيم وتمليس الشعر الجاف",
      "فك تشابك الشعر وإعطاء انسيابية"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 220
      },
      {
        "weight": "100غ",
        "price": 400
      },
      {
        "weight": "250غ",
        "price": 880
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-figs-leaves",
    "name": "أوراق التين المجففة الجبلية",
    "arabicName": "أوراق التين المجففة الجبلية",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 300,
    "priceDZD": 300,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس معدل للسكر والدهون",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تنظيف القناة البولية ودعم توازن السكر والدهون الثلاثية في الدم وتطهير الكلى.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "دعم توازن السكر في الدم",
      "تطهير الكلى والمثانة وتقليل الدهون"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 165
      },
      {
        "weight": "100غ",
        "price": 300
      },
      {
        "weight": "250غ",
        "price": 660
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-fumaria",
    "name": "عشبة بقلة الملك (شاهترج)",
    "arabicName": "عشبة بقلة الملك (شاهترج)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 450,
    "priceDZD": 450,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس منقٍ للكبد ومصفٍ للدم",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تنقية الكبد وتصفية الدم وعلاج الحكة والصدفية والإكزيما الجلدية وتصفية الوجه.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تصفية الدم وتنقية الكبد",
      "تهدئة الحكة والإكزيما وتصفية الوجه"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 247
      },
      {
        "weight": "100غ",
        "price": 450
      },
      {
        "weight": "250غ",
        "price": 990
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-oak-leaves",
    "name": "أوراق البلوط القابضة",
    "arabicName": "أوراق البلوط القابضة",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 350,
    "priceDZD": 350,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس شديد القبض والتجفيف",
    "salesCount": 120,
    "rating": 4.9,
    "description": "علاج الإسهال المزمن، شد الأنسجة الرديئة، ومغسل قابض للبواسير والتسلخات.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "قبض الأنسجة وعلاج الإسهال",
      "مغسل قابض للبواسير والتسلخات"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 192
      },
      {
        "weight": "100غ",
        "price": 350
      },
      {
        "weight": "250غ",
        "price": 770
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-dad-roots",
    "name": "جذور الداد الجبلية (للتجميل الخارجي)",
    "arabicName": "جذور الداد الجبلية (للتجميل الخارجي)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 500,
    "priceDZD": 500,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس قاطع للتصبغات (خارجي فقط)",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تفتيح التصبغات وتقشير الخلايا الميتة في خلطات التبريمة والحمام الزيتي المغربي.",
    "badge": "⚠️ خارجي فقط",
    "origin": "الجزائر",
    "benefits": [
      "تفتيح الجسم والتصبغات المستعصية",
      "إزالة الخلايا الميتة بالحمام الزيتي"
    ],
    "safetyNotes": "للاستعمال الخارجي فقط – يمنع بلعه كلياً.",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 275
      },
      {
        "weight": "100غ",
        "price": 500
      },
      {
        "weight": "250غ",
        "price": 1100
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-cypress-leaves",
    "name": "أوراق السرو الدائمة الخضرة",
    "arabicName": "أوراق السرو الدائمة الخضرة",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 300,
    "priceDZD": 300,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس قابض ومقوٍ للأوردة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تقوية الأوردة الدموية، تقليل تضخم الدوالي، وتطهير المسالك البولية.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تقوية الأوردة وتقليل الدوالي",
      "تطهير المسالك وتجفيف الرطوبات"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 165
      },
      {
        "weight": "100غ",
        "price": 300
      },
      {
        "weight": "250غ",
        "price": 660
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-dandelion-herb",
    "name": "الهندباء البرية (الشكوريا)",
    "arabicName": "الهندباء البرية (الشكوريا)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 400,
    "priceDZD": 400,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس مدر ومصفٍ للسموم",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تصفية سموم الكبد والمرارة وتنشيط إفراز العصارة الهضمية وتطهير الدم.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تنشيط العصارة الهضمية",
      "تصفية سموم الكبد والمرارة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 220
      },
      {
        "weight": "100غ",
        "price": 400
      },
      {
        "weight": "250غ",
        "price": 880
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-prickly-pear-flowers",
    "name": "أزهار التين الشوكي (الصبر)",
    "arabicName": "أزهار التين الشوكي (الصبر)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 550,
    "priceDZD": 550,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد رطب مهدئ للبروستاتا",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تهبيط التهاب البروستاتا وتنظيم التبول وتقليل التتقطير البولي وتلطيف المسالك.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "علاج تقطير البول والبروستاتا",
      "مضاد التهاب طبيعي للمسالك"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 302
      },
      {
        "weight": "100غ",
        "price": 550
      },
      {
        "weight": "250غ",
        "price": 1210
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-sheep-sorrel",
    "name": "حماض الأغنام (Sheep Sorrel)",
    "arabicName": "حماض الأغنام (Sheep Sorrel)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 400,
    "priceDZD": 400,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس مضاد للأكسدة ومصفٍ للخلايا",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مضاد أكسدة نادر لتصفية الخلايا ودعم الجهاز المناعي وتنقية الدم من السموم.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تصفية الخلايا والمناعة",
      "تنقية الدم ومكافحة الأكسدة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 220
      },
      {
        "weight": "100غ",
        "price": 400
      },
      {
        "weight": "250غ",
        "price": 880
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-local-borage-flower",
    "name": "زهور لسان الثور (الحمحم)",
    "arabicName": "زهور لسان الثور (الحمحم)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 500,
    "priceDZD": 500,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار رطب مفرح ومقوٍ للقلب والأعصاب",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مُفرح ومقوي للقلب والأعصاب ويزيل الهم والضيق والوسواس والحزن.",
    "badge": "🌟 مُفرح النفس",
    "origin": "الجزائر",
    "benefits": [
      "إزالة التوتر والضيق النفسي",
      "تقوية القلب والروح وتهدئة الأعصاب"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 275
      },
      {
        "weight": "100غ",
        "price": 500
      },
      {
        "weight": "250غ",
        "price": 1100
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-absinthe",
    "name": "الأفسنتين (الدمسيسة / الشيبة الجبلية)",
    "arabicName": "الأفسنتين (الدمسيسة / الشيبة الجبلية)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 400,
    "priceDZD": 400,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس قاطع للطفيليات ومطهر للمعدة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "قاطع الفطريات والطفيليات، مطهر الكبد والمرارة ومقوي الهضم ومضاد للسرطانات.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "طرد الطفيليات وديدان الأمعاء",
      "تصفية سموم الكبد والمرارة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 220
      },
      {
        "weight": "100غ",
        "price": 400
      },
      {
        "weight": "250غ",
        "price": 880
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-madder",
    "name": "جذور الفوّة الطبيعية (منقية الدم)",
    "arabicName": "جذور الفوّة الطبيعية (منقية الدم)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 450,
    "priceDZD": 450,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس يدر الطمث ويفتح السدد",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تدر الطمث المحتبس، تفتح سدد الطحال والكبد، وتنشط خلايا نخاع العظم لإنتاج الدم.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تجديد خلايا الدم وفقر الدم",
      "فتح سدد الطحال والكبد إدرار الطمث"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 250
      },
      {
        "weight": "100غ",
        "price": 450
      },
      {
        "weight": "250غ",
        "price": 990
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-pistacia-resin",
    "name": "علك البطم (صمغ الضرو الأصلي)",
    "arabicName": "علك البطم (صمغ الضرو الأصلي)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 650,
    "priceDZD": 650,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس ترياقي مدمل للجروح والمعدة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "صمغ الضرو الجبلي الحر لعلاج قروح المعدة وتسكين أوجاع الصدر وتنقية الأخلاط البلغمية.",
    "badge": "✨ نادر جداً",
    "origin": "الجزائر",
    "benefits": [
      "ترميم قروح المعدة والأمعاء",
      "تسكين أوجاع الصدر والرئتين"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 350
      },
      {
        "weight": "100غ",
        "price": 650
      },
      {
        "weight": "250غ",
        "price": 1500
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-chebula-black",
    "name": "الإهليلج الأسود (الشعير الهندي)",
    "arabicName": "الإهليلج الأسود (الشعير الهندي)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 450,
    "priceDZD": 450,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس دابغ للمعدة ومسهل للسوداء",
    "salesCount": 120,
    "rating": 4.9,
    "description": "دابغ المعدة، مسهل السوداء، مقوي الذاكرة وتصفية لون البشرة والعينين وإخراج الفضول.",
    "badge": "",
    "origin": "الهند / الجزائر",
    "benefits": [
      "دبغ ودعم جدار المعدة",
      "إخراج الفضول السوداوية والبلغمية"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 250
      },
      {
        "weight": "100غ",
        "price": 450
      },
      {
        "weight": "250غ",
        "price": 950
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-chebula-yellow",
    "name": "الإهليلج الأصفر الكابلي",
    "arabicName": "الإهليلج الأصفر الكابلي",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 450,
    "priceDZD": 450,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس يصفى العين ويقوى الحواس",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مقوٍ للحواس الخمس، منقٍ للصفراء، ومصفٍ للبشرة والذاكرة والعينين.",
    "badge": "",
    "origin": "الهند / الجزائر",
    "benefits": [
      "تقوية الحواس والذاكرة",
      "تصفية الصفراء والدم"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 250
      },
      {
        "weight": "100غ",
        "price": 450
      },
      {
        "weight": "250غ",
        "price": 950
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-amla",
    "name": "ثمار الأملج المطحونة (Amla)",
    "arabicName": "ثمار الأملج المطحونة (Amla)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 400,
    "priceDZD": 400,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس غني بفيتامين C وتسويد الشعر",
    "salesCount": 120,
    "rating": 4.9,
    "description": "منشط الشعر والتساقط، غني بفيتامين C الطبيعي، مقوي للمعدة والكبد ومثبت للون.",
    "badge": "",
    "origin": "الهند / الجزائر",
    "benefits": [
      "تسويد وتكثيف الشعر",
      "مصدر فائق لفيتامين C الطبيعي"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 220
      },
      {
        "weight": "100غ",
        "price": 400
      },
      {
        "weight": "250غ",
        "price": 880
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-ammoniacum",
    "name": "صمغ الأشق الأصلي (لبخة الأورام)",
    "arabicName": "صمغ الأشق الأصلي (لبخة الأورام)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 900,
    "priceDZD": 900,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس شديد التذويب والتحليل",
    "salesCount": 120,
    "rating": 4.9,
    "description": "أقوى صمغ محلل للأورام الصلبة وتكيسات الدماغ والثدي والمفاصل والدبيلات.",
    "badge": "✨ نادر ترياقي",
    "origin": "إيران / مستورد",
    "benefits": [
      "تحليل الأورام والكتل الصلبة",
      "تذويب التكيسات وتليين الأنسجة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 900
      },
      {
        "weight": "100غ",
        "price": 1700
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-bdellium",
    "name": "صمغ المقل الأزرق (اليهودي)",
    "arabicName": "صمغ المقل الأزرق (اليهودي)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 800,
    "priceDZD": 800,
    "unit": "25غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس محلل للبواصير والدهون",
    "salesCount": 120,
    "rating": 4.9,
    "description": "صمغ يذيب كوليسترول الدم والشحوم الثلاثية، ويحلل بواسير ونواسير الأمعاء والمفاصل.",
    "badge": "",
    "origin": "عُمان / الهند",
    "benefits": [
      "إذابة الدهون الثلاثية والكوليسترول",
      "علاج النواسير والبواسير والمفاصل"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "25غ",
        "price": 450
      },
      {
        "weight": "50غ",
        "price": 800
      },
      {
        "weight": "100غ",
        "price": 1500
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-sarcocolla",
    "name": "العنزروت الصافي (صمغ الجروح)",
    "arabicName": "العنزروت الصافي (صمغ الجروح)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 550,
    "priceDZD": 550,
    "unit": "25غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس يلحم القروح ويجلو العين",
    "salesCount": 120,
    "rating": 4.9,
    "description": "يجفف القروح والجروح الباطنية، يلحم أمعاء القولون التقرحي، ويصفي العين والماء الأبيض.",
    "badge": "",
    "origin": "إيران / الخليج",
    "benefits": [
      "التئام قروح القولون والأمعاء",
      "تطهير وتجفيف الجروح وجلاء العين"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "25غ",
        "price": 300
      },
      {
        "weight": "50غ",
        "price": 550
      },
      {
        "weight": "100غ",
        "price": 1000
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-coriander-seeds",
    "name": "بذور الكزبرة الجافة المطحونة",
    "arabicName": "بذور الكزبرة الجافة المطحونة",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 300,
    "priceDZD": 300,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس مسكن لخفقان القلب والحرارة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مسكن لخفقان القلب، طارد للأبخرة الحارة، ومطهر هضمي ترياقي.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تسكين خفقان القلب والأبخرة",
      "تطهير الجهاز الهضمي والتبريد"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 165
      },
      {
        "weight": "100غ",
        "price": 300
      },
      {
        "weight": "250غ",
        "price": 660
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-dill-seeds",
    "name": "بذور الشبت المطحونة",
    "arabicName": "بذور الشبت المطحونة",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 350,
    "priceDZD": 350,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس مدر للبول ومفتت للحصى",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مدر البول الشديد، تفتيت حصى المثانة، وتخفيض الدهون الثلاثية بالدم ومسكن للمغص.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "إدرار البول اللطيف وتصريف المياه",
      "تفتيت الترسبات وتخفيض الدهون"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 190
      },
      {
        "weight": "100غ",
        "price": 350
      },
      {
        "weight": "250غ",
        "price": 750
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-peony-root",
    "name": "عود الصليب (الفوانيا المنقاة)",
    "arabicName": "عود الصليب (الفوانيا المنقاة)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 3200,
    "priceDZD": 3200,
    "unit": "100غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل يابس مفتح للسدد ومسكن للأعصاب",
    "salesCount": 120,
    "rating": 4.9,
    "description": "جذور عود الصليب المنقاة لعلاج حالات الصرع، الفزع، الشحنات الدماغية، واضطرابات الجهاز العصبي.",
    "badge": "✨ نادر جداً",
    "origin": "اليمن / مستورد",
    "benefits": [
      "تهدئة الجهاز العصبي والصرع",
      "علاج الفزع والشحنات الدماغية"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100غ",
        "price": 3200
      },
      {
        "weight": "250غ",
        "price": 7500
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-cyperus-saad",
    "name": "جذور السعد المطحونة للذاكرة",
    "arabicName": "جذور السعد المطحونة للذاكرة",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 500,
    "priceDZD": 500,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس شاحذ للذهن ومقوٍ للذاكرة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "شحذ الذهن وطرد الرطوبة الباردة عن تجاويف الدماغ وتنعيم الشعر وتثبيت اللثة.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "شحذ الذهن وتقوية الذاكرة",
      "طرد البلغم عن الدماغ والتنعيم"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 280
      },
      {
        "weight": "100غ",
        "price": 500
      },
      {
        "weight": "250غ",
        "price": 1050
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-horsetail",
    "name": "عشبة ذيل الحصان (ذنب الخيل)",
    "arabicName": "عشبة ذيل الحصان (ذنب الخيل)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 500,
    "priceDZD": 500,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس غنية بالسيليكون لترميم الغضاريف",
    "salesCount": 120,
    "rating": 4.9,
    "description": "أعلى مصدر طبيعي للسيليكون العضوي لبناء الغضاريف، وتفتيت حصوات الكلى وترميم الأنسجة.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "ترميم غضاريف المفاصل والعظام",
      "مصدر عضوي للسيليكون العضوي"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 280
      },
      {
        "weight": "100غ",
        "price": 500
      },
      {
        "weight": "250غ",
        "price": 1050
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-paronychia",
    "name": "زهرة الألماسة (رجل الحمام)",
    "arabicName": "زهرة الألماسة (رجل الحمام)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 350,
    "priceDZD": 350,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس فتات الحصى وتصفية الكلى",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تفتيت تكيّسات وتكلسات المثانة والكلى وتنشيط المغاسل العلاجية.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تفتيت تكلسات وحصى الكلى",
      "تصفية القناة البولية وتطهيرها"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 190
      },
      {
        "weight": "100غ",
        "price": 350
      },
      {
        "weight": "250غ",
        "price": 750
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-harmal-seed",
    "name": "بذور الحرمل الجبلية",
    "arabicName": "بذور الحرمل الجبلية",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 350,
    "priceDZD": 350,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس في الثالثة مسخن للمفاصل",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تسخين المفاصل الباردة، مغسل القدمين لتنشيط الدورة الدموية ومكون زيوت الروماتيزم.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تسخين المفاصل الشديدة البرودة",
      "مكون خلطات الروماتيزم وعرق النسا"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 190
      },
      {
        "weight": "100غ",
        "price": 350
      },
      {
        "weight": "250غ",
        "price": 750
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-st-johns-wort",
    "name": "عشبة القديسين (الهيوفارقيون)",
    "arabicName": "عشبة القديسين (الهيوفارقيون)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 550,
    "priceDZD": 550,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس مضاد للاكتئاب وتعديل المزاج",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مضاد الاكتئاب الطبيعي الأول، تعديل المزاج السوداوي، وتسكين آلام القولون والقلب.",
    "badge": "🌟 تعديل المزاج",
    "origin": "الجزائر / مستورد",
    "benefits": [
      "مضاد اكتئاب وتعديل المزاج",
      "تقوية أعصاب القلب والدماغ"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 300
      },
      {
        "weight": "100غ",
        "price": 550
      },
      {
        "weight": "250غ",
        "price": 1200
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-mullein-herb",
    "name": "عشبة البوصير (أذان الدب)",
    "arabicName": "عشبة البوصير (أذان الدب)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 400,
    "priceDZD": 400,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد رطب مهدئ للسعال والحلق",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تلطيف السعال الدائم، تهدئة التهاب الشعب الهوائية، وتجفيف رطوبات الرئة.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تلطيف السعال والتهاب الشعب",
      "تهدئة حشرجة الحلق والتنفس"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 220
      },
      {
        "weight": "100غ",
        "price": 400
      },
      {
        "weight": "250غ",
        "price": 880
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-calendula-flower",
    "name": "زهور الأذريون الجبلية (Calendula)",
    "arabicName": "زهور الأذريون الجبلية (Calendula)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 450,
    "priceDZD": 450,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل مرمم للجلد ومضاد للالتهاب",
    "salesCount": 120,
    "rating": 4.9,
    "description": "ترميم التسلخات والتقرحات، تطهير الجلد، ومكون ترياقات السرطانات الداخلية والجلدية.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "ترميم التقرحات والالتهابات الجلدية",
      "مكون ترياقات الأورام وتطهير الدم"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 250
      },
      {
        "weight": "100غ",
        "price": 450
      },
      {
        "weight": "250غ",
        "price": 950
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-chamomile-wild",
    "name": "زهور البابونج البري النقي",
    "arabicName": "زهور البابونج البري النقي",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 350,
    "priceDZD": 350,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس مهدئ للمغص ومحلل للأبخرة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تهدئة التقلصات العضلية والمعدية، الاسترخاء قبل النوم، وتطهير العين والعصارات.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تسكين مغص وتقرحات الأمعاء",
      "تهدئة التوتر والأرق وتصفية الوجه"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 190
      },
      {
        "weight": "100غ",
        "price": 350
      },
      {
        "weight": "250غ",
        "price": 750
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-dragon-blood",
    "name": "صمغ دم الأخوين الأصلي",
    "arabicName": "صمغ دم الأخوين الأصلي",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 850,
    "priceDZD": 850,
    "unit": "25غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس قاطع للنزيف ولائم للجروح",
    "salesCount": 120,
    "rating": 4.9,
    "description": "قاطع للنزيف الرحمي والهضمي، يلحم الجروح المتعفنة، ويشد اللثة الضعيفة والمتراجعة.",
    "badge": "✨ نادرة",
    "origin": "سقطرى / اليمن",
    "benefits": [
      "قطع النزيف الرحمي والهضمي",
      "التئام الجروح وتثبيت الأسنان"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "25غ",
        "price": 450
      },
      {
        "weight": "50غ",
        "price": 850
      },
      {
        "weight": "100غ",
        "price": 1600
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-waras-herb",
    "name": "مسحوق الورس اليافعي النقي",
    "arabicName": "مسحوق الورس اليافعي النقي",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 1200,
    "priceDZD": 1200,
    "unit": "25غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس في الثالثة جالي للبهاق والكلف",
    "salesCount": 120,
    "rating": 4.9,
    "description": "العشبة الأسطورية لعلاج البهاق والوضاح، وتصفية الكلف والنمش وحصوات الكلى.",
    "badge": "✨ فاخر يمني",
    "origin": "اليمن الأصلي",
    "benefits": [
      "تفتيح وعلاج البهاق والنمش",
      "تصفية الكلف المستعصي بالوجه"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "25غ",
        "price": 650
      },
      {
        "weight": "50غ",
        "price": 1200
      },
      {
        "weight": "100غ",
        "price": 2200
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-yarrow-achillea",
    "name": "عشبة أم الألف وربة (الأخيليا)",
    "arabicName": "عشبة أم الألف وربة (الأخيليا)",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 450,
    "priceDZD": 450,
    "unit": "50غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل قابض ومعدل للهرمونات",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تعديل هرمونات الغدة النخامية والرحم، وقطع النزيف وتسكين تشنج الأمعاء.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تعديل نشاط الغدة النخامية والرحم",
      "إيقاف النزيف وتسكين التقلصات"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 250
      },
      {
        "weight": "100غ",
        "price": 450
      },
      {
        "weight": "250غ",
        "price": 950
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-bilal-epithymum",
    "name": "أفتيمون ولايتي منقى ممتاز",
    "arabicName": "أفتيمون ولايتي منقى ممتاز",
    "category": "herbs",
    "categorySlug": "herbs-plants",
    "categoryId": "herbs",
    "type": "herbs",
    "subcategory": "عام",
    "price": 2800,
    "priceDZD": 2800,
    "unit": "150غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس في الثالثة مسهل للسوداء والبلغم",
    "salesCount": 120,
    "rating": 4.9,
    "description": "دواء الشفاء الأعظم لدفع وسواس السوداء وتنقية الدماغ والأعصاب وإخراج الفضول.",
    "badge": "🔥 الأكثر طلباً",
    "origin": "إيران / ولايتي",
    "benefits": [
      "تصفية السوداء والبلغم الزجاجي",
      "إزالة الوسواس والقلق وتنقية الدماغ"
    ],
    "safetyNotes": "لا يغلى كثيراً بل ينقع بالماء الدافئ.",
    "weightVariants": [
      {
        "weight": "150غ",
        "price": 2800
      },
      {
        "weight": "300غ",
        "price": 5400
      }
    ],
    "categoryName": "الأعشاب والنباتات الطبية والورقية",
    "arabicCategory": "الأعشاب الورقية",
    "image": "/images/categories/herbs-plants.png",
    "imageUrl": "/images/categories/herbs-plants.png",
    "img": "/images/categories/herbs-plants.png",
    "iconImage": "/images/categories/herbs-plants.png",
    "aliases": [
      "الأعشاب الورقية",
      "herbs",
      "herbs-plants",
      "herbs_plants",
      "نباتات",
      "🌱",
      "الأعشاب والورقيات",
      "أعشاب",
      "الأعشاب والنباتات الطبية والورقية",
      "Herbal Plants & Leaves",
      "herbs-plant"
    ]
  },
  {
    "id": "prod-zang-peppermint-essence",
    "name": "روح النعناع الفلفلي (مستخلص المنثول)",
    "arabicName": "روح النعناع الفلفلي (مستخلص المنثول)",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 260,
    "priceDZD": 260,
    "unit": "10غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس مسكن للصداع ومسلك للجيوب",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مستخلص بلورات المنثول النقي المنعش لفتح الجيوب الأنفية وتسكين آلام المفاصل والتدليك.",
    "badge": "❄️ منعش",
    "origin": "الجزائر / مستورد",
    "benefits": [
      "تسكين الصداع فورياً بمسح الجبهة",
      "تسليك الجيوب الأنفية والزكام"
    ],
    "safetyNotes": "للاستعمال الظاهري والاستنشاق فقط.",
    "weightVariants": [
      {
        "weight": "10غ",
        "price": 260
      },
      {
        "weight": "20غ",
        "price": 500
      },
      {
        "weight": "50غ",
        "price": 1200
      },
      {
        "weight": "100غ",
        "price": 2600
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-zang-licorice-oil",
    "name": "زيت عرق السوس المركز الصافي",
    "arabicName": "زيت عرق السوس المركز الصافي",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 900,
    "priceDZD": 900,
    "unit": "30مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل جالي للتصبغات ومفتح للبشرة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زيت عرق السوس الفائق النقاء والتأثير لإزالة الكلف والتصبغات وتوحيد لون البشرة.",
    "badge": "✨ تفتيح مضمون",
    "origin": "الجزائر / تركيا",
    "benefits": [
      "إزالة الكلف والتصبغات الداكنة",
      "توحيد لون البشرة وإعطاء نضارة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "30مل",
        "price": 900
      },
      {
        "weight": "50مل",
        "price": 1400
      },
      {
        "weight": "100مل",
        "price": 2600
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-zang-argan-oil",
    "name": "زيت الأرغان المغربي البكر المعصور",
    "arabicName": "زيت الأرغان المغربي البكر المعصور",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 1200,
    "priceDZD": 1200,
    "unit": "30مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل مغذٍ للبشرة ولأطراف الشعر",
    "salesCount": 120,
    "rating": 4.9,
    "description": "الذهب السائل المغربي المعصور على البارد لتغذية البشرة وتنعيم الشعر وإعطائه لمعاناً خرافياً.",
    "badge": "🌿 أصلي 100%",
    "origin": "المغرب",
    "benefits": [
      "ترطيب عميق للبشرة وتخفيف التجاعيد",
      "ترميم أطراف الشعر المتقصفة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "30مل",
        "price": 1200
      },
      {
        "weight": "50مل",
        "price": 1800
      },
      {
        "weight": "100مل",
        "price": 2700
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-dhrow-oil",
    "name": "زيت الذرو العلاجي الصافي الحر (الجيل الحر)",
    "arabicName": "زيت الذرو العلاجي الصافي الحر (الجيل الحر)",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 2200,
    "priceDZD": 2200,
    "unit": "30مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس مرمم للحروق ومسكن للمفاصل",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زيت الذرو الجبلي الحر العلاجي الأصيل لعلاج حروق الجلد والجروح المستعصية والسعال والمفاصل.",
    "badge": "🔥 الأكثر طلباً",
    "origin": "الجزائر / جبال جيجل",
    "benefits": [
      "ترميم الحروق والجروح دون أثر",
      "تسكين أوجاع المفاصل والسعال"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "30مل",
        "price": 2200
      },
      {
        "weight": "50مل",
        "price": 3200
      },
      {
        "weight": "100مل",
        "price": 5800
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-blackseed-oil",
    "name": "زيت الحبة السوداء المعصور على البارد",
    "arabicName": "زيت الحبة السوداء المعصور على البارد",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 1200,
    "priceDZD": 1200,
    "unit": "50مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس مقوٍ للمناعة ومسخن للمفاصل",
    "salesCount": 120,
    "rating": 4.9,
    "description": "عصرة أولى نقية من بذور الحبة السوداء لتقوية المناعة ومسح الجبهة والمفاصل وتسخين البرودة.",
    "badge": "",
    "origin": "مصر / الجزائر",
    "benefits": [
      "تقوية جهاز المناعة",
      "تسكين آلام المفاصل والروماتيزم"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50مل",
        "price": 1200
      },
      {
        "weight": "100مل",
        "price": 2200
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-zang-collagen-repair-oil",
    "name": "زيت الكولاجين العلاجي (الأستاذ بلال حمادي)",
    "arabicName": "زيت الكولاجين العلاجي (الأستاذ بلال حمادي)",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 3400,
    "priceDZD": 3400,
    "unit": "250مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس لترميم العظام وسوفان الركبة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زيت الكولاجين العلاجي لترميم العظام والتآكل، علاج سوفان الركبة، فتح الشرايين، ودعم خلايا البدن.",
    "badge": "✨ ترياق المفاصل",
    "origin": "الجزائر",
    "benefits": [
      "ترميم العظام والغضاريف التالفة",
      "تجديد السائل الزلالي بالركبتين"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250مل",
        "price": 3400
      },
      {
        "weight": "500مل",
        "price": 6200
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-zang-ghoula-oil",
    "name": "تركيبة زيت الغولة الـ 19 العجيبة",
    "arabicName": "تركيبة زيت الغولة الـ 19 العجيبة",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 4200,
    "priceDZD": 4200,
    "unit": "150مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس مذيب للفضول البلغمية للمفاصل",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تركيبة 19 زيتاً معصوراً ومقطراً لإذابة الفضول البلغمية وتسكين آلام المفاصل، دسك الفقرات، وعرق النسا.",
    "badge": "🔥 الوصفة العجيبة",
    "origin": "الجزائر",
    "benefits": [
      "إذابة الفضول البلغمية التراكمية",
      "تسكين آلام دسك الفقرات وعرق النسا"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "150مل",
        "price": 4200
      },
      {
        "weight": "250مل",
        "price": 6800
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-zang-prickly-pear-oil",
    "name": "زيت بذور التين الشوكي المعصور على البارد",
    "arabicName": "زيت بذور التين الشوكي المعصور على البارد",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 2800,
    "priceDZD": 2800,
    "unit": "15مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل مغذٍ إكسير الشباب للهالات وتجاعيد العين",
    "salesCount": 120,
    "rating": 4.9,
    "description": "الزيت الثمين الأقوى لمكافحة تجاعيد العينين والهالات السوداء وإعادة الشباب والنعومة للجلد.",
    "badge": "✨ الإكسير الثمين",
    "origin": "الجزائر / المغرب",
    "benefits": [
      "إزالة الهالات السوداء حول العين",
      "مكافحة التجاعيد وتغذية فائقة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "15مل",
        "price": 2800
      },
      {
        "weight": "30مل",
        "price": 4900
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-zang-rose-licorice-water",
    "name": "مقطر ماء الورد الممزوج بعرق السوس",
    "arabicName": "مقطر ماء الورد الممزوج بعرق السوس",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 450,
    "priceDZD": 450,
    "unit": "100مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد رطب تونر طبيعي لتفتيح وقفل المسام",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تونر طبيعي مصفى يجمع بين مقطر زهور الورد البلدي ومستخلص عرق السوس لتنظيف وتفتيح الوجه.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "قفل مسامات الوجه الواسعة",
      "تفتيح وترطيب يومي وتوريد"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100مل",
        "price": 450
      },
      {
        "weight": "200مل",
        "price": 700
      },
      {
        "weight": "500مل",
        "price": 1400
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-zang-rosemary-water",
    "name": "مقطر ماء إكليل الجبل (الروزماري)",
    "arabicName": "مقطر ماء إكليل الجبل (الروزماري)",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 400,
    "priceDZD": 400,
    "unit": "100مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس منشط للبصيلات وإنبات الشعر",
    "salesCount": 120,
    "rating": 4.9,
    "description": "هيدروسول مقطر إكليل الجبل الطبيعي 100% لبخاخ الفروة اليومي لإنبات الشعر وتنشيط البصيلات.",
    "badge": "🌿 الأكثر طلباً",
    "origin": "الجزائر",
    "benefits": [
      "إنبات الفراغات وتنشيط البصيلات",
      "تقليل الإفرازات الدهنية بالفروة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100مل",
        "price": 400
      },
      {
        "weight": "200مل",
        "price": 650
      },
      {
        "weight": "500مل",
        "price": 1400
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-zang-saffron-rose-water",
    "name": "مقطر الزعفران والورد البلدي",
    "arabicName": "مقطر الزعفران والورد البلدي",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 2200,
    "priceDZD": 2200,
    "unit": "250مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "مُفرح للنفس ومجدد للبشرة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مقطر الزعفران الإيراني والورد البلدي النقي لتوريد البشرة وإضفاء نضارة ملكية وتعديل المزاج.",
    "badge": "✨ فاخر",
    "origin": "الجزائر",
    "benefits": [
      "إعطاء توريد ونضارة ملكية",
      "تصفية الوجه وتسكين التوتر"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250مل",
        "price": 2200
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-zang-visnaga-water",
    "name": "مقطر بذور الخلة الصافي",
    "arabicName": "مقطر بذور الخلة الصافي",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 1500,
    "priceDZD": 1500,
    "unit": "250مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "موسع للحوالب وتصريف الحصى",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مقطر بذور الخلة النقي لتوسيع القنوات البولية وتسهيل خروج الترسبات والتكلسات.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "توسيع الحوالب وتسهيل خروج الحصوات",
      "تطهير مجرى البول"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250مل",
        "price": 1500
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-zang-frankincense-water",
    "name": "مقطر اللبان الذكر الصافي",
    "arabicName": "مقطر اللبان الذكر الصافي",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 1700,
    "priceDZD": 1700,
    "unit": "250مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "كولاجين طبيعي وتصفية للصدر",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مقطر اللبان الذكر النقي لشد البشرة وتطهير الشعب الهوائية وإطالة النضارة.",
    "badge": "",
    "origin": "الجزائر / عُمان",
    "benefits": [
      "شد الوجه وقفل المسام",
      "تطهير الرئتين من البلغم"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250مل",
        "price": 1700
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-oil-baah-memory",
    "name": "توليفة زيوت التدهين للباه والذاكرة",
    "arabicName": "توليفة زيوت التدهين للباه والذاكرة",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 2600,
    "priceDZD": 2600,
    "unit": "150مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس مسخن للفقرات ومقوٍ للأعصاب",
    "salesCount": 120,
    "rating": 4.9,
    "description": "توليفة زيوت مسخنة من الخولنجان، القرفة، اللبان، وزيت الزيتون لتنشيط الباه والتدهين الجبري.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تسخين أسفل الظهر والعمود الفقري",
      "تقوية الأعصاب وتنشيط الذاكرة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "150مل",
        "price": 2600
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-oil-men-enlargement",
    "name": "زيوت التكبير والتضخيم التخصصية للرجال",
    "arabicName": "زيوت التكبير والتضخيم التخصصية للرجال",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 3900,
    "priceDZD": 3900,
    "unit": "100مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس محرك للدورة الدموية بالأنسجة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زيوت تخصصية من القطن، اللبان، والنرجس لتنشيط التروية الدموية وتغذية الأنسجة الذكرية.",
    "badge": "🔒 سر المعالج",
    "origin": "الجزائر",
    "benefits": [
      "تنشيط التروية الدموية بالأنسجة",
      "تقوية الأعصاب وتغذية الموضعي"
    ],
    "safetyNotes": "تستعمل دهناً قبل السباحة أو الغسل بالماء البارد.",
    "weightVariants": [
      {
        "weight": "100مل",
        "price": 3900
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-oil-pumpkin-seed",
    "name": "زيت بذور القرع المعصور على البارد",
    "arabicName": "زيت بذور القرع المعصور على البارد",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 2500,
    "priceDZD": 2500,
    "unit": "100مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل مغذٍ للبروستاتا والخصوبة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "عصرة ناعمة من بذور القرع النقية لدعم صحة البروستاتا وتنظيم التبول وتغذية الشعر.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "دعم صحة البروستاتا وتخفيض التتقطير",
      "تغذية الشعر بالفيتامينات"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100مل",
        "price": 2500
      },
      {
        "weight": "250مل",
        "price": 5500
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-oil-sesame-pure",
    "name": "زيت السمسم البلدي النقي",
    "arabicName": "زيت السمسم البلدي النقي",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 1500,
    "priceDZD": 1500,
    "unit": "250مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار رطب ملين للأعصاب ومسكن للسعال",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زيت سمسم معصور على البارد لتسكين خشونة الصدر، تليين المفاصل، وتغذية الفروة.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تسكين خشونة الصدر والسعال",
      "تليين المفاصل وتغذية الجلد"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250مل",
        "price": 1500
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-oil-sweet-almond",
    "name": "زيت اللوز الحلو الصافي",
    "arabicName": "زيت اللوز الحلو الصافي",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 1600,
    "priceDZD": 1600,
    "unit": "100مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل ملين للبشرة ومغذٍ للشعر",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زيت اللوز الحلو البكر لتنعيم البشرة والجسم، إزالة الهالات، وتليين الشعر الجاف.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تنعيم وتغذية البشرة للجسم والوجه",
      "إزالة الهالات وتليين الشعر"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100مل",
        "price": 900
      },
      {
        "weight": "250مل",
        "price": 1600
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-oil-bitter-almond",
    "name": "زيت اللوز المر الأصلي",
    "arabicName": "زيت اللوز المر الأصلي",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 1800,
    "priceDZD": 1800,
    "unit": "100مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس قاطع للتصبغات والكلف",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زيت اللوز المر المركز لتفتيح الكلف، التخلص من النمش، وتقشير البقع الداكنة للجسم.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تفتيح الكلف والنمش",
      "إزالة التصبغات الداكنة بالمناطق الحساسة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100مل",
        "price": 1800
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-oil-castor-pure",
    "name": "زيت الخروع النقي للتغذية والجمال",
    "arabicName": "زيت الخروع النقي للتغذية والجمال",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 1200,
    "priceDZD": 1200,
    "unit": "100مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس مكثف للرموش والحواجب",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زيت خروع نقي ثقيل لتكثيف الرموش والحواجب، إنبات الشعر، وتطهير الأظافر والفطور.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تكثيف الرموش والحواجب",
      "إنبات الشعر وتليين الكعبين"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100مل",
        "price": 1200
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-oil-coconut-virgin",
    "name": "زيت جوز الهند العضوي البكر",
    "arabicName": "زيت جوز الهند العضوي البكر",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 1900,
    "priceDZD": 1900,
    "unit": "250غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل مغذٍ ومرطب مخملي للشعر",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زيت جوز هند بكر عضوي يذوب بالحرارة لتغذية الفروة وتنعيم الشعر وإصلاح الجفاف.",
    "badge": "",
    "origin": "سريلانكا / مستورد",
    "benefits": [
      "ترطيب وتنعيم الشعر الجاف",
      "تغذية فروة الرأس ومنع التكسر"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250غ",
        "price": 1900
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-water-orange-blossom",
    "name": "مقطر زهر البرتقال المقادوش",
    "arabicName": "مقطر زهر البرتقال المقادوش",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "عام",
    "price": 1300,
    "priceDZD": 1300,
    "unit": "250مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد رطب مهدئ للقلب والمعدة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "ماء زهر المقطر التقليدي لتهدئة روعة الأرق، تسكين مغص الأطفال، وتعديل الهضم.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تهدئة التوتر والأرق",
      "تسكين مغص الأمعاء وتلطيف المعدة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250مل",
        "price": 1300
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "الزيوت المعصورة والمنقوعة والهيدروسولات",
      "oils-distilled",
      "مقطرات",
      "الزيوت والهيدروسولات",
      "زيوت",
      "Pressed Oils & Hydrosols",
      "🫒",
      "oils_distilled",
      "oils",
      "oils-hydrosols",
      "هيدروسولات"
    ]
  },
  {
    "id": "prod-apple-cider-vinegar",
    "name": "خل التفاح العضوي بالأم (غير مفلتر)",
    "arabicName": "خل التفاح العضوي بالأم (غير مفلتر)",
    "category": "vinegar",
    "categorySlug": "vinegar-fermented",
    "categoryId": "vinegar",
    "type": "vinegar",
    "subcategory": "عام",
    "price": 1300,
    "priceDZD": 1300,
    "unit": "250مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد رطب يفتح سدد الكبد وينظم الهضم",
    "salesCount": 120,
    "rating": 4.9,
    "description": "خل تفاح جبلي عضوي غير مفلتر يحتوي على أم الخل الحية لتنظيم حمض المعدة والمساعدة على التخسيس.",
    "badge": "🔥 الأكثر طلباً",
    "origin": "الجزائر",
    "benefits": [
      "تنظيم حموضة المعدة وعسر الهضم",
      "المساعدة في حرق الدهون وتطهير القولون"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250مل",
        "price": 650
      },
      {
        "weight": "500مل",
        "price": 1300
      },
      {
        "weight": "1لتر",
        "price": 2400
      }
    ],
    "categoryName": "الخل العضوي والمخمرات الطبيعية",
    "arabicCategory": "الخل العضوي والمخمرات",
    "image": "/images/categories/vinegar-fermented.png",
    "imageUrl": "/images/categories/vinegar-fermented.png",
    "img": "/images/categories/vinegar-fermented.png",
    "iconImage": "/images/categories/vinegar-fermented.png",
    "aliases": [
      "الخل العضوي والمخمرات",
      "vinegar_fermented",
      "🍎",
      "vinegar",
      "الخل العضوي والمخمرات الطبيعية",
      "vinegar-fermented",
      "Organic Vinegar & Ferments",
      "مخمرات",
      "vinegars-ferments",
      "خل"
    ]
  },
  {
    "id": "prod-herbal-vinegar",
    "name": "خل الأعشاب الطبيعي (بالمورينغا والثوم)",
    "arabicName": "خل الأعشاب الطبيعي (بالمورينغا والثوم)",
    "category": "vinegar",
    "categorySlug": "vinegar-fermented",
    "categoryId": "vinegar",
    "type": "vinegar",
    "subcategory": "عام",
    "price": 1600,
    "priceDZD": 1600,
    "unit": "500مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس قاطع للسموم ومقوٍ للمناعة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "خل الأعشاب المعتق بالمورينغا والثوم والزعتر لتطهير المسالك والدم وتخفيض الشحوم.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تطهير الدم والجهاز الهضمي",
      "تخفيض الشحوم والكوليسترول"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500مل",
        "price": 1600
      }
    ],
    "categoryName": "الخل العضوي والمخمرات الطبيعية",
    "arabicCategory": "الخل العضوي والمخمرات",
    "image": "/images/categories/vinegar-fermented.png",
    "imageUrl": "/images/categories/vinegar-fermented.png",
    "img": "/images/categories/vinegar-fermented.png",
    "iconImage": "/images/categories/vinegar-fermented.png",
    "aliases": [
      "الخل العضوي والمخمرات",
      "vinegar_fermented",
      "🍎",
      "vinegar",
      "الخل العضوي والمخمرات الطبيعية",
      "vinegar-fermented",
      "Organic Vinegar & Ferments",
      "مخمرات",
      "vinegars-ferments",
      "خل"
    ]
  },
  {
    "id": "prod-digestive-ferment",
    "name": "شراب السكنجبين الترياقي (بالعسل والخل)",
    "arabicName": "شراب السكنجبين الترياقي (بالعسل والخل)",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "vinegar",
    "type": "ready_formulas",
    "subcategory": "عام",
    "price": 1800,
    "priceDZD": 1800,
    "unit": "250مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل يفتح سدد المساريق والكبد",
    "salesCount": 120,
    "rating": 4.9,
    "description": "المزيج الترياقي المركب من خل التفاح والعسل الجبلي والماء الدافئ لتفتيح سدد الكبد وتطهير الدم.",
    "badge": "✨ ترياق الكبد",
    "origin": "الجزائر",
    "benefits": [
      "تفتيح سدد الكبد والمساريق",
      "كشط البلغم وتبريد الحرارة الصفراوية"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250مل",
        "price": 1000
      },
      {
        "weight": "500مل",
        "price": 1800
      }
    ],
    "categoryName": "الخل العضوي والمخمرات الطبيعية",
    "arabicCategory": "الخل العضوي والمخمرات",
    "image": "/images/products/prod_skanjabin_digestive.png",
    "imageUrl": "/images/products/prod_skanjabin_digestive.png",
    "img": "/images/products/prod_skanjabin_digestive.png",
    "iconImage": "/images/categories/vinegar-fermented.png",
    "aliases": [
      "ready_formulas",
      "ready-formulas",
      "الخلطات والتركيبات الجاهزة",
      "معجون",
      "سفوف",
      "باك"
    ]
  },
  {
    "id": "prod-skanjabin-garlic",
    "name": "إكسير السكنجبين بخل الثوم والماء الدافئ",
    "arabicName": "إكسير السكنجبين بخل الثوم والماء الدافئ",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "vinegar",
    "type": "ready_formulas",
    "subcategory": "عام",
    "price": 1900,
    "priceDZD": 1900,
    "unit": "500مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس قاطع للشحوم ومفتح للشرايين",
    "salesCount": 120,
    "rating": 4.9,
    "description": "إكسير السكنجبين الترياقي المدعم بخل الثوم البلدي لتطهير الشرايين وتخفيض الضغط وتصفية الكبد.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تطهير الشرايين وتخفيض الضغط",
      "إذابة الدهون الثلاثية بالكبد"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500مل",
        "price": 1900
      }
    ],
    "categoryName": "الخل العضوي والمخمرات الطبيعية",
    "arabicCategory": "الخل العضوي والمخمرات",
    "image": "/images/products/skanjabin_garlic.png",
    "imageUrl": "/images/products/skanjabin_garlic.png",
    "img": "/images/products/skanjabin_garlic.png",
    "iconImage": "/images/categories/vinegar-fermented.png",
    "aliases": [
      "ready_formulas",
      "ready-formulas",
      "الخلطات والتركيبات الجاهزة",
      "معجون",
      "سفوف",
      "باك"
    ]
  },
  {
    "id": "prod-royal-aged-vinegar",
    "name": "الخل الملكي المعتق (75% عنب + 25% تفاح)",
    "arabicName": "الخل الملكي المعتق (75% عنب + 25% تفاح)",
    "category": "vinegar",
    "categorySlug": "vinegar-fermented",
    "categoryId": "vinegar",
    "type": "vinegar",
    "subcategory": "عام",
    "price": 2400,
    "priceDZD": 2400,
    "unit": "500مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل حامض مفرح للقلب ومذيب للحصى",
    "salesCount": 120,
    "rating": 4.9,
    "description": "أجود أنواع الخل الملكي المصنع بالحرارة الطبيعية والتعتيق الشمسي لفتح سدد الكبد وتطهير الدم.",
    "badge": "✨ خلطة ملكية",
    "origin": "الجزائر",
    "benefits": [
      "مفرح للقلب وتصفية الدم",
      "فتح سدد الطحال والكبد وتذويب التكلسات"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500مل",
        "price": 2400
      }
    ],
    "categoryName": "الخل العضوي والمخمرات الطبيعية",
    "arabicCategory": "الخل العضوي والمخمرات",
    "image": "/images/categories/vinegar-fermented.png",
    "imageUrl": "/images/categories/vinegar-fermented.png",
    "img": "/images/categories/vinegar-fermented.png",
    "iconImage": "/images/categories/vinegar-fermented.png",
    "aliases": [
      "الخل العضوي والمخمرات",
      "vinegar_fermented",
      "🍎",
      "vinegar",
      "الخل العضوي والمخمرات الطبيعية",
      "vinegar-fermented",
      "Organic Vinegar & Ferments",
      "مخمرات",
      "vinegars-ferments",
      "خل"
    ]
  },
  {
    "id": "prod-cabbage-beet-ferment",
    "name": "مخمر الملفوف والشمندر (الساورقروت)",
    "arabicName": "مخمر الملفوف والشمندر (الساورقروت)",
    "category": "vinegar",
    "categorySlug": "vinegar-fermented",
    "categoryId": "vinegar",
    "type": "vinegar",
    "subcategory": "عام",
    "price": 1500,
    "priceDZD": 1500,
    "unit": "350غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد رطب غني بالبروبيوتيك المعوي",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مخمر هضمي طبيعي غني بالبكتيريا النافعة لإعادة الضبط الميكروبي وعلاج القولون العصبي والانتفاخ.",
    "badge": "🥬 بروبيوتيك حي",
    "origin": "الجزائر",
    "benefits": [
      "إعادة توازن البكتيريا المعوية النافعة",
      "علاج غازات وانتفاخ القولون النهائي"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "350غ",
        "price": 1500
      }
    ],
    "categoryName": "الخل العضوي والمخمرات الطبيعية",
    "arabicCategory": "الخل العضوي والمخمرات",
    "image": "/images/categories/vinegar-fermented.png",
    "imageUrl": "/images/categories/vinegar-fermented.png",
    "img": "/images/categories/vinegar-fermented.png",
    "iconImage": "/images/categories/vinegar-fermented.png",
    "aliases": [
      "الخل العضوي والمخمرات",
      "vinegar_fermented",
      "🍎",
      "vinegar",
      "الخل العضوي والمخمرات الطبيعية",
      "vinegar-fermented",
      "Organic Vinegar & Ferments",
      "مخمرات",
      "vinegars-ferments",
      "خل"
    ]
  },
  {
    "id": "prod-vinegar-dates-south",
    "name": "خل التمر الجنوبي المعتق",
    "arabicName": "خل التمر الجنوبي المعتق",
    "category": "vinegar",
    "categorySlug": "vinegar-fermented",
    "categoryId": "vinegar",
    "type": "vinegar",
    "subcategory": "عام",
    "price": 1700,
    "priceDZD": 1700,
    "unit": "500مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار رطب مغذٍ ومطهر للأمعاء",
    "salesCount": 120,
    "rating": 4.9,
    "description": "خل التمر الجنوبي الطبيعي 100% المعتق لتنشيط الهضم، تليين الباطنة، وتزويد الجسم بالمعادن.",
    "badge": "",
    "origin": "الجزائر / بسكرة",
    "benefits": [
      "تنشيط الهضم وتليين الأمعاء",
      "تزويد الجسم بالحديد والمعادن"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500مل",
        "price": 1700
      }
    ],
    "categoryName": "الخل العضوي والمخمرات الطبيعية",
    "arabicCategory": "الخل العضوي والمخمرات",
    "image": "/images/categories/vinegar-fermented.png",
    "imageUrl": "/images/categories/vinegar-fermented.png",
    "img": "/images/categories/vinegar-fermented.png",
    "iconImage": "/images/categories/vinegar-fermented.png",
    "aliases": [
      "الخل العضوي والمخمرات",
      "vinegar_fermented",
      "🍎",
      "vinegar",
      "الخل العضوي والمخمرات الطبيعية",
      "vinegar-fermented",
      "Organic Vinegar & Ferments",
      "مخمرات",
      "vinegars-ferments",
      "خل"
    ]
  },
  {
    "id": "prod-vinegar-pomegranate-wild",
    "name": "خل الرمان الجبلي الطبيعي",
    "arabicName": "خل الرمان الجبلي الطبيعي",
    "category": "vinegar",
    "categorySlug": "vinegar-fermented",
    "categoryId": "vinegar",
    "type": "vinegar",
    "subcategory": "عام",
    "price": 2100,
    "priceDZD": 2100,
    "unit": "500مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس قابض للمعدة ومخفوض للسكر",
    "salesCount": 120,
    "rating": 4.9,
    "description": "خل الرمان الجبلي غير المفلتر لتسكين حرقة المعدة، تقليل حموضة المريء، وتخفيض السكر التراكمي.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تسكين حموضة المعدة والمريء",
      "دعم توازن السكر التراكمي"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500مل",
        "price": 2100
      }
    ],
    "categoryName": "الخل العضوي والمخمرات الطبيعية",
    "arabicCategory": "الخل العضوي والمخمرات",
    "image": "/images/categories/vinegar-fermented.png",
    "imageUrl": "/images/categories/vinegar-fermented.png",
    "img": "/images/categories/vinegar-fermented.png",
    "iconImage": "/images/categories/vinegar-fermented.png",
    "aliases": [
      "الخل العضوي والمخمرات",
      "vinegar_fermented",
      "🍎",
      "vinegar",
      "الخل العضوي والمخمرات الطبيعية",
      "vinegar-fermented",
      "Organic Vinegar & Ferments",
      "مخمرات",
      "vinegars-ferments",
      "خل"
    ]
  },
  {
    "id": "prod-vinegar-black-grape",
    "name": "خل العنب الأسود الملكي",
    "arabicName": "خل العنب الأسود الملكي",
    "category": "vinegar",
    "categorySlug": "vinegar-fermented",
    "categoryId": "vinegar",
    "type": "vinegar",
    "subcategory": "عام",
    "price": 2200,
    "priceDZD": 2200,
    "unit": "500مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل مفرح للقلب وقاطع للفضول",
    "salesCount": 120,
    "rating": 4.9,
    "description": "خل العنب الأسود المعتق الغني بمضادات الأكسدة والأنثوسيانين لتطهير الشرايين وتعديل المزاج.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تطهير الشرايين ومحاربة الأكسدة",
      "تعديل المزاج وتنشيط القلب"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500مل",
        "price": 2200
      }
    ],
    "categoryName": "الخل العضوي والمخمرات الطبيعية",
    "arabicCategory": "الخل العضوي والمخمرات",
    "image": "/images/categories/vinegar-fermented.png",
    "imageUrl": "/images/categories/vinegar-fermented.png",
    "img": "/images/categories/vinegar-fermented.png",
    "iconImage": "/images/categories/vinegar-fermented.png",
    "aliases": [
      "الخل العضوي والمخمرات",
      "vinegar_fermented",
      "🍎",
      "vinegar",
      "الخل العضوي والمخمرات الطبيعية",
      "vinegar-fermented",
      "Organic Vinegar & Ferments",
      "مخمرات",
      "vinegars-ferments",
      "خل"
    ]
  },
  {
    "id": "prod-skanjabin-squill",
    "name": "شراب سكنجبين العنصل الترياقي",
    "arabicName": "شراب سكنجبين العنصل الترياقي",
    "category": "vinegar",
    "categorySlug": "vinegar-fermented",
    "categoryId": "vinegar",
    "type": "vinegar",
    "subcategory": "عام",
    "price": 2600,
    "priceDZD": 2600,
    "unit": "500مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس قاطع للبلغم الزجاجي الصدري",
    "salesCount": 120,
    "rating": 4.9,
    "description": "شراب سكنجبين العنصل الجبلي المركب لقطع الربو الشديد، طرد البلغم الزجاجي، وتطهير الشعب.",
    "badge": "✨ سر المنهج",
    "origin": "الجزائر",
    "benefits": [
      "قطع الربو وتطهير الشعب الهوائية",
      "طرد البلغم الزجاجي اللزج"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500مل",
        "price": 2600
      }
    ],
    "categoryName": "الخل العضوي والمخمرات الطبيعية",
    "arabicCategory": "الخل العضوي والمخمرات",
    "image": "/images/categories/vinegar-fermented.png",
    "imageUrl": "/images/categories/vinegar-fermented.png",
    "img": "/images/categories/vinegar-fermented.png",
    "iconImage": "/images/categories/vinegar-fermented.png",
    "aliases": [
      "ready_formulas",
      "ready-formulas",
      "الخلطات والتركيبات الجاهزة",
      "معجون",
      "سفوف",
      "باك"
    ]
  },
  {
    "id": "prod-ferment-pickled-turmeric",
    "name": "مخمر الخيار والجزر الطبيعي بالكركم",
    "arabicName": "مخمر الخيار والجزر الطبيعي بالكركم",
    "category": "vinegar",
    "categorySlug": "vinegar-fermented",
    "categoryId": "vinegar",
    "type": "vinegar",
    "subcategory": "عام",
    "price": 1300,
    "priceDZD": 1300,
    "unit": "400غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل مقوٍ للمعدة ومطهر",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مخمر خضار طبيعي بالكركم والعسل لتغذية الميكروبيوم وتحسين الامتصاص المعوي.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تحسين الامتصاص المعوي",
      "تغذية البكتيريا النافعة بالمعدة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "400غ",
        "price": 1300
      }
    ],
    "categoryName": "الخل العضوي والمخمرات الطبيعية",
    "arabicCategory": "الخل العضوي والمخمرات",
    "image": "/images/categories/vinegar-fermented.png",
    "imageUrl": "/images/categories/vinegar-fermented.png",
    "img": "/images/categories/vinegar-fermented.png",
    "iconImage": "/images/categories/vinegar-fermented.png",
    "aliases": [
      "الخل العضوي والمخمرات",
      "vinegar_fermented",
      "🍎",
      "vinegar",
      "الخل العضوي والمخمرات الطبيعية",
      "vinegar-fermented",
      "Organic Vinegar & Ferments",
      "مخمرات",
      "vinegars-ferments",
      "خل"
    ]
  },
  {
    "id": "prod-delal-soap",
    "name": "صابون الدلال السريري الطبيعي",
    "arabicName": "صابون الدلال السريري الطبيعي",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 1500,
    "priceDZD": 1500,
    "unit": "200غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل منقٍ للبشرة وكاشط للسموم",
    "salesCount": 120,
    "rating": 4.9,
    "description": "معجون صابون الدلال السريري المصنع بالحرارة والمطعم بالعسل والعكبر ومقطر الورد وعرق السوس.",
    "badge": "🔥 الأكثر طلباً",
    "origin": "الجزائر",
    "benefits": [
      "تنقية البشرة من المواد الزيتية المؤكسدة",
      "كشط السموم وإحياء لون الجلد"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "200غ",
        "price": 1500
      },
      {
        "weight": "500غ",
        "price": 3200
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-viscolam-shea-cream-base",
    "name": "قاعدة كريم بالفيسكولام وزبدة الشيا",
    "arabicName": "قاعدة كريم بالفيسكولام وزبدة الشيا",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 2400,
    "priceDZD": 2400,
    "unit": "500غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل مرطب خفيف القوام وسريع الامتصاص",
    "salesCount": 120,
    "rating": 4.9,
    "description": "قاعدة كريم تجميلية جاهزة لاستقبال الزيوت والمستخلصات العشبية دون أن تتفكك.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تحضير كريمات التجميل العشبية",
      "ثبات مخملي وخفيف الامتصاص"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500غ",
        "price": 2400
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-ointment-base",
    "name": "قاعدة مرهم الفازلين العطاري ودهن الألية",
    "arabicName": "قاعدة مرهم الفازلين العطاري ودهن الألية",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 2800,
    "priceDZD": 2800,
    "unit": "500غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس عميق النفوذ للمفاصل",
    "salesCount": 120,
    "rating": 4.9,
    "description": "قاعدة مرهم ترياقية مدعمة بدهن الألية المصفى والفازلين الطبيعي لتثبيت المواد الفعالة بالمفاصل.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "نفوذ عميق لداخل مسام الجلد والمفاصل",
      "تثبيت المواد الفعالة بالدهن"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500غ",
        "price": 2800
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-beeswax-balm-base",
    "name": "قاعدة البلسم المرطب بشمع العسل",
    "arabicName": "قاعدة البلسم المرطب بشمع العسل",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 2600,
    "priceDZD": 2600,
    "unit": "250غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار رطب مرمم وعازل طبيعي للجلد",
    "salesCount": 120,
    "rating": 4.9,
    "description": "قاعدة بلسم طبيعية بشمع العسل الصافي والزيوت القواعد لحماية الشفاه والجلد المتشقق.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تكوين طبقة حماية عازلة للجلد",
      "ترميم التسلخات والتشققات"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250غ",
        "price": 2600
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-taqa-butter",
    "name": "زبدة الرغبة والطاقة للرياضيين",
    "arabicName": "زبدة الرغبة والطاقة للرياضيين",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 3600,
    "priceDZD": 3600,
    "unit": "500غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار رطب محرك للدورة الدموية ومقوٍ عام",
    "salesCount": 120,
    "rating": 4.9,
    "description": "توليفة الطاقة الفائقة من زبدة اللوز والفول السوداني والعسل الطبيعي وحبوب اللقاح للرياضيين.",
    "badge": "🔥 الأكثر طلباً",
    "origin": "الجزائر",
    "benefits": [
      "تزويد البدن بطاقة صافية وممتدة",
      "تقوية التحمل البدني والحرارة الغريزية"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500غ",
        "price": 3600
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-ghosoun-butter",
    "name": "زبدة غصون التجميلية لشد الوجه",
    "arabicName": "زبدة غصون التجميلية لشد الوجه",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 2900,
    "priceDZD": 2900,
    "unit": "200غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل رطب مغذٍ ومغلق للمسام",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زبدة تجميلية غنية بالمستخلصات الزهرية لتغذية الخدود، تسمين موضع الوجه، وشد الجلد.",
    "badge": "✨ نضارة وتسمين",
    "origin": "الجزائر",
    "benefits": [
      "شد الوجه وتعبئته وتسمينه موضعياً",
      "قفل المسام وإغناء البشرة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "200غ",
        "price": 2900
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-almond-chloasma-butter",
    "name": "زبدة اللوز للكلف والتصبغات",
    "arabicName": "زبدة اللوز للكلف والتصبغات",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 2600,
    "priceDZD": 2600,
    "unit": "200غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل جالي للتصبغات ومقشر خفيف",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زبدة اللوز المقشرة المدعمة بمستخلص عرق السوس والنيلة لتصفية الكلف والتصبغات المستعصية.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "جلاء الكلف والتصبغات الداكنة",
      "إعادة النضارة وتصفية لون الوجه"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "200غ",
        "price": 2600
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-dhrow-salve",
    "name": "مرهم الضرو للمفاصل والأنسجة",
    "arabicName": "مرهم الضرو للمفاصل والأنسجة",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 2100,
    "priceDZD": 2100,
    "unit": "100غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس مسكن لآلام الركبة والغضاريف",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مرهم طبيعي يستخلص زيت الضرو الحر وشمع العسل لتسكين احتكاك الركبة وسوفان الغضاريف.",
    "badge": "🌿 تسكين مجرب",
    "origin": "الجزائر",
    "benefits": [
      "تسكين آلام سوفان الركبة والاحتراك",
      "ترميم الأنسجة والمفاصل الملتهبة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100غ",
        "price": 2100
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-psoriasis-salve",
    "name": "مرهم الصدفية المزمنة والأكزيما",
    "arabicName": "مرهم الصدفية المزمنة والأكزيما",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 2400,
    "priceDZD": 2400,
    "unit": "100غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "يابس كاشط لحرارة الحكة ومجفف",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مرهم سريري بالسبيداج والكبريت الأصفر وزيت الغولة لتجفيف رطوبات الأكزيما والصدفية.",
    "badge": "✨ ترياق الجلد",
    "origin": "الجزائر",
    "benefits": [
      "كشط حرارة الحكة والصدفية",
      "تجفيف الرطوبات الفاسدة بالجلد"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100غ",
        "price": 2400
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-propolis-royal-paste",
    "name": "معجون العكبر الملكي بطلع النخل",
    "arabicName": "معجون العكبر الملكي بطلع النخل",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "formulations",
    "type": "ready_formulas",
    "subcategory": "عام",
    "price": 4500,
    "priceDZD": 4500,
    "unit": "500غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس مقوٍ للمناعة ومكافح للأورام",
    "salesCount": 120,
    "rating": 4.9,
    "description": "معجون العكبر النقي بعسل السدر وغذاء الملكات وطلع النخل لتقوية خلايا البدن ومكافحة الخلل.",
    "badge": "✨ ترياق المناعة",
    "origin": "الجزائر",
    "benefits": [
      "تقوية خلايا المناعة الذاتية",
      "مكافحة الخلايا الشاذة والأورام"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500غ",
        "price": 4500
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/products/prod_propolis_royal.png",
    "imageUrl": "/images/products/prod_propolis_royal.png",
    "img": "/images/products/prod_propolis_royal.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "ready_formulas",
      "ready-formulas",
      "الخلطات والتركيبات الجاهزة",
      "معجون",
      "سفوف",
      "باك"
    ]
  },
  {
    "id": "prod-ghee-honey-frankincense-paste",
    "name": "معجون السمن والعسل واللبان للذاكرة",
    "arabicName": "معجون السمن والعسل واللبان للذاكرة",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "formulations",
    "type": "ready_formulas",
    "subcategory": "عام",
    "price": 3800,
    "priceDZD": 3800,
    "unit": "500غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس قاطع للبلغم الدماغي وشاحذ للذهن",
    "salesCount": 120,
    "rating": 4.9,
    "description": "تركيبة السمن البلدي والعسل واللبان الذكر وجذور السعد لتنشيط الحفظ وطرد النسيان والزهايمر.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "شحذ الذاكرة وطرد البلغم الدماغي",
      "تقوية الأعصاب والحفظ السريع"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500غ",
        "price": 3800
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/products/ghee_honey_frankincense.png",
    "imageUrl": "/images/products/ghee_honey_frankincense.png",
    "img": "/images/products/ghee_honey_frankincense.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "ready_formulas",
      "ready-formulas",
      "الخلطات والتركيبات الجاهزة",
      "معجون",
      "سفوف",
      "باك"
    ]
  },
  {
    "id": "prod-almond-honey-tahini",
    "name": "زبدة / طحينة اللوز بالعسل الجبلي",
    "arabicName": "زبدة / طحينة اللوز بالعسل الجبلي",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 2800,
    "priceDZD": 2800,
    "unit": "400غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل مغذٍ ومسمن طبيعي للبدن",
    "salesCount": 120,
    "rating": 4.9,
    "description": "طحينة اللوز الصافية الممزوجة بحبوب البهمن والعسل الجبلي الصافي لتغذية الأطفال والكبار وتسمين البدن.",
    "badge": "",
    "origin": "الجزائر",
    "aliases": [
      "تسمين",
      "التسمين",
      "تسمين البدن",
      "بهمن",
      "حبوب البهمن",
      "طحينة اللوز",
      "ointments-soaps",
      "formulations",
      "🧼",
      "المراهم والصابون",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "مراهم",
      "صابون",
      "معاجين"
    ],
    "benefits": [
      "تسمين البدن وتغذية الأعصاب",
      "تزويد الجسم بالطاقة والمعادن"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "400غ",
        "price": 2800
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png"
  },
  {
    "id": "prod-peanut-honey-protein",
    "name": "زبدة الفول السوداني بالعسل والبروتين",
    "arabicName": "زبدة الفول السوداني بالعسل والبروتين",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 2200,
    "priceDZD": 2200,
    "unit": "400غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار رطب مشبع ومقوٍ للعضلات",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زبدة فول سوداني طبيعية 100% بدون زيوت مدرجة مدعمة بالعسل الطبيعي للرياضيين.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "بناء وتغذية العضلات للرياضيين",
      "إمداد الجسم بالبروتين الصافي"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "400غ",
        "price": 2200
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-divine-dry-powder",
    "name": "سفوف الدواء الإلهي الجاف (خالي من العسل)",
    "arabicName": "سفوف الدواء الإلهي الجاف (خالي من العسل)",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "formulations",
    "type": "ready_formulas",
    "subcategory": "عام",
    "price": 2500,
    "priceDZD": 2500,
    "unit": "150غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس مجفف للفضول ومسكن",
    "salesCount": 120,
    "rating": 4.9,
    "description": "سفوف عشبي جاف ترياقي لتصفية الأخلاط الأربعة بدون عسل، مناسب لمرضى السكري والقولون.",
    "badge": "✨ ترياق جاف",
    "origin": "الجزائر",
    "benefits": [
      "تصفية الأخلاط السوداوية والبلغمية",
      "مناسب كلياً لمرضى السكري"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "150غ",
        "price": 2500
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/products/prod_divine_powder.png",
    "imageUrl": "/images/products/prod_divine_powder.png",
    "img": "/images/products/prod_divine_powder.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "ready_formulas",
      "ready-formulas",
      "الخلطات والتركيبات الجاهزة",
      "معجون",
      "سفوف",
      "باك"
    ]
  },
  {
    "id": "prod-licorice-soap",
    "name": "صابون عرق السوس للتفتيح والتنقية",
    "arabicName": "صابون عرق السوس للتفتيح والتنقية",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 900,
    "priceDZD": 900,
    "unit": "150غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل جالي للتصبغات ومُنظِف",
    "salesCount": 120,
    "rating": 4.9,
    "description": "صابون طبيعي بمستخلص عرق السوس النقي لتفتيح البشرة وتصفية التصبغات اليومية.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تفتيح وتوحيد لون الوجه",
      "تنظيف المسام وتصفية التصبغات"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "150غ",
        "price": 900
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-zang-seder-soap",
    "name": "صابون السدر الفاخر للشعر والبدن",
    "arabicName": "صابون السدر الفاخر للشعر والبدن",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 850,
    "priceDZD": 850,
    "unit": "150غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل مطهر للفروة ومقوٍ للبصيلات",
    "salesCount": 120,
    "rating": 4.9,
    "description": "صابون السدر الفاخر المصنع بالزيوت القواعد لتنظيف الفروة من الدهون والقشرة وتقوية الشعر.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تنظيف الفروة من القشرة والدهون",
      "تقوية جذور الشعر وتغذيتها"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "150غ",
        "price": 850
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-zang-charcoal-soap",
    "name": "صابون الفحم النشط المنقي للبشرة",
    "arabicName": "صابون الفحم النشط المنقي للبشرة",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 950,
    "priceDZD": 950,
    "unit": "150غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "يابس ماص للسموم والزيوت الزائدة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "صابون الفحم النباتي النشط لامتصاص الشوائب، سحب الدهون الزائدة، وعلاج حب الشباب.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "امتصاص الدهون والشوائب بالوجه",
      "علاج وتجفيف حب الشباب"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "150غ",
        "price": 950
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-zang-akar-fassi-soap",
    "name": "صابون العكر الفاسي المغربي الأصلي",
    "arabicName": "صابون العكر الفاسي المغربي الأصلي",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 1100,
    "priceDZD": 1100,
    "unit": "150غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل معطي للتوريد والنضارة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "صابون العكر الفاسي (دم الغزال) البلدي لتوريد البشرة وإضفاء نضارة وحمرة طبيعية.",
    "badge": "",
    "origin": "المغرب / الجزائر",
    "benefits": [
      "إعطاء حمرة ونضارة طبيعية للوجه",
      "تنعيم وتفتيح الجلد"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "150غ",
        "price": 1100
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-zang-bundle-tabrema",
    "name": "باك تبريمة العروس المغربية التنافسي",
    "arabicName": "باك تبريمة العروس المغربية التنافسي",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "formulations",
    "type": "ready_formulas",
    "subcategory": "عام",
    "price": 3200,
    "priceDZD": 3200,
    "unit": "500غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل جالي ومقشر شامل للجسم",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مجموعة تبريمة العروس الكاملة بالأعشاب الصحراوية والصابون البلدي والنيلة لتفتيح الجسم بكامله.",
    "badge": "✨ مجموعة كاملة",
    "origin": "المغرب / الجزائر",
    "benefits": [
      "تفتيح وتوحيد لون الجسم كاملاً",
      "إزالة الجلد الميت ونعومة حريرية"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500غ",
        "price": 3200
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/products/prod_tabrema_bundle.png",
    "imageUrl": "/images/products/prod_tabrema_bundle.png",
    "img": "/images/products/prod_tabrema_bundle.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "ready_formulas",
      "ready-formulas",
      "الخلطات والتركيبات الجاهزة",
      "معجون",
      "سفوف",
      "باك"
    ]
  },
  {
    "id": "prod-zang-bundle-hair",
    "name": "باك السدر والمشاط الأحمر المكثف",
    "arabicName": "باك السدر والمشاط الأحمر المكثف",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "formulations",
    "type": "ready_formulas",
    "subcategory": "عام",
    "price": 2900,
    "priceDZD": 2900,
    "unit": "مجموعة",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار معتدل مغذٍ للبصيلات ومطول",
    "salesCount": 120,
    "rating": 4.9,
    "description": "باك التوفير للشعر يجمع بين السدر الجبلي والمشاط الملكي ومنقوع الأعشاب لمنع التساقط.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تكثيف وإطالة الشعر السريعة",
      "إيقاف التساقط وتغذية البصيلات"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "مجموعة",
        "price": 2900
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/products/prod_hair_seder_bundle.png",
    "imageUrl": "/images/products/prod_hair_seder_bundle.png",
    "img": "/images/products/prod_hair_seder_bundle.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "ready_formulas",
      "ready-formulas",
      "الخلطات والتركيبات الجاهزة",
      "معجون",
      "سفوف",
      "باك"
    ]
  },
  {
    "id": "prod-zang-bundle-licorice",
    "name": "باقة عرق السوس للتفتيح الثلاثية",
    "arabicName": "باقة عرق السوس للتفتيح الثلاثية",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "formulations",
    "type": "ready_formulas",
    "subcategory": "عام",
    "price": 2700,
    "priceDZD": 2700,
    "unit": "الباقة الثلاثية",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل جالي للبقع والكلف",
    "salesCount": 120,
    "rating": 4.9,
    "description": "باقة التفتيح المضمونة تدمج زيت عرق السوس الصافي + صابون عرق السوس + مقطر الورد بعرق السوس.",
    "badge": "✨ الأكثر مبيعاً",
    "origin": "الجزائر",
    "benefits": [
      "القضاء على تصبغات الوجه والكلف",
      "تصفية وتفتيح سريع للبشرة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "الباقة الثلاثية",
        "price": 2700
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/products/prod_licorice_bundle.png",
    "imageUrl": "/images/products/prod_licorice_bundle.png",
    "img": "/images/products/prod_licorice_bundle.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "ready_formulas",
      "ready-formulas",
      "الخلطات والتركيبات الجاهزة",
      "معجون",
      "سفوف",
      "باك"
    ]
  },
  {
    "id": "prod-varicose-salve",
    "name": "مرهم الدوالي وتجلط الأوردة الجبلي",
    "arabicName": "مرهم الدوالي وتجلط الأوردة الجبلي",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 2300,
    "priceDZD": 2300,
    "unit": "100غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس قابض للأوردة ومخفف للثقل",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مرهم يستخلص خلنج الجبل والسرو لتقوية جدران الأوردة وتخفيف احتقان وتورم الدوالي.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تخفيف انتفاخ وثقل دوالي الساقين",
      "تقوية جدران الشعيرات الدموية"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100غ",
        "price": 2300
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-hemorrhoids-salve",
    "name": "مرهم البواسير الشرجية والشروخ",
    "arabicName": "مرهم البواسير الشرجية والشروخ",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 2200,
    "priceDZD": 2200,
    "unit": "100غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس قابض ومسكن للآلام الشرجية",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مرهم عشبي بصمغ المقل والعنزروت ولحاء البلوط لتسكين أوجاع البواسير ودمج الشروخ الشرجية.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تسكين آلام البواسير والشروخ فورياً",
      "قبض الأوردة المتضخمة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100غ",
        "price": 2200
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-fungal-skin-salve",
    "name": "مرهم الفطريات والتسلخات الجلدي",
    "arabicName": "مرهم الفطريات والتسلخات الجلدي",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 1900,
    "priceDZD": 1900,
    "unit": "100غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "يابس مطهر وقاتل للفطريات",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مرهم بزيت شجرة الشاي والخواجوا والكبريت الأصفر للقضاء على فطريات الأظافر والأصابع والتسلخات.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "القضاء على فطريات الأظافر والتسلخات",
      "تعقيم وتجفيف الحكة بين الأصابع"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100غ",
        "price": 1900
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-liver-triyaq-paste",
    "name": "معجون الترياق الأعظم لتنقية الكبد",
    "arabicName": "معجون الترياق الأعظم لتنقية الكبد",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "formulations",
    "type": "ready_formulas",
    "subcategory": "عام",
    "price": 3900,
    "priceDZD": 3900,
    "unit": "500غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل مفتح لسدد الكبد والطحال",
    "salesCount": 120,
    "rating": 4.9,
    "description": "معجون سريري مركّز يجمع الراوند، الكبر، هندباء، وأفسنتين بعسل السدر لفتح سدد الكبد.",
    "badge": "✨ ترياق سريري",
    "origin": "الجزائر",
    "benefits": [
      "تفتيح سدد الكبد والتخلص من الدهون",
      "تنقية الدم وتنشيط الطحال"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500غ",
        "price": 3900
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/products/prod_liver_triyaq.png",
    "imageUrl": "/images/products/prod_liver_triyaq.png",
    "img": "/images/products/prod_liver_triyaq.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "ready_formulas",
      "ready-formulas",
      "الخلطات والتركيبات الجاهزة",
      "معجون",
      "سفوف",
      "باك"
    ]
  },
  {
    "id": "prod-colon-herbal-powder",
    "name": "سفوف الأعشاب الخماسي للقولون العصبي",
    "arabicName": "سفوف الأعشاب الخماسي للقولون العصبي",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "formulations",
    "type": "ready_formulas",
    "subcategory": "عام",
    "price": 2100,
    "priceDZD": 2100,
    "unit": "200غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد رطب مطفئ لحرارة القولون ومسكن",
    "salesCount": 120,
    "rating": 4.9,
    "description": "سفوف البابونج، الشمر، النعناع، الراوند، والكركم لتهدئة تشنجات الأمعاء وطرد الغازات.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "طرد غازات البطن والانتفاخ",
      "تسكين تهيج الأعصاب المعوية"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "200غ",
        "price": 2100
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/products/prod_colon_khomasi.png",
    "imageUrl": "/images/products/prod_colon_khomasi.png",
    "img": "/images/products/prod_colon_khomasi.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "ready_formulas",
      "ready-formulas",
      "الخلطات والتركيبات الجاهزة",
      "معجون",
      "سفوف",
      "باك"
    ]
  },
  {
    "id": "prod-dhrow-olive-soap",
    "name": "صابون زيت الضرو والزيتون العطاري",
    "arabicName": "صابون زيت الضرو والزيتون العطاري",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 1100,
    "priceDZD": 1100,
    "unit": "150غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس مرمم للبشرة ومطهر",
    "salesCount": 120,
    "rating": 4.9,
    "description": "صابون طبيعي بزيت الضرو الحر وزيت الزيتون العصرة الأولى لترميم البشرة الحساسة والحروق.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "ترميم الجلد الحساس والجروح",
      "تغذية عميقة دون تهيج"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "150غ",
        "price": 1100
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-nila-wadaa-soap",
    "name": "صابون النيلة والودع المغربي للتبييض",
    "arabicName": "صابون النيلة والودع المغربي للتبييض",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 1250,
    "priceDZD": 1250,
    "unit": "150غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل جالي للبقع ومفتح للمناطق",
    "salesCount": 120,
    "rating": 4.9,
    "description": "صابون التفتيح المغربي بالنيلة الزرقاء ومسحوق الودع المصفى لجلاء التصبغات بالمناطق الداكنة.",
    "badge": "",
    "origin": "المغرب / الجزائر",
    "benefits": [
      "تفتيح الركب والأكواع والمناطق الداكنة",
      "إزالة التصبغات البقعية"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "150غ",
        "price": 1250
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-sulfur-medical-soap",
    "name": "صابون الكبريت الأصفر للحبوب والحكة",
    "arabicName": "صابون الكبريت الأصفر للحبوب والحكة",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 850,
    "priceDZD": 850,
    "unit": "150غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "يابس مجفف للدهون وقاتل للبكتيريا",
    "salesCount": 120,
    "rating": 4.9,
    "description": "صابون طبيعي بالكبريت الأصفر والزنك لتجفيف حب الشباب بالوجه والظهر وتهدئة الحكة.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تجفيف حب الشباب بالوجه والظهر",
      "القضاء على البكتيريا المسببة للحكة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "150غ",
        "price": 850
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-burns-wounds-salve",
    "name": "مرهم الحروق والجروح بالعسل والعكبر",
    "arabicName": "مرهم الحروق والجروح بالعسل والعكبر",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 2600,
    "priceDZD": 2600,
    "unit": "150غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل مرمم للأنسجة ومضاد حيوي",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مرهم الحروق السريري بالعسل الجبلي وجل الألوفيرا وزيت بذور القرع والعكبر لترميم الحروق.",
    "badge": "✨ مرمم سريع",
    "origin": "الجزائر",
    "benefits": [
      "التئام الحروق والجروح دون ندبات",
      "مضاد حيوي طبيعي للجلد"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "150غ",
        "price": 2600
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-ginger-joint-salve",
    "name": "مرهم تسكين المفاصل بالزنجبيل والحرمل",
    "arabicName": "مرهم تسكين المفاصل بالزنجبيل والحرمل",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 2200,
    "priceDZD": 2200,
    "unit": "150غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس مسخن ومسكن لآلام الفقرات",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مرهم مسخن للمفاصل الباردة يضم الزنجبيل والحرمل والفرنفل ودهن النعام لتسكين آلام الظهر.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تسخين المفاصل الباردة والظهر",
      "تسكين آلام الفقرات والركبتين"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "150غ",
        "price": 2200
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-body-perfumed-butter",
    "name": "زبدة الجسم العطرية بزيت الورد والمسك",
    "arabicName": "زبدة الجسم العطرية بزيت الورد والمسك",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "subcategory": "عام",
    "price": 2700,
    "priceDZD": 2700,
    "unit": "250غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل رطب معطر ومغذٍ للبشرة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زبدة جسم مخملية بشمع العسل وزيت اللوز وزيت الورد البلدي والمسك لترطيب وتعطير الجلد.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "ترطيب مخملي ممتد للجسم",
      "تعطير ثابت برائحة الورد والمسك"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250غ",
        "price": 2700
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/categories/ointments-soaps.png",
    "imageUrl": "/images/categories/ointments-soaps.png",
    "img": "/images/categories/ointments-soaps.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "🧼",
      "المراهم والصابون",
      "ointments-soaps",
      "Herbal Ointments & Soaps",
      "soaps-ointments",
      "ointments_soaps",
      "تراكيب",
      "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
      "formulations",
      "مراهم",
      "صابون",
      "معاجين"
    ]
  },
  {
    "id": "prod-immunity-triplet-paste",
    "name": "معجون المناعة الثلاثي بالعسل والبركة",
    "arabicName": "معجون المناعة الثلاثي بالعسل والبركة",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "formulations",
    "type": "ready_formulas",
    "subcategory": "عام",
    "price": 3200,
    "priceDZD": 3200,
    "unit": "500غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار رطب مدام للحرارة الغريزية والمناعة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "خلطة الشفاء الثلاثية بعسل السدر وزيت الحبة السوداء وعسل العكبر لرفع المناعة ومكافحة الإرهاق.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "رفع مناعة الجسم ضد الأوبئة",
      "تزويد الجسم بالطاقة الحيوية"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500غ",
        "price": 3200
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/products/prod_immunity_triplet.png",
    "imageUrl": "/images/products/prod_immunity_triplet.png",
    "img": "/images/products/prod_immunity_triplet.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "ready_formulas",
      "ready-formulas",
      "الخلطات والتركيبات الجاهزة",
      "معجون",
      "سفوف",
      "باك"
    ]
  },
  {
    "id": "prod-yellow-bile-powder",
    "name": "سفوف تبريد الصفراء وتصفية الدم",
    "arabicName": "سفوف تبريد الصفراء وتصفية الدم",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "formulations",
    "type": "ready_formulas",
    "subcategory": "عام",
    "price": 1900,
    "priceDZD": 1900,
    "unit": "150غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس مطفئ لحرارة الصفراء",
    "salesCount": 120,
    "rating": 4.9,
    "description": "سفوف التبريد الصفراوي بالشاهترج والبابونج والورد والينسون لتصفية حمرة الوجه والحرارة.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تبريد الحرارة الصفراوية بالبدن",
      "تصفية الدم وتهدئة حمرة الجلد"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "150غ",
        "price": 1900
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/products/prod_yellow_bile.png",
    "imageUrl": "/images/products/prod_yellow_bile.png",
    "img": "/images/products/prod_yellow_bile.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "ready_formulas",
      "ready-formulas",
      "الخلطات والتركيبات الجاهزة",
      "معجون",
      "سفوف",
      "باك"
    ]
  },
  {
    "id": "prod-joint-complete-bundle",
    "name": "باك التشفية المكتمل للمفاصل والركب",
    "arabicName": "باك التشفية المكتمل للمفاصل والركب",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "formulations",
    "type": "ready_formulas",
    "subcategory": "عام",
    "price": 4900,
    "priceDZD": 4900,
    "unit": "مجموعة 3 قطعات",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس شامل داخلي وخارجي",
    "salesCount": 120,
    "rating": 4.9,
    "description": "باك التشفية الفائق يجمع زيت الكولاجين + مرهم الضرو للمفاصل + سفوف الأعشاب التبريدي.",
    "badge": "✨ مجموعة مكتملة",
    "origin": "الجزائر",
    "benefits": [
      "علاج متكامل داخلي وخارجي للمفاصل",
      "تجديد الغضاريف وتسكين الأوجاع"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "مجموعة 3 قطعات",
        "price": 4900
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/products/prod_joint_complete.png",
    "imageUrl": "/images/products/prod_joint_complete.png",
    "img": "/images/products/prod_joint_complete.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "ready_formulas",
      "ready-formulas",
      "الخلطات والتركيبات الجاهزة",
      "معجون",
      "سفوف",
      "باك"
    ]
  },
  {
    "id": "rm-btms-cream-base",
    "name": "قاعدة كريم المستحلب السريعة BTMS",
    "arabicName": "قاعدة كريم المستحلب السريعة BTMS",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 2200,
    "priceDZD": 2200,
    "unit": "500غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل ناعم الملمس وسريع الاستحلاب",
    "salesCount": 120,
    "rating": 4.9,
    "description": "قاعدة كريم استحلابية تتيح تصنيع الكريمات المنزلية والتجارية السريعة بمكونين فقط.",
    "badge": "",
    "origin": "فرنسا / درجة دوائية",
    "benefits": [
      "تصنيع الكريمات السريعة بمكونين",
      "إعطاء ملمس ناعم وثبات مخملي"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500غ",
        "price": 2200
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "rm-stearic-cream-base",
    "name": "قاعدة الكريم الاستحلابية بحمض الشمع",
    "arabicName": "قاعدة الكريم الاستحلابية بحمض الشمع",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 2500,
    "priceDZD": 2500,
    "unit": "500غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل غليظ القوام وثابت المستحضر",
    "salesCount": 120,
    "rating": 4.9,
    "description": "قاعدة كريم استحلابية غليظة تمنح المستحضرات قواماً مخملياً وثباتاً عالياً ضد الانفصال.",
    "badge": "",
    "origin": "ماليزيا",
    "benefits": [
      "تثبيت وتغليظ قوام الكريمات",
      "منع تفكك الزيوت والماء"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500غ",
        "price": 2500
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "rm-vit-e",
    "name": "فيتامين E (توكوفيرول نقي 98%)",
    "arabicName": "فيتامين E (توكوفيرول نقي 98%)",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 1800,
    "priceDZD": 1800,
    "unit": "50مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "مضاد أكسدة قوي ومغذٍ للجلد",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مضاد أكسدة قوي يطيل عمر الزيوت والكريمات ويحميها من التزنخ والفساد ويغذي الجلد.",
    "badge": "✨ نقي 98%",
    "origin": "ألمانيا / درجة تجميلية",
    "benefits": [
      "حماية الزيوت الطبيعية من التأكسد",
      "تحفيز الكولاجين بالبشرة وإطالة الصلاحية"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "50مل",
        "price": 1000
      },
      {
        "weight": "100مل",
        "price": 1800
      },
      {
        "weight": "250مل",
        "price": 3900
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "rm-zinc-oxide",
    "name": "أكسيد الزنك النقي غير النانوي (Zinc Oxide)",
    "arabicName": "أكسيد الزنك النقي غير النانوي (Zinc Oxide)",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 1200,
    "priceDZD": 1200,
    "unit": "100غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل واقٍ ومضاد للبكتيريا",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مسحوق معدني آمن كلياً ومضاد للبكتيريا، يدخل في صناعة مراهم طفح الحفاضات وواقيات الشمس.",
    "badge": "",
    "origin": "فرنسا",
    "benefits": [
      "تهدئة الفطريات والتهابات الجلد",
      "حماية واسعة من أضرار الشمس"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100غ",
        "price": 600
      },
      {
        "weight": "250غ",
        "price": 1200
      },
      {
        "weight": "500غ",
        "price": 2200
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "rm-athmad-kohl",
    "name": "كحل الأثمد الجبلي الأصلي بماء الورد",
    "arabicName": "كحل الأثمد الجبلي الأصلي بماء الورد",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 3500,
    "priceDZD": 3500,
    "unit": "10غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس جالي للبصر ومقوٍ للرموش",
    "salesCount": 120,
    "rating": 4.9,
    "description": "كحل الأثمد الأصلي الجبلي المطحون والمغربل بقماش ناعم لإنبات الرموش وجلاء البصر.",
    "badge": "✨ أصلي حر",
    "origin": "اصبهان / اليمن",
    "benefits": [
      "إنبات وتكثيف الرموش",
      "جلاء وتقوية البصر وتنظيف العين"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "10غ",
        "price": 1800
      },
      {
        "weight": "20غ",
        "price": 3500
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "rm-mumia-shilajit",
    "name": "حجر الموميان النقي (شيلاجيت طبيعي)",
    "arabicName": "حجر الموميان النقي (شيلاجيت طبيعي)",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 4200,
    "priceDZD": 4200,
    "unit": "25غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس ترياق الجروح والعظام",
    "salesCount": 120,
    "rating": 4.9,
    "description": "حجر الموميان النقي الصافي الغني بحمض الفولفيك لترميم كسر العظام وتقوية المناعة.",
    "badge": "✨ نقي 100%",
    "origin": "الهند / الهيمالايا",
    "benefits": [
      "تسريع الجبر والترميم للعظام",
      "تزويد الجسم بالمعادن والمناعة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "25غ",
        "price": 2300
      },
      {
        "weight": "50غ",
        "price": 4200
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "rm-stearic-acid",
    "name": "حمض الشمع (ستيريك أسيد نباتي)",
    "arabicName": "حمض الشمع (ستيريك أسيد نباتي)",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 850,
    "priceDZD": 850,
    "unit": "500غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل مغلظ ومصعد للصوابين",
    "salesCount": 120,
    "rating": 4.9,
    "description": "حبيبات حمض الشمع النباتي لتغليظ قوام الكريمات والمراهم وتصليب الصابون الطبيعي.",
    "badge": "",
    "origin": "ماليزيا",
    "benefits": [
      "تغليظ قوام المراهم والكريمات",
      "تصليب الصابون وإعطاء رغوة ثابته"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500غ",
        "price": 850
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "rm-beeswax",
    "name": "شمع العسل الطبيعي النقي (حبيبات صفراء)",
    "arabicName": "شمع العسل الطبيعي النقي (حبيبات صفراء)",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 1500,
    "priceDZD": 1500,
    "unit": "100غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل رطب عازل ومحافظ على الرطوبة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "شمع عسل نقي مصفى حبيبات جاهز للاستخدام في صناعة بلسم الشفاه والمراهم والكريمات.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "تكوين طبقة حماية طبيعية عازلة",
      "تصليب المراهم والكريمات بشكل طبيعي"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "100غ",
        "price": 700
      },
      {
        "weight": "250غ",
        "price": 1500
      },
      {
        "weight": "500غ",
        "price": 2800
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "rm-glycerin",
    "name": "الجلسرين النباتي الصافي 99.5%",
    "arabicName": "الجلسرين النباتي الصافي 99.5%",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 900,
    "priceDZD": 900,
    "unit": "500مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل رطب مجتذب للرطوبة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مرطب هيدروسكوبي مجتذب للماء بامتياز، يُستخدم في جميع أنواع الصابون والكريمات للترطيب.",
    "badge": "",
    "origin": "ماليزيا / درجة دوائية",
    "benefits": [
      "جذب الرطوبة للبشرة والجسم",
      "أساسي في صناعة الصابون الشفاف"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500مل",
        "price": 500
      },
      {
        "weight": "1لتر",
        "price": 900
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "rm-paraffin-oil",
    "name": "زيت البرافين الطبي النقي للتركيبات",
    "arabicName": "زيت البرافين الطبي النقي للتركيبات",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 1100,
    "priceDZD": 1100,
    "unit": "500مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل عازل وناقل للمستخلصات",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زيت برافين طبي نقي عديم اللون والرائحة يُستخدم كناقل زيتي آمن في تحضير زيوت المساج.",
    "badge": "",
    "origin": "الجزائر / درجة دوائية",
    "benefits": [
      "ناقل زيتي آمن للمساج",
      "عازل لطيف وحافظ للمستخلصات"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "500مل",
        "price": 650
      },
      {
        "weight": "1لتر",
        "price": 1100
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "rm-ipm-solvent",
    "name": "مادة ميرستات الأيزوبروبيل IPM المذيبة",
    "arabicName": "مادة ميرستات الأيزوبروبيل IPM المذيبة",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 1600,
    "priceDZD": 1600,
    "unit": "250مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "مذيب زيتي ومسرع للنفاذ الجلدي",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مذيب زيتي تجميل يسرع النفاذية الجلدية للزيوت والمراهم ويقلل الملمس الدهني الثقيل.",
    "badge": "",
    "origin": "ألمانيا",
    "benefits": [
      "تسريع نفاذ الزيوت والمراهم بالجلد",
      "إلغاء الملمس اللزج الثقيل"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250مل",
        "price": 1000
      },
      {
        "weight": "500مل",
        "price": 1600
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "rm-shea-butter-raw",
    "name": "زبدة الشيا الخام الصفراء العضوية",
    "arabicName": "زبدة الشيا الخام الصفراء العضوية",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 1700,
    "priceDZD": 1700,
    "unit": "250غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل رطب مغذٍ فائق للجلد الجاف",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زبدة الشيا الإفريقية الخام غير المكررة الغنية بالأحماض الدهنية لترطيب البشرة وتنعيم التشققات.",
    "badge": "",
    "origin": "غانا / إفريقيا",
    "benefits": [
      "ترطيب فائق للبشرة الجافة والتمرس",
      "علاج التشققات العميقة بكعب القدم"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250غ",
        "price": 950
      },
      {
        "weight": "500غ",
        "price": 1700
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "rm-cocoa-butter-raw",
    "name": "زبدة الكاكاو الخام العطرية",
    "arabicName": "زبدة الكاكاو الخام العطرية",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 2100,
    "priceDZD": 2100,
    "unit": "250غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل رطب مغذٍ بعطر الكاكاو الطبيعي",
    "salesCount": 120,
    "rating": 4.9,
    "description": "زبدة الكاكاو النقية الخام برائحة الشوكولاتة الذكية لمرطبات الشفاه وزبدة الجسم.",
    "badge": "",
    "origin": "كوت ديفوار",
    "benefits": [
      "مرطب عميق للشفاه والبدن",
      "رائحة كاكاو طبيعية ساحرة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250غ",
        "price": 1150
      },
      {
        "weight": "500غ",
        "price": 2100
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "rm-alum-powder",
    "name": "مسحوق الشبة الناعمة المعقمة",
    "arabicName": "مسحوق الشبة الناعمة المعقمة",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 600,
    "priceDZD": 600,
    "unit": "250غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس قابض ومزيل للرائحة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مسحوق الشبة المعقمة القابضة للمسام والمزيلة لرائحة العرق بدون حجب المسام.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "إزالة رائحة العرق بطريقة طبيعية",
      "قابض للمسام والأنسجة المترهلة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250غ",
        "price": 600
      },
      {
        "weight": "500غ",
        "price": 1100
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "rm-caustic-soda",
    "name": "الصودا الكاوية (هيدروكسيد الصوديوم)",
    "arabicName": "الصودا الكاوية (هيدروكسيد الصوديوم)",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 750,
    "priceDZD": 750,
    "unit": "500غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "مادة التصبين الأساسية للصابون الصلب",
    "salesCount": 120,
    "rating": 4.9,
    "description": "قشور الصودا الكاوية النقية 99% المخصصة لتصبين الزيوت وصناعة الصابون الصلب.",
    "badge": "⚠️ مادة كيميائية",
    "origin": "الجزائر / درجة صناعية",
    "benefits": [
      "تصبين الزيوت وصناعة الصابون الصلب",
      "درجة نقاء عالية 99%"
    ],
    "safetyNotes": "تستخدم بحذر مع ارتداء القفازات والنظارات.",
    "weightVariants": [
      {
        "weight": "500غ",
        "price": 450
      },
      {
        "weight": "1كغ",
        "price": 750
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "rm-sodium-benzoate",
    "name": "مادة بنزوات الصوديوم الحافظة المعتمدة",
    "arabicName": "مادة بنزوات الصوديوم الحافظة المعتمدة",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 800,
    "priceDZD": 800,
    "unit": "250غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "مادة حافظة مائية ضد الفطريات",
    "salesCount": 120,
    "rating": 4.9,
    "description": "مادة حافظة آمنة ومصرح بها لحفظ المستحضرات المائية والشامبوهات والشرابات من التلف.",
    "badge": "",
    "origin": "الجزائر / درجة دوائية",
    "benefits": [
      "حفظ المنتجات المائية من العفن والبكتيريا",
      "إطالة مدة صلاحية التركيبات"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250غ",
        "price": 800
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "rm-white-clay-khawa",
    "name": "طين الخاوة الأبيض النقاوة للغسول",
    "arabicName": "طين الخاوة الأبيض النقاوة للغسول",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "عام",
    "price": 900,
    "priceDZD": 900,
    "unit": "250غ",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بارد يابس ماص للسموم والشوائب",
    "salesCount": 120,
    "rating": 4.9,
    "description": "طين الكاولين الأبيض النقي لعمل الأقنعة التجميلية والغسول لتنظيف المسام وتصفية الوجه.",
    "badge": "",
    "origin": "الجزائر",
    "benefits": [
      "امتصاص الدهون والسموم من البشرة",
      "تنعيم وتصفية المسامات الواسعة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "250غ",
        "price": 500
      },
      {
        "weight": "500غ",
        "price": 900
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "raw-ingredients",
      "مواد خام",
      "Raw Materials & Ingredients",
      "مواد",
      "raw_ingredients",
      "مواد الصنع والتركيبات",
      "🧪",
      "raw-materials",
      "تركيبات",
      "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
      "raw_materials"
    ]
  },
  {
    "id": "guide-herbal-recipes",
    "name": "دليل التركيبات والمراهم والزيوت الرقمي (PDF)",
    "arabicName": "دليل التركيبات والمراهم والزيوت الرقمي (PDF)",
    "category": "digital_guides",
    "categorySlug": "digital-guides",
    "categoryId": "digital_guides",
    "type": "digital_guides",
    "subcategory": "عام",
    "price": 3500,
    "priceDZD": 3500,
    "unit": "نسخة رقمية PDF",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "دليل شامل بالمقادير والأوزان السريرية",
    "salesCount": 120,
    "rating": 4.9,
    "description": "كتاب رقمي شامل بالمقادير والأوزان الدقيقة لصناعة مراهم المفاصل، صابون التجميل، والزيوت المقطورة.",
    "badge": "📄 كتاب رقمي PDF",
    "origin": "الجزائر / إصدار الشفاء",
    "benefits": [
      "وصفات مجربة بالمقادير والأوزان",
      "خطوات تصنيع منزلية وتجارية ناجحة"
    ],
    "safetyNotes": "تحميل فوري مباشر عبر الإيميل أو الواتساب.",
    "weightVariants": [
      {
        "weight": "نسخة رقمية PDF",
        "price": 3500
      }
    ],
    "categoryName": "الأدلة والتركيبات والتوليفات الرقمية (PDF)",
    "arabicCategory": "الأدلة الرقمية PDF",
    "image": "/images/categories/digital-guides.png",
    "imageUrl": "/images/categories/digital-guides.png",
    "img": "/images/categories/digital-guides.png",
    "iconImage": "/images/categories/digital-guides.png",
    "aliases": [
      "digital_guides",
      "digital-recipes",
      "الأدلة الرقمية",
      "Digital Guides & Recipes",
      "digital_recipes",
      "الأدلة والتركيبات والتوليفات الرقمية (PDF)",
      "كتيبات",
      "📘",
      "📑",
      "أدلة",
      "الأدلة الرقمية PDF",
      "digital-guides"
    ]
  },
  {
    "id": "guide-colon-remedies",
    "name": "دليل القولون العصبي وارتجاع المعدة (PDF)",
    "arabicName": "دليل القولون العصبي وارتجاع المعدة (PDF)",
    "category": "digital_guides",
    "categorySlug": "digital-guides",
    "categoryId": "digital_guides",
    "type": "digital_guides",
    "subcategory": "عام",
    "price": 2500,
    "priceDZD": 2500,
    "unit": "نسخة رقمية PDF",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "بروتوكول إعادة الضبط الميكروبي 14 يوماً",
    "salesCount": 120,
    "rating": 4.9,
    "description": "بروتوكول رقمي متكامل يشرح بالتفصيل برنامج 14 يوماً لعلاج القولون العصبي وحرقة المعدة بالأعشاب.",
    "badge": "📄 بروتوكول رقمي",
    "origin": "الجزائر / إصدار الشفاء",
    "benefits": [
      "برنامج غذائي وعشبي يومي لمدة 14 يوماً",
      "حل مشكلة الغازات والانتفاخ النهائي"
    ],
    "safetyNotes": "تحميل فوري مباشر.",
    "weightVariants": [
      {
        "weight": "نسخة رقمية PDF",
        "price": 2500
      }
    ],
    "categoryName": "الأدلة والتركيبات والتوليفات الرقمية (PDF)",
    "arabicCategory": "الأدلة الرقمية PDF",
    "image": "/images/categories/digital-guides.png",
    "imageUrl": "/images/categories/digital-guides.png",
    "img": "/images/categories/digital-guides.png",
    "iconImage": "/images/categories/digital-guides.png",
    "aliases": [
      "digital_guides",
      "digital-recipes",
      "الأدلة الرقمية",
      "Digital Guides & Recipes",
      "digital_recipes",
      "الأدلة والتركيبات والتوليفات الرقمية (PDF)",
      "كتيبات",
      "📘",
      "📑",
      "أدلة",
      "الأدلة الرقمية PDF",
      "digital-guides"
    ]
  },
  {
    "id": "guide-clinical-book-a4",
    "name": "كراسة الشفاء السريرية الشاملة A4 + QR (PDF)",
    "arabicName": "كراسة الشفاء السريرية الشاملة A4 + QR (PDF)",
    "category": "digital_guides",
    "categorySlug": "digital-guides",
    "categoryId": "digital_guides",
    "type": "digital_guides",
    "subcategory": "عام",
    "price": 2500,
    "priceDZD": 2500,
    "unit": "كراسة مطبوعة A4 + PDF",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "التقرير السريري المطبوع والمشفر",
    "salesCount": 120,
    "rating": 4.9,
    "description": "التقرير السريري المطبوع والمشفر المحتوي على التشخيص الأخلاطي، جدول مراحل الشفاء، والشفرة الرقمية.",
    "badge": "📄 شفرة سريرية",
    "origin": "الجزائر / إصدار الشفاء",
    "benefits": [
      "تشخيص سريري متكامل لمزاج البدن والأخلاط",
      "جدول أسبوعي للتدرج العلاجي وحمية الأخلاط"
    ],
    "safetyNotes": "تحميل فوري مباشر.",
    "weightVariants": [
      {
        "weight": "كراسة مطبوعة A4 + PDF",
        "price": 2500
      }
    ],
    "categoryName": "الأدلة والتركيبات والتوليفات الرقمية (PDF)",
    "arabicCategory": "الأدلة الرقمية PDF",
    "image": "/images/categories/digital-guides.png",
    "imageUrl": "/images/categories/digital-guides.png",
    "img": "/images/categories/digital-guides.png",
    "iconImage": "/images/categories/digital-guides.png",
    "aliases": [
      "digital_guides",
      "digital-recipes",
      "الأدلة الرقمية",
      "Digital Guides & Recipes",
      "digital_recipes",
      "الأدلة والتركيبات والتوليفات الرقمية (PDF)",
      "كتيبات",
      "📘",
      "📑",
      "أدلة",
      "الأدلة الرقمية PDF",
      "digital-guides"
    ]
  },
  {
    "id": "guide-soap-making-pdf",
    "name": "دليل تصنيع الصابون الطبي والتجميل (PDF)",
    "arabicName": "دليل تصنيع الصابون الطبي والتجميل (PDF)",
    "category": "digital_guides",
    "categorySlug": "digital-guides",
    "categoryId": "digital_guides",
    "type": "digital_guides",
    "subcategory": "عام",
    "price": 2800,
    "priceDZD": 2800,
    "unit": "نسخة رقمية PDF",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "دليل تصنيع الصابون الساخن والبارد",
    "salesCount": 120,
    "rating": 4.9,
    "description": "دليل تعليمي خطوة بخطوة لحساب نسب الصودا والتصبين وصناعة الصابون العلاجي والتجميلي.",
    "badge": "📑 دليل تعليمي",
    "origin": "الجزائر / إصدار الشفاء",
    "benefits": [
      "حساب نسب التصبين بدقة ودون أخطاء",
      "تركيبات صابون السدر، العكبر، والنيلة"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "نسخة رقمية PDF",
        "price": 2800
      }
    ],
    "categoryName": "الأدلة والتركيبات والتوليفات الرقمية (PDF)",
    "arabicCategory": "الأدلة الرقمية PDF",
    "image": "/images/categories/digital-guides.png",
    "imageUrl": "/images/categories/digital-guides.png",
    "img": "/images/categories/digital-guides.png",
    "iconImage": "/images/categories/digital-guides.png",
    "aliases": [
      "digital_guides",
      "digital-recipes",
      "الأدلة الرقمية",
      "Digital Guides & Recipes",
      "digital_recipes",
      "الأدلة والتركيبات والتوليفات الرقمية (PDF)",
      "كتيبات",
      "📘",
      "📑",
      "أدلة",
      "الأدلة الرقمية PDF",
      "digital-guides"
    ]
  },
  {
    "id": "guide-cream-formulation-pdf",
    "name": "دليل تصنيع الكريمات والمستحضرات (PDF)",
    "arabicName": "دليل تصنيع الكريمات والمستحضرات (PDF)",
    "category": "digital_guides",
    "categorySlug": "digital-guides",
    "categoryId": "digital_guides",
    "type": "digital_guides",
    "subcategory": "عام",
    "price": 3200,
    "priceDZD": 3200,
    "unit": "نسخة رقمية PDF",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "دليل المستحلبات والكريمات النباتية",
    "salesCount": 120,
    "rating": 4.9,
    "description": "دليل تجاري شامل لتركيبات الكريمات، اختيار الفيسكولام وBTMS، وحفظ المستحضرات من العفن.",
    "badge": "📑 دليل تجاري",
    "origin": "الجزائر / إصدار الشفاء",
    "benefits": [
      "معادلات الطور المائي والزيتي للكريمات",
      "قواعد الحفظ والقياس التجميلي PH"
    ],
    "safetyNotes": "",
    "weightVariants": [
      {
        "weight": "نسخة رقمية PDF",
        "price": 3200
      }
    ],
    "categoryName": "الأدلة والتركيبات والتوليفات الرقمية (PDF)",
    "arabicCategory": "الأدلة الرقمية PDF",
    "image": "/images/categories/digital-guides.png",
    "imageUrl": "/images/categories/digital-guides.png",
    "img": "/images/categories/digital-guides.png",
    "iconImage": "/images/categories/digital-guides.png",
    "aliases": [
      "digital_guides",
      "digital-recipes",
      "الأدلة الرقمية",
      "Digital Guides & Recipes",
      "digital_recipes",
      "الأدلة والتركيبات والتوليفات الرقمية (PDF)",
      "كتيبات",
      "📘",
      "📑",
      "أدلة",
      "الأدلة الرقمية PDF",
      "digital-guides"
    ]
  },
  {
    "id": "guide-encyclopedia-herbal",
    "name": "الموسوعة الكبرى لأخلاط وطبائع الأعشاب (PDF)",
    "arabicName": "الموسوعة الكبرى لأخلاط وطبائع الأعشاب (PDF)",
    "category": "digital_guides",
    "categorySlug": "digital-guides",
    "categoryId": "digital_guides",
    "type": "digital_guides",
    "subcategory": "عام",
    "price": 4500,
    "priceDZD": 4500,
    "unit": "الموسوعة الرقمية الشاملة PDF",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "موسوعة الأستاذ بلال حمادي 2026 الكاملة",
    "salesCount": 120,
    "rating": 4.9,
    "description": "الموسوعة المكتملة 300 صفحة في علم الأخلاط والأمزجة والتركيبات الترياقية للأمراض المستعصية.",
    "badge": "👑 الموسوعة الشاملة",
    "origin": "الجزائر / إصدار الأستاذ بلال حمادي",
    "benefits": [
      "مرجع شامل لـ 300 صفحة في علم الطب العربي",
      "جدول 200 عشبة وزيت مع طبعها وترياقاتها"
    ],
    "safetyNotes": "نسخة شرفية رقمية مشفرة.",
    "weightVariants": [
      {
        "weight": "الموسوعة الرقمية الشاملة PDF",
        "price": 4500
      }
    ],
    "categoryName": "الأدلة والتركيبات والتوليفات الرقمية (PDF)",
    "arabicCategory": "الأدلة الرقمية PDF",
    "image": "/images/categories/digital-guides.png",
    "imageUrl": "/images/categories/digital-guides.png",
    "img": "/images/categories/digital-guides.png",
    "iconImage": "/images/categories/digital-guides.png",
    "aliases": [
      "digital_guides",
      "digital-recipes",
      "الأدلة الرقمية",
      "Digital Guides & Recipes",
      "digital_recipes",
      "الأدلة والتركيبات والتوليفات الرقمية (PDF)",
      "كتيبات",
      "📘",
      "📑",
      "أدلة",
      "الأدلة الرقمية PDF",
      "digital-guides"
    ]
  },
  {
    "id": "prod-zang-saad-oil",
    "name": "زيت السعد النقي المعصور (50مل)",
    "arabicName": "زيت السعد النقي المعصور (50مل)",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "زيوت مخصصة",
    "price": 550,
    "priceDZD": 550,
    "unit": "50مل",
    "stock": 35,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس يقتل بصيلات الشعر ويكتم إنباتها",
    "salesCount": 180,
    "rating": 4.9,
    "description": "زيت نقي معصور من جذور نبات السعد، يعمل على تدمير حيوية بصيلات الشعر تدريجياً وإيقاف نموه بعد النزع التقليدي.",
    "badge": "🌿 إزالة الشعر",
    "origin": "الجزائر / تقطير سريري",
    "benefits": [
      "تدمير حيوية بصلة الشعر ومنع نموها",
      "تأخير إنبات الشعر بعد النزع لدرجة كتم النمو",
      "تنعيم الجلد وتطهير مسام البشرة"
    ],
    "safetyNotes": "يُدهن مباشرة بعد النزع بالطريقة التقليدية لمدة 5 أيام متتالية.",
    "weightVariants": [
      {
        "weight": "50مل",
        "price": 550
      },
      {
        "weight": "100مل",
        "price": 980
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "زيت السعد",
      "سعد",
      "السعد",
      "زيت سعد",
      "زيت السعد 50مل",
      "prod-zang-saad-oil"
    ]
  },
  {
    "id": "prod-zang-turmus-oil",
    "name": "زيت الترمس المر العلاجي الصافي (50مل)",
    "arabicName": "زيت الترمس المر العلاجي الصافي (50مل)",
    "category": "oils",
    "categorySlug": "oils-distilled",
    "categoryId": "oils",
    "type": "oils",
    "subcategory": "زيوت مخصصة",
    "price": 480,
    "priceDZD": 480,
    "unit": "50مل",
    "stock": 40,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس يشد مسام الجلد ويمنع إنبات البصيلات",
    "salesCount": 140,
    "rating": 4.8,
    "description": "زيت الترمس المر الصافي لتثبيط انقسام خلايا بصلة الشعر وتفتيح التصبغات وآثار النزع وتنعيم الجلد.",
    "badge": "✨ تبييض وتثبيط",
    "origin": "الجزائر",
    "benefits": [
      "تثبيط نمو جذور الشعر وتضييق المسام",
      "تبييض المناطق الداكنة وآثار النزع",
      "تغذية البشرة وتفتيح التصبغات الجلدية"
    ],
    "safetyNotes": "مناسب لجميع أنواع البشرة والمناطق الحساسة.",
    "weightVariants": [
      {
        "weight": "50مل",
        "price": 480
      },
      {
        "weight": "100مل",
        "price": 850
      }
    ],
    "categoryName": "الزيوت المعصورة والمنقوعة والهيدروسولات",
    "arabicCategory": "الزيوت والهيدروسولات",
    "image": "/images/categories/oils-distilled.png",
    "imageUrl": "/images/categories/oils-distilled.png",
    "img": "/images/categories/oils-distilled.png",
    "iconImage": "/images/categories/oils-distilled.png",
    "aliases": [
      "زيت الترمس",
      "ترمس",
      "الترمس",
      "زيت ترمس",
      "زيت الترمس 50مل",
      "prod-zang-turmus-oil"
    ]
  },
  {
    "id": "prod-rm-ammonia-powder",
    "name": "بودرة خميرة النشادر النقية (بيكربونات الأمونيا) 50غ",
    "arabicName": "بودرة خميرة النشادر النقية (بيكربونات الأمونيا) 50غ",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "subcategory": "مواد تجميلية خام",
    "price": 350,
    "priceDZD": 350,
    "unit": "50غ",
    "stock": 50,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس قاطع ومحلل ومفتح للمسام",
    "salesCount": 160,
    "rating": 4.9,
    "description": "بودرة الأمونيا النقية (خميرة البرازق) المادة الأساسية لتركيبة حرق جذور الشعر وتفتيح التصبغات والتركيبات العلاجية.",
    "badge": "🧪 مادة خام",
    "origin": "درجة نقاء صيدلانية عالية",
    "benefits": [
      "تذويب وإذابة المكونات المذيبة لحرق الجذور",
      "تفتيح الجلد وإزالة طبقات التصبغ الداكنة",
      "استخدامات الحلويات والبرازق والتصنيع التجميلي"
    ],
    "safetyNotes": "تذاب في الميرستات أولاً قبل إضافة الماء الأكسجيني والزيوت.",
    "weightVariants": [
      {
        "weight": "50غ",
        "price": 350
      },
      {
        "weight": "100غ",
        "price": 600
      }
    ],
    "categoryName": "مواد ومستلزمات صناعة الصابون والتجميل (المواد الخام)",
    "arabicCategory": "مواد الصنع والتركيبات",
    "image": "/images/categories/raw-materials.png",
    "imageUrl": "/images/categories/raw-materials.png",
    "img": "/images/categories/raw-materials.png",
    "iconImage": "/images/categories/raw-materials.png",
    "aliases": [
      "نشادر",
      "بودرة النشادر",
      "خميرة النشادر",
      "بيكربونات الأمونيا",
      "خميرة البرازق",
      "أمونيا",
      "prod-rm-ammonia-powder"
    ]
  },
  {
    "id": "prod-talbina-barley-nuts",
    "name": "تلبينة الشعير الملكية بحليب البقر والمكسرات والزبيب (500غ)",
    "arabicName": "تلبينة الشعير الملكية بحليب البقر والمكسرات والزبيب (500غ)",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "formulations",
    "type": "ready_formulas",
    "subcategory": "معاجين وتراكيب غذائية",
    "price": 950,
    "priceDZD": 950,
    "unit": "500غ",
    "stock": 30,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "معتدل ينعش الفؤاد ويقوي البدن ويعوض نقص الدم",
    "salesCount": 210,
    "rating": 5.0,
    "description": "تلبينة الشعير المطحونة بنخالتها والمضاف إليها الزبيب الجبلي واللوز والجوز والصنوبر وحب العزيز، مخصصة لمرضى القصور الكلوي والضعف العام والحزن.",
    "badge": "🥣 غداء وشفاء",
    "origin": "الجزائر / تحضير سريري طازج",
    "benefits": [
      "تغسل مائية البول وتنقي الكلى من التكتلات",
      "تعويض فقر الدم والضعف العام لدى المرضى",
      "تجم الفؤاد وتطرد الحزن والغم وفق السنة والطب العربي"
    ],
    "safetyNotes": "تطبخ مع الحليب أو الماء وتتناول دافئة يومياً.",
    "weightVariants": [
      {
        "weight": "250غ",
        "price": 500
      },
      {
        "weight": "500غ",
        "price": 950
      },
      {
        "weight": "1كغ",
        "price": 1800
      }
    ],
    "categoryName": "المراهم والصابون والتراكيب المعجونة وزبدة الطاقة",
    "arabicCategory": "المراهم والصابون",
    "image": "/images/products/prod_talbina_barley.png",
    "imageUrl": "/images/products/prod_talbina_barley.png",
    "img": "/images/products/prod_talbina_barley.png",
    "iconImage": "/images/categories/ointments-soaps.png",
    "aliases": [
      "ready_formulas",
      "ready-formulas",
      "الخلطات والتركيبات الجاهزة",
      "معجون",
      "سفوف",
      "باك"
    ]
  },
  {
    "id": "prod-vneg-propolis-vinegar-elixir",
    "name": "إكسير العكبر والخل العضوي الترياقي (الشافي للحلق والغسول المطهر للنساء)",
    "arabicName": "إكسير العكبر والخل العضوي الترياقي (الشافي للحلق والغسول المطهر للنساء)",
    "category": "vinegar",
    "categorySlug": "vinegar",
    "categoryId": "vinegar",
    "type": "vinegar",
    "price": 2800,
    "priceDZD": 2800,
    "unit": "قارورة زجاجية معقمة (250مل)",
    "stock": 50,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "حار يابس مضاد للعفونة والالتهابات والعدوى الفطرية والبكتيرية",
    "salesCount": 65,
    "rating": 5.0,
    "badge": "مستحضر ترياقي ثنائي الاستخدام 🌿💧",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "description": "مستحضر ترياقي خالص مصنع من الخل العضوي (خل التفاح/التمر) مع العكبر الصمغي (البروبوليس) والعسل المعتق دون إضافة أي نقطة ماء. يعمل كمشروب مطهر للحلق واللوزتين والرئة، وكغسول موضعياً للنساء لداء المشعرات (داء الشعيرات) والتهابات المهبل.",
    "benefits": [
      "علاج التهابات الحلق، البلعوم، الفم، اللوزتين، والمجاري التنفسية والرئة",
      "غسول مطهر موضعياً للنساء لعلاج داء المشعرات (داء الشعيرات) والفطريات الرحمية",
      "رفع المناعة الذاتية وتطهير الجهاز الهضمي والبولي من الجراثيم"
    ],
    "safetyNotes": "ممنوع إضافة الماء للمستحضر أثناء الحفظ. للشرب: 10 قطرات للأطفال حتى نصف فنجان للكبار 3 مرات بعد الأكل. للغسول النسائي: يُخفف بالماء الدافئ عند الاستعمال الموضعي.",
    "weightVariants": [
      {
        "weight": "250مل",
        "price": 2800
      },
      {
        "weight": "500مل",
        "price": 4800
      }
    ],
    "symptoms": [
      "التهاب الحلق",
      "اللوزتين",
      "داء المشعرات",
      "التهاب المهبل",
      "فطريات الرحم",
      "التهاب الرئة",
      "العكبر والخل",
      "الشعيرات"
    ]
  },
  {
    "id": "prod-rf-slimming-detox-hormone-blend",
    "image": "/images/products/prod_slimming_blend.png",
    "imageUrl": "/images/products/prod_slimming_blend.png",
    "img": "/images/products/prod_slimming_blend.png",
    "name": "توليفة التخسيس والتنحيف والتنظيف الأخلاطي والرشاقة الحمادية (ترياق حرق الدهون وتنظيم الهرمونات للنساء)",
    "arabicName": "توليفة التخسيس والتنحيف والتنظيف الأخلاطي والرشاقة الحمادية (ترياق حرق الدهون وتنظيم الهرمونات للنساء)",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "vinegar",
    "type": "vinegar",
    "price": 3800,
    "priceDZD": 3800,
    "unit": "عبوة موزونة (250غ / كبسولات موزونة)",
    "stock": 40,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "حار يابس قاطع للبلغم المادي ومذوب للدهون ومذيب للسدد",
    "salesCount": 88,
    "rating": 5.0,
    "badge": "توليفة سرية لحرق الدهون وتنظيم الهرمونات 🌿💃",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "description": "توليفة سرية موزونة بمسحوق السندروس الطبيعي و13 عشبة وبذرة استشفائية (الكزبرة، اللومي، المليسة، الكركديه، البابونج، الزعتر، الميرمية، النعناع، بذور الفجل، حب الرشاد، الكتان، القرفة، الشومر). تُنكل الوزن حتى 8 كغ شهرياً، وتصرف الدهون المستعصية للتنحيف وتخسيس الوزن، وتنظم الغدد الصماء والخصوبة لدى المرأة.",
    "benefits": [
      "حرق الدهون المستعصية وكشط البلغم وتصريف السموم (ديتوكس شامل)",
      "تعديل المزاج الأخلاطي وتنظيم الغدد والدورة الشهرية وتحفيز الإباضة والخصوبة",
      "طرد غازات القولون، تسكين الأعصاب، وتعديل الشهية المفرطة"
    ],
    "safetyNotes": "تؤخذ كبسولتان (أو ملعقة صغيرة من السفوف الناعم) قبل الوجبة بـ 30 دقيقة وبعد الوجبة بـ 30 دقيقة مع كوب ماء دافئ أو إكسير السكنجبين.",
    "weightVariants": [
      {
        "weight": "250غ",
        "price": 3800
      },
      {
        "weight": "500غ",
        "price": 5800
      }
    ],
    "aliases": [
      "التنحيف",
      "تنحيف",
      "التخسيس",
      "تخسيس",
      "سندروس",
      "السندروس",
      "كبسولات التنحيف",
      "عشبة التنحيف",
      "إنقاص الوزن",
      "حرق الدهون",
      "الرشاقة",
      "ديتوكس",
      "vinegar"
    ],
    "symptoms": [
      "التنحيف",
      "تنحيف",
      "التخسيس",
      "تخسيس",
      "حرق الدهون",
      "إنقاص الوزن",
      "الديتوكس",
      "تنظيم الهرمونات",
      "تكيس المبايض",
      "تهدئة الأعصاب",
      "الرشاقة",
      "سندروس"
    ]
  },
  {
    "id": "prod-oil-dreams-hair-growth-extract",
    "name": "مركب زيت الأحلام الاستخلاصي المقوي والمنبت للشعر (الكيراتين الطبيعي والترياق الشامل للفروة)",
    "arabicName": "مركب زيت الأحلام الاستخلاصي المقوي والمنبت للشعر (الكيراتين الطبيعي والترياق الشامل للفروة)",
    "category": "oils",
    "categorySlug": "oils",
    "categoryId": "oils",
    "type": "oils",
    "price": 3200,
    "priceDZD": 3200,
    "unit": "عبوة زجاجية فاخرة (250مل مع قطارة)",
    "stock": 45,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "معتدل معالج للجلدة ومغذٍ للبصيلات ومفتح للمسامات",
    "salesCount": 95,
    "rating": 5.0,
    "badge": "مركب زيت الأحلام الشامل للشعر 💆‍♀️✨",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "description": "مركب استخلاصي تساعي فاخر مستخلص من مستخلصات الأملج والكركديه والخواجوا في جوز الهند والسمسم، الممزوجة بزيوت القرع والجوز والبطيخ الأحمر والبابونج والجوجوبا واللوز الحلو والمحلب مع الميرستات المعزز للنفاذ السريع وفيتامين E وعطر اللافندر والزنبق. يوقف التساقط، ينبت الشعر، يعالج الإكزيما والثعلبة والصدفية والقشرة، ويعمل ككيراتين طبيعي للشعر المجعد.",
    "benefits": [
      "إيقاف تساقط الشعر وإنبات البصيلات وتطويل الشعر بسرعة عجيبة",
      "علاج القشرة، الإكزيما، الثعلبة، الصدفية، وفطريات فروة الرأس",
      "تنعيم وتطريّة الشعر المجعد والكيرلي ككيراتين طبيعي وتلوينه وتغغذية البصيلات"
    ],
    "safetyNotes": "يُدهن به فروة الرأس والشعر مرتين إلى ثلاث مرات أسبوعياً مع التدليك الدائري الخفيف وتغطية الشعر بساتر دافئ لمدة ساعة قبل الغسل.",
    "weightVariants": [
      {
        "weight": "250مل",
        "price": 3200
      },
      {
        "weight": "500مل",
        "price": 5400
      }
    ],
    "symptoms": [
      "زيت الأحلام",
      "تساقط الشعر",
      "إنبات الشعر",
      "الثعلبة",
      "الصدفية",
      "القشرة",
      "كيراتين طبيعي",
      "تطويل الشعر",
      "الأملج",
      "الخواجوا"
    ]
  },
  {
    "id": "prod-triyaq-azam-shamil",
    "name": "توليفة \"الترياق الأعظم الشامل\" (لتطهير البدن وتنقية الأحشاء والجلد)",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "subcategory": "أورام وتغذية وتنقية",
    "price": 3800,
    "priceDZD": 3800,
    "unit": "عبوة ترياقية تخصصية (500غ) مطحونة ومجهزة للاستعمال المباشر",
    "stock": 35,
    "stockStatus": "available",
    "inStock": true,
    "temperament": "حار يابس جامِع ومفتح للسدد وترياقي عام",
    "salesCount": 140,
    "rating": 5.0,
    "description": "التوليفة الترياقية الملكية الباطنية الشاملة من 9 أعشاب ترياقية نادرة (الأرقطيون، حماض الأغنام، الدردار الزلق، حبة البركة، الراوند، القسط الهندي، الإشناسيا، الإذريون، والكمون) لتصريف الفضول السوداوية والصفراوية، وحصار التكتلات والأورام، وتطهير الأحشاء والدم وتنقية ظاهر الجلد.",
    "badge": "👑 الترياق الأعظم الشامل",
    "origin": "الجزائر / تركيبات الأستاذ بلال حمادي 2026",
    "benefits": [
      "حصار الخلايا الرديئة وتكليس التكتلات والأورام بمختلف أجهزة البدن",
      "تغسيل وتنقية الدم والأحشاء وتفتيح سدد الكبد والطحال والمساريق",
      "تصفية ظاهر الجلد من الأكزيما والصدفية والتقرحات الناتجة عن تعفن الأخلاط",
      "رفع الكفاءة المناعية العامة وتصفية الفضول السوداوية والصفراوية الخاثرة"
    ],
    "usage": "تناول ملعقة صغيرة (أو سف 1غ) 4 مرات يومياً قبل الوجبات وقبل النوم مع كوب ماء دافئ أو إكسير السكنجبين.",
    "safetyNotes": "تجنب الحوامل والنزيف الحاد. يلتزم المعالج بتتبع حركة القولون يومياً.",
    "keywords": [
      "الترياق الأعظم",
      "الترياق الأعظم الشامل",
      "الأرقطيون",
      "حماض الأغنام",
      "الحميض",
      "الدردار الزلق",
      "إشناسيا",
      "إذريون",
      "سرطان",
      "أورام",
      "تنقية الدم",
      "أمراض جلدية",
      "أمراض داخلية"
    ],
    "symptoms": [
      "الأورام والسرطانات",
      "تنقية الدم والأحشاء",
      "تفتيح سدد الكبد والمساريق",
      "الصدفية والأكزيما الجلدية المستعصية",
      "الأمراض الباطنية المزمنة"
    ],
    "category": "ready_formulas",
    "categorySlug": "ready-formulas"
  },
  {
    "id": "prod-rf-pomegranate-bicarbonate-propolis",
    "image": "/images/products/jamia_lemon_propolis.png",
    "imageUrl": "/images/products/jamia_lemon_propolis.png",
    "img": "/images/products/jamia_lemon_propolis.png",
    "name": "خلطة دبس الرمان والبيكاربونات والعكبر الملكي (المستحضر الترياقي الأعظم)",
    "arabicName": "خلطة دبس الرمان والبيكاربونات والعكبر الملكي (المستحضر الترياقي الأعظم)",
    "category": "ready_formulas",
    "categorySlug": "ready-formulas",
    "categoryId": "ready_formulas",
    "type": "ready_formulas",
    "price": 3500,
    "priceDZD": 3500,
    "unit": "قارورة زجاجية معتمة 250مل (معجون ترياقي مركّز)",
    "stock": 40,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "معتدل ترياقي يجفف الفضول السوداوية ويعادل حموضة الجوف والبدن",
    "salesCount": 185,
    "rating": 4.99,
    "description": "التوليفة الترياقية السريرية العظمى المعتمدة في منهج الأستاذ بلال حمادي 2026. تجمع بين دبس الرمان الطبيعي الصافي، وعسل السدر المعتق، وبودرة بيكربونات الصوديوم العلاجية، والعكبر الجبلي النقي (البروبوليس). مخصصة لعلاج التهاب اللوزتين الحاد والمزمن والقلاع، وتلطيف القرحة وحموضة المعدة وارتجاع المريء، وتعديل حموضة البدن للأورام والتكيسات، وتنظيف أسفل اللسان لتأخر النطق لدى الأطفال.",
    "badge": "الترياق الأعظم 🍯🫐",
    "origin": "مختبر الشفاء الأخضر 🇩🇿 / إشراف الأستاذ بلال حمادي 2026",
    "benefits": [
      "علاج التهاب اللوزتين المزمن وقروح الفم والقلاع بمفعول يفوق شراب التوت بـ 100 ضعف",
      "تعديل حموضة المعدة والجوف وتغليف جدار المعدة والمريء من الارتجاع والقرحة",
      "تعديل PH البدن وقمع التكتلات السوداوية والعفونة لمرضى الأورام والتكيسات",
      "تطهير الرطوبات البلغمية تحت اللسان لتأخر النطق وعقدة الكلام لدى الأطفال"
    ],
    "safetyNotes": "تؤخذ ملعقة متوسطة 3 مرات يومياً قبل الطعام أو تُحل في نصف كوب ماء دافئ. للأطفال نصف ملعقة.",
    "weightVariants": [
      {
        "weight": "250مل معجون ترياقي",
        "price": 3500
      },
      {
        "weight": "500مل (عبوة عائلية)",
        "price": 6200
      }
    ],
    "symptoms": [
      "دبس الرمان والبيكاربونات",
      "البيكاربونات والعكبر",
      "دبس الرمان",
      "التهاب اللوزتين",
      "اللوزتين",
      "حموضة المعدة",
      "ارتجاع المريء",
      "قرحة المعدة",
      "التوحد وتأخر النطق",
      "تأخر النطق",
      "الأورام"
    ],
    "aliases": [
      "خلطة دبس الرمان والبيكاربونات",
      "دبس الرمان والبيكاربونات",
      "الترياق الأعظم",
      "بيكربونات الصوديوم والعكبر",
      "دبس رمان بيكربونات"
    ]
  },
  {
    "id": "prod-formulation-bicarbonate-wash",
    "image": "/images/products/divine_dry_powder.png",
    "imageUrl": "/images/products/divine_dry_powder.png",
    "img": "/images/products/divine_dry_powder.png",
    "name": "محلول غسول البيكاربونات المعقم المطهر للتقرحات والغرغرينا 250مل",
    "arabicName": "محلول غسول البيكاربونات المعقم المطهر للتقرحات والغرغرينا 250مل",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "price": 1400,
    "priceDZD": 1400,
    "unit": "قارورة معقمة 250مل",
    "stock": 45,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "بارد مطهر يجفف العفونة ويقضي على الجراثيم",
    "salesCount": 120,
    "rating": 4.95,
    "description": "محلول مطهر معقم من بيكربونات الصوديوم والماء المقطر المعالج، مصمم خصيصاً لمسح وتنظيف قرح الفراش والغرغرينا والتسلخات النسيجية قبل رش بودرة سجيل أو تطبيق المراهم الشافية.",
    "badge": "غسول سجيل المعقم 🧼🧪",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "مسح وتنظيف التقيحات والصديد من قرح الفراش والغرغرينا",
      "تعديل حموضة الجلد المحترق وقتل الجراثيم العفنة",
      "تهيئة الجلد والأنسجة المنضغطة للامتصاص السريع لبودرة سجيل"
    ],
    "safetyNotes": "تُمكّن قطنة معقمة بالمحلول وتُمشح بها التقرحات مرتين يومياً قبل الدواء.",
    "weightVariants": [
      {
        "weight": "250مل محلول",
        "price": 1400
      }
    ],
    "symptoms": [
      "غسول البيكاربونات",
      "غسول قرح الفراش",
      "مطهر الغرغرينا",
      "البيكربونات المعقمة"
    ],
    "aliases": [
      "محلول البيكاربونات",
      "غسول البيكاربونات",
      "مطهر البيكربونات"
    ]
  },
  {
    "id": "prod-formulation-alum-bicarbonate-mouthwash",
    "image": "/images/products/jamia_lemon_propolis.png",
    "imageUrl": "/images/products/jamia_lemon_propolis.png",
    "img": "/images/products/jamia_lemon_propolis.png",
    "name": "مضمضة وغسول الشبة والبيكاربونات لتطهير القلاع وقروح الفم 200مل",
    "arabicName": "مضمضة وغسول الشبة والبيكاربونات لتطهير القلاع وقروح الفم 200مل",
    "category": "formulations",
    "categorySlug": "ointments-soaps",
    "categoryId": "formulations",
    "type": "formulations",
    "price": 1200,
    "priceDZD": 1200,
    "unit": "عبوة مطهرة 200مل",
    "stock": 50,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "قابض مطهر يجفف الرطوبات البلغمية اللثوية",
    "salesCount": 160,
    "rating": 4.92,
    "description": "محلول مظفّر ومطهر يجمع بين الشبة النقية المعالجة وبيكربونات الصوديوم. يعمل على تكليس الأنسجة المترهلة بالفم، وتطهير القلاع والتقرحات، وقطع نزيف اللثة والروائح الكريهة.",
    "badge": "قابض القلاع واللثة 🦷🌿",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "تكليس الأنسجة المترهلة وعلاج قروح الفم والقلاع",
      "قطع نزيف اللثة وتطهير ميكروبات الأسنان واللسان",
      "إزالة الروائح الكريهة وتعديل بيئة الفم"
    ],
    "safetyNotes": "يتضمضم به مرتان إلى 3 مرات يومياً لمدة دقيقة ثم يُبصق.",
    "weightVariants": [
      {
        "weight": "200مل",
        "price": 1200
      }
    ],
    "symptoms": [
      "قروح الفم",
      "مضمضة الشبة والبيكربونات",
      "نزيف اللثة",
      "القلاع"
    ],
    "aliases": [
      "مضمضة الشبة والبيكربونات",
      "غسول الشبة والبيكربونات",
      "مطهر اللثة"
    ]
  },
  {
    "id": "prod-rm-sodium-bicarbonate-pharma",
    "image": "/images/products/rm_stearic_acid.png",
    "imageUrl": "/images/products/rm_stearic_acid.png",
    "img": "/images/products/rm_stearic_acid.png",
    "name": "بودرة بيكربونات الصوديوم الدوائية النقية (درجة علاجيّة) 250غ",
    "arabicName": "بودرة بيكربونات الصوديوم الدوائية النقية (درجة علاجيّة) 250غ",
    "category": "raw_materials",
    "categorySlug": "raw-materials",
    "categoryId": "raw_materials",
    "type": "raw_materials",
    "price": 650,
    "priceDZD": 650,
    "unit": "250غ ناعم علاجية",
    "stock": 60,
    "stockStatus": "in_stock",
    "inStock": true,
    "temperament": "معتدل قاضي للحموضة ومعدل للأخلاط",
    "salesCount": 210,
    "rating": 4.97,
    "description": "بودرة بيكربونات الصوديوم النقية بدرجة علاجيّة فارماسوتيكال، خالية تماماً من الألمنيوم والإضافات. تستخدم لتعديل حموضة البدن، وتحضير الغسولات والمضمضات الشافية، وتركيبات الترياق.",
    "badge": "درجة علاجية نقية 🧪✨",
    "origin": "مختبر الشفاء الأخضر 🇩🇿",
    "benefits": [
      "تعديل حموضة البدن وجوف المعدة",
      "تحضير المحاليل المطهرة للجلد والفم والأنسجة",
      "مادة خام ترياقية خالية 100% من الألمنيوم"
    ],
    "safetyNotes": "تستخدم وفق المقادير الموصى بها في التركيبات والعلاجات السريرية.",
    "weightVariants": [
      {
        "weight": "250غ",
        "price": 650
      },
      {
        "weight": "1كغ",
        "price": 2100
      }
    ],
    "symptoms": [
      "بيكربونات الصوديوم",
      "بيكاربونات الصوديوم",
      "بيكربونات نقي",
      "صودا علاجية"
    ],
    "aliases": [
      "بيكربونات الصوديوم",
      "بيكاربونات الصوديوم",
      "بيكربونات علاجي",
      "بودرة البيكربونات"
    ]
  }
];

function makeSmartArray<T extends Record<string, any>>(arr: T[]): T[] {
  const proxyTarget = [...arr];
  return new Proxy(proxyTarget, {
    get(target, prop, receiver) {
      if (prop === "filter") {
        return function(predicate: (item: T, index: number, array: T[]) => boolean, thisArg?: any) {
          return target.filter((item, index, array) => {
            try {
              const res = predicate.call(thisArg, item, index, array);
              if (res) return true;
            } catch (e) {}
            return false;
          });
        };
      }
      const val = Reflect.get(target, prop, receiver);
      return typeof val === "function" ? val.bind(target) : val;
    }
  });
}

export const STORE_CATEGORIES: StoreCategory[] = makeSmartArray(RAW_STORE_CATEGORIES);
export const SHIFAA_CATEGORIES_V9 = STORE_CATEGORIES;

export const ALL_STORE_PRODUCTS: StoreProduct[] = makeSmartArray(RAW_ALL_STORE_PRODUCTS);
export const STORE_PRODUCTS = ALL_STORE_PRODUCTS;
export const SHIFAA_PRODUCTS_V9 = ALL_STORE_PRODUCTS;

export function getProductsByCategory(categoryId: string): StoreProduct[] {
  if (!categoryId || categoryId === "all") {
    return ALL_STORE_PRODUCTS;
  }
  return ALL_STORE_PRODUCTS.filter(p => isProductInCategory(p, categoryId));
}
