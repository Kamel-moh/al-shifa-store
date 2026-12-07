import { db } from "@/db";
import { categories, products } from "@/db/schema";
import { eq } from "drizzle-orm";

async function fixOintmentsAndSoaps() {
  console.log("🛠️ جاري فحص وإصلاح ربط قسم المراهم والصابون الطبي...");

  const TARGET_SLUG = "ointments-soaps";

  // 1. التأكد من وجود القسم في جدول الفئات categories
  const existingCategory = await db
    .select()
    .from(categories)
    .where(eq(categories.slug, TARGET_SLUG));

  if (existingCategory.length === 0) {
    console.log("➕ جاري إضافة قسم المراهم والصابون في جدول الفئات...");
    await db.insert(categories).values({
      slug: TARGET_SLUG,
      name: "المراهم العشبية والصابون الطبي والتجميلي",
      description: "مراهم علاجية وصابون طبيعي مصنوع يدوياً بزيوت وأعشاب طبية خالية من المواد الكيميائية",
      image: "/images/categories/ointments-soaps.jpg",
      sortOrder: 4,
    });
  } else {
    console.log("✅ القسم موجود بالفعل في جدول الفئات:", existingCategory[0]?.name || TARGET_SLUG);
  }

  // 2. تحديث أي منتجات قد تكون مرصودة بـ slugs قديمة إلى "ointments-soaps"
  const oldSlugs = ["cosmetics", "ointments", "soaps", "ointments-and-soaps"];

  for (const oldSlug of oldSlugs) {
    const affectedProducts = await db
      .select()
      .from(products)
      .where(eq(products.categorySlug, oldSlug));

    if (affectedProducts.length > 0) {
      console.log(`🔄 جاري تعديل ${affectedProducts.length} منتج من '${oldSlug}' إلى '${TARGET_SLUG}'...`);
      await db
        .update(products)
        .set({ categorySlug: TARGET_SLUG })
        .where(eq(products.categorySlug, oldSlug));
    }
  }

  // 3. إضافة وتأكيد المنتجات الأربعة لقسم المراهم والصابون
  const ointmentProducts = [
    {
      slug: "dhrow-herbal-ointment",
      categorySlug: TARGET_SLUG,
      name: "مرهم الذرو العلاجي بالأعشاب",
      shortDescription: "مرهم طبيعي لعلاج الآم المفاصل وحروق الجلد والتسلخات",
      description: "مرهم تقليدي مصنوع من زيت الذرو الحر وشمع العسل الطبيعي ومستخلص الأعشاب الجبلية للتئام الجروح وتهدئة الجلد.",
      image: "/images/products/dhrow-ointment.jpg",
      price: "1500",
      compareAtPrice: "1800",
      rating: "5.0",
      reviewsCount: 28,
      stock: 35,
      origin: "الجزائر",
      weight: "100 غرام",
      benefits: JSON.stringify([
        "ترميم وحروق الجلد والتسلخات بسرعة",
        "تهدئة الآم المفاصل والعضلات",
        "مكونات طبيعية 100% بدون مسببات حساسية",
      ]),
      isFeatured: true,
    },
    {
      slug: "black-seed-medical-soap",
      categorySlug: TARGET_SLUG,
      name: "صابون الحبة السوداء الطبي",
      shortDescription: "صابون معصور على البارد لتطهير البشرة وحب الشباب",
      description: "صابون طبيعي مصنع يدوياً بزيت الحبة السوداء النقي، ينظف البشرة بعمق، يزيل الدهون الزائدة ويقضي على البكتيريا.",
      image: "/images/products/black-seed-soap.jpg",
      price: "600",
      compareAtPrice: "800",
      rating: "4.9",
      reviewsCount: 19,
      stock: 60,
      origin: "الجزائر",
      weight: "120 غرام",
      benefits: JSON.stringify([
        "علاج وتنقية البشرة من حب الشباب",
        "تطهير مسام الوجه ومنع التراكمات الدهنية",
        "يناسب البشرة الدهنية والمختلطة",
      ]),
      isFeatured: true,
    },
    {
      slug: "olive-laurel-soap",
      categorySlug: TARGET_SLUG,
      name: "صابون زيت الزيتون والغار الطبيعي",
      shortDescription: "صابون تقليدي مطري ومغذٍ للبشرة الحساسة والشعر",
      description: "صابون حلب زيتي طبيعي 100% غني بزيت الزيتون وزيت الغار النقي، مرطب ممتاز للبشرة الجافة ولتقوية فروة الرأس.",
      image: "/images/products/laurel-soap.jpg",
      price: "700",
      compareAtPrice: "0",
      rating: "4.8",
      reviewsCount: 15,
      stock: 50,
      origin: "الجزائر",
      weight: "150 غرام",
      benefits: JSON.stringify([
        "ترطيب فائق للبشرة الجافة والحساسة",
        "تغذية فروة الرأس والتخفيف من القشرة",
        "خالٍ تماماً من المواد الكيميائية والمعطرات",
      ]),
      isFeatured: false,
    },
    {
      slug: "aker-fassi-brightening-soap",
      categorySlug: TARGET_SLUG,
      name: "صابون العكر الفاسي والودع للتفتيح",
      shortDescription: "صابون طبيعي لتفتيح البشرة وتوحيد لونها",
      description: "تركيبة فريدة تجمع بين العكر الفاسي الأصلي ومسحوق الودع الطبيعي وزيت اللوز لتوحيد لون البشرة وإعطائها نضارة وردية.",
      image: "/images/products/aker-fassi-soap.jpg",
      price: "850",
      compareAtPrice: "1000",
      rating: "5.0",
      reviewsCount: 32,
      stock: 40,
      origin: "الجزائر",
      weight: "130 غرام",
      benefits: JSON.stringify([
        "توحيد لون البشرة والتخلص من البقع",
        "إعطاء النضارة والإشراقة الوردي",
        "تنظيف وتنعيم ملمس الجلد",
      ]),
      isFeatured: true,
    },
  ];

  for (const prod of ointmentProducts) {
    const existing = await db
      .select()
      .from(products)
      .where(eq(products.slug, prod.slug));

    if (existing.length === 0) {
      await db.insert(products).values(prod);
      console.log(`  + تم إدخال المنتج: ${prod.name}`);
    } else {
      await db
        .update(products)
        .set(prod)
        .where(eq(products.slug, prod.slug));
      console.log(`  ✓ تم تحديث المنتج: ${prod.name}`);
    }
  }

  // 4. عرض التقرير النهائي
  const allCategoryRows = await db.select().from(categories);
  const matchingProducts = await db
    .select()
    .from(products)
    .where(eq(products.categorySlug, TARGET_SLUG));

  console.log("\n📋 جميع الفئات المسجلة في قاعدة البيانات حالياً:");
  allCategoryRows.forEach((c) => console.log(`  - [slug: '${c.slug}'] -> ${c.name}`));

  console.log(`\n📦 إجمالي المنتجات المربوطة بـ '${TARGET_SLUG}': ${matchingProducts.length} منتجات.`);
  console.log("🎉 اكتملت عملية الإصلاح والربط بنجاح!");
}

fixOintmentsAndSoaps()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("❌ حدث خطأ:", err);
    process.exit(1);
  });