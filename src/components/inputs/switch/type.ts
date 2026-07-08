import { ComponentProps, ReactNode } from "react";

export interface SwitchProps
  extends Omit<ComponentProps<"button">, "defaultChecked" | "onChange" | "value"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: ReactNode;
}
