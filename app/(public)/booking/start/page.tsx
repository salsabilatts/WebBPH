"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import { useRouter } from "next/navigation";

export default function BookingStart() {
  const router = useRouter();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
      return;
    }

    fetchPatients(token);
  }, []);

  const fetchPatients = async (token: string) => {
    try {
      const res = await api.get("/patients", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPatients(res.data.data || []);
    } catch (error) {
      console.error("⚠️ Failed to load patients:", error);
      alert("Session expired. Please log in again.");
      router.replace("/login");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="p-8 text-center">Loading...</p>;

  return (
    <div className="p-8">
      <h2 className="text-lg font-semibold mb-4">Pilih Pasien</h2>

      {patients.length === 0 ? (
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          onClick={() => router.push("/patients/add")}
        >
          + Add New Patient
        </button>
      ) : (
        patients.map((p: any) => (
          <div
            key={p.id}
            className="border p-4 rounded-lg cursor-pointer hover:bg-gray-100"
            onClick={() => {
              localStorage.setItem(
                "booking",
                JSON.stringify({ patientId: p.id, patient: p })
              );
              router.push("/booking/service");
            }}
          >
            {p.name}
          </div>
        ))
      )}
    </div>
  );
}
