import { api } from "@/lib/axios";

export const PatientsAPI = {
    getAll: () => api.get("/patients"),
    getById: (id: number) => api.get(`/patients`, {
    params: {
      patient_id: id,
    },
  }),
};
