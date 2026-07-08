import { CONTENT_PANEL_DENSITIES, CONTENT_PANEL_VARIANTS } from "./constants";

export const CONTENT_PANEL_STYLES = {
  root: "min-w-0 rounded-none text-text-strong",
  variant: {
    [CONTENT_PANEL_VARIANTS.DEFAULT]: "bg-background",
    [CONTENT_PANEL_VARIANTS.MUTED]: "bg-bg-neutral",
    [CONTENT_PANEL_VARIANTS.BORDERED]: "border border-border-default bg-background",
  },
  density: {
    [CONTENT_PANEL_DENSITIES.DEFAULT]: "p-6",
    [CONTENT_PANEL_DENSITIES.COMPACT]: "p-4",
  },
  header:
    "mb-5 flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between",
  copy: "min-w-0",
  title: "text-base font-semibold leading-6 tracking-normal",
  description: "mt-1 text-sm leading-6 text-text-normal",
  actions: "flex min-w-0 flex-wrap items-center gap-2 sm:justify-end",
  content: "min-w-0 text-text-normal",
} as const;
