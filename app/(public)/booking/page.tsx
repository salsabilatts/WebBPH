"use client";

import { use, useEffect, useState } from "react";
import { api } from "@/lib/axios";

export default function BookingPage({ params }: { params: { id: string } }) {
  const serviceId = params.id;

  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    patient_id: "",
    schedule_start: "",
    duration_hours: 8,
  });

  // Load script Midtrans
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://app.sandbox.midtrans.com/snap/snap.js";
    script.setAttribute("data-client-key", "YOUR_CLIENT_KEY");
    document.body.appendChild(script);
  }, []);

  // GET patients
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    api
      .get("/patients", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setPatients(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  const createOrder = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await api.post(
        "/orders",
        {
          ...form,
          patient_id: Number(form.patient_id),
          service_id: Number(serviceId),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const { snap_token, redirect_url } = res.data.data;

      // SNAP POPUP (Better UX)
      if (window.snap) {
        window.snap.pay(snap_token, {
          onSuccess: () => (window.location.href = "/orders/success"),
        });
      } else {
        // fallback redirect
        window.location.href = redirect_url;
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Booking gagal.");
    }
  };

  if (loading) return <p className="text-center p-10">Loading...</p>;

  return (
    <div className="max-w-lg mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">Booking Layanan</h1>

      {/* Patient dropdown */}
      <div className="mb-4">
        <label className="text-sm font-medium">Nama Pasien</label>
        <select
          className="w-full border p-2 rounded-lg"
          value={form.patient_id}
          onChange={(e) => setForm({ ...form, patient_id: e.target.value })}
        >
          <option value="">-- pilih pasien --</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      {/* Schedule */}
      <div className="mb-4">
        <label className="text-sm font-medium">Jadwal</label>
        <input
          type="datetime-local"
          className="w-full border p-2 rounded-lg"
          value={form.schedule_start}
          onChange={(e) =>
            setForm({ ...form, schedule_start: e.target.value })
          }
        />
      </div>

      {/* Duration */}
      <div className="mb-6">
        <label className="text-sm font-medium">Durasi</label>
        <select
          className="w-full border p-2 rounded-lg"
          value={form.duration_hours}
          onChange={(e) =>
            setForm({ ...form, duration_hours: Number(e.target.value) })
          }
        >
          <option value="1">1 Jam</option>
          <option value="2">2 Jam</option>
          <option value="4">4 Jam</option>
          <option value="8">8 Jam</option>
          <option value="12">12 Jam</option>
          <option value="24">24 Jam</option>
        </select>
      </div>

      <button
        onClick={createOrder}
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
      >
        Bayar & Booking
      </button>
    </div>
  );
}
