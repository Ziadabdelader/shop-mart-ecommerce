"use client";

import { createContext, useEffect, useState } from "react";
import api from "../services/api";

export const CartContext = createContext<any>(null);

export default function CartProvider({ children }: any) {
  const [cart, setCart] = useState<any>(null);

  async function getCart() {
    try {
      const { data } = await api.get("cart");
      setCart(data);
    } catch {
      setCart(null);
    }
  }

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (token) {
      getCart();
    }
  }, []);

  return (
    <CartContext.Provider value={{ cart, getCart }}>
      {children}
    </CartContext.Provider>
  );
}