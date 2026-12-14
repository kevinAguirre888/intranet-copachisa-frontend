import { useState } from "react";
import type { Selection } from "@heroui/react";
import { Button, Dropdown, Label, Table, cn } from "@heroui/react";
import { MdChevronRight, MdEdit, MdOutlineEdit } from "react-icons/md";
import type { ObjetivoRead, TareaRead } from "../../types/objetivos";
import { ModalEditarObjetivo } from "./ModalEditarObjetivo";
import { ModalEditarTarea } from "./ModalEditarTarea";

interface Props {
  objetivos: ObjetivoRead[];
  onGuardarObjetivo: (idObjetivo: number, pesoCumplido: number) => Promise<void>;
  onGuardarTarea: (idTarea: number, pesoCumplido: number) => Promise<void>;
}

// Fila del árbol: el objetivo es el padre y sus tareas son los hijos.
// `objetivo` o `tarea` guardan la entidad original para saber qué se edita.
interface Fila {
  id: string;
  descripcion: string;
  pesoObjetivo: number;
  pesoCumplido: number;
  objetivo?: ObjetivoRead;
  tarea?: TareaRead;
  hijos: Fila[];
}

export const TablaObjetivos = ({
  objetivos,
  onGuardarObjetivo,
  onGuardarTarea,
}: Props) => {
  const [expandedKeys, setExpandedKeys] = useState<Selection>(
    () => new Set(objetivos.map((o) => `objetivo-${o.idObjetivo}`)),
  );
  // Solo uno de los dos tiene valor a la vez; null mantiene su modal cerrado
  const [objetivoEditando, setObjetivoEditando] = useState<ObjetivoRead | null>(null);
  const [tareaEditando, setTareaEditando] = useState<TareaRead | null>(null);

  const manejarAccion = (key: React.Key, fila: Fila) => {
    if (key !== "editar") return;
    if (fila.objetivo) setObjetivoEditando(fila.objetivo);
    if (fila.tarea) setTareaEditando(fila.tarea);
  };

  // Un padre por objetivo; sus tareas cuelgan como filas hijas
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
      // Sin peso cumplido se muestra 0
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
      <Table.Cell className="text-center">{fila.pesoCumplido}</Table.Cell>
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
              <Table.Column id="pesoCumplido" className="w-36 text-center">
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
