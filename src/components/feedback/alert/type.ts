import { ComponentProps, ReactNode } from "react";
import { VariantProps } from "class-variance-authority";
import { alertVariants } from "./variable";

export interface AlertProps
  extends Omit<ComponentProps<"div">, "title">,
    VariantProps<typeof alertVariants> {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}
