"use client";

import api from "../services/api";
import ProtectedRoute from "../components/ProtectedRoute";

export default function Checkout() {
  async function payOnline() {
    const cart = await api.get("cart");
    const cartId = cart.data.cartId;

    const { data } = await api.post(
      `orders/checkout-session/${cartId}`,
      {
        shippingAddress: {
          details: "Test Address",
          phone: "01000000000",
          city: "Cairo",
        },
      }
    );

    window.location.href = data.session.url;
  }

  return (
    <ProtectedRoute>
      <div className="container mx-auto p-8">
        <button
          onClick={payOnline}
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          Pay Online
        </button>
      </div>
    </ProtectedRoute>
  );
}