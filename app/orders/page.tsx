"use client";

import { useEffect, useState } from "react";
import api from "../services/api";
import ProtectedRoute from "../components/ProtectedRoute";

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    api.get("orders").then((res) => {
      setOrders(res.data);
    });
  }, []);

  return (
    <ProtectedRoute>
      <div className="container mx-auto p-8">
        {orders.map((order: any) => (
          <div key={order._id} className="border p-4 mb-4">
            <h3>Total: ${order.totalOrderPrice}</h3>
            <p>Payment: {order.paymentMethodType}</p>
          </div>
        ))}
      </div>
    </ProtectedRoute>
  );
}