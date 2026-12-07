import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const categories = sqliteTable("categories", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  image: text("image"),
  sortOrder: integer("sort_order").default(0),
});

export const products = sqliteTable("products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  categorySlug: text("category_slug").notNull(),
  name: text("name").notNull(),
  shortDescription: text("short_description"),
  description: text("description"),
  image: text("image"),
  price: text("price").notNull(),
  compareAtPrice: text("compare_at_price"),
  rating: text("rating").default("5.0"),
  reviewsCount: integer("reviews_count").default(0),
  stock: integer("stock").default(100),
  origin: text("origin").default("الجزائر"),
  weight: text("weight"),
  benefits: text("benefits"), // JSON array
  isFeatured: integer("is_featured", { mode: "boolean" }).default(false),
  
  // 🌟 الحقول الجديدة للتطوير
  productType: text("product_type").default("physical"), // 'physical' أو 'digital'
  oilType: text("oil_type"), // 'cold_pressed' (معصور) أو 'macerated' (منقوع) أو null
  fileUrl: text("file_url"), // رابط تحميل الـ PDF للمنتجات الرقمية
  bundledProductSlugs: text("bundled_product_slugs"), // قائمة slugs المكونات الفيزيائية المطلوبة للتركيبة (JSON)
});