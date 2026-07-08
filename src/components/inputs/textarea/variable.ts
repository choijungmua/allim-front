import { cva } from "class-variance-authority";

export const textareaVariants = cva(
  "flex w-full resize-y border text-caption-1 transition-colors placeholder:text-text-placeholder focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/35 disabled:cursor-not-allowed disabled:opacity-45 aria-invalid:border-error aria-invalid:ring-error/20",
  {
    variants: {
      variant: {
        default: "border-0 border-b border-border-default bg-transparent shadow-none",
        filled:
          "border-transparent bg-bg-neutral focus-visible:border-primary focus-visible:bg-transparent",
        flushed:
          "!rounded-none border-0 border-b border-border-default bg-transparent px-0 shadow-none focus-visible:border-primary focus-visible:ring-0",
      },
      size: {
        default: "min-h-24 px-3 py-2",
        sm: "min-h-20 px-2 py-1.5 text-caption-2",
        lg: "min-h-32 px-4 py-3",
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
