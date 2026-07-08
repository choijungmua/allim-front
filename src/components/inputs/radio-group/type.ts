import { ComponentProps, ReactNode } from "react";

export interface RadioGroupProps extends Omit<ComponentProps<"div">, "onChange"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: "horizontal" | "vertical";
}

export interface RadioGroupItemProps extends Omit<ComponentProps<"button">, "value"> {
  value: string;
  label?: ReactNode;
}
