"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-8 py-10 grid md:grid-cols-3 gap-8">
        
        <div>
          <h2 className="text-xl font-bold mb-4 text-green-500">
            ShopMart
          </h2>
          <p className="text-gray-400">
            Your one-stop online store for the best brands and products.
            Fast delivery. Secure payment. Trusted quality.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/brands">Brands</Link></li>
            <li><Link href="/categories">Categories</Link></li>
            <li><Link href="/cart">Cart</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Contact</h3>
          <p className="text-gray-400">Email: support@shopmart.com</p>
          <p className="text-gray-400">Phone: +20 100 000 0000</p>
        </div>

      </div>

      <div className="border-t border-gray-800 text-center py-4 text-gray-500 text-sm">
        © {new Date().getFullYear()} ShopMart. All rights reserved.
      </div>
    </footer>
  );
}