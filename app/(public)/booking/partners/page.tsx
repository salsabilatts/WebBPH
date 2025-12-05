"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import { useRouter } from "next/navigation";

export default function BookingPartnerStep() {
  const router = useRouter();

  const [partners, setPartners] = useState<any[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const booking = JSON.parse(localStorage.getItem("booking") || "{}");

    if (!booking.patient || !booking.schedule) {
      alert("Booking step belum lengkap. Mulai ulang.");
      router.replace("/booking/start");
      return;
    }

    const { lat, lng } = booking.patient;
    const { date, time } = booking.schedule;

    api
      .get(`/partners/search`, {
        params: { lat, lng, date, time },
      })
      .then((res) => {
        setPartners(res.data.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        alert("Gagal memuat data perawat.");
      });
  }, [router]);

  const handleNext = () => {
    if (!selectedId) return alert("Pilih perawat terlebih dahulu.");

    const booking = JSON.parse(localStorage.getItem("booking") || "{}");
    booking.partnerId = selectedId;

    localStorage.setItem("booking", JSON.stringify(booking));
    router.push("/booking/confirm");
  };

  if (loading)
    return <p className="p-10 text-center">Mencari perawat terdekat...</p>;

  return (
    <div className="max-w-3xl mx-auto px-4">
      <h2 className="text-xl font-semibold mb-6">Pilih Perawat Terdekat</h2>

      {partners.length === 0 && (
        <p className="text-center text-red-500 mb-6">
          ❌ Tidak ada mitra tersedia untuk jadwal ini.
        </p>
      )}

      {partners.map((nurse) => (
        <button
          key={nurse.id}
          onClick={() => setSelectedId(nurse.id)}
          className={`w-full text-left border rounded-xl p-4 mb-3 transition ${
            selectedId === nurse.id
              ? "border-blue-600 bg-blue-50"
              : "border-gray-200 hover:border-blue-400"
          }`}
        >
          <div className="flex justify-between">
            <div>
              <p className="font-semibold">{nurse.user_data?.full_name}</p>
              <p className="text-sm text-gray-500">
                Pengalaman: {nurse.experience_years} tahun
              </p>
              <p className="text-yellow-600 text-sm font-medium">
                ⭐ {nurse.rating_avg} | {nurse.distance} km dari lokasi
              </p>
            </div>

            {/* radio */}
            <span
              className={`flex h-4 w-4 rounded-full border items-center justify-center ${
                selectedId === nurse.id
                  ? "border-blue-600 bg-blue-600"
                  : "border-gray-300"
              }`}
            >
              {selectedId === nurse.id && (
                <span className="h-2 w-2 bg-white rounded-full"></span>
              )}
            </span>
          </div>
        </button>
      ))}

        <button
            onClick={() => router.back()}
            className="text-sm text-gray-600 hover:text-gray-800"
        >
            ← Kembali
        </button>
      <button
        onClick={handleNext}
        disabled={!selectedId}
        className="w-full bg-blue-600 text-white py-3 rounded-lg mt-6 disabled:bg-gray-300"
      >
        Lanjut ke Konfirmasi →
      </button>
    </div>
  );
}
