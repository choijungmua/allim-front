"use client";

import { KeyboardEvent, PointerEvent, useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/libs";
import { CustomScrollArea } from "@/components/display/custom-scrollbar";
import { SelectProps } from "./type";
import { SELECT_STYLES, selectTriggerVariants } from "./variable";

export function Select({
  options,
  value,
  defaultValue,
  placeholder = "Select option",
  label,
  name,
  disabled,
  variant,
  size,
  shape,
  className,
  onValueChange,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const [activeIndex, setActiveIndex] = useState(0);
  const currentValue = value ?? uncontrolledValue;

  const enabledOptions = useMemo(
    () => options.filter((option) => !option.disabled),
    [options]
  );
  const selectedOption = options.find((option) => option.value === currentValue);
  const triggerId = `${generatedId}-trigger`;
  const listboxId = `${generatedId}-listbox`;

  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (event: globalThis.PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isOpen]);

  const commitValue = (nextValue: string) => {
    if (disabled) return;
    if (value === undefined) setUncontrolledValue(nextValue);
    onValueChange?.(nextValue);
    setIsOpen(false);
  };

  const openSelect = () => {
    const selectedIndex = enabledOptions.findIndex((option) => option.value === currentValue);
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setIsOpen(true);
  };

  const moveActiveIndex = (direction: 1 | -1) => {
    if (enabledOptions.length === 0) return;
    setActiveIndex((previousIndex) => {
      const nextIndex = previousIndex + direction;
      if (nextIndex < 0) return enabledOptions.length - 1;
      if (nextIndex >= enabledOptions.length) return 0;
      return nextIndex;
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!isOpen) {
        openSelect();
        return;
      }
      moveActiveIndex(1);
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        openSelect();
        return;
      }
      moveActiveIndex(-1);
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!isOpen) {
        openSelect();
        return;
      }
      const activeOption = enabledOptions[activeIndex];
      if (activeOption) commitValue(activeOption.value);
    }

    if (event.key === "Escape") {
      event.preventDefault();
      setIsOpen(false);
    }
  };

  const handleOptionPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  return (
    <div ref={rootRef} data-slot="select" className={cn(SELECT_STYLES.root, className)} {...props}>
      {label ? (
        <span id={`${generatedId}-label`} data-slot="select-label" className={SELECT_STYLES.label}>
          {label}
        </span>
      ) : null}
      <div className={SELECT_STYLES.wrapper}>
        <button
          id={triggerId}
          type="button"
          role="combobox"
          aria-controls={listboxId}
          aria-expanded={isOpen}
          aria-labelledby={label ? `${generatedId}-label ${triggerId}` : undefined}
          disabled={disabled}
          data-slot="select-trigger"
          className={cn(selectTriggerVariants({ variant, size, shape }), "pr-9")}
          onClick={() => {
            if (isOpen) {
              setIsOpen(false);
              return;
            }
            openSelect();
          }}
          onKeyDown={handleKeyDown}
        >
          <span
            data-slot="select-value"
            className={cn(SELECT_STYLES.value, !selectedOption && SELECT_STYLES.placeholder)}
          >
            {selectedOption?.label ?? placeholder}
          </span>
        </button>
        <ChevronDown aria-hidden="true" className={SELECT_STYLES.icon} />
        {isOpen ? (
          <div id={listboxId} role="listbox" data-slot="select-content" className={SELECT_STYLES.content}>
            <CustomScrollArea
              orientation="vertical"
              className={SELECT_STYLES.scrollArea}
              viewportClassName={SELECT_STYLES.scrollViewport}
              contentClassName={SELECT_STYLES.scrollContent}
            >
              {options.map((option) => {
                const isSelected = option.value === currentValue;
                const isActive = enabledOptions[activeIndex]?.value === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    disabled={option.disabled}
                    data-slot="select-option"
                    data-state={isSelected ? "checked" : "unchecked"}
                    data-active={isActive}
                    className={cn(SELECT_STYLES.option, isActive && "bg-bg-neutral text-text-strong")}
                    onPointerDown={handleOptionPointerDown}
                    onClick={() => commitValue(option.value)}
                  >
                    <span className={SELECT_STYLES.optionBody}>
                      <span className={SELECT_STYLES.optionLabel}>{option.label}</span>
                      {option.description ? (
                        <span className={SELECT_STYLES.optionDescription}>{option.description}</span>
                      ) : null}
                    </span>
                    <Check data-state={isSelected ? "checked" : "unchecked"} className={SELECT_STYLES.check} />
                  </button>
                );
              })}
            </CustomScrollArea>
          </div>
        ) : null}
      </div>
      {name ? (
        <input
          type="hidden"
          name={name}
          value={currentValue ?? ""}
          data-slot="select-hidden-input"
          className={SELECT_STYLES.hiddenInput}
          readOnly
        />
      ) : null}
    </div>
  );
}
