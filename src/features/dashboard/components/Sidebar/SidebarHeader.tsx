import logoCopachisa from "@/assets/images/logo-copachisa-simbolo-blanco.png";
import { Link } from "react-router";

export const SidebarHeader = () => {
  return (
    <Link
      to="/dashboard"
      aria-label="Ir al dashboard"
      className="group flex items-center gap-3 rounded-xl border-b border-zinc-800 px-5 py-4 transition-all duration-200 hover:bg-white/5"
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-zinc-900 transition-transform duration-200 group-hover:scale-105 group-hover:ring-1 group-hover:ring-copachisa/50">
        <img
          src={logoCopachisa}
          alt="Logo Copachisa"
          className="size-7 object-contain"
        />
      </div>
      <div className="flex min-w-0 flex-1 items-center">
        <span className="whitespace-nowrap text-lg font-semibold text-white opacity-0 transition-[color,opacity] duration-200 group-hover:text-copachisa group-data-[expanded=true]/sidebar:opacity-100">
          Copachisa
        </span>
        <span className="ml-auto whitespace-nowrap text-[10px] text-slate-400 opacity-0 transition-opacity duration-200 group-data-[expanded=true]/sidebar:group-hover:opacity-100">
          Inicio
        </span>
      </div>
    </Link>
  );
};
