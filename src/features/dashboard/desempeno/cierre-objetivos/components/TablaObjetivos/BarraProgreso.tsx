import { Meter } from "@heroui/react";

type ColorMeter = "danger" | "warning" | "success";

const colorPorProgreso = (porcentaje: number): ColorMeter => {
  if (porcentaje < 40) return "danger";
  if (porcentaje < 80) return "warning";
  return "success";
};

interface Props {
  value: number;
  label: string;
  color?: ColorMeter;
}

export const BarraProgreso = ({ value, label, color }: Props) => {
  const porcentaje = Math.min(100, Math.max(0, value)); // Garantiza en UI que la barra no baje de 0% ni suba de 100%

  return (
    <Meter
      aria-label={label}
      className="w-full"
      value={porcentaje}
      size="sm"
      color={color ?? colorPorProgreso(porcentaje)}
    >
      <Meter.Output />
      <Meter.Track className="bg-zinc-400/50">
        <Meter.Fill />
      </Meter.Track>
    </Meter>
  );
};
