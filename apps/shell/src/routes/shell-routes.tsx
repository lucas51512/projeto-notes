import { RoutesLayoutEnum, type IExportedRoutes } from "@repo/utils";
import type { ReactElement } from "react";
import { ErrorPage } from "../pages/error-page";
import { HomePage } from "../pages/home-page";
import { NotAuthorizedPage } from "../pages/not-authorized-page";
import { RootRedirectPage } from "../pages/root-redirect-page";

export const shellRoutes: IExportedRoutes<ReactElement> = {
  path: "/",
  routes: [
    {
      path: "",
      element: <RootRedirectPage />,
      layout: RoutesLayoutEnum.PLAIN,
    },
    {
      path: "/home",
      element: <HomePage />,
      layout: RoutesLayoutEnum.SIDEBAR,
      wrappers: [],
    },
    {
      path: "/not-authorized",
      element: <NotAuthorizedPage />,
      layout: RoutesLayoutEnum.PLAIN,
    },
    {
      path: "*",
      element: <ErrorPage />,
      layout: RoutesLayoutEnum.PLAIN,
    },
  ],
};
