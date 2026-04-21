// import { Suspense, ReactNode } from "react";
// import {
//   RoutesLayoutEnum,
//   RoutesWrappersEnum,
//   UserPermissionsEnum,
// } from "@repo/utils/enums/index.ts";

// import { layouts } from "../layouts";
// import { applyWrappers } from "./react-wrappers";

// type RouteWrapperProps = {
//   element: ReactNode;
//   layout?: RoutesLayoutEnum;
//   wrappers?: Array<RoutesWrappersEnum>;
//   permissions?: UserPermissionsEnum[];
// };

// export const RouteWrapper = ({
//   element,
//   layout = RoutesLayoutEnum.PLAIN,
//   wrappers = [],
//   permissions = [],
// }: RouteWrapperProps) => {
//   const Layout = layouts[layout] || layouts.plain;

//   const content = applyWrappers(element, wrappers, { permissions });

//   return (
//     <Suspense fallback={<div>Loading...</div>}>
//       <Layout>{content}</Layout>
//     </Suspense>
//   );
// };
