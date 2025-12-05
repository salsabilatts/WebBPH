import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-slate-900 pt-16 pb-8 text-slate-400">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-12 md:grid-cols-4">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-emerald-400 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                                B
                            </div>
                            <span className="text-xl font-bold text-white">
                                BPH<span className="text-blue-500">Care</span>
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed">
                            Connecting families with trusted caregivers for a better quality of life at home.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="mb-4 text-sm font-semibold text-white uppercase tracking-wider">Company</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
                            <li><Link href="/careers" className="hover:text-white transition">Careers</Link></li>
                            <li><Link href="/blog" className="hover:text-white transition">Blog</Link></li>
                            <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 text-sm font-semibold text-white uppercase tracking-wider">Services</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/services/nursing" className="hover:text-white transition">Home Nursing</Link></li>
                            <li><Link href="/services/physiotherapy" className="hover:text-white transition">Physiotherapy</Link></li>
                            <li><Link href="/services/elderly-care" className="hover:text-white transition">Elderly Care</Link></li>
                            <li><Link href="/services/mom-baby" className="hover:text-white transition">Mom & Baby Care</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 text-sm font-semibold text-white uppercase tracking-wider">Legal</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-white transition">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-slate-800 pt-8 text-center text-xs">
                    <p>&copy; {new Date().getFullYear()} BPHCare. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
