import { Button, Card, Modal } from "@heroui/react";
import { useState, type ReactNode } from "react";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";

import bgOficina from "@/assets/images/oficina-copachisa.webp";
import bgObjetivos from "@/assets/images/bg-home-objetivos.webp";

const newsFilters = [
  "Todos",
  "Comunicados",
  "Obras",
  "Eventos",
  "Cultura",
];

interface NewsItem {
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  content: ReactNode[];
}

const news: NewsItem[] = [
  {
    category: "Comunicados",
    date: "11 ENE 2027",
    title: "¡Bienvenido a la nueva Intranet Copachisa!",
    excerpt:
      "Conoce el nuevo portal corporativo y lo que ya está disponible en esta primera etapa.",
    image: bgOficina,
    content: [
      "Este espacio nace para convertirse en el punto de encuentro digital de toda la organización. Estamos construyéndolo por etapas para asegurar que cada herramienta sea clara, útil y fácil de usar.",
      <>
        <strong className="font-semibold text-[#25282A]">
          ¿Qué está disponible hoy?
        </strong>{" "}
        En esta primera fase, la intranet está habilitada principalmente para la
        gestión y evaluación de objetivos dentro del módulo de{" "}
        <strong className="font-semibold text-[#25282A]">
          Capital Humano → Administración del Desempeño
        </strong>
        .
      </>,
      <>
        <strong className="font-semibold text-[#25282A]">¿Qué sigue?</strong>{" "}
        Próximamente iremos incorporando nuevas herramientas, recursos y módulos
        para facilitar tu día a día. Te avisaremos por este mismo medio cada vez
        que se libere una nueva función.
      </>,
    ],
  },
  {
    category: "Cultura",
    date: "11 ENE 2027",
    title: "¿Cómo iniciar tu evaluación de objetivos?",
    excerpt:
      "Ingresa a Capital Humano o desde el acceso rápido de Objetivos para consultar tus metas y registrar avances.",
    image: bgObjetivos,
    content: [
      "Puedes ingresar de dos formas:",
      <>
        • <strong className="font-semibold text-[#25282A]">Menú lateral:</strong>{" "}
        selecciona <strong className="font-semibold text-[#25282A]">Capital Humano</strong>{" "}
        y después{" "}
        <strong className="font-semibold text-[#25282A]">
          Administración del Desempeño
        </strong>{" "}
        para ver los módulos disponibles.
      </>,
      <>
        • <strong className="font-semibold text-[#25282A]">Accesos Rápidos:</strong>{" "}
        entra directamente desde el panel derecho de esta pantalla.
      </>,
      "Una vez dentro, podrás consultar tus objetivos asignados, dar seguimiento a tus avances y completar tu evaluación.",
    ],
  },
];

interface NewsSectionProps {
  layout: "header" | "cards";
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export const NewsSection = ({
  layout,
  activeCategory,
  onCategoryChange,
}: NewsSectionProps) => {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const filteredNews =
    activeCategory === "Todos"
      ? news
      : news.filter((item) => item.category === activeCategory);

  if (layout === "header") {
    return (
      <div className="flex flex-wrap items-end justify-between gap-4 lg:col-span-8">
        <div>
          <div className="border-l-4 border-copachisa pl-4">
            <p className="text-xs font-bold tracking-widest text-slate-400 uppercase">
              ACTUALIDAD
            </p>
            <h2
              id="actualidad-titulo"
              className="mt-1 text-2xl font-bold text-[#25282A]"
            >
              Noticias y Comunicados
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {newsFilters.map((category) => (
            <button
              key={category}
              type="button"
              className={`cursor-pointer select-none rounded-full px-3 py-1 text-sm transition-colors ${
                activeCategory === category
                  ? "bg-copachisa font-semibold text-[#25282A]"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="lg:col-span-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredNews.map((item) => (
          <Card
            key={item.title}
            role="button"
            tabIndex={0}
            className="group cursor-pointer overflow-hidden border border-slate-200/80 bg-white p-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-copachisa hover:shadow-lg"
            onClick={() => setSelectedNews(item)}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget) return;

              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setSelectedNews(item);
              }
            }}
          >
            <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
              <img
                src={item.image}
                alt=""
                aria-hidden="true"
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <button
                type="button"
                className="absolute top-4 left-0 z-10 cursor-pointer rounded-r-md bg-copachisa px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#25282A] shadow-sm transition hover:brightness-95"
                onClick={(event) => {
                  event.stopPropagation();
                  onCategoryChange(item.category);
                }}
              >
                {item.category}
              </button>
            </div>
            <Card.Content className="gap-3 p-6">
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                {item.date}
              </p>
              <Card.Title className="text-xl font-bold text-[#25282A]">
                {item.title}
              </Card.Title>
              <p className="text-sm leading-relaxed text-slate-600">
                {item.excerpt}
              </p>
            </Card.Content>
            <Card.Footer className="px-6 pb-6">
              <span className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-slate-400 transition-colors group-hover:text-copachisa">
                <MdKeyboardDoubleArrowRight
                  aria-hidden="true"
                  className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
                />
              </span>
            </Card.Footer>
          </Card>
        ))}
        {filteredNews.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white/60 p-8 text-center">
            <p className="text-sm text-slate-600">
              Aún no hay publicaciones en esta categoría.
            </p>
            <button
              type="button"
              className="mt-4 cursor-pointer rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-[#25282A] transition-colors hover:bg-copachisa"
              onClick={() => onCategoryChange("Todos")}
            >
              Ver todas
            </button>
          </div>
        )}
      </div>

      <Modal
        isOpen={selectedNews !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) setSelectedNews(null);
        }}
      >
        <Modal.Backdrop>
          <Modal.Container placement="auto">
            <Modal.Dialog className="sm:max-w-2xl">
              <Modal.CloseTrigger />
              <Modal.Header>
                <p className="text-xs font-bold tracking-wide text-copachisa uppercase">
                  {selectedNews?.category}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-500 uppercase">
                  {selectedNews?.date}
                </p>
                <Modal.Heading className="mt-3 text-2xl font-bold text-[#25282A]">
                  {selectedNews?.title}
                </Modal.Heading>
              </Modal.Header>
              <Modal.Body className="space-y-4 p-6 text-sm leading-relaxed text-slate-600">
                {selectedNews?.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </Modal.Body>
              <Modal.Footer>
                <Button
                  variant="secondary"
                  className="bg-[#25282A] font-bold text-white"
                  onPress={() => setSelectedNews(null)}
                >
                  Cerrar
                </Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </div>
  );
};
