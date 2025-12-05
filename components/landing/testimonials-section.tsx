"use client";

import { motion } from "framer-motion";

const testimonials = [
    {
        name: "Bu Rina",
        role: "Daughter of Stroke Patient",
        text: "“BPHCare helped us find a nurse that really understands my father’s needs. The scheduling and communication are very easy to use.”",
    },
    {
        name: "Pak Andi",
        role: "Family Caregiver",
        text: "“I can quickly compare caregivers and see their experience. The rating and review system makes me feel more secure.”",
    },
    {
        name: "Suster Maya",
        role: "Professional Caregiver",
        text: "“The platform helps me manage multiple families, track visits, and receive payments on time.”",
    },
];

export default function TestimonialsSection() {
    return (
        <section id="testimonials" className="py-24 bg-slate-50">
            <div className="mx-auto max-w-7xl px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                        Real Stories, Real Care
                    </h2>
                    <p className="mt-4 text-slate-600">
                        See how BPHCare supports families and caregivers with a trusted platform.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={t.name}
                            className="flex flex-col rounded-3xl bg-white p-8 shadow-sm transition-all hover:shadow-xl"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="mb-6 flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="text-lg">★</span>
                                ))}
                            </div>

                            <blockquote className="flex-1 text-slate-600 italic leading-relaxed mb-6">
                                {t.text}
                            </blockquote>

                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-slate-200" />
                                <div>
                                    <div className="font-bold text-slate-900">{t.name}</div>
                                    <div className="text-xs text-slate-500 uppercase tracking-wide">{t.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
