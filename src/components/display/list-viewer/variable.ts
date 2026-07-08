export const LIST_VIEWER_STYLES = {
  root: "h-[28rem] border-y border-border-default",
  content: "divide-y divide-border-default pr-3",
  item: "grid grid-cols-[5rem_1fr] gap-4 py-4",
  image: "h-20 w-20 bg-bg-neutral object-cover",
  body: "min-w-0",
  eyebrow: "flex items-center gap-2",
  category: "text-caption-3 font-semibold text-primary",
  meta: "text-caption-3 text-text-caption",
  title: "mt-1 truncate text-caption-1 font-semibold text-text-strong",
  contentText: "mt-1 line-clamp-2 text-caption-2 text-text-normal",
  sentinel: "flex h-12 items-center justify-center text-caption-3 text-text-caption",
  empty: "flex h-32 items-center justify-center text-caption-2 text-text-caption",
} as const;
