import { cva } from "class-variance-authority";

export const ALERT_STYLES = {
  title: "text-caption-1 font-semibold text-text-strong",
  description: "mt-1 text-caption-2 text-text-normal",
  action: "mt-3 flex flex-wrap gap-2",
} as const;

export const alertVariants = cva(
  "border-y px-4 py-3 text-caption-1",
  {
    variants: {
      variant: {
        default: "border-border-default bg-transparent",
        info: "border-border-default bg-bg-neutral",
        success: "border-border-default bg-transparent",
        warning: "border-border-default bg-bg-neutral",
        error: "border-border-default bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);
