import { Card } from "@heroui/react";
import type { IconType } from "react-icons";
import { Link } from "react-router";

interface CardCHProps {
  title: string;
  description: string;
  icon: IconType;
  image: string;
  to?: string;
  disabled?: boolean;
}

export const CardCH = ({
  title,
  description,
  icon: Icon,
  image,
  to,
  disabled = false,
}: CardCHProps) => {
  const card = (
    <Card
      aria-disabled={disabled ? "true" : undefined}
      className={`group flex h-full min-h-87.5 flex-col overflow-hidden rounded-2xl bg-white p-0 ${
        disabled
          ? "cursor-not-allowed border border-slate-200 opacity-60"
          : "border border-slate-100 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-copachisa hover:shadow-lg"
      }`}
    >
      <div className="relative aspect-16/10 w-full shrink-0 overflow-hidden bg-slate-100">
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className={`h-full w-full object-cover transition-transform duration-300 ${
            disabled ? "grayscale" : "group-hover:scale-105"
          }`}
        />
        {disabled && (
          <span className="absolute top-3 right-3 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500 shadow-sm">
            Próximamente
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-start p-6">
        <span
          className={`relative z-10 -mt-15 mb-4 inline-flex w-fit rounded-xl p-3 ${
            disabled
              ? "bg-slate-100 text-slate-400"
              : "bg-copachisa text-[#25282A]"
          }`}
        >
          <Icon aria-hidden="true" className="size-6" />
        </span>

        <div>
          <h3
            className={`text-lg font-bold ${
              disabled ? "text-slate-500" : "text-[#25282A]"
            }`}
          >
            {title}
          </h3>
          <p className="mt-2 text-sm/relaxed text-slate-600">{description}</p>
        </div>
      </div>
    </Card>
  );

  if (disabled) {
    return card;
  }

  return (
    <Link to={to ?? "/"} className="block h-full">
      {card}
    </Link>
  );
};
