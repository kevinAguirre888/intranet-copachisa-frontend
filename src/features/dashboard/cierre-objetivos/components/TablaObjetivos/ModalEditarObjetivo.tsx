import { useState } from "react";
import {
  Button,
  FieldError,
  Input,
  Label,
  Modal,
  Surface,
  TextField,
} from "@heroui/react";
import { MdOutlineTrackChanges } from "react-icons/md";
import type { ObjetivoRead } from "../../types/objetivos";

// Tipos de los parámetros del componente
type Props = {
  objetivo: ObjetivoRead | null;
  onCerrar: () => void;
  onGuardar: (idObjetivo: number, pesoCumplido: number) => Promise<void>;
};

/**
 * Modal con un formulario para editar un objetivo.
 * Solo el peso cumplido es editable; la descripción y el peso objetivo se muestran de forma informativa.
 *
 * Importante: el componente padre debe asignar `key` con el id del objetivo para reiniciar el formulario al cambiar de objetivo.
 *
 * @param objetivo - Objetivo a editar, null mantiene el modal cerrado.
 * @param onCerrar - Función que proporciona el componente padre para cerrar el modal.
 * @param onGuardar - Función que persiste el nuevo peso cumplido.
 */
export const ModalEditarObjetivo = ({ objetivo, onCerrar, onGuardar }: Props) => {
  const [pesoCumplido, setPesoCumplido] = useState(
    String(objetivo?.pesoCumplido ?? 0),
  ); // Copia del peso cumplido actual, el usuario edita la copia

  const pesoObjetivo = objetivo?.pesoObjetivo ?? 0;
  const valor = Number(pesoCumplido);
  // Debe ser un entero entre 0 y el peso objetivo
  const pesoInvalido =
    pesoCumplido.trim() === "" ||
    !Number.isInteger(valor) ||
    valor < 0 ||
    valor > pesoObjetivo;

  // TODO: Atrapar el error de onGuardar (try/catch) y mostrar el mensaje traducido sin cerrar el modal.
  const guardar = async () => {
    if (!objetivo || pesoInvalido) return;
    await onGuardar(objetivo.idObjetivo, valor);
    onCerrar();
  };

  return (
    <Modal
      isOpen={objetivo !== null}
      onOpenChange={(abierto) => !abierto && onCerrar()}
    >
      <Modal.Backdrop isDismissable={false}>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-neutral-200">
                <MdOutlineTrackChanges className="size-5" />
              </Modal.Icon>
              <Modal.Heading>Editar objetivo</Modal.Heading>
              <p className="mt-1.5 text-sm leading-5 text-muted">
                Solo puedes modificar el peso cumplido del objetivo.
              </p>
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <form className="flex flex-col gap-4">
                  <TextField
                    isDisabled
                    className="w-full"
                    name="descripcion"
                    variant="secondary"
                    value={objetivo?.descripcion ?? ""}
                  >
                    <Label>Descripción</Label>
                    <Input />
                  </TextField>
                  <TextField
                    isDisabled
                    className="w-full"
                    name="pesoObjetivo"
                    variant="secondary"
                    value={String(pesoObjetivo)}
                  >
                    <Label>Peso objetivo</Label>
                    <Input />
                  </TextField>
                  <TextField
                    className="w-full"
                    name="pesoCumplido"
                    type="number"
                    variant="secondary"
                    value={pesoCumplido}
                    onChange={setPesoCumplido}
                    isInvalid={pesoInvalido}
                  >
                    <Label>Peso cumplido</Label>
                    <Input
                      min={0}
                      max={pesoObjetivo}
                      step={1}
                      className="ring-copachisa/50"
                    />
                    <FieldError>
                      {`Debe ser un número entero entre 0 y ${pesoObjetivo}.`}
                    </FieldError>
                  </TextField>
                </form>
              </Surface>
            </Modal.Body>
            <Modal.Footer>
              <Button slot="close" variant="secondary" className="text-black">
                Cancelar
              </Button>
              <Button
                onPress={guardar}
                isDisabled={pesoInvalido}
                className="text-black bg-copachisa hover:bg-copachisa/85"
              >
                Actualizar objetivo
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};
