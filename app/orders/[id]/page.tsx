"use client";

import { use } from "react";
import { useEffect, useState } from "react";
import { api } from "@/lib/axios";

export default function OrderDetail({ params }: any) {
  const { id } = use(params) as any;
  const [order, setOrder] = useState<any>(null);


  useEffect(() => {
    api.get(`/orders/${id}`).then(res => setOrder(res.data.data));
  }, [id]);

  if (!order) return <p className="p-10 text-center">Loading...</p>;

  // Compute scheduleDate after we know `order` is available to keep types narrow
  const scheduleDate = order.schedule_start ? new Date(order.schedule_start) : null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-6 space-y-6">
      <div className="text-lg font-semibold">Invoice: {order.order_no}</div>

      {/* ───── Informasi Layanan ───── */}
      <Box title="Informasi Layanan">
        <Row label="Jenis Layanan" value={order.service?.name} />
        <Row label="Harga" value={`Rp ${order.total_amount.toLocaleString()}`} />
      </Box>

      {/* ───── Jadwal ───── */}
      <Box title="Jadwal Layanan">
        <Row label="Tanggal" value={order.schedule_start ? order.schedule_start.split("T")[0] : "-"} />
        <Row label="Jam" value={scheduleDate ? scheduleDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "-"} />
    </Box>

      {/* ───── Pasien ───── */}
      <Box title="Informasi Pasien">
        <Row label="Nama" value={order.patient?.name} />
        <Row label="Riwayat Medis" value={order.patient?.medical_history || "-"} />
      </Box>

      {/* ───── Lokasi ───── */}
      <Box title="Alamat Layanan">
        <Row label="Alamat" value={order.patient?.address_detail} />
      </Box>

      {/* ───── Perawat ───── */}
      <Box title="Perawat Yang Ditugaskan">
        <Row label="Nama" value={order.partner_info?.user_data?.full_name || "-"} />
      </Box>
    </div>
  );
}

function Box({ title, children }: any) {
  return (
    <div className="border rounded-xl p-4 space-y-2">
      <p className="font-semibold text-lg mb-2">{title}</p>
      {children}
    </div>
  );
}

function Row({ label, value }: any) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
