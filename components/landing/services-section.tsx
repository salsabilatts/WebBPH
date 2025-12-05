"use client";

import { motion } from "framer-motion";
import { useServices } from "@/features/services/hooks";

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
};

export default function ServicesSection() {
    const { services, loading } = useServices();

    return (
        <section id="services" className="py-24 bg-white relative">
            <div className="mx-auto max-w-7xl px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.h2
                        className="text-3xl font-bold text-slate-900 sm:text-4xl"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Our Premium Services
                    </motion.h2>
                    <motion.p
                        className="mt-4 text-slate-600"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Tailored homecare solutions designed to meet the unique needs of your loved ones.
                    </motion.p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-12">
                        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
                    </div>
                ) : (
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {services.map((item: any, index: number) => (
                            <motion.div
                                key={item.id}
                                className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={fadeUp}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                                <div className="relative z-10">
                                    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                        {/* Placeholder icon logic based on name or random */}
                                        💊
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                                        {item.name}
                                    </h3>

                                    <p className="text-slate-600 mb-6 leading-relaxed text-sm">
                                        {item.description}
                                    </p>

                                    <div className="flex items-center justify-between border-t border-slate-100 pt-6">
                                        <span className="text-lg font-bold text-blue-600">
                                            Rp {item.price.toLocaleString()}
                                        </span>
                                        <button
                                            onClick={() => (window.location.href = `/services/${item.id}`)}
                                            className="rounded-full bg-slate-900 px-4 py-2 text-xs font-bold text-white transition-transform hover:scale-105 active:scale-95"
                                        >
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
