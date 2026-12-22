import {
  MdDescription,
  MdOutline360,
  MdHelpOutline,
  MdOutlineTrackChanges,
  MdPeopleOutline,
  MdTrendingUp,
} from "react-icons/md";
import { useNavigate } from "react-router";

const shortcuts = [
  {
    label: "Objetivos",
    icon: MdOutlineTrackChanges,
    to: "/dashboard/capital-humano/objetivos",
  },
  {
    label: "Desempeño",
    icon: MdTrendingUp,
    to: "/dashboard/capital-humano/desempeno",
  },
  { label: "Evaluación 360°", icon: MdOutline360, disabled: true },
  { label: "Directorio", icon: MdPeopleOutline, disabled: true },
  { label: "Ayuda", icon: MdHelpOutline, disabled: true },
  { label: "Políticas", icon: MdDescription, disabled: true },
];

interface ShortcutsSectionProps {
  layout: "header" | "cards";
}

export const ShortcutsSection = ({ layout }: ShortcutsSectionProps) => {
  const navigate = useNavigate();

  if (layout === "header") {
    return (
      <div className="lg:col-span-4">
        <div className="border-l-4 border-copachisa pl-4">
          <p className="text-xs font-bold tracking-widest text-slate-400 uppercase">
            HERRAMIENTAS
          </p>
          <h2
            id="accesos-titulo"
            className="mt-1 text-2xl font-bold text-[#25282A]"
          >
            Accesos Rápidos
          </h2>
        </div>
      </div>
    );
  }

  return (
    <aside aria-labelledby="accesos-titulo" className="lg:col-span-4">
      <div className="grid w-full grid-cols-3 gap-x-4 gap-y-5">
        {shortcuts.map((shortcut) => {
          const Icon = shortcut.icon;
          return (
            <button
              key={shortcut.label}
              type="button"
              disabled={shortcut.disabled}
              className={`group flex flex-col items-center gap-2 text-center ${
                shortcut.disabled ? "cursor-not-allowed" : "cursor-pointer"
              }`}
              onClick={() => {
                if (shortcut.to) navigate(shortcut.to);
              }}
            >
              <span
                className={`flex aspect-square w-full max-w-24 items-center justify-center rounded-2xl transition-all duration-200 ${
                  shortcut.disabled
                    ? "bg-slate-200/70 text-slate-400"
                    : "bg-[#25282A] text-copachisa group-hover:-translate-y-1 group-hover:shadow-md"
                }`}
              >
                <Icon
                  aria-hidden="true"
                  className="text-2xl"
                />
              </span>
              <span
                className={`text-xs font-semibold leading-tight ${
                  shortcut.disabled ? "text-slate-400" : "text-[#25282A]"
                }`}
              >
                {shortcut.label}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};
