import type { ReactNode } from "react";

import AppSidebarLayout from "../sidebar";

export function SidebarLayout({ children }: { children: ReactNode }) {
  return <AppSidebarLayout>{children}</AppSidebarLayout>;
}
