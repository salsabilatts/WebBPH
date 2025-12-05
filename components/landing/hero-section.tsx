"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-slate-50 pt-32 pb-20 lg:pt-40 lg:pb-28">
            {/* Background blobs */}
            <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
            <div className="absolute top-1/2 right-0 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />

            <div className="mx-auto max-w-7xl px-6">
                <motion.div
                    className="grid gap-12 lg:grid-cols-2 lg:items-center w-full"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                >
                    {/* Left Content */}
                    <motion.div variants={fadeUp}>
                        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 border border-blue-100 mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            #1 Homecare Platform in Indonesia
                        </div>

                        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl leading-[1.15]">
                            Professional Care, <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">
                                Right at Home.
                            </span>
                        </h1>

                        <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-lg">
                            Connect with verified nurses, caregivers, and therapists.
                            We bring hospital-quality care to your doorstep with just a few clicks.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link
                                href="/search"
                                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:bg-blue-700 hover:shadow-blue-500/40 hover:-translate-y-1 active:scale-95"
                            >
                                Find a Caregiver
                            </Link>
                            <Link
                                href="#contact"
                                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-bold text-slate-700 shadow-md shadow-slate-200/50 border border-slate-100 transition-all hover:bg-slate-50 hover:text-blue-600 hover:-translate-y-1 active:scale-95"
                            >
                                Consultation
                            </Link>
                        </div>

                        <div className="mt-10 flex items-center gap-4 text-sm text-slate-500">
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map((i) => (
                                    <div
                                        key={i}
                                        className="h-8 w-8 rounded-full border-2 border-white bg-slate-200"
                                        style={{ backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 10})`, backgroundSize: 'cover' }}
                                    />
                                ))}
                            </div>
                            <p>Trusted by <span className="font-bold text-slate-900">5,000+</span> families</p>
                        </div>
                    </motion.div>

                    {/* Right Image */}
                    <motion.div variants={fadeUp} className="relative mx-auto w-full max-w-md lg:max-w-full">
                        <div className="relative rounded-3xl bg-slate-900/5 p-2 backdrop-blur-sm">
                            <img
                                src="/care.jpg"
                                alt="Professional Caregiver"
                                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
                            />

                            {/* Floating Badge */}
                            <motion.div
                                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 max-w-[200px]"
                                initial={{ y: 20, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.5 }}
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-xl">
                                        🛡️
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-semibold uppercase">Verified</p>
                                        <p className="text-sm font-bold text-slate-900">Professionals</p>
                                    </div>
                                </div>
                                <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full w-[90%] bg-emerald-500 rounded-full" />
                                </div>
                            </motion.div>

                            {/* Floating Badge 2 */}
                            <motion.div
                                className="absolute -top-6 -right-6 bg-white p-3 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3"
                                initial={{ y: -20, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.7 }}
                            >
                                <div className="text-yellow-400 text-2xl">⭐</div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">4.9/5.0</p>
                                    <p className="text-[10px] text-slate-500">Customer Rating</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
