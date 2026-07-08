import { cn } from "@/libs";
import type * as React from "react";
import { SLOT } from "./constants";
import type { ActionBarProps } from "./type";
import { ACTION_BAR_STYLES } from "./variable";

function hasSlot(value: React.ReactNode) {
  return value !== undefined && value !== null && value !== false;
}

export function ActionBar({
  className,
  leading,
  search,
  filters,
  actions,
  selectedCount,
  ...props
}: ActionBarProps) {
  const hasSelectedCount = typeof selectedCount === "number";

  return (
    <div
      data-slot={SLOT.ROOT}
      className={cn(ACTION_BAR_STYLES.root, className)}
      {...props}
    >
      {hasSlot(leading) && (
        <div data-slot={SLOT.LEADING} className={ACTION_BAR_STYLES.leading}>
          {leading}
        </div>
      )}

      {hasSlot(search) && (
        <div data-slot={SLOT.SEARCH} className={ACTION_BAR_STYLES.search}>
          {search}
        </div>
      )}

      {hasSlot(filters) && (
        <div data-slot={SLOT.FILTERS} className={ACTION_BAR_STYLES.filters}>
          {filters}
        </div>
      )}

      {hasSelectedCount && (
        <div
          data-slot={SLOT.SELECTED_COUNT}
          className={ACTION_BAR_STYLES.selectedCount}
          aria-live="polite"
        >
          {selectedCount} selected
        </div>
      )}

      {hasSlot(actions) && (
        <div data-slot={SLOT.ACTIONS} className={ACTION_BAR_STYLES.actions}>
          {actions}
        </div>
      )}
    </div>
  );
}

export type { ActionBarProps } from "./type";
export { ACTION_BAR_STYLES } from "./variable";
