"use client";

import { useRef } from "react";
import { cn } from "@/libs";
import { CustomScrollbarOverlay } from "./custom-scrollbar-overlay";
import { CUSTOM_SCROLLBAR_STYLES } from "./variable";
import type { CustomScrollAreaProps } from "./type";

export function CustomScrollArea({
  className,
  viewportClassName,
  contentClassName,
  orientation = "both",
  children,
  ...props
}: CustomScrollAreaProps) {
  const viewportRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className={cn("relative min-w-0 overflow-hidden", className)}
      data-custom-scroll-area="root"
      {...props}
    >
      <div
        ref={viewportRef}
        className={cn(
          CUSTOM_SCROLLBAR_STYLES.viewport,
          orientation === "vertical" && "overflow-y-auto overflow-x-hidden",
          orientation === "horizontal" && "overflow-x-auto overflow-y-hidden",
          orientation === "both" && "overflow-auto",
          viewportClassName
        )}
        data-custom-scroll-area="viewport"
      >
        <div className={contentClassName} data-custom-scroll-area="content">
          {children}
        </div>
      </div>
      <CustomScrollbarOverlay
        targetRef={viewportRef}
        orientation={orientation}
      />
    </div>
  );
}
