"use client";

import Link from "next/link";
import api from "../services/api";
import toast from "react-hot-toast";

export default function ProductCard({ product }: any) {
  async function addToCart() {
    try {
      await api.post("cart", { productId: product._id });
      toast.success("Added to cart");
    } catch {
      toast.error("Login first");
    }
  }

  return (
    <div className="border rounded-xl shadow p-4 hover:scale-105 transition">
      <img src={product.imageCover} className="h-48 w-full object-cover" />
      <h3 className="font-bold mt-2">{product.title}</h3>
      <p className="text-green-600">${product.price}</p>

      <Link href={`/product/${product._id}`} className="text-blue-500 block mt-2">
        View Details
      </Link>

      <button
        onClick={addToCart}
        className="bg-green-600 text-white w-full mt-3 py-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}