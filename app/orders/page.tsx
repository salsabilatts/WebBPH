"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import Link from "next/link";

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/orders")
      .then(res => setOrders(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-10 text-center">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-6">
      <h2 className="text-xl font-semibold mb-6">Riwayat Booking</h2>

      {orders.map(order => (
        <Link
          key={order.id}
          href={`/orders/${order.id}`}
          className="block border p-4 rounded-xl hover:bg-gray-50 transition mb-3"
        >
          <p className="font-semibold">{order.order_no}</p>
          <p className="text-sm text-gray-500">{order.service?.name}</p>
          <p className="text-sm">Status: {order.status}</p>
        </Link>
      ))}
    </div>
  );
}
