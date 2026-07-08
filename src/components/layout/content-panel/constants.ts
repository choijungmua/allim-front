export const SLOT = {
  ROOT: "content-panel",
  HEADER: "content-panel-header",
  TITLE: "content-panel-title",
  DESCRIPTION: "content-panel-description",
  ACTIONS: "content-panel-actions",
  CONTENT: "content-panel-content",
} as const;

export const CONTENT_PANEL_VARIANTS = {
  DEFAULT: "default",
  MUTED: "muted",
  BORDERED: "bordered",
} as const;

export const CONTENT_PANEL_DENSITIES = {
  DEFAULT: "default",
  COMPACT: "compact",
} as const;
