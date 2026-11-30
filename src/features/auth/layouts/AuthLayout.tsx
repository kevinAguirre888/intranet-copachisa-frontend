import { Outlet } from "react-router";
import bgHero from "@/assets/images/bg-seccion-hero.webp";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

export const AuthLayout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main
        className="relative flex min-h-[calc(100vh+1rem)] flex-1 items-center justify-center bg-cover bg-center px-4 py-20"
        style={{ backgroundImage: `url(${bgHero})` }}
      >
        <div className="absolute inset-0 bg-black/60" aria-hidden="true" />

        <div className="relative z-10 w-full max-w-md">
          <Outlet />
        </div>
      </main>

      <Footer />
    </div>
  );
};