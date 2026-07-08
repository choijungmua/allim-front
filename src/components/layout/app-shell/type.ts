import type * as React from "react";

export interface AppShellProps extends React.ComponentProps<"div"> {
  sidebar?: React.ReactNode;
  topbar?: React.ReactNode;
  bottomNav?: React.ReactNode;
  bottomNavLabel?: string;
  children: React.ReactNode;
  variant?: "default" | "map";
  sidebarCollapsed?: boolean;
  mainAs?: "main" | "div";
}
