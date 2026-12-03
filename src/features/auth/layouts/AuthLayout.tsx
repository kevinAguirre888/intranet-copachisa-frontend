import { Outlet } from "react-router";
import bgAuth from "@/assets/images/bg-auth.webp";

export const AuthLayout = () => {
  return (
    <div className="flex h-screen flex-col overflow-hidden">

      <main
        className="relative flex min-h-0 flex-1 items-center justify-center bg-cover bg-center px-4"
        style={{ backgroundImage: `url(${bgAuth})` }}
      >
        <div className="absolute inset-0 bg-black/60" aria-hidden="true" />

        <div className="relative z-10 w-full max-w-md">
          <Outlet />
        </div>
      </main>

    </div>
  );
};