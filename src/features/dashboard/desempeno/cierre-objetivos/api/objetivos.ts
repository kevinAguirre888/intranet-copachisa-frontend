import { api } from "@/shared/api/client";
import type { ObjetivoRead } from "../types/objetivos";

const BASE_URL = `api/v1/objetivos`;

export const obtenerObjetivosEmpleado = async (): Promise<ObjetivoRead[]> => {
    const { data } = await api.get<ObjetivoRead[]>(`${BASE_URL}/empleado`);
    return data;
};