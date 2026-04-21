export const RoutesWrappersEnum = {
  AUTHENTICATION: "authentication",
} as const;

export type RoutesWrappersEnum =
  (typeof RoutesWrappersEnum)[keyof typeof RoutesWrappersEnum];

export const RoutesLayoutEnum = {
  SIDEBAR: "sidebar",
  PLAIN: "plain",
} as const;

export type RoutesLayoutEnum =
  (typeof RoutesLayoutEnum)[keyof typeof RoutesLayoutEnum];

export const UserPermissionsEnum = {
  CREATE_USER: "CREATE_USER",
  VIEW_USER: "VIEW_USER",
  /** Cognito group name */
  ADMINISTRATOR: "Administrator",
  OPERATOR: "Operator",
} as const;

export type UserPermissionsEnum =
  (typeof UserPermissionsEnum)[keyof typeof UserPermissionsEnum];
