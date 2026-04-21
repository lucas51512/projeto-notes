import { useRoutes } from "react-router-dom";
import { mergeRoutes, RoutesLayoutEnum } from "@repo/utils";
import type { IExportedRoutes } from "@repo/utils";
import type { ReactElement } from "react";
import PomodoroPage from "../features/pomodoro/pomodoro";
import DashboardPage from "../features/dashboard/dashboard";
import NotesPage from "../features/notes/notes";
import TasksPage from "../features/tasks/tasks";
import PlansPage from "../features/plans/plans";
import MetricsPage from "../features/metrics/metrics";
import RankingPage from "../features/ranking/ranking";
import SettingsPage from "../features/settings/settings";
import LoginPage from "../features/login/login";
import RegisterPage from "../features/register/register";
import AppSidebarLayout from "../../../shell/src/components/sidebar";

type MergedRoute = {
  path: string;
  element: ReactElement;
  layout?: RoutesLayoutEnum;
};

const appRoutes: IExportedRoutes<ReactElement> = {
  path: "/",
  routes: [
    {
      path: "/",
      element: <DashboardPage />,
      layout: RoutesLayoutEnum.SIDEBAR,
    },
    {
      path: "/pomodoro",
      element: <PomodoroPage />,
      layout: RoutesLayoutEnum.SIDEBAR,
    },
    {
      path: "/notes",
      element: <NotesPage />,
      layout: RoutesLayoutEnum.SIDEBAR,
    },
    {
      path: "/tasks",
      element: <TasksPage />,
      layout: RoutesLayoutEnum.SIDEBAR,
    },
    {
      path: "/plans",
      element: <PlansPage />,
      layout: RoutesLayoutEnum.SIDEBAR,
    },
    {
      path: "/metrics",
      element: <MetricsPage />,
      layout: RoutesLayoutEnum.SIDEBAR,
    },
    {
      path: "/ranking",
      element: <RankingPage />,
      layout: RoutesLayoutEnum.SIDEBAR,
    },
    {
      path: "/settings",
      element: <SettingsPage />,
      layout: RoutesLayoutEnum.SIDEBAR,
    },
    {
      path: "/login",
      element: <LoginPage />,
    },
    {
      path: "/register",
      element: <RegisterPage />,
    },
  ],
};

function withLayout(route: MergedRoute) {
  if (route.layout === RoutesLayoutEnum.SIDEBAR) {
    return {
      ...route,
      element: <AppSidebarLayout>{route.element}</AppSidebarLayout>,
    };
  }

  return route;
}

export const App = () => {
  const routes = (
    mergeRoutes<ReactElement>(appRoutes) as unknown as MergedRoute[]
  ).map(withLayout);

  return useRoutes(routes);
};
