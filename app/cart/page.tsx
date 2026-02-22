"use client";

import { useEffect, useState } from "react";
import api from "../services/api";
import ProtectedRoute from "../components/ProtectedRoute";

export default function Cart() {
  const [cart, setCart] = useState<any>(null);

  useEffect(() => {
    getCart();
  }, []);

  async function getCart() {
    const { data } = await api.get("cart");
    setCart(data);
  }

  async function removeItem(id: string) {
    await api.delete(`cart/${id}`);
    getCart();
  }

  if (!cart) return null;

  return (
    <ProtectedRoute>
      <div className="container mx-auto p-8">
        {cart.data.products.map((item: any) => (
          <div key={item._id} className="flex justify-between border p-4 mb-4">
            <h3>{item.product.title}</h3>
            <button
              onClick={() => removeItem(item.product._id)}
              className="bg-red-500 text-white px-4"
            >
              Remove
            </button>
          </div>
        ))}

        <h2 className="text-xl mt-6">
          Total: ${cart.data.totalCartPrice}
        </h2>
      </div>
    </ProtectedRoute>
  );
}