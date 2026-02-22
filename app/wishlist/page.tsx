"use client";

import { useEffect, useState } from "react";
import api from "../services/api";
import ProtectedRoute from "../components/ProtectedRoute";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState<any[]>([]);

  useEffect(() => {
    api.get("wishlist").then((res) => {
      setWishlist(res.data.data);
    });
  }, []);

  async function removeItem(id: string) {
    await api.delete(`wishlist/${id}`);
    setWishlist(wishlist.filter((item) => item._id !== id));
  }

  return (
    <ProtectedRoute>
      <div className="container mx-auto p-8">
        {wishlist.map((item) => (
          <div key={item._id} className="flex justify-between border p-4 mb-4">
            <h3>{item.title}</h3>
            <button
              onClick={() => removeItem(item._id)}
              className="bg-red-500 text-white px-4"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </ProtectedRoute>
  );
}