import bgCH from "@/assets/images/bg-ch.webp";

export const BannerCH = () => {
  return (
    <section className="relative min-h-97.5 overflow-hidden rounded-3xl bg-cover bg-center shadow-sm">
      <img
        alt=""
        aria-hidden="true"
        className="absolute inset-0 size-full object-cover"
        src={bgCH}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-black/80 via-black/65 to-black/25"
      />

      <div className="relative flex min-h-97.5 items-center px-6 py-10 sm:px-10 lg:px-14">
        <div className="max-w-3xl">
          <div className="-ml-6 inline-flex rounded-r-xl bg-copachisa py-2.5 pr-6 pl-6 text-base font-extrabold tracking-wide text-[#25282A] uppercase sm:-ml-10 sm:pl-10 sm:text-lg lg:-ml-14 lg:pl-14">
            CAPITAL HUMANO
          </div>
          <h1 className="mt-5 text-4xl/tight font-extrabold tracking-tight text-white sm:text-5xl/tight">
            Impulsamos tu{" "}
            <span className="text-copachisa">desarrollo</span>, fortalecemos
            nuestro <span className="text-copachisa">equipo</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-base/relaxed text-slate-200 sm:text-lg">
            Explora las herramientas de crecimiento profesional y cultura
            organizacional diseñadas para ti.
          </p>

        </div>
      </div>
    </section>
  );
};
