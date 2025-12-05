"use client";

import { useEffect, useState } from "react";
import { PatientsAPI } from "./api";

export interface Patient {
    id: number;
    name: string;
    date_of_birth: string;
    gender: string;
    relation: string;
    address: string;
    notes?: string;
}

export function usePatients() {
    const [patients, setPatients] = useState<Patient[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        PatientsAPI.getAll()
            .then((res) => {
                setPatients(res.data.data || []);
            })
            .catch((err) => {
                console.error("Failed to fetch patients:", err);
            })
            .finally(() => setLoading(false));
    }, []);

    return { patients, loading };
}

export function usePatient(id: number) {
    const [patient, setPatient] = useState<Patient | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        PatientsAPI.getById(id)
            .then((res) => {
                const data = res.data.data;

                setPatient(Array.isArray(data) ? data[0] : data);
            })
            .catch((err) => console.error("Failed to fetch patient:", err))
            .finally(() => setLoading(false));
    }, [id]);

    return { patient, loading };
}

