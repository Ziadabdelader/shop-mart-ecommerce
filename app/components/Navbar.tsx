"use client";

import Link from "next/link";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { userToken, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  return (
    <nav className="bg-white shadow p-4 flex justify-between">
      <Link href="/" className="font-bold text-green-600 text-xl">
        ShopMart
      </Link>

      <div className="flex gap-4 items-center">
        <Link href="/products">Products</Link>
        <Link href="/brands">Brands</Link>
        <Link href="/categories">Categories</Link>
        <Link href="/wishlist">Wishlist</Link>
        <Link href="/cart">
          Cart ({cart?.numOfCartItems || 0})
        </Link>

        {userToken ? (
          <button onClick={logout} className="bg-red-500 text-white px-3 py-1 rounded">
            Logout
          </button>
        ) : (
          <Link href="/login" className="bg-green-600 text-white px-3 py-1 rounded">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}