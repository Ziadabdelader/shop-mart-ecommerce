"use client";

import { createContext, useEffect, useState } from "react";
import api from "../services/api";

export const WishlistContext = createContext<any>(null);

export default function WishlistProvider({ children }: any) {
  const [wishlist, setWishlist] = useState<any[]>([]);

  async function getWishlist() {
    try {
      const { data } = await api.get("wishlist");
      setWishlist(data.data);
    } catch {
      setWishlist([]);
    }
  }

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (token) {
      getWishlist();
    }
  }, []);

  return (
    <WishlistContext.Provider value={{ wishlist, getWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}