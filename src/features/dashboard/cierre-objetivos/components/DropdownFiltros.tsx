import { useState } from "react";
import { Button, Dropdown, Label, type Selection } from "@heroui/react";
import {
  MdFilterAlt,
  MdOutlineExpandMore,
  MdExpandLess,
  MdOutlineCalendarMonth,
  /* MdOutlineToggleOn,
  MdOutlineToggleOff,
  MdViewList, */
} from "react-icons/md";

export const DropdownFiltros = () => {
  const [abierto, setAbierto] = useState(false);
  const [filtroSeleccionado, setFiltroSeleccionado] = useState<Selection>(new Set(["objetivos-2025"]));

  return (
    <Dropdown isOpen={abierto} onOpenChange={setAbierto}>
      <Button
        aria-label="Filtros"
        className="bg-copachisa text-black hover:bg-copachisa/85"
      >
        <MdFilterAlt />
        Filtrar objetivos
        {abierto ? <MdExpandLess /> : <MdOutlineExpandMore />}
      </Button>
      <Dropdown.Popover>
        <Dropdown.Menu
            selectedKeys={filtroSeleccionado}
            selectionMode="single"
            disallowEmptySelection
            onSelectionChange={setFiltroSeleccionado}
        >
          <Dropdown.Item id="objetivos-2025" textValue="Objetivos 2025">
            <MdOutlineCalendarMonth className="size-4 shrink-0 text-muted" />
            <Label>2026</Label>
            <Dropdown.ItemIndicator />
          </Dropdown.Item>
          {/* <Dropdown.Item id="activas" textValue="Activas">
            <MdOutlineToggleOn className="sieze-4 shrink-0 text-muted" />
            <Label>Activas</Label>
          </Dropdown.Item>
          <Dropdown.Item id="inactivas" textValue="Inactivas">
            <MdOutlineToggleOff className="sieze-4 shrink-0 text-muted" />
            <Label>Inactivas</Label>
          </Dropdown.Item>
          <Dropdown.Item id="todas" textValue="Todas las secciones">
            <MdViewList className="sieze-4 shrink-0 text-muted" />
            <Label>Todas</Label>
          </Dropdown.Item> */}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
};
