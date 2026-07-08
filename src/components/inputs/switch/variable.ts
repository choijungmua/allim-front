export const SWITCH_STYLES = {
  root: "inline-flex items-center gap-2",
  control:
    "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-border-default bg-bg-neutral transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-45 data-[state=checked]:border-primary data-[state=checked]:bg-primary",
  thumb:
    "pointer-events-none block size-4 translate-x-1 rounded-full bg-background shadow-sm transition-transform data-[state=checked]:translate-x-5",
  label: "cursor-pointer select-none text-caption-1 text-text-normal",
} as const;
