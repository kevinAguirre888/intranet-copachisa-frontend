import { useState } from "react";
import type { Selection } from "@heroui/react";
import { Button, Dropdown, Label, Table, cn } from "@heroui/react";
import { MdChevronRight, MdEdit, MdOutlineEdit } from "react-icons/md";
import type { ObjetivoRead, TareaRead } from "../../types/objetivos";
import { BarraProgreso } from "./BarraProgreso";
import { ModalEditarObjetivo } from "./ModalEditarObjetivo";
import { ModalEditarTarea } from "./ModalEditarTarea";

interface Props {
  objetivos: ObjetivoRead[];
  onGuardarObjetivo: (idObjetivo: number, pesoCumplido: number) => Promise<void>;
  onGuardarTarea: (idTarea: number, pesoCumplido: number) => Promise<void>;
}

interface Fila {
  id: string;
  descripcion: string;
  pesoObjetivo: number;
  pesoCumplido: number;
  objetivo?: ObjetivoRead;
  tarea?: TareaRead;
  hijos: Fila[];
}

const porcentaje = (fila: Fila) => {
  if (fila.objetivo) return 60; // TODO: Calcular porcentaje real en backend
  return fila.pesoObjetivo > 0 ? (fila.pesoCumplido / fila.pesoObjetivo) * 100 : 0; // Calculo del porcentaje de progreso del peso cumplido
};

export const TablaObjetivos = ({
  objetivos,
  onGuardarObjetivo,
  onGuardarTarea,
}: Props) => {
  const [expandedKeys, setExpandedKeys] = useState<Selection>(
    () => new Set(objetivos.map((o) => `objetivo-${o.idObjetivo}`)),
  );

  const [objetivoEditando, setObjetivoEditando] = useState<ObjetivoRead | null>(null);
  const [tareaEditando, setTareaEditando] = useState<TareaRead | null>(null);

  const manejarAccion = (key: React.Key, fila: Fila) => {
    if (key !== "editar") return;
    if (fila.objetivo) setObjetivoEditando(fila.objetivo);
    if (fila.tarea) setTareaEditando(fila.tarea);
  };

  const datos: Fila[] = objetivos.map((objetivo) => ({
    id: `objetivo-${objetivo.idObjetivo}`,
    objetivo,
    descripcion: objetivo.descripcion,
    pesoObjetivo: objetivo.pesoObjetivo,
    pesoCumplido: objetivo.tareas.reduce(
      (suma, t) => suma + (t.pesoCumplido ?? 0),
      0,
    ),
    hijos: objetivo.tareas.map((t) => ({
      id: `tarea-${t.idTarea}`,
      tarea: t,
      descripcion: t.descripcion,
      pesoObjetivo: t.pesoObjetivo,
      pesoCumplido: t.pesoCumplido ?? 0,
      hijos: [],
    })),
  }));

  const renderFila = (fila: Fila) => (
    <Table.Row
      id={fila.id}
      textValue={fila.descripcion}
      className={cn(fila.objetivo !== undefined && "fila-padre")}
    >
      <Table.Cell textValue={fila.descripcion}>
        {({ hasChildItems, isDisabled, isExpanded, isTreeColumn }) => (
          <span className="flex items-start gap-1">
            {hasChildItems && isTreeColumn ? (
              <Button
                isIconOnly
                aria-label="Mostrar u ocultar tareas"
                isDisabled={isDisabled}
                size="sm"
                slot="chevron"
                variant="ghost"
              >
                <MdChevronRight
                  aria-hidden="true"
                  className={cn(
                    "size-4 text-zinc-700 transition-transform duration-150",
                    isExpanded && "rotate-90",
                  )}
                />
              </Button>
            ) : null}
            <span
              className={cn(
                "wrap-anywhere whitespace-normal",
                fila.hijos.length ? "font-semibold" : "font-normal",
              )}
            >
              {fila.descripcion}
            </span>
          </span>
        )}
      </Table.Cell>
      <Table.Cell className="text-center">{fila.pesoObjetivo}</Table.Cell>
      <Table.Cell>
        <BarraProgreso
          label={`Progreso de ${fila.descripcion}`}
          value={porcentaje(fila)}
        />
      </Table.Cell>
      <Table.Cell className="text-center">
        <Dropdown>
          <Button
            isIconOnly
            aria-label={`Acciones de ${fila.descripcion}`}
            size="sm"
            variant="ghost"
          >
            <MdEdit aria-hidden="true" className="size-4 text-zinc-700" />
          </Button>
          <Dropdown.Popover>
            <Dropdown.Menu onAction={(key) => manejarAccion(key, fila)}>
              <Dropdown.Item id="editar" textValue="Editar">
                <MdOutlineEdit className="size-4 shrink-0 text-muted" />
                <Label>Editar</Label>
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>
      </Table.Cell>
      <Table.Collection items={fila.hijos}>{renderFila}</Table.Collection>
    </Table.Row>
  );

  return (
    <>
      <Table className="tabla-objetivos">
        <Table.ScrollContainer>
          <Table.Content
            aria-label="Objetivos y tareas"
            className="min-w-150"
            expandedKeys={expandedKeys}
            treeColumn="descripcion"
            onExpandedChange={setExpandedKeys}
          >
            <Table.Header>
              <Table.Column isRowHeader id="descripcion">
                Objetivo / Tareas
              </Table.Column>
              <Table.Column id="pesoObjetivo" className="w-36 text-center">
                Peso objetivo
              </Table.Column>
              <Table.Column id="pesoCumplido" className="w-48 text-center">
                Peso cumplido
              </Table.Column>
              <Table.Column id="acciones" className="w-24 text-center">
                Acciones
              </Table.Column>
            </Table.Header>
            <Table.Body items={datos}>{renderFila}</Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>

      <ModalEditarObjetivo
        key={objetivoEditando?.idObjetivo}
        objetivo={objetivoEditando}
        onCerrar={() => setObjetivoEditando(null)}
        onGuardar={onGuardarObjetivo}
      />
      <ModalEditarTarea
        key={tareaEditando?.idTarea}
        tarea={tareaEditando}
        onCerrar={() => setTareaEditando(null)}
        onGuardar={onGuardarTarea}
      />
    </>
  );
};
