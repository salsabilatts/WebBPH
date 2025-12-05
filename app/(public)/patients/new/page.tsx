"use client";

import { useState } from "react";
import { api } from "@/lib/axios";
import { useRouter } from "next/navigation";

export default function AddPatientPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    dob: "",
    gender: "L",
    weight: "",
    medical_history: "",
    address_detail: "",
  });

  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [detecting, setDetecting] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /** ------------------------------------
   * 📍 Detect user current GPS location
   * ------------------------------------*/
  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert("Browser tidak mendukung GPS.");
      return;
    }

    setDetecting(true);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(pos.coords.latitude);
        setLng(pos.coords.longitude);
        setDetecting(false);
      },
      (err) => {
        alert("Tidak bisa mendeteksi lokasi. Pastikan GPS aktif & izin lokasi diizinkan.");
        console.error(err);
        setDetecting(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  /** ------------------------------------
   * 🧠 Submit → Send to backend
   * ------------------------------------*/
  const handleSubmit = async () => {
    if (!form.name.trim()) {
      alert("Nama wajib diisi.");
      return;
    }
    if (!form.address_detail.trim()) {
      alert("Alamat wajib diisi.");
      return;
    }

    setSaving(true);

    try {
      await api.post("/patients", {
        ...form,
        weight: Number(form.weight),
        lat,
        lng,
      });

      alert("Pasien berhasil ditambahkan!");
      router.replace("/booking/patients");
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan pasien. Silakan coba lagi.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">Tambah Pasien</h1>

      <div className="space-y-4">
        <input
          name="name"
          placeholder="Nama Pasien"
          className="input border p-2 rounded w-full"
          onChange={handleChange}
        />

        <input
          type="date"
          name="dob"
          className="border p-2 rounded w-full"
          onChange={handleChange}
        />

        <select
          name="gender"
          className="border p-2 rounded w-full"
          onChange={handleChange}
        >
          <option value="L">Laki-laki</option>
          <option value="P">Perempuan</option>
        </select>

        <input
          name="weight"
          placeholder="Berat Badan (kg)"
          type="number"
          className="border p-2 rounded w-full"
          onChange={handleChange}
        />

        <textarea
          name="medical_history"
          placeholder="Riwayat Kesehatan (opsional)"
          rows={3}
          className="border p-2 rounded w-full"
          onChange={handleChange}
        />

        <textarea
          name="address_detail"
          placeholder="Alamat lengkap pasien"
          rows={2}
          className="border p-2 rounded w-full"
          value={form.address_detail}
          onChange={handleChange}
        />

        {/* GPS Button */}
        <button
          type="button"
          onClick={detectLocation}
          disabled={detecting}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:bg-gray-400"
        >
          {detecting ? "Mendeteksi Lokasi..." : "📍 Gunakan Lokasi Saya"}
        </button>

        {lat && lng && (
          <p className="text-sm text-green-600 font-mono">
            Lokasi tersimpan!
          </p>
        )}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={saving}
          className="w-full bg-blue-600 text-white py-3 rounded font-semibold hover:bg-blue-700 disabled:bg-gray-400"
        >
          {saving ? "Menyimpan..." : "Simpan Pasien"}
        </button>
      </div>
    </div>
  );
}
