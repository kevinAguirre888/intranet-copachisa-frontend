import { MdMoving, MdOutlineWorkOutline, MdOutlineAccountBalance } from "react-icons/md";
import bgDesempeno from "@/assets/images/bg-ch-desempeno.webp";
import bgTalento from "@/assets/images/bg-ch-talento.webp";
import bgEtica from "@/assets/images/bg-ch-etica.webp";
import { BannerCH } from "../components/BannerCH";
import { CardCH } from "../components/CardCH";

const modules = [
  {
    title: "Administración del Desempeño",
    description:
      "Consulta el ciclo anual, define tus metas SMART y da seguimiento a tu evaluación.",
    icon: MdMoving,
    image: bgDesempeno,
    to: "/dashboard/capital-humano/desempeno",
  },
  {
    title: "Atracción de Talento",
    description:
      "Explora vacantes internas, programas de referidos y oportunidades de crecimiento en nuestros proyectos.",
    icon: MdOutlineWorkOutline,
    image: bgTalento,
    disabled: true,
  },
  {
    title: "Portal de Ética",
    description:
      "Accede a nuestro código de conducta, valores corporativos y canales de comunicación.",
    icon: MdOutlineAccountBalance,
    image: bgEtica,
    disabled: true,
  },
];

export const CapitalHumanoPage = () => {
  return (
    <main className="min-h-[calc(100vh-0px)] bg-slate-100 px-4 py-8 sm:px-6 lg:px-8 [@media(min-height:900px)]:flex [@media(min-height:900px)]:items-center [@media(min-height:900px)]:pt-0 [@media(min-height:900px)]:pb-0">
      <div className="mx-auto w-full max-w-7xl">
        <BannerCH />

        <section aria-labelledby="capital-humano-modules">
          <div className="mt-10 mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between [@media(min-height:900px)]:mt-6 [@media(min-height:900px)]:mb-4">
            <div className="border-l-4 border-copachisa pl-4">
              <p className="text-xs font-bold tracking-widest text-slate-400 uppercase">
                MÓDULOS DISPONIBLES
              </p>
              <h2
                id="capital-humano-modules"
                className="text-2xl font-bold text-[#25282A]"
              >
                Herramientas y Espacios
              </h2>
            </div>
            <div className="inline-flex shrink-0 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2 shadow-2xs">
              <span className="text-xs font-medium text-slate-600">
                Ciclo Activo
              </span>
              <span
                aria-hidden="true"
                className="h-4 w-px bg-slate-200"
              />
              <span className="text-xs font-extrabold tracking-wide text-[#25282A]">
                2026
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {modules.map((module) => (
              <CardCH key={module.title} {...module} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
