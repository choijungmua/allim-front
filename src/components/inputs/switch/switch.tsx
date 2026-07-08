"use client";

import { useId, useState } from "react";
import { cn } from "@/libs";
import { SwitchProps } from "./type";
import { SWITCH_STYLES } from "./variable";

export function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  label,
  disabled,
  className,
  id,
  ...props
}: SwitchProps) {
  const generatedId = useId();
  const switchId = id || generatedId;
  const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked);
  const isChecked = checked ?? uncontrolledChecked;
  const state = isChecked ? "checked" : "unchecked";

  const toggle = () => {
    if (disabled) return;

    const nextChecked = !isChecked;
    if (checked === undefined) setUncontrolledChecked(nextChecked);
    onCheckedChange?.(nextChecked);
  };

  const control = (
    <button
      id={switchId}
      type="button"
      role="switch"
      aria-checked={isChecked}
      data-slot="switch"
      data-state={state}
      disabled={disabled}
      className={cn(SWITCH_STYLES.control, className)}
      onClick={toggle}
      {...props}
    >
      <span data-slot="switch-thumb" data-state={state} className={SWITCH_STYLES.thumb} />
    </button>
  );

  if (!label) return control;

  return (
    <div className={SWITCH_STYLES.root}>
      {control}
      <label
        htmlFor={switchId}
        className={SWITCH_STYLES.label}
        onClick={(event) => {
          event.preventDefault();
          toggle();
        }}
      >
        {label}
      </label>
    </div>
  );
}
