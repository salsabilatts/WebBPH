import type { ReactNode } from "react";
import Navbar from "@/components/common/navbar";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* NAVBAR */}
      <Navbar />

      {/* PAGE CONTENT */}
      <main className="max-w-6xl mx-auto px-6 pb-24 pt-10">{children}</main>
    </div>
  );
}
