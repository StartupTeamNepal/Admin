import React from "react";
import type { RouteObject } from "react-router-dom";
// import { Outlet, Navigate } from 'react-router-dom';
import { LazyRoute } from "@/routes/LazyRoute";

const LazySettingsHome = React.lazy(
  () => import("@/features/Settings/pages/SettingsHome"),
);

export const SettingsRoutes: RouteObject[] = [
  {
    path: "/settings",
    element: (
      <LazyRoute>
        <LazySettingsHome />
      </LazyRoute>
    ),
  },
];
