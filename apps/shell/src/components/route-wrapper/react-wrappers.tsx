import type { ReactNode } from "react";

import { createWrapperSystem } from "@repo/utils/helpers/routes/index.ts";

import { RoutesWrappersEnum } from "@repo/utils/enums/index.ts";
// import { WithAuthenticationWrapper } from "../wrappers/auth-wrapper";

const reactWrapperSystem = createWrapperSystem<ReactNode>();

export const { addWrapper, applyWrappers } = reactWrapperSystem;

addWrapper(
  RoutesWrappersEnum.AUTHENTICATION,
  (children, _extraProps) =>
    // <WithAuthenticationWrapper {...extraProps}>
    children,
  // </WithAuthenticationWrapper>
);
