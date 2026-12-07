import "dotenv/config";
import { db } from "./index";
import { categories, products } from "./schema";

async function main() {
  console.log("جاري تحديث هيكل المتجر والتصنيفات الجديدة والمنتجات الرقمية...");

  // مسح البيانات القديمة لتجنب التكرار
  await db.delete(products);
  await db.delete(categories);

  // 1. التصنيفات الرئيسية المحدثة (مع تحديد المعرف id صراحة)
  await db.insert(categories).values([
    {
      id: 1,
      slug: "medicinal-herbs",
      name: "الأعشاب والنباتات الطبية والروقية",
      description: "أزهار، جذور، وأوراق مجففة طبيعية 100% للطب البديل والرقية الشرعية والاسترخاء",
      image: "/images/cat-herbs.jpg",
      sortOrder: 1,
    },
    {
      id: 2,
      slug: "oils-hydrosols",
      name: "الزيوت المعصورة والمنقوعة والهيدروسولات",
      description: "زيوت نباتية نادرة معصورة على البارد، خلاصات منقوعة، ومياه زهرية مقطرة",
      image: "/images/cat-oils.jpg",
      sortOrder: 2,
    },
    {
      id: 3,
      slug: "vinegars-ferments",
      name: "الخل العضوي والمخمرات الطبيعية",
      description: "خل التفاح العشبي والمخمرات الطبيعية المدعمة لصحة الجهاز الهضمي والمناعة",
      image: "/images/cat-vinegar.jpg",
      sortOrder: 3,
    },
    {
      id: 4,
      slug: "ointments-soaps-beauty",
      name: "المراهم العشبية والصابون الطبي والتجميل",
      description: "مستحضرات تجميل نقيّة، مراهم علاجية تقليدية، وصابون طبيعي خالٍ من المواد الكيميائية",
      image: "/images/cat-attar.jpg",
      sortOrder: 4,
    },
    {
      id: 5,
      slug: "digital-guides",
      name: "الأدلة والتركيبات الرقمية 📑",
      description: "كتالوجات عشبية، بروتوكولات علاجية، ودلائل وصفات جاهزة للتحميل الفوري",
      image: "/images/hero.jpg",
      sortOrder: 5,
    },
  ]);

  // 2. المنتجات النموذجية (مع تحديد المعرف id صراحة لكل منتج)
  await db.insert(products).values([
    // أ) أعشاب طبية وروقية
    {
      id: 1,
      slug: "babounj-chamomile",
      categorySlug: "medicinal-herbs",
      name: "بابونج مجفف فاخر (زهر كامل)",
      shortDescription: "أزهار بابونج طبيعية لتهدئة الأعصاب وتحسين النوم والقولون",
      description: "بابونج مجفف يدوياً غني بالزيوت الطيارة، يساعد على الاسترخاء وتهدئة الجهاز الهضمي.",
      image: "/images/product-chamomile.jpg",
      price: "650",
      compareAtPrice: "850",
      rating: "4.9",
      reviewsCount: 184,
      stock: 120,
      origin: "الجزائر",
      weight: "100 غ",
      benefits: JSON.stringify(["يهدئ الأعصاب والقولون", "يحسن جودة النوم", "مضاد لالتهابات الحلق"]),
      isFeatured: true,
      productType: "physical",
    },
    // ب) زيت معصور على البارد
    {
      id: 2,
      slug: "argan-oil",
      categorySlug: "oils-hydrosols",
      name: "زيت الأركان الأصلي",
      shortDescription: "زيت أركان نقي معصور على البارد للبشرة والشعر",
      description: "معصور ميكانيكياً على البارد بدون حرارة لضمان بقاء الفيتامينات والتحصين ضد الأكسدة.",
      image: "/images/product-argan.jpg",
      price: "1800",
      compareAtPrice: "2200",
      rating: "5.0",
      reviewsCount: 231,
      stock: 60,
      origin: "المغرب",
      weight: "100 مل",
      benefits: JSON.stringify(["ترطيب عميق للبشرة", "تغذية وتقوية بويصلات الشعر"]),
      isFeatured: true,
      productType: "physical",
      oilType: "cold_pressed",
    },
    // ج) زيت منقوع عشبي
    {
      id: 3,
      slug: "macerated-rosemary-oil",
      categorySlug: "oils-hydrosols",
      name: "زيت الإكليل (الروزماري) المنقوع",
      shortDescription: "خلاصة أوراق الروزماري المنقوعة في زيت زيتون بكر",
      description: "زيت عشبي منقوع بعناية لتحفيز إنبات الشعر وتنشيط الدورة الدموية لفروة الرأس.",
      image: "/images/product-argan.jpg",
      price: "1200",
      rating: "4.8",
      reviewsCount: 76,
      stock: 45,
      origin: "الجزائر",
      weight: "100 مل",
      benefits: JSON.stringify(["تحفيز نمو الشعر", "تنشيط الدورة الدموية"]),
      isFeatured: false,
      productType: "physical",
      oilType: "macerated",
    },
    // د) خل التفاح العضوي
    {
      id: 4,
      slug: "apple-cider-vinegar",
      categorySlug: "vinegars-ferments",
      name: "خل التفاح العضوي باللب الطبيعي",
      shortDescription: "خل تفاح غير مفلتر وغير مبستر مع أم الخل",
      description: "مستخرج من تفاح طبيعي 100% متخمر طبيعياً لتنشيط بكتيريا الأمعاء النافعة والمساعدة في الهضم.",
      image: "/images/product-vinegar-apple.jpg",
      price: "950",
      compareAtPrice: "1200",
      rating: "4.9",
      reviewsCount: 142,
      stock: 80,
      origin: "الجزائر",
      weight: "500 مل",
      benefits: JSON.stringify(["دعم بكتيريا الأمعاء النافعة", "تنظيم مستويات السكر", "تنشيط الهضم"]),
      isFeatured: true,
      productType: "physical",
    },
    // هـ) منتج رقمي (كتالوج/تركيبة)
    {
      id: 5,
      slug: "colon-protocol-guide",
      categorySlug: "digital-guides",
      name: "دليل تركيبة القولون العصبي والانتفاخ (PDF) 📖",
      shortDescription: "دليل رقمي يتضمن المقادير الدقيقة وطريقة تحضير الخلطة الخماسية العشبية مع جدول غذائي",
      description: "كتاب رقمي يشرَح بروتوكول التخلص من غازات القولون، النسب الشافية للأعشاب الخمس، ورابط مباشر لإضافة المكونات لسلتك.",
      image: "/images/product-saffron.jpg",
      price: "450",
      compareAtPrice: "1000",
      rating: "5.0",
      reviewsCount: 312,
      stock: 9999,
      origin: "منتج رقمي",
      benefits: JSON.stringify(["تحميل فورى بعد الشراء", "جدول مجرب ومضمون", "توفير وقت وحيرة البحث"]),
      isFeatured: true,
      productType: "digital",
      fileUrl: "/downloads/colon-protocol.pdf",
      bundledProductSlugs: JSON.stringify(["babounj-chamomile", "apple-cider-vinegar"]),
    },
  ]);

  console.log("تم تحديث قاعدة البيانات بالتصنيفات والأدلة الرقمية بنجاح! 🎉");
  process.exit(0);
}

main().catch((e) => {
  console.error("حدث خطأ أثناء التغذية:", e);
  process.exit(1);
});