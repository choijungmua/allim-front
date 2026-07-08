export const BREADCRUMB_STYLES = {
  root: "text-caption-2",
  list: "flex flex-wrap items-center gap-1 text-text-caption",
  item: "inline-flex items-center gap-1",
  link: "transition-colors hover:text-text-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
  page: "font-medium text-text-strong",
  separator: "inline-flex items-center text-text-placeholder [&_svg]:size-3.5",
  ellipsis: "inline-flex items-center text-text-caption [&_svg]:size-4",
} as const;
