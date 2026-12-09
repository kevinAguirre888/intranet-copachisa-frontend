import { useEffect, useState } from "react";
import { obtenerPerfil } from "../api/usuarios";
import type { UsuarioRead } from "../types/usuarios";

/**
 * Obtiene los datos del usuario que inició sesión.
 * @returns usuario (null mientras carga), cargando y error.
 */
export const useUsuarioPerfil = () => {
  const [usuario, setUsuario] = useState<UsuarioRead | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cargar = async () => {
      try {
        setUsuario(await obtenerPerfil());
      } catch {
        setError("No se pudo cargar el perfil.");
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  return { usuario, cargando, error };
};