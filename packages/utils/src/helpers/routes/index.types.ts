import {
  RoutesLayoutEnum,
  RoutesWrappersEnum,
  UserPermissionsEnum,
} from "../../enums";

export interface IRoutes<T = unknown> {
  path: string;
  element: T;
  layout?: RoutesLayoutEnum;
  wrappers?: Array<RoutesWrappersEnum>;
  permissions?: Array<UserPermissionsEnum>;
}

export interface IExportedRoutes<T = unknown> {
  path: string;
  routes: IRoutes<T>[];
}

export interface ICreateDynamicRoutesProps<T = unknown> {
  routeGroups: Array<{
    path: string;
    routes: Array<{
      path: string;
      element: T;
      layout?: RoutesLayoutEnum;
      wrappers?: Array<RoutesWrappersEnum>;
      permissions?: Array<UserPermissionsEnum>;
    }>;
  }>;
  withSuspense: (props: {
    element: T;
    layout?: RoutesLayoutEnum;
    wrappers?: Array<RoutesWrappersEnum>;
    permissions?: Array<UserPermissionsEnum>;
  }) => T;
}

export type WrapperFunction<T> = (
  children: T,
  extraProps?: Record<string, unknown>,
) => T;

export interface WrapperConfig<T> {
  wrapperMap: Record<string, WrapperFunction<T>>;
}
