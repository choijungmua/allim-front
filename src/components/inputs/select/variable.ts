import { cva } from "class-variance-authority";

export const SELECT_STYLES = {
  root: "relative grid gap-1.5",
  label: "text-caption-3 font-medium text-text-caption",
  wrapper: "relative",
  value: "min-w-0 truncate text-left",
  placeholder: "text-text-placeholder",
  icon: "pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-text-caption",
  content:
    "absolute left-0 right-0 top-[calc(100%+0.25rem)] z-50 overflow-hidden border border-border-default bg-background text-caption-1 text-text-normal shadow-sm",
  scrollArea: "max-h-60",
  scrollViewport: "max-h-60",
  scrollContent: "py-1",
  option:
    "flex w-full cursor-pointer items-start justify-between gap-3 px-3 py-2 text-left transition-colors hover:bg-bg-neutral hover:text-text-strong focus-visible:bg-bg-neutral focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-45 data-[state=checked]:text-text-strong",
  optionBody: "grid min-w-0 gap-0.5",
  optionLabel: "truncate",
  optionDescription: "text-caption-3 text-text-caption",
  check: "mt-0.5 size-4 shrink-0 text-primary opacity-0 data-[state=checked]:opacity-100",
  hiddenInput: "hidden",
} as const;

export const selectTriggerVariants = cva(
  "flex w-full items-center justify-between gap-2 border text-caption-1 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/35 disabled:cursor-not-allowed disabled:opacity-45 aria-expanded:border-primary",
  {
    variants: {
      variant: {
        default: "border-0 border-b border-border-default bg-transparent shadow-none",
        filled:
          "border-transparent bg-bg-neutral hover:bg-bg-alternative focus-visible:border-primary focus-visible:bg-transparent",
        flushed:
          "!rounded-none border-0 border-b border-border-default bg-transparent px-0 shadow-none focus-visible:border-primary focus-visible:ring-0",
      },
      size: {
        default: "h-9 px-3 py-1",
        sm: "h-8 px-2 text-caption-2",
        lg: "h-10 px-4",
      },
      shape: {
        default: "rounded-none",
        square: "rounded-none",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      shape: "default",
    },
  }
);
