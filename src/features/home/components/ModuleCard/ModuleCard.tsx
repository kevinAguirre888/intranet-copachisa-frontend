import type { IconType } from "react-icons";
import { Link } from "react-router";

type ModuleCardProps = {
  title: string;
  description: string;
  icon: IconType;
  to?: string;
  disabled?: boolean;
};

const ModuleCard = ({
  title,
  description,
  icon: Icon,
  to,
  disabled = false,
}: ModuleCardProps) => {
  const content = (
    <>
      <span
        className={`inline-flex rounded-xl p-3 ${
          disabled ? "bg-slate-100" : "bg-copachisa/20"
        }`}
      >
        <Icon
          size={24}
          className={disabled ? "text-slate-400" : "text-[#25282A]"}
          aria-hidden="true"
        />
      </span>

      <div className="min-w-0">
        <p
          className={`whitespace-nowrap text-base font-bold ${
            disabled ? "text-slate-500" : "text-[#25282A]"
          }`}
        >
          {title}
        </p>
        <p className="mt-1 text-slate-600">
          {description}
        </p>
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

export default ModuleCard;