import { db } from "@/db";
import { categories, products } from "@/db/schema";
import { eq } from "drizzle-orm";

async function fixCategorySlug() {
  console.log("🛠️ جاري توحيد الـ slug مع واجهة المتجر الرئيسية...");

  // 1. نقل المنتجات الأربعة إلى الفئة الأصلية المسجلة بالواجهة
  await db
    .update(products)
    .set({ categorySlug: "ointments-soaps-beauty" })
    .where(eq(products.categorySlug, "ointments-soaps"));

  // 2. حذف الفئة المكررة الزائدة
  await db
    .delete(categories)
    .where(eq(categories.slug, "ointments-soaps"));

  console.log("✅ تم ربط جميع المنتجات بنجاح بـ 'ointments-soaps-beauty' وحذف الفئة المكررة!");
}

fixCategorySlug();