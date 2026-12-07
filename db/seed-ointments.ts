import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";

async function seedOintmentsAndSoaps() {
  console.log("🌱 جاري إضافة منتجات المراهم العشبية والصابون الطبي...");

  // يمكنك تغيير categorySlug إلى الـ slug المستعمل في قاعدة بياناتك لهذا القسم (مثل: ointments-soaps أو cosmetics)
  const categorySlug = "ointments-soaps"; 

  const ointmentProducts = [
    {
      slug: "dhrow-herbal-ointment",
      categorySlug: categorySlug,
      name: "مرهم الذرو العلاجي بالأعشاب",
      shortDescription: "مرهم طبيعي لعلاج الآم المفاصل وحروق الجلد والتسلخات",
      description: "مرهم تقليدي مصنوع من زيت الذرو الحر وشمع العسل الطبيعي ومستخلص الأعشاب الجبلية للتئام الجروح وتهدئة الجلد.",
      image: "/images/products/dhrow-ointment.jpg",
      price: 1500,
      compareAtPrice: 1800,
      rating: "5.0",
      reviewsCount: 28,
      stock: 35,
      origin: "الجزائر",
      weight: "100 غرام",
      benefits: JSON.stringify([
        "ترميم وحروق الجلد والتسلخات بسرعة",
        "تهدئة الآم المفاصل والعضلات",
        "مكونات طبيعية 100% بدون مسببات حساسية"
      ]),
      isFeatured: true,
    },
    {
      slug: "black-seed-medical-soap",
      categorySlug: categorySlug,
      name: "صابون الحبة السوداء الطبي",
      shortDescription: "صابون معصور على البارد لتطهير البشرة وحب الشباب",
      description: "صابون طبيعي مصنع يدوياً بزيت الحبة السوداء النقي، ينظف البشرة بعمق، يزيل الدهون الزائدة ويقضي على البكتيريا.",
      image: "/images/products/black-seed-soap.jpg",
      price: 600,
      compareAtPrice: 800,
      rating: "4.9",
      reviewsCount: 19,
      stock: 60,
      origin: "الجزائر",
      weight: "120 غرام",
      benefits: JSON.stringify([
        "علاج وتنقية البشرة من حب الشباب",
        "تطهير مسام الوجه ومنع التراكمات الدهنية",
        "يناسب البشرة الدهنية والمختلطة"
      ]),
      isFeatured: true,
    },
    {
      slug: "olive-laurel-soap",
      categorySlug: categorySlug,
      name: "صابون زيت الزيتون والغار الطبيعي",
      shortDescription: "صابون تقليدي مطري ومغذٍ للبشرة الحساسة والشعر",
      description: "صابون حلب زيتي طبيعي 100% غني بزيت الزيتون وزيت الغار النقي، مرطب ممتاز للبشرة الجافة ولتقوية فروة الرأس.",
      image: "/images/products/laurel-soap.jpg",
      price: 700,
      compareAtPrice: null,
      rating: "4.8",
      reviewsCount: 15,
      stock: 50,
      origin: "الجزائر",
      weight: "150 غرام",
      benefits: JSON.stringify([
        "ترطيب فائق للبشرة الجافة والحساسة",
        "تغذية فروة الرأس والتخفيف من القشرة",
        "خالٍ تماماً من المواد الكيميائية والمعطرات"
      ]),
      isFeatured: false,
    },
    {
      slug: "aker-fassi-brightening-soap",
      categorySlug: categorySlug,
      name: "صابون العكر الفاسي والودع للتفتيح",
      shortDescription: "صابون طبيعي لتفتيح البشرة وتوحيد لونها",
      description: "تركيبة فريدة تجمع بين العكر الفاسي الأصلي ومسحوق الودع الطبيعي وزيت اللوز لتوحيد لون البشرة وإعطائها نضارة وردية.",
      image: "/images/products/aker-fassi-soap.jpg",
      price: 850,
      compareAtPrice: 1000,
      rating: "5.0",
      reviewsCount: 32,
      stock: 40,
      origin: "الجزائر",
      weight: "130 غرام",
      benefits: JSON.stringify([
        "توحيد لون البشرة والتخلص من البقع",
        "إعطاء النضارة والإشراقة الوردي",
        "تنظيف وتنعيم ملمس الجلد"
      ]),
      isFeatured: true,
    }
  ];

  try {
    for (const prod of ointmentProducts) {
      const existing = await db
        .select()
        .from(products)
        .where(eq(products.slug, prod.slug));

      if (existing.length === 0) {
       await db.insert(products).values({
  ...prod,
  price: String(prod.price),
  compareAtPrice: prod.compareAtPrice ? String(prod.compareAtPrice) : null,
});
        console.log(`  + تم إضافة المنتج: ${prod.name}`);
      }
    }
    console.log("🎉 تم إضافة منتجات قسم المراهم والصابون الطبي بنجاح!");
  } catch (err) {
    console.error("❌ حدث خطأ أثناء إضافة البيانات:", err);
  }
}

seedOintmentsAndSoaps();