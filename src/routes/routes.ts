import { createBrowserRouter } from "react-router";

import { AuthLayout } from "@/features/auth/layouts/AuthLayout";
import { DashboardLayout } from "@/features/dashboard/layouts/DashboardLayout";
import { LandingLayout } from "@/features/landing/layouts/LandingLayout";

import { AtraccionTalentoPage } from "@/features/atraccion-talento/pages/AtraccionTalentoPage";
import { LoginPage } from "@/features/auth/pages/LoginPage";
import { CapitalHumanoPage } from "@/features/dashboard/capital-humano/pages/CapitalHumanoPage";
import DesempenoPage from "@/features/dashboard/desempeno/pages/DesempenoPage";
import { ObjetivosPage } from "@/features/dashboard/desempeno/cierre-objetivos/pages/ObjetivosPage";
import { HomePage } from "@/features/dashboard/landing/pages/HomePage";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: LandingLayout,
      children: [{ index: true, Component: AtraccionTalentoPage }],
    },
    {
      path: "auth",
      Component: AuthLayout,
      children: [
        {
          path: "login",
          Component: LoginPage,
        },
      ],
    },
    {
      path: "dashboard",
      Component: DashboardLayout,
      children: [
        { index: true, Component: HomePage },
        {
          path: "capital-humano",
          children: [
            { index: true, Component: CapitalHumanoPage },
            {
              path: "desempeno",
              children: [{ index: true, Component: DesempenoPage }],
            },
            {
              path: "objetivos",
              children: [{ index: true, Component: ObjetivosPage }],
            },
          ],
        },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
);
