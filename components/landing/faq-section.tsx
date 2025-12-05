"use client";

import { motion } from "framer-motion";

const faqs = [
    {
        q: "What is BPHCare?",
        a: "BPHCare is a platform that connects families with verified caregivers and nurses for in-home services including nursing, daily assistance, and post-hospital support.",
    },
    {
        q: "How do you verify caregivers?",
        a: "We verify identity, basic background, and professional credentials where applicable. You can see each caregiver’s profile, experience, and reviews from other families.",
    },
    {
        q: "Can I change caregivers if it’s not a good fit?",
        a: "Yes. If the match doesn’t feel right, our team helps you find another caregiver that better matches your needs and preferences.",
    },
    {
        q: "Is my data safe?",
        a: "We store data securely and only use it to provide services. Families control who can see visit information and communication details.",
    },
];

export default function FAQSection() {
    return (
        <section className="py-24 bg-white">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                            Frequently Asked Questions
                        </h2>
                        <p className="mt-4 text-slate-600 mb-8">
                            Still unsure if BPHCare is right for your family? Here are some common questions.
                        </p>

                        <div className="space-y-4">
                            {faqs.map((item, index) => (
                                <motion.details
                                    key={item.q}
                                    className="group rounded-2xl border border-slate-200 bg-white p-6 open:bg-slate-50 transition-colors"
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <summary className="flex cursor-pointer list-none items-center justify-between font-bold text-slate-900">
                                        {item.q}
                                        <span className="ml-4 text-slate-400 transition-transform group-open:rotate-180">
                                            ▼
                                        </span>
                                    </summary>
                                    <p className="mt-4 text-slate-600 leading-relaxed">
                                        {item.a}
                                    </p>
                                </motion.details>
                            ))}
                        </div>
                    </div>

                    <motion.div
                        className="relative overflow-hidden rounded-3xl bg-slate-100 aspect-[4/3] lg:aspect-auto lg:h-full"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <img
                            src="/ask.jpg"
                            alt="FAQ Support"
                            className="h-full w-full object-cover"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
