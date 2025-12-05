"use client";

import { useState, useEffect } from "react";
import { AuthAPI } from "./api";
import { api } from "@/lib/axios";

export function useLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);

      const res = await AuthAPI.login({ email, password });
      const token = res.data.data.token;
      const user = res.data.data.user;

      // Save token and role for client-side usage
      try {
        localStorage.setItem("token", token);
        localStorage.setItem("role_id", user.role_id.toString());
        // Also set a non-HttpOnly cookie so Next.js middleware (server-side) can read it.
        // NOTE: For better security, prefer setting an HttpOnly cookie from the server.
        document.cookie = `token=${token}; path=/; max-age=604800`;
      } catch (e) {
        // ignore if localStorage/document not available
      }

      // Redirect by role_id
      if (user.role_id === 4) {
        // CUSTOMER
        window.location.href = "/";
      } else if (user.role_id === 3) {
        // MITRA (perawat)
        window.location.href = "/dashboard/mitra";
      } else {
        // ADMIN
        window.location.href = "/dashboard/admin";
      }

      return res.data;
    } catch (err: any) {
      setError(err?.response?.data?.message || "Login failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };


  return { login, loading, error };
}

export function useRegister() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = async (form: any) => {
    try {
      setLoading(true);
      setError(null);

      const res = await AuthAPI.register(form);

      return res.data;
    } catch (err: any) {
      setError(err?.response?.data?.message || "Registration failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { register, loading, error };
}

export function useProfile() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/profile")
      .then((res) => {
        setProfile(res.data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  return { profile, loading };
}

