import type * as React from "react";

export interface ContentPanelProps
  extends Omit<React.ComponentProps<"section">, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
  variant?: "default" | "muted" | "bordered";
  density?: "default" | "compact";
}
