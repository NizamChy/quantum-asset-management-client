import type { ComponentType, ReactNode } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { Spinner } from "@/components/ui/states";
import { PrivateRoute } from "@/features/auth/PrivateRoute";
import HomePage from "@/features/home/HomePage";
import { AdminRoute } from "@/features/users/AdminRoute";
import { ErrorPage } from "./ErrorPage";
import { MainLayout } from "./MainLayout";

type Importer = () => Promise<{ default: ComponentType }>;
type Guard = ComponentType<{ children: ReactNode }>;

// Each page is downloaded when it is first visited.
const page = (path: string, load: Importer, Guard?: Guard) => ({
  path,
  lazy: async () => {
    const { default: Page } = await load();
    return {
      element: Guard ? (
        <Guard>
          <Page />
        </Guard>
      ) : (
        <Page />
      ),
    };
  },
});

// Addresses from the first version of the site.
const moved = (path: string, to: string) => ({ path, element: <Navigate to={to} replace /> });

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <Spinner />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { path: "/", element: <HomePage /> },
          page("/signin", () => import("@/features/auth/SignInPage")),
          page("/signup", () => import("@/features/auth/SignUpPage")),
          page("/profile", () => import("@/features/users/ProfilePage"), PrivateRoute),
          page("/assets", () => import("@/features/assets/AssetsPage"), PrivateRoute),
          page("/myassets", () => import("@/features/requests/MyAssetsPage"), PrivateRoute),
          page("/addasset", () => import("@/features/assets/AddAssetPage"), AdminRoute),
          page("/updateasset/:id", () => import("@/features/assets/EditAssetPage"), AdminRoute),
          page("/requests", () => import("@/features/requests/RequestsPage"), AdminRoute),
          page("/users", () => import("@/features/users/UsersPage"), AdminRoute),
          moved("/assetlist", "/assets"),
          moved("/updateasset", "/assets"),
          moved("/login", "/signin"),
          moved("/employeelogin", "/signin"),
          moved("/adminlogin", "/signin"),
          moved("/employeeregister", "/signup"),
          moved("/adminregister", "/signup"),
        ],
      },
    ],
  },
]);
