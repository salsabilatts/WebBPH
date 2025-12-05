"use client";

import { useEffect, useState } from "react";
import { use } from "react";
import { api } from "@/lib/axios";

export default function ServiceDetail({ params }: any) {
  const { id } = use(params) as any; // ⬅ FIX di sini

  const [service, setService] = useState<any>(null);

  useEffect(() => {
    api.get(`/services`).then((res) => {
      const list = res.data.data || [];
      const found = list.find((s: any) => s.id == id);
      setService(found);
    });
  }, [id]);

  if (!service) return <p className="p-10 text-center">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-4">{service.name}</h1>
      <p className="text-slate-600 mb-4">{service.description}</p>

      <p className="text-xl font-semibold text-blue-600 mb-6">
        Rp {service.price.toLocaleString()}
      </p>

     <button
      onClick={() => {
        localStorage.setItem("booking_service_id", service.id);
        window.location.href = "/booking/start";
      }}
      className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
    >
      Pesan Sekarang →
    </button>
    </div>
  );
}
