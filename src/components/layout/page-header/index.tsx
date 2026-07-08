import { cn } from "@/libs";
import type * as React from "react";
import { SLOT } from "./constants";
import type { PageHeaderProps } from "./type";
import { PAGE_HEADER_STYLES } from "./variable";

function hasSlot(value: React.ReactNode) {
  return value !== undefined && value !== null && value !== false;
}

export function PageHeader({
  className,
  title,
  description,
  breadcrumb,
  actions,
  meta,
  sticky = false,
  ...props
}: PageHeaderProps) {
  return (
    <header
      data-slot={SLOT.ROOT}
      data-sticky={sticky}
      className={cn(
        PAGE_HEADER_STYLES.root,
        sticky && PAGE_HEADER_STYLES.sticky,
        className,
      )}
      {...props}
    >
      {hasSlot(breadcrumb) && (
        <div data-slot={SLOT.BREADCRUMB} className={PAGE_HEADER_STYLES.breadcrumb}>
          {breadcrumb}
        </div>
      )}

      <div data-slot={SLOT.CONTENT} className={PAGE_HEADER_STYLES.content}>
        <div className={PAGE_HEADER_STYLES.copy}>
          <h1 data-slot={SLOT.TITLE} className={PAGE_HEADER_STYLES.title}>
            {title}
          </h1>

          {hasSlot(description) && (
            <p data-slot={SLOT.DESCRIPTION} className={PAGE_HEADER_STYLES.description}>
              {description}
            </p>
          )}

          {hasSlot(meta) && (
            <div data-slot={SLOT.META} className={PAGE_HEADER_STYLES.meta}>
              {meta}
            </div>
          )}
        </div>

        {hasSlot(actions) && (
          <div data-slot={SLOT.ACTIONS} className={PAGE_HEADER_STYLES.actions}>
            {actions}
          </div>
        )}
      </div>
    </header>
  );
}

export type { PageHeaderProps } from "./type";
export { PAGE_HEADER_STYLES } from "./variable";
