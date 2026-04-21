import { createBrowserRouter, useRoutes } from "react-router-dom";
import { dynamicRoutes } from "./dynamic-routes";

const router = createBrowserRouter([...dynamicRoutes]);

export function ShellApp() {
  return useRoutes(dynamicRoutes);
}
