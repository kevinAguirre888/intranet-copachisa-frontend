export interface TareaRead {
  idTarea: number;
  descripcion: string;
  pesoObjetivo: number;
  pesoCumplido: number | null;
  activo: boolean;
  idObjetivo: number;
  fechaCreacion: string;
  fechaActualizacion: string;
}

export interface ObjetivoRead {
  idObjetivo: number;
  anio: number;
  descripcion: string;
  pesoObjetivo: number;
  pesoCumplido: number | null;
  activo: boolean;
  idEmpleado: number;
  tareas: TareaRead[];
  fechaCreacion: string;
  fechaActualizacion: string;
}
