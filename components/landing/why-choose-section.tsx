"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const cards = [
    {
        title: "Multilingual Support",
        desc: "Caregivers and support staff who can speak your language at home.",
    },
    {
        title: "Reliable Connectivity",
        desc: "Video check-ins and remote monitoring that work on low bandwidth.",
    },
    {
        title: "Secure Records",
        desc: "Visit history, notes, and basic vitals stored safely for families.",
    },
];

export default function WhyChooseSection() {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl leading-tight">
                            Why Choose BPHCare <br />
                            <span className="text-blue-600">as Your Homecare Platform?</span>
                        </h2>
                        <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                            We combine technology, people, and process to make in-home care safer,
                            easier, and more transparent for everyone – patients, families, and
                            caregivers.
                        </p>

                        <div className="mt-10 flex flex-wrap gap-4">
                            <Link
                                href="/search"
                                className="inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
                            >
                                Search Caregivers
                            </Link>
                            <Link
                                href="#contact"
                                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-8 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                            >
                                Book a Demo
                            </Link>
                        </div>
                    </motion.div>

                    <div className="grid gap-6">
                        {cards.map((card, index) => (
                            <motion.div
                                key={card.title}
                                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-blue-100"
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <h3 className="text-lg font-bold text-slate-900 mb-2">
                                    {card.title}
                                </h3>
                                <p className="text-sm text-slate-600">
                                    {card.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
