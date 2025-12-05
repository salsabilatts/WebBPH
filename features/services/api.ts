import { api } from "@/lib/axios";

export const ServicesAPI = {
  getAll: () => api.get("/services"),
};
