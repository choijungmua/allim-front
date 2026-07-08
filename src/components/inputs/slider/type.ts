import { ComponentProps, ReactNode } from "react";
import { VariantProps } from "class-variance-authority";
import { sliderRootVariants } from "./variable";

export interface SliderProps
  extends Omit<ComponentProps<"div">, "defaultValue" | "onChange">,
    VariantProps<typeof sliderRootVariants> {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  label?: ReactNode;
  name?: string;
  disabled?: boolean;
  showValue?: boolean;
  formatValue?: (value: number) => string;
  onValueChange?: (value: number) => void;
}
