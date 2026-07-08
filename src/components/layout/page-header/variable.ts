export const PAGE_HEADER_STYLES = {
  root: "flex min-w-0 flex-col gap-4 bg-background py-6 text-text-strong",
  sticky:
    "sticky top-0 z-20 border-b border-border-default pt-[calc(1.5rem+env(safe-area-inset-top))]",
  breadcrumb: "min-w-0 text-sm text-text-caption",
  content:
    "grid min-w-0 gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-start",
  copy: "min-w-0",
  title: "min-w-0 text-2xl font-semibold leading-tight tracking-normal",
  description: "mt-2 max-w-3xl text-sm leading-6 text-text-normal",
  meta: "mt-3 flex min-w-0 flex-wrap items-center gap-2 text-xs text-text-caption",
  actions:
    "flex min-w-0 flex-wrap items-center gap-2 md:justify-end",
} as const;
