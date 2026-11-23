import { createBrowserRouter } from "react-router";

import { AuthLayout } from "@/features/auth/layouts/AuthLayout";
import { DashboardLayout } from "@/features/dashboard/layouts/DashboardLayout";
import { LandingLayout } from "@/features/landing/layouts/LandingLayout";

import { AtraccionTalentoPage } from "@/features/atraccion-talento/pages/AtraccionTalentoPage";
import { LoginPage } from "@/features/auth/pages/LoginPage";
import HomePage from "@/features/home/pages/HomePage";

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
        /* {
        path: "evaluaciones",
        children: [
          { index: true, Component: EvaluacionesPage },
          {
            path: ":idEvaluacion/previsualizacion",
            Component: PrevisualizacionEvaluacionPage,
          },
        ],
      }, */
      ],
    },
    {
      path: "/home",
      Component: HomePage,
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
);
