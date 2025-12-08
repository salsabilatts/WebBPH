"use client";

import { usePatients } from "@/features/patients/hooks";
import Link from "next/link";

export default function PatientsPage() {
  const { patients, loading } = usePatients();

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-6xl mx-auto px-6">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">My Patients</h1>
            <p className="text-slate-500 mt-2">Manage your patient profiles here.</p>
          </div>

          <Link
            href="/patients/new"
            className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold"
          >
            + Add Patient
          </Link>
        </div>

        {loading ? (
          <p className="text-center">Loading...</p>
        ) : patients.length === 0 ? (
          <p className="text-center text-slate-500">No patients found.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {patients.map((p) => (
              <div key={p.id} className="bg-white shadow rounded-xl p-5">

                <h3 className="font-semibold text-lg">{p.name}</h3>
                <p className="text-sm text-slate-500 mb-3">
                  Born: {p?.date_of_birth ? new Date(p.date_of_birth).toLocaleDateString() : "-"}
                </p>

                <p className="text-sm text-slate-600 line-clamp-2">{p.address}</p>

                <div className="mt-5 flex gap-3">
                  <Link
                    href={`/patients/${p.id}`}
                    className="flex-1 border rounded-lg py-2 text-center text-sm"
                  >
                    View
                  </Link>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
