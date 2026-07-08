import { APP_SHELL_VARIANTS } from "./constants";

export const APP_SHELL_STYLES = {
  root: {
    [APP_SHELL_VARIANTS.DEFAULT]:
      "flex min-h-dvh flex-col bg-background text-text-strong md:flex-row",
    [APP_SHELL_VARIANTS.MAP]:
      "flex min-h-dvh flex-col overflow-hidden bg-background text-text-strong md:flex-row",
  },
  sidebar:
    "z-30 flex shrink-0 border-b border-border-default bg-background md:border-b-0 md:border-r",
  sidebarWidth: {
    expanded: "w-full md:w-72",
    collapsed: "w-full md:w-16",
  },
  body: "flex min-h-0 min-w-0 flex-1 flex-col",
  topbar:
    "z-20 shrink-0 border-b border-border-default bg-background pt-[env(safe-area-inset-top)]",
  main: "min-h-0 min-w-0 flex-1",
  mainVariant: {
    [APP_SHELL_VARIANTS.DEFAULT]: "overflow-auto",
    [APP_SHELL_VARIANTS.MAP]: "overflow-hidden",
  },
  bottomNav:
    "sticky bottom-0 z-40 shrink-0 border-t border-border-default bg-background pb-[env(safe-area-inset-bottom)] md:hidden",
} as const;
