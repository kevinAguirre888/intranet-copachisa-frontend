import type { ReactNode } from "react";
import { NavLink } from "react-router";
import { buttonVariants } from "@heroui/react";

const baseClass =
  "group justify-start gap-3 rounded-lg border border-transparent px-3.5 text-sm font-medium transition-all duration-200";
const inactiveClass =
  "bg-transparent text-slate-400 hover:bg-white/5 hover:text-white";
const labelClass =
  "whitespace-nowrap opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-data-[expanded=true]/sidebar:opacity-100";

interface SidebarItemProps {
  label: string;
  icon: ReactNode;
  to: string;
}

const SidebarItem = ({ label, icon, to }: SidebarItemProps) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `${buttonVariants({ variant: "ghost", fullWidth: true })} ${baseClass} ${
          isActive
            ? "bg-transparent text-white hover:bg-white/5 hover:text-white"
            : inactiveClass
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={`transition-all duration-200 group-hover:scale-110 group-hover:text-copachisa ${
              isActive ? "text-copachisa" : ""
            }`}
          >
            {icon}
          </span>
          <span className={labelClass}>{label}</span>
        </>
      )}
    </NavLink>
  );
};

export interface SidebarSectionProps {
  title: string;
  items: SidebarItemProps[];
}

export const SidebarSection = ({ title, items }: SidebarSectionProps) => {
  return (
    <div className="flex flex-col gap-1">
      <h2 className="whitespace-nowrap px-3 pb-1 text-xs font-medium text-zinc-500 opacity-0 transition-opacity group-data-[expanded=true]/sidebar:opacity-100">
        {title}
      </h2>
      <ul className="flex flex-col gap-1">
        {items.map((item) => (
          <li key={item.label}>
            <SidebarItem {...item} />
          </li>
        ))}
      </ul>
    </div>
  );
};
