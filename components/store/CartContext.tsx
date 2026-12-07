"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

export interface CartItem {
  id: string;
  name: string;
  arabicName?: string;
  price: number;
  weight: string;
  quantity: number;
  image?: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: any) => void;
  removeFromCart: (id: string, weight: string) => void;
  updateQuantity: (id: string, weight: string, qty: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  totalCount: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: any) => {
    const itemWeight = product.weight || product.selectedWeight || product.unit || "100غ";
    const itemPrice = Number(product.price || product.priceDZD || 0);
    const itemId = String(product.id || product.name);

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (i) => i.id === itemId && i.weight === itemWeight
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += product.quantity || 1;
        return updated;
      }
      return [
        ...prev,
        {
          id: itemId,
          name: product.name,
          arabicName: product.arabicName || product.name,
          price: itemPrice,
          weight: itemWeight,
          quantity: product.quantity || 1,
          image: product.image,
        },
      ];
    });
  };

  const removeFromCart = (id: string, weight: string) => {
    setCartItems((prev) => prev.filter((i) => !(i.id === id && i.weight === weight)));
  };

  const updateQuantity = (id: string, weight: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(id, weight);
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => (i.id === id && i.weight === weight ? { ...i, quantity: qty } : i))
    );
  };

  const clearCart = () => setCartItems([]);

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        totalCount,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    return {
      cartItems: [],
      addToCart: () => {},
      removeFromCart: () => {},
      updateQuantity: () => {},
      clearCart: () => {},
      isCartOpen: false,
      setIsCartOpen: () => {},
      totalCount: 0,
      totalPrice: 0,
    };
  }
  return context;
}
