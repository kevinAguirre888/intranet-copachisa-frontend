export interface Empleado {
  idEmpleado: number;
  idEmpleadoLink: number;
  apellidoPaterno: string;
  apellidoMaterno: string | null;
  nombres: string;
  rfc: string;
  departamento: string;
  puesto: string;
}

export interface Rol {
  clave: string;
  descripcion: string;
}

export interface UsuarioRead {
  idUsuario: number;
  idUsuarioLink: number;
  nombreUsuario: string;
  correo: string;
  esExterno: boolean;
  empleado: Empleado;
  rol: Rol;
  fechaCreacion: string;
  fechaActualizacion: string;
}
