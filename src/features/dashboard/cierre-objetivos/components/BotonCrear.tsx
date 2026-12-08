import { Button } from "@heroui/react";
import { MdOutlineTrackChanges } from "react-icons/md";

export const BotonCrear = () => {
  return (
    <Button
      isDisabled
      className="text-black bg-copachisa hover:bg-copachisa/85"
    >
      <MdOutlineTrackChanges />
      Crear objetivo
    </Button>
  );
};
