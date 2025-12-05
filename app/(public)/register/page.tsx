"use client";

import { useState } from "react";
import { useRegister } from "@/features/auth/hooks";

export default function RegisterPage() {
  const { register, loading, error } = useRegister();

  const [full_name, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  // fixed role for customer
  const role_id = 4;

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      await register({ full_name, email, password, phone, role_id });

      alert("Registrasi berhasil! Silakan login.");
      window.location.href = "/login";
    } catch {
      // error handled automatically
    }
  };

  return (
    <div className="max-w-md mx-auto pt-20">
      <h1 className="text-3xl font-semibold mb-6">Register</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <p className="text-red-500 text-sm bg-red-50 p-2 rounded-md">{error}</p>
        )}

        <input
          type="text"
          placeholder="Full Name"
          className="w-full border p-2 rounded-lg"
          value={full_name}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded-lg"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          className="w-full border p-2 rounded-lg"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded-lg"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-300"
        >
          {loading ? "Registering..." : "Create Account"}
        </button>
      </form>
    </div>
  );
}
