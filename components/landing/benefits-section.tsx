"use client";

import { motion } from "framer-motion";

const benefits = [
    {
        title: "On-Demand Appointments",
        icon: "🗓️",
        points: [
            "Book caregivers for hourly, daily, or live-in care.",
            "Schedule visits for nursing, therapy, or companionship.",
            "Track upcoming visits from one simple dashboard.",
        ],
    },
    {
        title: "Transparent Pricing",
        icon: "🏷️",
        points: [
            "See caregiver rates before booking.",
            "No hidden platform fees for families.",
            "Multiple plans to match your budget.",
        ],
    },
    {
        title: "Verified Caregivers",
        icon: "✅",
        points: [
            "ID and background verification for all caregivers.",
            "Experience, skills, and languages shown clearly.",
            "Ratings & reviews from real families.",
        ],
    },
    {
        title: "Safety & Support",
        icon: "🛡️",
        points: [
            "24/7 support for urgent questions and issues.",
            "Secure data & communication inside the platform.",
            "Guidance from our care coordination team.",
        ],
    },
];

export default function BenefitsSection() {
    return (
        <section id="benefits" className="py-24 bg-slate-50">
            <div className="mx-auto max-w-7xl px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                        Key Benefits of Using BPHCare
                    </h2>
                    <p className="mt-4 text-slate-600">
                        Manage homecare bookings, caregivers, and schedules in one place – for both families and care teams.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={benefit.title}
                            className="flex gap-6 rounded-3xl bg-white p-8 shadow-sm transition-all hover:shadow-xl"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="shrink-0">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                                    {benefit.icon}
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4">
                                    {benefit.title}
                                </h3>
                                <ul className="space-y-3">
                                    {benefit.points.map((p) => (
                                        <li key={p} className="flex items-start gap-3 text-sm text-slate-600">
                                            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                                            {p}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
