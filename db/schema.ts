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

// 📦 جدول الطلبات
export const orders = sqliteTable("orders", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  wilayaCode: text("wilaya_code").notNull(),
  wilayaName: text("wilaya_name"), // 👈 تمت إضافة هذا السطر لمنع خطأ Vercel
  commune: text("commune").notNull(),
  deliveryMethod: text("delivery_method").notNull(),
  totalAmount: text("total_amount"),
  status: text("status").default("pending"),
  createdAt: text("created_at"),
});

// 🛒 جدول عناصر الطلب
export const orderItems = sqliteTable("order_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  orderId: integer("order_id").references(() => orders.id),
  productId: integer("product_id").references(() => products.id),
  productName: text("product_name").notNull(),
  unitPrice: text("unit_price").notNull(),
  quantity: integer("quantity").notNull(),
  lineTotal: text("line_total").notNull(),
});