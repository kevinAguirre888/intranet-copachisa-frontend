import { createBrowserRouter } from "react-router";

import { AuthLayout } from "@/features/auth/layouts/AuthLayout";
import DashboardLayout from "@/features/dashboard/layouts/DashboardLayout";
import LandingLayout from "@/features/landing/layouts/LandingLayout";

import AtraccionTalentoPage from "@/features/atraccion-talento/pages/AtraccionTalentoPage";
import { EvaluacionesPage } from "@/features/dashboard/evaluaciones/pages/EvaluacionesPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import { PrevisualizacionEvaluacionPage } from "@/features/dashboard/evaluaciones/pages/PrevisualizacionEvaluacionPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingLayout,
    children: [
      { index: true, Component: AtraccionTalentoPage }
    ]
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
      {
        path: "evaluaciones",
        children: [
          { index: true, Component: EvaluacionesPage },
          {
            path: ":idEvaluacion/previsualizacion",
            Component: PrevisualizacionEvaluacionPage,
          },
        ],
      },
    ]

  }
],
  {
    basename: import.meta.env.BASE_URL,
  },
);
