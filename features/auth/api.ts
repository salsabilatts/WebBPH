import { api } from "@/lib/axios";

export const AuthAPI = {
  login: (data: { email: string; password: string }) =>
    api.post("/auth/login", data),

  register: (data: any) =>
    api.post("/auth/register", data),
  
  getProfile: () => api.get("/profile"),

};
