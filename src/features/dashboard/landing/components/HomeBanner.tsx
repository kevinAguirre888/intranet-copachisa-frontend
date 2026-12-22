import homeBanner from "@/assets/images/bg-home-banner.webp";

export const HomeBanner = () => {
  return (
    <section className="relative -mt-8 min-h-95 overflow-hidden bg-[#25282A]">
      <div className="grid min-h-95 grid-cols-1 md:grid-cols-[55%_45%]">
        <div className="relative z-10 flex items-center px-6 py-12 sm:px-10 lg:px-14">
          <div className="flex w-full max-w-2xl flex-col justify-center">
            <p className="text-xs font-extrabold tracking-widest text-copachisa uppercase sm:text-sm">
              PORTAL CORPORATIVO
            </p>

            <h1 className="mt-4 max-w-xl text-4xl/tight font-extrabold tracking-tight text-white lg:text-5xl/tight">
              Bienvenido a la Intranet de{" "}
              <span className="text-copachisa">Copachisa</span>
            </h1>
            <p className="mt-5 max-w-xl text-base/relaxed text-slate-200 sm:text-lg">
              Conecta con tus equipos, consulta información clave y encuentra
              todo lo que necesitas para trabajar mejor.
            </p>

          </div>
        </div>

        <div
          className="relative min-h-80 overflow-hidden md:min-h-95"
          style={{
            clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0 100%)",
          }}
        >
          <img
            src={homeBanner}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full scale-105 translate-x-2 object-cover object-center"
          />
          <svg
            aria-hidden="true"
            className="absolute inset-0 size-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <line
              x1="18"
              y1="0"
              x2="0"
              y2="100"
              strokeWidth="20"
              vectorEffect="non-scaling-stroke"
              className="stroke-copachisa"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};
