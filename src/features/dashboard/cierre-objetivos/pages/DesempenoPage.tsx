import { MdOutlineTrackChanges, MdPeople, MdSchool, MdWork } from "react-icons/md";
import { CardModulo } from "@/features/dashboard/cierre-objetivos/components/CardModulo";

const modules = [
  {
    title: "Cierre de objetivos",
    description: "Registra y califica el cumplimiento de tus objetivos anuales",
    icon: MdOutlineTrackChanges,
    to: "/dashboard/capital-humano/objetivos",
  },
  {
    title: "Evaluación 360",
    description: "Responde tu encuesta",
    icon: MdPeople,
    disabled: true,
  },
  {
    title: "Módulo 3",
    description: "TBD",
    icon: MdSchool,
    disabled: true,
  },
  {
    title: "Módulo 4",
    description: "TBD",
    icon: MdWork,
    disabled: true,
  },
];

const DesempenoPage = () => {
  return (
    <>
      <main className="flex min-h-[calc(100vh-5.5rem)] items-center bg-slate-100 px-4 py-12">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-6 text-left">
            <p className="inline-flex rounded-full bg-copachisa px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#25282A]">
              Capital humano
            </p>
            <h1 className="mt-3 text-3xl/tight font-bold tracking-tight text-[#25282A] sm:text-4xl">
              Desempeño
            </h1>
            <p className="mt-2 text-slate-600">
              Selecciona un criterio de evaluación
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
            {modules.map((module) => (
              <CardModulo key={module.title} {...module} />
            ))}
          </div>
        </div>
      </main>
    </>
  );
};

export default DesempenoPage;