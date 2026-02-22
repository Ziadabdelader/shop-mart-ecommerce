"use client";

import { useEffect, useState } from "react";
import api from "../services/api";
import Link from "next/link";

export default function Categories() {
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    api.get("categories").then((res) => {
      setCategories(res.data.data);
    });
  }, []);

  return (
    <div className="container mx-auto p-8 grid grid-cols-4 gap-6">
      {categories.map((cat) => (
        <Link
          key={cat._id}
          href={`/category/${cat._id}`}
          className="border p-6 text-center shadow rounded hover:scale-105 transition"
        >
          <img src={cat.image} className="h-24 mx-auto" />
          <h3 className="mt-2 font-bold">{cat.name}</h3>
        </Link>
      ))}
    </div>
  );
}