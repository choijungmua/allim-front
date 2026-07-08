import type { ComponentProps, RefObject } from "react";

export type ScrollbarOrientation = "vertical" | "horizontal" | "both";

export type CustomScrollbarOverlayProps = {
  targetRef: RefObject<HTMLElement | null>;
  orientation?: ScrollbarOrientation;
};

export type CustomScrollAreaProps = ComponentProps<"div"> & {
  viewportClassName?: string;
  contentClassName?: string;
  orientation?: ScrollbarOrientation;
};
