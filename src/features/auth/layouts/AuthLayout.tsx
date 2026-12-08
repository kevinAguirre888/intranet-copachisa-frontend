import { Outlet } from "react-router";
import bgAuth from "@/assets/images/bg-auth.webp";

export const AuthLayout = () => {
  return (
    <div className="flex min-h-screen flex-col">

      <main
        className="relative flex min-h-screen flex-1 items-center justify-center bg-cover bg-center px-4 py-8"
        style={{ backgroundImage: `url(${bgAuth})` }}
      >
        <div className="absolute inset-0 bg-black/60" aria-hidden="true" />

        <div className="relative z-10 w-full max-w-5xl">
          <Outlet />
        </div>
      </main>

    </div>
  );
};