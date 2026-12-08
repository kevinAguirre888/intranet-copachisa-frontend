import { BotonCrear } from "../components/BotonCrear";
import { DropdownFiltros } from "../components/DropdownFiltros";
import { TablaObjetivos } from "../components/TablaObjetivos/TablaObjetivos";
import type { ObjetivoRead } from "../types/objetivos";

// Datos mock con la forma que devolverá el backend (ObjetivoRead con sus tareas).
// Se reemplazan por useObjetivosEmpleado() cuando el endpoint esté listo.
const OBJETIVOS_MOCK: ObjetivoRead[] = [
  {
    idObjetivo: 1,
    anio: 2026,
    descripcion: "Reducir el tiempo de atención de tickets de soporte",
    pesoObjetivo: 40,
    pesoCumplido: 30,
    activo: true,
    idEmpleado: 101,
    fechaCreacion: "2026-01-15T09:00:00",
    fechaActualizacion: "2026-11-20T10:30:00",
    tareas: [
      {
        idTarea: 11,
        descripcion: "Documentar los procesos de atención más frecuentes",
        pesoObjetivo: 20,
        pesoCumplido: 20,
        activo: true,
        idObjetivo: 1,
        fechaCreacion: "2026-01-20T09:00:00",
        fechaActualizacion: "2026-06-10T12:00:00",
      },
      {
        idTarea: 12,
        descripcion: "Implementar plantillas de respuesta para casos comunes",
        pesoObjetivo: 20,
        pesoCumplido: 10,
        activo: true,
        idObjetivo: 1,
        fechaCreacion: "2026-01-20T09:00:00",
        fechaActualizacion: "2026-11-20T10:30:00",
      },
    ],
  },
  {
    idObjetivo: 2,
    anio: 2026,
    descripcion: "Capacitar al equipo en nuevas herramientas internas",
    pesoObjetivo: 35,
    pesoCumplido: null,
    activo: true,
    idEmpleado: 101,
    fechaCreacion: "2026-01-15T09:00:00",
    fechaActualizacion: "2026-01-15T09:00:00",
    tareas: [
      {
        idTarea: 21,
        descripcion: "Preparar el material del curso",
        pesoObjetivo: 15,
        pesoCumplido: null,
        activo: true,
        idObjetivo: 2,
        fechaCreacion: "2026-02-01T09:00:00",
        fechaActualizacion: "2026-02-01T09:00:00",
      },
      {
        idTarea: 22,
        descripcion: "Impartir las sesiones de capacitación",
        pesoObjetivo: 20,
        pesoCumplido: null,
        activo: true,
        idObjetivo: 2,
        fechaCreacion: "2026-02-01T09:00:00",
        fechaActualizacion: "2026-02-01T09:00:00",
      },
    ],
  },
  {
    idObjetivo: 3,
    anio: 2026,
    descripcion: "Actualizar el inventario de equipos de cómputo",
    pesoObjetivo: 25,
    pesoCumplido: 25,
    activo: true,
    idEmpleado: 101,
    fechaCreacion: "2026-01-15T09:00:00",
    fechaActualizacion: "2026-09-05T16:45:00",
    tareas: [],
  },
];

export const ObjetivosPage = () => {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4 p-6">
      <div className="flex items-center gap-2">
        <DropdownFiltros /> <BotonCrear />
      </div>
      <TablaObjetivos
        objetivos={OBJETIVOS_MOCK}
        onGuardarObjetivo={async () => {}}
        onGuardarTarea={async () => {}}
      />
    </div>
  );
};
