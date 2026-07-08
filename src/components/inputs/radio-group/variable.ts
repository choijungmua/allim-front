export const RADIO_GROUP_STYLES = {
  root: "flex gap-2 data-[orientation=vertical]:flex-col data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:flex-wrap",
  item:
    "inline-flex min-h-8 items-center gap-2 rounded-none border border-border-default bg-transparent px-3 py-1.5 text-caption-1 text-text-normal transition-colors hover:bg-bg-neutral hover:text-text-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-45 data-[state=checked]:border-primary data-[state=checked]:text-text-strong",
  indicator:
    "flex size-3.5 shrink-0 items-center justify-center rounded-full border border-border-active data-[state=checked]:border-primary",
  dot: "hidden size-1.5 rounded-full bg-primary group-data-[state=checked]/radio:flex",
} as const;
