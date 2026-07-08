import { cn } from "@/libs";

export const SLOT = {
  TOASTER: "toaster",
  TOAST: "toast",
} as const;

export const ICONS = {
  success: null,
  info: null,
  warning: null,
  error: null,
  loading: null,
  close: null,
};

export const TOAST_STYLES = {
  root: cn(
    "group",
    SLOT.TOAST,
    "cursor-pointer rounded-none border shadow-sm",
    "!border-border-default !bg-background !text-text-strong"
  ),
  title: "text-text-strong",
  description: "text-text-caption",
  content: "gap-1",
  icon: "hidden",
  success: "border-l-2 border-l-success",
  info: "border-l-2 border-l-info",
  warning: "border-l-2 border-l-warning",
  error: "border-l-2 border-l-error",
  actionButton: cn(
    "cursor-pointer",
    "rounded-none",
    "bg-text-strong",
    "text-background"
  ),
  cancelButton: cn(
    "cursor-pointer",
    "rounded-none",
    "bg-bg-neutral",
    "text-text-normal"
  ),
} as const;

export const TOAST_OPTIONS = {
  classNames: {
    toast: TOAST_STYLES.root,
    title: TOAST_STYLES.title,
    description: TOAST_STYLES.description,
    content: TOAST_STYLES.content,
    icon: TOAST_STYLES.icon,
    success: TOAST_STYLES.success,
    info: TOAST_STYLES.info,
    warning: TOAST_STYLES.warning,
    error: TOAST_STYLES.error,
    actionButton: TOAST_STYLES.actionButton,
    cancelButton: TOAST_STYLES.cancelButton,
  },
};
