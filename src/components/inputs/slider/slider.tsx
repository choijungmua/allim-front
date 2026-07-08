"use client";

import { KeyboardEvent, PointerEvent, useId, useRef, useState } from "react";
import { cn } from "@/libs";
import { SliderProps } from "./type";
import {
  SLIDER_STYLES,
  sliderRootVariants,
  sliderThumbVariants,
  sliderTrackVariants,
} from "./variable";

const getPrecision = (step: number) => {
  const [, decimals = ""] = String(step).split(".");
  return decimals.length;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const snapValue = (value: number, min: number, max: number, step: number) => {
  const snapped = min + Math.round((value - min) / step) * step;
  return Number(clamp(snapped, min, max).toFixed(getPrecision(step)));
};

export function Slider({
  value,
  defaultValue = 0,
  min = 0,
  max = 100,
  step = 1,
  label,
  name,
  disabled,
  showValue = false,
  formatValue = (nextValue) => `${nextValue}`,
  onValueChange,
  size,
  className,
  ...props
}: SliderProps) {
  const generatedId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const currentValue = snapValue(value ?? uncontrolledValue, min, max, step);
  const percent = max === min ? 0 : ((currentValue - min) / (max - min)) * 100;

  const commitValue = (nextValue: number) => {
    if (disabled) return;
    const snappedValue = snapValue(nextValue, min, max, step);
    if (value === undefined) setUncontrolledValue(snappedValue);
    onValueChange?.(snappedValue);
  };

  const updateFromPointer = (clientX: number) => {
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect) return;
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    commitValue(min + ratio * (max - min));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromPointer(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (disabled || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    updateFromPointer(event.clientX);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;

    const increments: Record<string, number> = {
      ArrowRight: step,
      ArrowUp: step,
      ArrowLeft: -step,
      ArrowDown: -step,
      PageUp: step * 10,
      PageDown: -step * 10,
    };

    if (event.key === "Home") {
      event.preventDefault();
      commitValue(min);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      commitValue(max);
      return;
    }

    if (event.key in increments) {
      event.preventDefault();
      commitValue(currentValue + increments[event.key]);
    }
  };

  return (
    <div data-slot="slider-field" className={cn(SLIDER_STYLES.root, className)} {...props}>
      {label || showValue ? (
        <div className={SLIDER_STYLES.labelRow}>
          {label ? (
            <span id={`${generatedId}-label`} className={SLIDER_STYLES.label}>
              {label}
            </span>
          ) : null}
          {showValue ? (
            <span data-slot="slider-value" className={SLIDER_STYLES.value}>
              {formatValue(currentValue)}
            </span>
          ) : null}
        </div>
      ) : null}
      <div
        ref={rootRef}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-labelledby={label ? `${generatedId}-label` : undefined}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={currentValue}
        aria-disabled={disabled}
        data-slot="slider"
        data-disabled={disabled}
        className={sliderRootVariants({ size })}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onKeyDown={handleKeyDown}
      >
        <div data-slot="slider-track" data-disabled={disabled} className={sliderTrackVariants({ size })}>
          <div data-slot="slider-range" className={SLIDER_STYLES.range} style={{ width: `${percent}%` }} />
        </div>
        <span
          data-slot="slider-thumb"
          data-disabled={disabled}
          className={sliderThumbVariants({ size })}
          style={{ left: `${percent}%` }}
        />
      </div>
      {name ? (
        <input
          type="hidden"
          name={name}
          value={currentValue}
          data-slot="slider-hidden-input"
          className={SLIDER_STYLES.hiddenInput}
          readOnly
        />
      ) : null}
    </div>
  );
}
