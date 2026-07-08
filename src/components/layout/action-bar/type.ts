import type * as React from "react";

export interface ActionBarProps extends React.ComponentProps<"div"> {
  leading?: React.ReactNode;
  search?: React.ReactNode;
  filters?: React.ReactNode;
  actions?: React.ReactNode;
  selectedCount?: number;
}
