"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../services/api";
import toast from "react-hot-toast";

export default function ProductDetails() {
  const { id }: any = useParams();
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    api.get(`products/${id}`).then((res) => {
      setProduct(res.data.data);
    });
  }, [id]);

  async function addToCart() {
    try {
      await api.post("cart", { productId: id });
      toast.success("Added to cart");
    } catch {
      toast.error("Login first");
    }
  }

  if (!product) return <p className="p-10">Loading...</p>;

  return (
    <div className="container mx-auto p-10 flex gap-10">
      <img src={product.imageCover} className="w-1/3" />

      <div>
        <h2 className="text-3xl font-bold">{product.title}</h2>
        <p className="mt-4">{product.description}</p>
        <p className="text-green-600 text-xl mt-4">${product.price}</p>

        <button
          onClick={addToCart}
          className="bg-green-600 text-white px-6 py-2 mt-4 rounded"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}