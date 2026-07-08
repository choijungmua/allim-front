"use client";

import { createContext, useContext, useState } from "react";
import { cn } from "@/libs";
import { RadioGroupItemProps, RadioGroupProps } from "./type";
import { RADIO_GROUP_STYLES } from "./variable";

type RadioGroupContextValue = {
  value?: string;
  setValue: (value: string) => void;
};

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

function Root({
  value,
  defaultValue,
  onValueChange,
  orientation = "horizontal",
  className,
  children,
  ...props
}: RadioGroupProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const currentValue = value ?? uncontrolledValue;

  const setValue = (nextValue: string) => {
    if (value === undefined) setUncontrolledValue(nextValue);
    onValueChange?.(nextValue);
  };

  return (
    <RadioGroupContext.Provider value={{ value: currentValue, setValue }}>
      <div
        role="radiogroup"
        data-slot="radio-group"
        data-orientation={orientation}
        className={cn(RADIO_GROUP_STYLES.root, className)}
        {...props}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

function Item({ value, label, disabled, className, children, ...props }: RadioGroupItemProps) {
  const context = useContext(RadioGroupContext);
  if (!context) throw new Error("RadioGroup.Item must be used within <RadioGroup>");

  const isChecked = context.value === value;
  const state = isChecked ? "checked" : "unchecked";

  return (
    <button
      type="button"
      role="radio"
      aria-checked={isChecked}
      data-slot="radio-group-item"
      data-state={state}
      disabled={disabled}
      className={cn("group/radio", RADIO_GROUP_STYLES.item, className)}
      onClick={() => context.setValue(value)}
      {...props}
    >
      <span data-state={state} className={RADIO_GROUP_STYLES.indicator}>
        <span className={RADIO_GROUP_STYLES.dot} />
      </span>
      {children ?? label ?? value}
    </button>
  );
}

export const RadioGroup = Object.assign(Root, { Item });
