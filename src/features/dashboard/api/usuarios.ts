 import { api } from "@/shared/api/client";
import type { UsuarioRead } from "../types/usuarios";

  export const obtenerPerfil = async (): Promise<UsuarioRead> => {
   const { data } = await api.get<UsuarioRead>("api/v1/usuarios/perfil");
   return data;
 };