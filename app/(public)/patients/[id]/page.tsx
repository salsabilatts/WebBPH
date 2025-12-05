"use client";

import { usePatient } from "@/features/patients/hooks";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

export default function PatientDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const id = Number(params.id);
    const { patient, loading } = usePatient(id);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
            </div>
        );
    }

    if (!patient) {
        return (
            <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
                <h1 className="text-2xl font-bold text-slate-900">Patient Not Found</h1>
                <Link
                    href="/booking/patients"
                    className="mt-4 text-blue-600 hover:underline"
                >
                    &larr; Back to Patients
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 py-12">
            <div className="mx-auto max-w-3xl px-6">
                <button
                    onClick={() => router.back()}
                    className="mb-6 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
                >
                    &larr; Back to List
                </button>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="overflow-hidden rounded-3xl bg-white shadow-xl"
                >
                    {/* Header */}
                    <div className="bg-slate-900 px-8 py-10 text-white">
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-6">
                                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10 text-4xl backdrop-blur-sm">
                                    {patient.gender === "L" ? "👨" : "👩"}
                                </div>
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <h1 className="text-3xl font-bold">{patient.name}</h1>
                                    </div>
                                    <p className="text-slate-300">
                                        Born {patient.dob ? new Date(patient.dob).toLocaleDateString() : "—"}
                                    </p>
                                </div>
                                </div>
                            <button className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold hover:bg-white/20 transition-colors">
                                Edit Profile
                            </button>
                        </div>
                    </div>

                    {/* Body */}
                    <div className="p-8">
                        <div className="grid gap-8 md:grid-cols-2">
                            <div>
                                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-400">
                                    Contact Information
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                            📍
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-slate-900">Address</p>
                                            <p className="text-slate-600 leading-relaxed">
                                            {patient.address_detail || "No address available"}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-400">
                                    Medical Notes
                                </h3>
                                <div className="rounded-2xl bg-slate-50 p-6">
                                   {patient.medical_history ? (
                                    <p className="text-slate-600 leading-relaxed">
                                        {patient.medical_history}
                                    </p>
                                ) : (
                                    <p className="text-sm text-slate-400 italic">
                                        No medical notes added.
                                    </p>
                                )}
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 border-t border-slate-100 pt-8 flex justify-end">
                            <button
                                onClick={() => router.push("/booking")}
                                className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition-colors"
                            >
                                Select & Book Care
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

