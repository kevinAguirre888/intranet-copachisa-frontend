import { useEffect, useState } from "react";
import { obtenerObjetivosEmpleado } from "../api/objetivos";
import type { ObjetivoRead } from "../types/objetivos";

/**
 * Obtiene los objetivos del empleado autenticado.
 *
 * @returns objetivos - Lista de objetivos (vacía mientras carga o si hay error).
 * @returns cargando - true mientras se hace la petición.
 * @returns error - Mensaje de error, o null si todo salió bien.
 */
export const useObjetivosEmpleado = () => {
  const [objetivos, setObjetivos] = useState<ObjetivoRead[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Se consulta una sola vez al montar el componente
  useEffect(() => {
    const cargar = async () => {
      setCargando(true);
      setError(null);
      try {
        const data = await obtenerObjetivosEmpleado();
        setObjetivos(data);
      } catch {
        setError("No se pudieron cargar los objetivos.");
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  return { objetivos, cargando, error };
};
