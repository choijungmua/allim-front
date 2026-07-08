import { cn } from "@/libs";
import type * as React from "react";
import {
  CONTENT_PANEL_DENSITIES,
  CONTENT_PANEL_VARIANTS,
  SLOT,
} from "./constants";
import type { ContentPanelProps } from "./type";
import { CONTENT_PANEL_STYLES } from "./variable";

function hasSlot(value: React.ReactNode) {
  return value !== undefined && value !== null && value !== false;
}

export function ContentPanel({
  className,
  title,
  description,
  actions,
  children,
  variant = CONTENT_PANEL_VARIANTS.DEFAULT,
  density = CONTENT_PANEL_DENSITIES.DEFAULT,
  ...props
}: ContentPanelProps) {
  const hasHeader = hasSlot(title) || hasSlot(description) || hasSlot(actions);

  return (
    <section
      data-slot={SLOT.ROOT}
      data-variant={variant}
      data-density={density}
      className={cn(
        CONTENT_PANEL_STYLES.root,
        CONTENT_PANEL_STYLES.variant[variant],
        CONTENT_PANEL_STYLES.density[density],
        className,
      )}
      {...props}
    >
      {hasHeader && (
        <div data-slot={SLOT.HEADER} className={CONTENT_PANEL_STYLES.header}>
          {(hasSlot(title) || hasSlot(description)) && (
            <div className={CONTENT_PANEL_STYLES.copy}>
              {hasSlot(title) && (
                <h2 data-slot={SLOT.TITLE} className={CONTENT_PANEL_STYLES.title}>
                  {title}
                </h2>
              )}

              {hasSlot(description) && (
                <p
                  data-slot={SLOT.DESCRIPTION}
                  className={CONTENT_PANEL_STYLES.description}
                >
                  {description}
                </p>
              )}
            </div>
          )}

          {hasSlot(actions) && (
            <div data-slot={SLOT.ACTIONS} className={CONTENT_PANEL_STYLES.actions}>
              {actions}
            </div>
          )}
        </div>
      )}

      <div data-slot={SLOT.CONTENT} className={CONTENT_PANEL_STYLES.content}>
        {children}
      </div>
    </section>
  );
}

export type { ContentPanelProps } from "./type";
export { CONTENT_PANEL_STYLES } from "./variable";
