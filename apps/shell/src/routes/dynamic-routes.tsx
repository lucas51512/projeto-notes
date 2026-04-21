import { createDynamicRoutes } from "@repo/utils/helpers/routes/index.ts";
// import { RouteWrapper } from "../components/route-wrapper";
import { shellRoutes } from "./shell-routes";

export const dynamicRoutes = createDynamicRoutes({
  routeGroups: [shellRoutes],
  // withSuspense: (routeProps) => <RouteWrapper {...routeProps} />,
  withSuspense: (routeProps) => routeProps.element,
});
