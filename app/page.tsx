import StoreApp from "@/components/store/StoreApp";
import { CartProvider } from "@/components/store/CartContext";
import {
  STORE_CATEGORIES,
  ALL_STORE_PRODUCTS,
  SHIFAA_CATEGORIES_V9,
  SHIFAA_PRODUCTS_V9,
  STORE_PRODUCTS,
} from "@/data/store-categories-data";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <CartProvider>
      <StoreApp />
    </CartProvider>
  );
}