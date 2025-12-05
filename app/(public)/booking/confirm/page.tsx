"use client";

import { useState, useEffect } from "react";
import { api } from "@/lib/axios";
import { useRouter } from "next/navigation";

export default function BookingConfirmStep() {
  const router = useRouter();

  const [booking, setBooking] = useState<any>(null);
  const [service, setService] = useState<any>(null);
  const [nurse, setNurse] = useState<any>(null);

  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  /** -----------------------------------------------------
   * Load Snap Script Once (wajib biar window.snap undefined)
   * ----------------------------------------------------- */
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://app.sandbox.midtrans.com/snap/snap.js";
    script.setAttribute("data-client-key", "SB-Mid-client-*********"); // ⚠️ Ganti client key kamu
    document.body.appendChild(script);
  }, []);

  /** -----------------------------------------------------
   * Load booking + related data
   * ----------------------------------------------------- */
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("booking") || "{}");

    if (!saved?.patient || !saved?.serviceId || !saved?.schedule || !saved?.partnerId) {
      alert("Booking belum lengkap. Mulai ulang.");
      router.replace("/booking/start");
      return;
    }

    setBooking(saved);

    loadService(saved.serviceId);
    loadPartner(saved.partnerId, saved.patient.lat, saved.patient.lng, saved.schedule);
  }, []);

  const loadService = async (id: number) => {
    try {
      const res = await api.get("/services");
      const found = res.data.data.find((s: any) => s.id === id);
      setService(found || null);
    } finally {
      setLoading(false);
    }
  };

  const loadPartner = async (partnerId: number, lat: any, lng: any, schedule: any) => {
    try {
      const res = await api.get("/partners/search", {
        params: { lat, lng, date: schedule.date, time: schedule.time },
      });

      const match = res.data.data.find((p: any) => p.id === partnerId);
      setNurse(match || null);
    } catch (err) {
      console.error("⚠ Failed loading partner", err);
    }
  };

  /** -----------------------------------------------------
   * Create order + open Snap popup
   * ----------------------------------------------------- */
  const handlePay = async () => {
  setProcessing(true);

  try {
    const payload = {
      patient_id: booking.patientId,
      service_id: booking.serviceId,
      partner_id: booking.partnerId,
      schedule_start: `${booking.schedule.date}T${booking.schedule.time}:00+07:00`,
      duration_hours: booking.schedule.duration,
    };

    const res = await api.post("/orders", payload);

    const { snap_token, order_id, order_no } = res.data.data;

    localStorage.setItem("last_order", JSON.stringify({ order_no, order_id }));

    window.snap.pay(snap_token, {
      onSuccess: function () {
        router.replace(`/orders/${order_id}`);
      },
      onPending: function () {
        router.replace(`/orders/${order_id}`);
      },
      onError: function () {
        alert("Pembayaran gagal!");
      },
      onClose: function () {
        alert("Anda menutup pembayaran sebelum selesai.");
      },
    });

  } catch (err) {
    console.error(err);
    alert("Gagal memproses pembayaran.");
  } finally {
    setProcessing(false);
  }
};


  if (loading || !booking) return <p className="p-10 text-center">Loading...</p>;

  const total = service ? service.price * booking.schedule.duration : 0;

  return (
    <div className="max-w-3xl mx-auto px-6 pb-10">
      <h2 className="text-xl font-semibold mb-6">Konfirmasi Pemesanan</h2>

      <div className="bg-white p-5 rounded-xl shadow space-y-4">
        <Row label="Patient" value={booking.patient.name} />
        <Row label="Service" value={service?.name || "-"} />
        <Row label="Schedule" value={`${booking.schedule.date} ${booking.schedule.time}`} />
        <Row label="Duration" value={`${booking.schedule.duration} Jam`} />
        <Row label="Nurse" value={nurse?.user_data?.full_name || "-"} />
        <Row label="Total" value={`Rp ${total.toLocaleString()}`} highlight />
      </div>

      {error && <p className="text-red-500 text-sm mt-3">{error}</p>}

      <button
        onClick={handlePay}
        disabled={processing}
        className="mt-6 bg-blue-600 text-white w-full py-3 rounded-xl font-semibold hover:bg-blue-700"
      >
        {processing ? "Memproses..." : "Bayar Sekarang →"}
      </button>
    </div>
  );
}

function Row({ label, value, highlight }: any) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-gray-500">{label}</span>
      <span className={highlight ? "font-semibold text-blue-600" : "font-medium"}>
        {value}
      </span>
    </div>
  );
}
