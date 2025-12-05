"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BookingScheduleStep() {
  const router = useRouter();

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState(8);

  const handleNext = () => {
    if (!date || !time) {
      alert("Isi tanggal dan waktu dulu.");
      return;
    }

    const booking = JSON.parse(localStorage.getItem("booking") || "{}");

    booking.schedule = {
      date,
      time,
      duration: Number(duration),
    };

    booking.currentStep = "schedule";

    localStorage.setItem("booking", JSON.stringify(booking));

    router.push("/booking/partners");
  };

  return (
    <div className="max-w-3xl mx-auto px-4">
      <h2 className="text-xl font-semibold mb-6">Pilih Jadwal</h2>

      <label className="text-sm text-gray-600 block mb-2">Tanggal</label>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border p-2 rounded w-full mb-4"
      />

      <label className="text-sm text-gray-600 block mb-2">Jam Mulai</label>
      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        className="border p-2 rounded w-full mb-4"
      />

      <label className="text-sm text-gray-600 block mb-2">Durasi</label>
      <select
        value={duration}
        onChange={(e) => setDuration(Number(e.target.value))}
        className="border p-2 rounded w-full mb-6"
      >
        <option value={4}>4 Jam</option>
        <option value={8}>8 Jam</option>
        <option value={12}>12 Jam</option>
        <option value={24}>24 Jam</option>
      </select>

      <button
        onClick={handleNext}
        className="bg-blue-600 text-white w-full py-3 rounded-full hover:bg-blue-700"
      >
        Lanjut ke Pilih Perawat →
      </button>
    </div>
  );
}
