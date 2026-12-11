import { useState } from "react";
import { MdMoving, MdOutlineTrackChanges, MdOutline360, MdEmojiEvents, MdBalance } from "react-icons/md";
import { SidebarHeader } from "./SidebarHeader";
import { SidebarSection, type SidebarSectionProps } from "./SidebarSection";
import { SidebarUser } from "./SidebarUser";

const iconClass = "size-5 shrink-0";

const sections: SidebarSectionProps[] = [
  {
    title: "Capital Humano",
    items: [
      {
        label: "Desempeño",
        icon: <MdMoving className={iconClass} />,
        children: [
          {
            label: "Objetivos",
            icon: <MdOutlineTrackChanges className={iconClass} />,
            to: "/dashboard/capital-humano/objetivos",
          },
          {
            label: "Evaluación 360°",
            icon: <MdOutline360 className={iconClass} />,
          },
          {
            label: "Atracción de talento",
            icon: <MdEmojiEvents className={iconClass} />,
          },
          {
            label: "Portal de ética",
            icon: <MdBalance className={iconClass} />,
          },
        ],
      },
    ],
  },
];

export const Sidebar = () => {
  const [hover, setExpanded] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(new Set());
  const expanded = hover || menuAbierto;

  const cerrarDropdowns = () => {
    setExpanded(false);
    setExpandedKeys(new Set());
  };

  return (
    <div className="relative z-50 h-screen w-20 shrink-0">
      <aside
        data-expanded={expanded}
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={cerrarDropdowns}
        onFocus={() => setExpanded(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) cerrarDropdowns();
        }}
        className="group/sidebar absolute inset-y-0 left-0 flex w-20 flex-col overflow-hidden bg-zinc-950 transition-[width] duration-200 ease-out data-[expanded=true]:w-72 data-[expanded=true]:shadow-2xl"
      >
        <SidebarHeader />
        <nav
          aria-label="Principal"
          className="flex flex-1 flex-col gap-6 overflow-y-auto overflow-x-hidden p-4"
        >
          {sections.map((section) => (
            <SidebarSection
              key={section.title}
              {...section}
              expandedKeys={expandedKeys}
              onExpandedChange={setExpandedKeys}
            />
          ))}
        </nav>
        <SidebarUser onMenuOpenChange={setMenuAbierto} />
      </aside>
    </div>
  );
};
