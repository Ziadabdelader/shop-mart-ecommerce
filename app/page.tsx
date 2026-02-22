"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      
      <h1 className="text-5xl font-bold text-green-600 mb-6">
        Welcome to ShopMart
      </h1>

      <p className="text-gray-600 mb-8">
        Discover the best brands, categories and exclusive offers.
      </p>

      <div className="flex gap-6">
        <Link
          href="/products"
          className="bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          Shop Now
        </Link>

        <Link
          href="/register"
          className="border border-green-600 text-green-600 px-6 py-3 rounded-lg"
        >
          Create Account
        </Link>
      </div>

    </div>
  );
}