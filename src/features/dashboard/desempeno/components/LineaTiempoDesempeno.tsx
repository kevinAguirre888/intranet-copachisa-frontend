import { useState } from "react";
import logoGreatPlaceToWork from "@/assets/images/logo-great-place-to-work.png";

const processSteps = [
  {
    title: "Planeación de objetivos",
    description: "Define las metas y resultados esperados para el ciclo.",
  },
  {
    title: "Revisión de Objetivos y Estructura",
    description: "Revisa los objetivos y su alineación con la estructura.",
  },
  {
    title: "Evaluación 360°",
    description: "Recopila perspectivas de las personas con quienes colaboras.",
  },
  {
    title: "Evaluación de objetivos",
    description: "Valora el avance y cumplimiento de los objetivos definidos.",
  },
  {
    title: "Calibración",
    description: "Alinea los criterios de evaluación y la consistencia de resultados.",
  },
  {
    title: "Retroalimentación",
    description: "Comparte resultados y oportunidades de desarrollo.",
  },
];

export const LineaTiempoDesempeno = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      aria-label="Etapas del proceso de desempeño"
      className="mb-5 overflow-hidden rounded-2xl border border-slate-200 bg-white px-8 py-6 shadow-sm"
    >
      <h2 className="mb-4 inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold tracking-wider text-slate-500 uppercase">
        Ciclo de desempeño
      </h2>

      <div className="overflow-x-auto scroll-smooth">
        <div className="relative min-w-[720px]">
          <svg
            aria-hidden="true"
            className="absolute inset-x-0 top-0 z-0 h-[104px] w-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 -24 720 104"
          >
            <path
              d="M60 40H180 M300 40H660"
              stroke="var(--color-copachisa)"
              strokeLinecap="round"
              strokeWidth={3}
            />
            <path
              d="M180 40C210 -20 270 -20 300 40"
              stroke="var(--color-copachisa)"
              strokeLinecap="round"
              strokeWidth={3}
            />
          </svg>

          <img
            alt="Great Place To Work"
            className="absolute left-1/3 top-10 z-20 size-12 -translate-x-1/2 rounded-md object-contain shadow-sm"
            src={logoGreatPlaceToWork}
          />

          <ol className="relative z-10 grid grid-cols-6 items-start">
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col items-center text-center"
              >
                <button
                  type="button"
                  aria-label={`Paso ${index + 1}: ${step.title}`}
                  aria-pressed={activeStep === index}
                  className={`mt-11 flex size-10 cursor-pointer items-center justify-center rounded-full bg-copachisa text-lg font-bold text-[#25282A] transition-all duration-200 hover:scale-110 hover:ring-4 hover:ring-copachisa/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25282A] ${
                    activeStep === index ? "ring-4 ring-copachisa/30" : ""
                  }`}
                  onClick={() => setActiveStep(index)}
                  onFocus={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                >
                  {index + 1}
                </button>
                <span className="mt-2 max-w-28 text-xs leading-snug text-[#25282A]">
                  {step.title}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div
        aria-live="polite"
        className="mt-5 min-h-16 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
      >
        <p className="text-sm font-semibold text-[#25282A]">
          {processSteps[activeStep].title}
        </p>
        <p className="mt-1 text-sm text-slate-600">
          {processSteps[activeStep].description}
        </p>
      </div>
    </section>
  );
};
