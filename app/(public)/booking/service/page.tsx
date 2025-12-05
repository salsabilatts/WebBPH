"use client";

import { useState, useEffect } from "react";
import { api } from "@/lib/axios";
import { useRouter } from "next/navigation";

export default function BookingServicePage() {
  const router = useRouter();

  const [services, setServices] = useState([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await api.get("/services");
      setServices(res.data.data);
    } catch {
      alert("Gagal memuat layanan.");
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (!selectedId) return alert("Pilih layanan dahulu");

    const booking = JSON.parse(localStorage.getItem("booking") || "{}");
    booking.serviceId = selectedId;

    localStorage.setItem("booking", JSON.stringify(booking));

    router.push("/booking/schedules");
  };

  if (loading) return <p className="text-center p-10">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h2 className="text-xl font-semibold mb-6">Pilih Layanan</h2>

      {services.map((service: any) => (
        <button
          key={service.id}
          className={`w-full text-left border p-4 rounded-lg mb-3 ${
            selectedId === service.id ? "border-blue-600 bg-blue-50" : "border-gray-300"
          }`}
          onClick={() => setSelectedId(service.id)}
        >
          <h3 className="font-semibold">{service.name}</h3>
          <p className="text-gray-600 text-sm">{service.description}</p>
          <p className="text-blue-600 font-semibold">Rp {service.price.toLocaleString()}</p>
        </button>
      ))}

      <div className="flex justify-end mt-6">
        <button
          disabled={!selectedId}
          onClick={handleNext}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg disabled:bg-gray-400"
        >
          Selanjutnya →
        </button>
      </div>
    </div>
  );
}
