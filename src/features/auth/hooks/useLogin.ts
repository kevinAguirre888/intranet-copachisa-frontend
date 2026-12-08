import { useState } from "react";
import { isAxiosError } from "axios";
import { iniciarSesion } from "../api/auth";
import type { Token } from "../types/auth";

export const useLogin = () => {
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const login = async (username: string, password: string): Promise<Token | null> => {
        setCargando(true);
        setError(null);
        try {
            return await iniciarSesion(username, password);
        } catch (e) {
            setError(
                isAxiosError(e) && typeof e.response?.data?.detail === "string"
                    ? e.response.data.detail
                    : "No se pudo iniciar sesión. Intenta de nuevo.",
            );
            return null;
        } finally {
            setCargando(false);
        }
    };

    return { login, cargando, error };
};
