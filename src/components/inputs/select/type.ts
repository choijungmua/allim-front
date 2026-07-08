import { ComponentProps, ReactNode } from "react";
import { VariantProps } from "class-variance-authority";
import { selectTriggerVariants } from "./variable";

export type SelectOption = {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
};

export interface SelectProps
  extends Omit<ComponentProps<"div">, "defaultValue" | "onChange">,
    VariantProps<typeof selectTriggerVariants> {
  options: readonly SelectOption[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  label?: ReactNode;
  name?: string;
  disabled?: boolean;
  onValueChange?: (value: string) => void;
}
