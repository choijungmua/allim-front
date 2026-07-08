export const ACTION_BAR_STYLES = {
  root: "flex min-w-0 flex-col gap-3 border-y border-border-default bg-background py-3 text-text-strong md:flex-row md:items-center",
  leading: "flex min-w-0 shrink-0 items-center gap-2",
  search: "min-w-0 flex-1",
  filters: "flex min-w-0 flex-wrap items-center gap-2",
  selectedCount: "shrink-0 whitespace-nowrap text-sm font-medium text-text-normal",
  actions: "flex min-w-0 flex-wrap items-center gap-2 md:ml-auto md:justify-end",
} as const;
