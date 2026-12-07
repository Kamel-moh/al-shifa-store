export type Category = {
  id: number;
  slug: string;
  name: string;
  description: string | null;
  image: string | null;
  sortOrder: number;
};

export type Product = {
  id: number;
  slug: string;
  categorySlug: string;
  name: string;
  shortDescription: string | null;
  description: string | null;
  image: string;
  price: string;
  compareAtPrice: string | null;
  rating: string;
  reviewsCount: number;
  stock: number;
  origin: string | null;
  weight: string | null;
  benefits: string[];
  isFeatured: boolean;

  // 🌟 التحديثات الجديدة لدعم الزيوت والمنتجات الرقمية:
  productType?: "physical" | "digital" | string | null; // نوع المنتج: فيزيائي أو رقمي
  oilType?: "cold_pressed" | "macerated" | string | null; // نوع الزيت: معصور على البارد أو منقوع عشبي
  fileUrl?: string | null; // رابط تحميل ملف PDF للمنتج الرقمي
  bundledProductSlugs?: string[] | string | null; // قائمة مكونات الوصفة الفيزيائية
};

export type CartLine = {
  product: Product;
  quantity: number;
};

export type DeliveryMethod = "home" | "desk";
export type PaymentMethod = "cod" | "cib";

export type OrderPayload = {
  fullName: string;
  phone: string;
  wilayaCode: string;
  commune: string;
  address?: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  notes?: string;
  items: { productId: number; quantity: number }[];
};

export type OrderResponse = {
  id: number;
  subtotal: number;
  shippingCost: number;
  total: number;
};
