import type { ReactNode } from "react";
import { NavLink } from "react-router";
import { Accordion, Button, buttonVariants } from "@heroui/react";
import { MdKeyboardArrowDown } from "react-icons/md";

const baseClass =
  "justify-start gap-3 rounded-lg border border-transparent px-3.5 text-sm font-medium";
const inactiveClass =
  "bg-transparent text-zinc-400 hover:bg-zinc-900 hover:text-white";
const labelClass =
  "whitespace-nowrap opacity-0 transition-opacity group-data-[expanded=true]/sidebar:opacity-100";
const activeClass = "border-zinc-800 bg-zinc-900 text-white";

interface SidebarItemProps {
  label: string;
  icon: ReactNode;
  to?: string;
  children?: SidebarItemProps[];
}

interface SidebarItemStateProps {
  expandedKeys: Set<string>;
  onExpandedChange: (keys: Set<string>) => void;
}

const SidebarItem = ({
  label,
  icon,
  to,
  children,
  expandedKeys,
  onExpandedChange,
}: SidebarItemProps & SidebarItemStateProps) => {
  if (children) {
    return (
      <Accordion
        hideSeparator
        className="w-full"
        expandedKeys={expandedKeys}
        onExpandedChange={(keys) =>
          onExpandedChange(new Set([...keys].map(String)))
        }
      >
        <Accordion.Item id={label} className="border-none">
          <Accordion.Heading>
            <Accordion.Trigger
              className={`${baseClass} ${inactiveClass} h-auto w-full py-2.5`}
            >
              {icon}
              <span className={labelClass}>{label}</span>
              <Accordion.Indicator className="ms-auto size-4 shrink-0 text-zinc-500 opacity-0 group-data-[expanded=true]/sidebar:opacity-100">
                <MdKeyboardArrowDown />
              </Accordion.Indicator>
            </Accordion.Trigger>
          </Accordion.Heading>
          <Accordion.Panel>
            <Accordion.Body className="px-0 pb-0 pt-1 text-inherit">
              <ul className="ml-6 flex flex-col gap-1 border-l border-zinc-800 pl-2">
                {children.map((child) => (
                  <li key={child.label}>
                    <SidebarItem
                      {...child}
                      expandedKeys={expandedKeys}
                      onExpandedChange={onExpandedChange}
                    />
                  </li>
                ))}
              </ul>
            </Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    );
  }

  if (!to) {
    return (
      <Button
        variant="ghost"
        fullWidth
        className={`${baseClass} ${inactiveClass}`}
      >
        {icon}
        <span className={labelClass}>{label}</span>
      </Button>
    );
  }

  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `${buttonVariants({ variant: "ghost", fullWidth: true })} ${baseClass} ${
          isActive ? activeClass : inactiveClass
        }`
      }
    >
      {icon}
      <span className={labelClass}>{label}</span>
    </NavLink>
  );
};

export interface SidebarSectionProps {
  title: string;
  items: SidebarItemProps[];
}

interface SidebarSectionStateProps extends SidebarItemStateProps {}

export const SidebarSection = ({
  title,
  items,
  expandedKeys,
  onExpandedChange,
}: SidebarSectionProps & SidebarSectionStateProps) => {
  return (
    <div className="flex flex-col gap-1">
      <h2 className="whitespace-nowrap px-3 pb-1 text-xs font-medium text-zinc-500 opacity-0 transition-opacity group-data-[expanded=true]/sidebar:opacity-100">
        {title}
      </h2>
      <ul className="flex flex-col gap-1">
        {items.map((item) => (
          <li key={item.label}>
            <SidebarItem
              {...item}
              expandedKeys={expandedKeys}
              onExpandedChange={onExpandedChange}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};
