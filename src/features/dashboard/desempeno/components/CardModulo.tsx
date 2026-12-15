import type { IconType } from "react-icons";
import { Link } from "react-router";

type CardModuloProps = {
  title: string;
  description: string;
  icon: IconType;
  to?: string;
  disabled?: boolean;
  weight?: string;
};

export const CardModulo = ({
  title,
  description,
  icon: Icon,
  to,
  disabled = false,
  weight,
}: CardModuloProps) => {
  const content = (
    <>
      <div className="flex w-full items-start justify-between gap-3">
        <span
          className={`inline-flex rounded-xl p-3 ${
            disabled ? "bg-slate-100" : "bg-copachisa"
          }`}
        >
          <Icon
            size={24}
            className={disabled ? "text-slate-400" : "text-[#25282A]"}
            aria-hidden="true"
          />
        </span>
        {(weight || disabled) && (
          <div className="flex items-center gap-2">
            {weight && (
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                  disabled
                    ? "bg-slate-100 text-slate-500"
                    : "bg-zinc-950 text-white"
                }`}
              >
                {weight}
              </span>
            )}
            {disabled && (
              <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500">
                Próximamente
              </span>
            )}
          </div>
        )}
      </div>

      <div className="min-w-0">
        <p
          className={`whitespace-nowrap text-base font-bold ${
            disabled ? "text-slate-500" : "text-[#25282A]"
          }`}
        >
          {title}
        </p>
        <p className="mt-1 text-slate-600">{description}</p>
      </div>
    </>
  );

  if (disabled) {
    return (
      <div
        aria-disabled="true"
        className="flex min-h-44 cursor-not-allowed flex-col items-start gap-3 rounded-2xl border border-slate-200 bg-white p-6 opacity-60"
      >
        {content}
      </div>
    );
  }

  return (
    <Link
      to={to ?? "/"}
      className="flex min-h-44 flex-col items-start gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-copachisa hover:shadow-lg"
    >
      {content}
    </Link>
  );
};
