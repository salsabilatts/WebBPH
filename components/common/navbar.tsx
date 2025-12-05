"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  // Detect login status only once
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    setLoggedIn(!!savedToken);
    setMounted(true);
  }, []);

  // Logout handler
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("booking");
    localStorage.removeItem("last_order");

    setLoggedIn(false);
    router.replace("/");
  };

  // Scroll effect (UI only)
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm py-3 border-b border-white/20"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-emerald-400 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:shadow-blue-500/30 transition-all">
            B
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">
            BPH<span className="text-blue-600">Care</span>
          </span>
        </Link>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { name: "Layanan", href: "/#services" },
            { name: "Keunggulan", href: "/#benefits" },
            { name: "Testimoni", href: "/#testimonials" },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Auth Buttons */}
        {mounted && (
          <div className="flex items-center gap-4">
            {!loggedIn ? (
              <>
                <Link
                  href="/login"
                  className="hidden md:block text-sm font-semibold text-slate-600 hover:text-blue-600"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
              <Link
                  href="/booking/start"
                  className="text-sm font-medium text-slate-600 hover:text-blue-600"
                >
                  Book A Care
                </Link>
                <Link
                  href="/patients"
                  className="text-sm font-medium text-slate-600 hover:text-blue-600"
                >
                  Patients
                </Link>

                <Link
                  href="/orders"
                  className="text-sm font-medium text-slate-600 hover:text-blue-600"
                >
                  Bookings
                </Link>

                <Link
                  href="/profile"
                  className="rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-emerald-600 transition"
                >
                  My Profile
                </Link>

                <button
                  onClick={logout}
                  className="hidden md:block border border-red-500 text-red-500 px-5 py-2.5 text-sm rounded-full hover:bg-red-500 hover:text-white transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
