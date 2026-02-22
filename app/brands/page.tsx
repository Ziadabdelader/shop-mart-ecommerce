"use client";

import { useEffect, useState } from "react";
import api from "../services/api";
import Link from "next/link";

export default function Brands() {
  const [brands, setBrands] = useState<any[]>([]);

  useEffect(() => {
    api.get("brands").then((res) => setBrands(res.data.data));
  }, []);

  return (
    <div className="container mx-auto p-8 grid grid-cols-4 gap-6">
      {brands.map((brand) => (
        <Link
          key={brand._id}
          href={`/brand/${brand._id}`}
          className="border p-6 text-center shadow rounded hover:scale-105 transition"
        >
          <img src={brand.image} className="h-24 mx-auto" />
          <h3 className="mt-2 font-bold">{brand.name}</h3>
        </Link>
      ))}
    </div>
  );
}