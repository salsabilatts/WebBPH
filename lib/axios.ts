import axios from "axios";

export const api = axios.create({
  baseURL: "https://apihomecare.teknisiai.cloud/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

// auto tambah Authorization: Bearer <token>
api.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
