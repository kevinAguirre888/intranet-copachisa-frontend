import { Skeleton, Table } from "@heroui/react";

interface Props {
  filas?: number;
}

export const SkeletonTablaObjetivos = ({ filas = 3 }: Props) => {
  return (
    <Table>
      <Table.ScrollContainer>
        <Table.Content aria-label="Cargando objetivos" className="min-w-150">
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
          <Table.Body>
            {Array.from({ length: filas }).map((_, i) => (
              <Table.Row key={`skeleton-${i}`} id={`skeleton-${i}`}>
                <Table.Cell>
                  <Skeleton className="h-4 w-3/4 rounded" />
                </Table.Cell>
                <Table.Cell>
                  <Skeleton className="mx-auto h-4 w-8 rounded" />
                </Table.Cell>
                <Table.Cell>
                  <Skeleton className="mx-auto h-4 w-8 rounded" />
                </Table.Cell>
                <Table.Cell>
                  <Skeleton className="mx-auto h-8 w-8 rounded" />
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
};
