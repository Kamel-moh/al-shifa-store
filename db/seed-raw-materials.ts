import { db } from "@/db";
import { categories, products } from "@/db/schema";
import { eq } from "drizzle-orm";

async function seedRawMaterials() {
  console.log("🌱 جاري إضافة القسم السادس والمنتجات إلى قاعدة البيانات...");

  try {
    // 1. التحقق مما إذا كان القسم موجوداً مسبقاً عبر slug
    const existingCategory = await db
      .select()
      .from(categories)
      .where(eq(categories.slug, "raw-materials"));

    if (existingCategory.length === 0) {
      // إضافة القسم السادس بدون حقل id ليتولد تلقائياً كـ Integer
      await db.insert(categories).values({
        slug: "raw-materials",
        name: "مواد ومستلزمات صناعة الصابون والتجميل",
        description:
          "مواد خام ناعمة وعالية النقاء مخصصة لصناعة الصابون الطبيعي، الكريمات، والمراهم العلاجية",
        image: "/images/categories/raw-materials.jpg",
        sortOrder: 6,
      });
      console.log("✅ تم إضافة القسم السادس بنجاح!");
    } else {
      console.log("ℹ️ القسم السادس موجود بالفعل في قاعدة البيانات.");
    }

    // 2. قائمة منتجات القسم السادس
    const rawProducts = [
      {
        slug: "vitamin-e-tocopherol",
        categorySlug: "raw-materials",
        name: "فيتامين E (توكوفيرول نقي 98%)",
        shortDescription: "مضاد أكسدة قوي لحماية الزيوت وتغذية البشرة",
        description:
          "مضاد أكسدة قوي يُطيل عمر الزيوت والكريمات ويحميها من التزنخ، كما يُغذي البشرة ويُجدد خلاياها.",
        image: "/images/products/vitamin-e.jpg",
        price: 1800,
        compareAtPrice: 2100,
        rating: "5.0",
        reviewsCount: 14,
        stock: 50,
        origin: "المانيا",
        weight: "100 مل",
        benefits: JSON.stringify([
          "حماية الزيوت الطبيعية من التأكسد",
          "تحفيز إنتاج الكولاجين",
          "ترطيب عميق وتقليل آثار الندوب",
        ]),
        isFeatured: true,
      },
      {
        slug: "zinc-oxide-non-nano",
        categorySlug: "raw-materials",
        name: "أكسيد الزنك النقي (غير نانوي)",
        shortDescription: "مسحوق معدني آمن لمراهم الحفاضات وواقيات الشمس",
        description:
          "مسحوق معدني آمن كلياً ومضاد للبكتيريا، يدخل في صناعة مراهم طفح الحفاضات، كريمات حب الشباب، وواقيات الشمس الطبيعية.",
        image: "/images/products/zinc-oxide.jpg",
        price: 1200,
        compareAtPrice: 1400,
        rating: "4.9",
        reviewsCount: 9,
        stock: 40,
        origin: "فرنسا",
        weight: "250 غرام",
        benefits: JSON.stringify([
          "تهدئة الفطريات والتهابات الجلد",
          "حماية واسعة الطيف من أشعة الشمس",
          "تحسين قوام المراهم",
        ]),
        isFeatured: true,
      },
      {
        slug: "paraffin-oil-medical",
        categorySlug: "raw-materials",
        name: "زيت البرافين النقي (درجة طبية / تجميلية)",
        shortDescription: "زيت نقي خفيف كقاعدة للمراهم ومساج البشرة",
        description:
          "زيت عالي النقاء يعمل كقاعدة خفيفة عازلة للرطوبة، ممتاز لمراهم المساج، كريمات الترطيب الفائق، وزيوت الأطفال.",
        image: "/images/products/paraffin-oil.jpg",
        price: 950,
        compareAtPrice: null,
        rating: "4.8",
        reviewsCount: 12,
        stock: 60,
        origin: "الجزائر",
        weight: "1 لتر",
        benefits: JSON.stringify([
          "قفل الرطوبة داخل البشرة دون تهيج",
          "ملمس ناعم وسلس في الانزلاق",
          "مستقر لا يتغير برائحة",
        ]),
        isFeatured: false,
      },
      {
        slug: "isopropyl-myristate-ipm",
        categorySlug: "raw-materials",
        name: "إيزوبروبيل ميريستات (IPM)",
        shortDescription: "مسرع امتصاص ويلغي الملمس الدهني اللزج",
        description:
          "مطري ومسرع امتصاص سحري يقلل الملمس الدهني اللزج للكريمات والمراهم والزيوت الثقيلة، ويمنح البشرة ملمساً حريرياً.",
        image: "/images/products/ipm.jpg",
        price: 2200,
        compareAtPrice: 2500,
        rating: "5.0",
        reviewsCount: 18,
        stock: 30,
        origin: "إيطاليا",
        weight: "250 مل",
        benefits: JSON.stringify([
          "تسهيل اختراق المواد الفعالة للبشرة",
          "إلغاء الإحساس الدهني اللزج",
          "إعطاء انسيابية فائقة",
        ]),
        isFeatured: true,
      },
      {
        slug: "stearic-acid-vegetable",
        categorySlug: "raw-materials",
        name: "حمض الشمع (ستيريك أسيد نباتي)",
        shortDescription: "لزيادة صلابة الصابون وتغليظ قوام الكريمات",
        description:
          "عنصر أساسي لمصنعي الصابون والكريمات؛ يعطي صلابة ورغوة غنية للصابون الصلب، ويُعطي قواماً غنياً وثباتاً للكريمات.",
        image: "/images/products/stearic-acid.jpg",
        price: 850,
        compareAtPrice: null,
        rating: "4.9",
        reviewsCount: 22,
        stock: 80,
        origin: "ماليزيا",
        weight: "500 غرام",
        benefits: JSON.stringify([
          "تغليظ قوام المستحلبات والكريمات",
          "زيادة صلابة وثبات قالب الصابون",
          "تحسين استقرار الرغوة",
        ]),
        isFeatured: false,
      },
      {
        slug: "pure-beeswax-pellets",
        categorySlug: "raw-materials",
        name: "شمع العسل الطبيعي النقي (حبيبات)",
        shortDescription: "شمع نقي مصفى لصناعة البلسم والمراهم الطبيعية",
        description:
          "شمع عسل نقي مصفى جاهز للاستخدام في صناعة بلسم الشفاه، المراهم الطبيعية، كريمات اليدين الشمعية، وشموع العناية.",
        image: "/images/products/beeswax.jpg",
        price: 1500,
        compareAtPrice: 1700,
        rating: "5.0",
        reviewsCount: 31,
        stock: 45,
        origin: "الجزائر",
        weight: "250 غرام",
        benefits: JSON.stringify([
          "تكوين طبقة حماية طبيعية عازلة",
          "تصليب المراهم والكريمات بشكل طبيعي",
          "رائحة عسل طبيعية",
        ]),
        isFeatured: true,
      },
    ];

    for (const prod of rawProducts) {
      const existingProduct = await db
        .select()
        .from(products)
        .where(eq(products.slug, prod.slug));

      if (existingProduct.length === 0) {
       await db.insert(products).values({
  ...prod,
  price: String(prod.price),
  compareAtPrice: prod.compareAtPrice ? String(prod.compareAtPrice) : null,
});
        console.log(`  + تم إضافة المنتج: ${prod.name}`);
      }
    }

    console.log("🎉 اكتمل إدخال جميع المنتجات بنجاح!");
  } catch (err) {
    console.error("❌ حدث خطأ أثناء إضافة البيانات:", err);
  }
}

seedRawMaterials();