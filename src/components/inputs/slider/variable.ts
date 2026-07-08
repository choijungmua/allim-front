import { cva } from "class-variance-authority";

export const SLIDER_STYLES = {
  root: "grid gap-2",
  labelRow: "flex items-center justify-between gap-3",
  label: "text-caption-3 font-medium text-text-caption",
  value: "text-caption-3 font-medium text-text-normal",
  track:
    "relative w-full overflow-hidden rounded-full bg-bg-alternative data-[disabled=true]:opacity-45",
  range: "absolute left-0 top-0 h-full rounded-full bg-primary",
  thumb:
    "absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary bg-background shadow-none transition-colors group-focus-visible/slider:ring-2 group-focus-visible/slider:ring-primary/30 data-[disabled=true]:border-border-active data-[disabled=true]:bg-bg-disabled",
  hiddenInput: "hidden",
} as const;

export const sliderRootVariants = cva(
  "group/slider relative flex w-full touch-none select-none items-center outline-none disabled:pointer-events-none",
  {
    variants: {
      size: {
        sm: "h-5",
        default: "h-6",
        lg: "h-7",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

export const sliderTrackVariants = cva(SLIDER_STYLES.track, {
  variants: {
    size: {
      sm: "h-1",
      default: "h-1.5",
      lg: "h-2",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export const sliderThumbVariants = cva(SLIDER_STYLES.thumb, {
  variants: {
    size: {
      sm: "size-3",
      default: "size-4",
      lg: "size-5",
    },
  },
  defaultVariants: {
    size: "default",
  },
});
