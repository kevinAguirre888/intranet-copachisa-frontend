import { HomeBanner } from "../components/HomeBanner";
import { useState } from "react";

import { NewsSection } from "../components/NewsSection";
import { ShortcutsSection } from "../components/ShortcutsSection";

export const HomePage = () => {
  const [activeCategory, setActiveCategory] = useState("Todos");

  return (
    <main className="min-h-full bg-slate-100 py-8">
      <HomeBanner />

      <div className="mx-auto w-full max-w-7xl px-6">
        <section aria-labelledby="actualidad-titulo" className="mt-12">
          <div className="grid grid-cols-1 gap-x-8 gap-y-4 lg:grid-cols-12 lg:items-start">
            <NewsSection
              layout="header"
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
            <ShortcutsSection layout="header" />
          </div>

          <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <NewsSection
              layout="cards"
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
            <ShortcutsSection layout="cards" />
          </div>
        </section>

      </div>
    </main>
  );
};
