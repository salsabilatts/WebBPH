"use client";

import { useEffect, useState } from "react";
import { ServicesAPI } from "./api";

export function useServices() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ServicesAPI.getAll()
      .then((res) => {
        setServices(res.data.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  return { services, loading };
}
