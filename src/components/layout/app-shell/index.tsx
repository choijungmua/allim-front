import { cn } from "@/libs";
import type * as React from "react";
import { SLOT, APP_SHELL_VARIANTS } from "./constants";
import type { AppShellProps } from "./type";
import { APP_SHELL_STYLES } from "./variable";

function hasSlot(value: React.ReactNode) {
  return value !== undefined && value !== null && value !== false;
}

export function AppShell({
  className,
  sidebar,
  topbar,
  bottomNav,
  bottomNavLabel = "Bottom navigation",
  children,
  variant = APP_SHELL_VARIANTS.DEFAULT,
  sidebarCollapsed = false,
  mainAs = "main",
  ...props
}: AppShellProps) {
  const MainElement = mainAs;
  const bottomNavAccessibleName = bottomNavLabel?.trim() || "Bottom navigation";

  return (
    <div
      data-slot={SLOT.ROOT}
      data-variant={variant}
      data-sidebar-collapsed={sidebarCollapsed}
      className={cn(APP_SHELL_STYLES.root[variant], className)}
      {...props}
    >
      {hasSlot(sidebar) && (
        <aside
          data-slot={SLOT.SIDEBAR}
          className={cn(
            APP_SHELL_STYLES.sidebar,
            sidebarCollapsed
              ? APP_SHELL_STYLES.sidebarWidth.collapsed
              : APP_SHELL_STYLES.sidebarWidth.expanded,
          )}
        >
          {sidebar}
        </aside>
      )}

      <div className={APP_SHELL_STYLES.body}>
        {hasSlot(topbar) && (
          <header data-slot={SLOT.TOPBAR} className={APP_SHELL_STYLES.topbar}>
            {topbar}
          </header>
        )}

        <MainElement
          data-slot={SLOT.MAIN}
          className={cn(
            APP_SHELL_STYLES.main,
            APP_SHELL_STYLES.mainVariant[variant],
          )}
        >
          {children}
        </MainElement>

        {hasSlot(bottomNav) && (
          <nav
            aria-label={bottomNavAccessibleName}
            data-slot={SLOT.BOTTOM_NAV}
            className={APP_SHELL_STYLES.bottomNav}
          >
            {bottomNav}
          </nav>
        )}
      </div>
    </div>
  );
}

export type { AppShellProps } from "./type";
export { APP_SHELL_STYLES } from "./variable";
