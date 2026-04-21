import { RoutesWrappersEnum } from "../../enums";
import {
  type WrapperFunction,
  type ICreateDynamicRoutesProps,
  type IExportedRoutes,
} from "./index.types";

function createDynamicRoutes<T>({
  routeGroups,
  withSuspense,
}: ICreateDynamicRoutesProps<T>): Array<{ path: string; element: T }> {
  return routeGroups.flatMap(({ path, routes }) =>
    routes.map(({ path: subPath, element, layout, wrappers, permissions }) => ({
      path: `/${path}${subPath}`,
      element: withSuspense({ element, layout, wrappers, permissions }),
    })),
  );
}

function mergeRoutes<T>(
  exportedRoutes: IExportedRoutes<T>,
): Array<{ path: string; element: T }> {
  return exportedRoutes.routes.map(
    ({ path, element, layout, wrappers, permissions }) => ({
      path: `${exportedRoutes.path}/${path}`.replace(/\/+/g, "/"),
      element,
      layout,
      wrappers,
      permissions,
    }),
  );
}

function hasValidExtraProps(extraProps?: Record<string, unknown>): boolean {
  if (!extraProps || typeof extraProps !== "object") return false;
  return Object.entries(extraProps).some(
    ([, value]) =>
      value !== undefined &&
      value !== null &&
      !(Array.isArray(value) && value.length === 0),
  );
}

function createWrapperSystem<T>() {
  const wrapperMap: Record<string, WrapperFunction<T>> = {};

  return {
    addWrapper(name: string, wrapper: WrapperFunction<T>) {
      wrapperMap[name] = wrapper;
      return this;
    },

    applyWrappers(
      element: T,
      wrapperKeys: Array<RoutesWrappersEnum>,
      extraProps?: Record<string, unknown>,
    ): T {
      return wrapperKeys.reduce((acc, key) => {
        const wrapper = wrapperMap[key];
        if (!wrapper) return acc;
        return hasValidExtraProps(extraProps)
          ? wrapper(acc, extraProps)
          : wrapper(acc);
      }, element);
    },

    getWrapperMap(): Readonly<typeof wrapperMap> {
      return wrapperMap;
    },
  };
}

export {
  type ICreateDynamicRoutesProps,
  createDynamicRoutes,
  type IExportedRoutes,
  mergeRoutes,
  createWrapperSystem,
};
