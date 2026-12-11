import { useCallback, useEffect, useState } from "react";
import { obtenerObjetivosEmpleado } from "../api/objetivos";
import type { ObjetivoRead } from "../types/objetivos";

/**
 * Obtiene los objetivos del empleado autenticado.
 *
 * @returns objetivos - Lista de objetivos (vacía mientras carga o si hay error).
 * @returns cargando - true mientras se hace la petición.
 * @returns error - Mensaje de error, o null si todo salió bien.
 * @returns recargar - Vuelve a consultar los objetivos (para reintentar tras un error).
 */
export const useObjetivosEmpleado = () => {
  const [objetivos, setObjetivos] = useState<ObjetivoRead[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await obtenerObjetivosEmpleado();
      setObjetivos(data);
    } catch {
      setError("No fue posible cargar tus objetivos.");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { objetivos, cargando, error, recargar: cargar };
};
