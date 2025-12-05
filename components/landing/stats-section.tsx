"use client";

import { motion } from "framer-motion";

const stats = [
    { label: "Cities Covered", value: "20+" },
    { label: "Active Caregivers", value: "500+" },
    { label: "Families Served", value: "5k+" },
    { label: "Satisfaction Rate", value: "98%" },
];

export default function StatsSection() {
    return (
        <section className="py-12 bg-white">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4 rounded-3xl bg-slate-900 p-8 md:p-12 text-white shadow-2xl">
                    {stats.map((item, index) => (
                        <motion.div
                            key={item.label}
                            className="text-center"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="text-3xl font-bold md:text-4xl lg:text-5xl text-emerald-400 mb-2">
                                {item.value}
                            </div>
                            <div className="text-sm md:text-base text-slate-400 font-medium">
                                {item.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
