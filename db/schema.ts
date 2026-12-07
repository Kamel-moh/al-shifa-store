import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

// 🏷️ جدول التصنيفات
export const categories = sqliteTable("categories", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  image: text("image"),
  sortOrder: integer("sort_order").default(0),
});

// 🌿 جدول المنتجات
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
  
  // 🌟 حقول المنتجات الرقمية والزيوت والتركيبات
  productType: text("product_type").default("physical"),
  oilType: text("oil_type"),
  fileUrl: text("file_url"),
  bundledProductSlugs: text("bundled_product_slugs"),
});

// 📦 جدول الطلبات (يشمل كافة الخصائص لتجنب أي تعارض في TypeScript)
export const orders = sqliteTable("orders", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  wilayaCode: text("wilaya_code").notNull(),
  wilayaName: text("wilaya_name"),
  wilaya: text("wilaya"),
  commune: text("commune").notNull(),
  address: text("address"),
  deliveryMethod: text("delivery_method").notNull(),
  paymentMethod: text("payment_method").default("cod"),
  subtotal: text("subtotal"),
  shippingFee: text("shipping_fee"),
  shippingCost: text("shipping_cost"),
  total: text("total"), // 👈 تمت إضافة هذا العمود
  totalAmount: text("total_amount"),
  totalPrice: integer("total_price"),
  itemsSummary: text("items_summary"),
  customerName: text("customer_name"),
  status: text("status").default("pending"),
  notes: text("notes"),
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