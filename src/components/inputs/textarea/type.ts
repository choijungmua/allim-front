import { ComponentProps } from "react";
import { VariantProps } from "class-variance-authority";
import { textareaVariants } from "./variable";

export interface TextareaProps
  extends Omit<ComponentProps<"textarea">, "size">,
    VariantProps<typeof textareaVariants> {}
