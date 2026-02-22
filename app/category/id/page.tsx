"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../services/api";
import ProductCard from "../../components/ProductCard";

export default function CategoryDetails() {
  const { id }: any = useParams();
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    api.get(`products?category=${id}`).then((res) => {
      setProducts(res.data.data);
    });
  }, [id]);

  return (
    <div className="container mx-auto p-8 grid grid-cols-4 gap-6">
      {products.map((p) => (
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  );
}