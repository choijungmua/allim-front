export const FILE_UPLOAD_STYLES = {
  root: "grid gap-2",
  trigger:
    "flex min-h-24 cursor-pointer flex-col justify-center border border-dashed border-border-default bg-transparent px-4 py-3 transition-colors hover:border-primary hover:bg-bg-neutral focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30",
  title: "text-caption-1 font-semibold text-text-strong",
  description: "mt-1 text-caption-3 text-text-caption",
  input: "sr-only",
  fileList: "grid gap-1 text-caption-3 text-text-normal",
  fileItem: "truncate border-b border-border-default py-1",
} as const;
