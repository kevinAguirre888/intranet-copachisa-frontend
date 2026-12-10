import { Avatar, Button, Dropdown, Label } from "@heroui/react";
import { MdLogout, MdMoreVert } from "react-icons/md";
import { useNavigate } from "react-router";
import { eliminarToken } from "@/shared/api/client";
import { useUsuarioPerfil } from "../../hooks/usePerfil";

type Props = {
  onMenuOpenChange?: (abierto: boolean) => void;
};

export const SidebarUser = ({ onMenuOpenChange }: Props) => {
  const { usuario } = useUsuarioPerfil();
  const navigate = useNavigate();

  const cerrarSesion = () => {
    eliminarToken();
    navigate("/auth/login", { replace: true });
  };

  const manejarAccion = (key: React.Key) => {
    if (key === "cerrar-sesion") cerrarSesion();
  };

  const nombres = usuario?.empleado.nombres ?? "";
  const apellido = usuario?.empleado.apellidoPaterno ?? "";
  const iniciales = `${nombres[0] ?? ""}${apellido[0] ?? ""}`.toUpperCase();

  return (
    <div className="border-t border-zinc-800 p-4 overflow-hidden">
      <div className="flex items-center gap-3 rounded-lg border border-transparent p-0 transition-colors group-data-[expanded=true]/sidebar:border-zinc-800 group-data-[expanded=true]/sidebar:bg-zinc-900 group-data-[expanded=true]/sidebar:p-2">
        <Avatar size="md" className="shrink-0 rounded-lg">
          <Avatar.Fallback className="rounded-lg">{iniciales}</Avatar.Fallback>
        </Avatar>
        <div className="min-w-0 flex-1 whitespace-nowrap opacity-0 transition-opacity group-data-[expanded=true]/sidebar:opacity-100">
          <p className="truncate text-sm font-medium text-white">
            {usuario?.nombreUsuario}
          </p>
          <p className="truncate text-xs text-zinc-500">{usuario?.correo}</p>
        </div>
        <Dropdown onOpenChange={onMenuOpenChange}>
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            aria-label="Opciones de usuario"
            className="hidden shrink-0 text-zinc-500 hover:bg-zinc-800 hover:text-white data-[hovered=true]:bg-zinc-800 data-[hovered=true]:text-white data-[pressed=true]:bg-zinc-800 data-[pressed=true]:text-white group-data-[expanded=true]/sidebar:flex"
          >
            <MdMoreVert size={20} />
          </Button>
          <Dropdown.Popover
            placement="right"
            className="border border-zinc-700 bg-zinc-800"
          >
            <Dropdown.Menu onAction={manejarAccion}>
              <Dropdown.Item
                id="cerrar-sesion"
                textValue="Cerrar sesión"
                variant="danger"
                className="hover:bg-zinc-700 data-[hovered=true]:bg-zinc-700 data-[focus-visible=true]:bg-zinc-700"
              >
                <MdLogout className="size-4 shrink-0 text-danger" />
                <Label>Cerrar sesión</Label>
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>
      </div>
    </div>
  );
};
