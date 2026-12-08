import { api } from "@/shared/api/client";
import type { Token } from "../types/auth";

const BASE_URL = "api/v1/auth";


export const iniciarSesion = async (username: string, password: string): Promise<Token> => {
    const body = new URLSearchParams({ username, password}); // Lee y construye los datos enviados por el formulario en formato clave=valor&clave2=valor2
    const { data } = await api.post<Token>(`${BASE_URL}/login`, body, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
    return data;
};
