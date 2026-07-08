export const CUSTOM_SCROLLBAR_STYLES = {
  viewport: "scrollbar-native-hidden",
  verticalRoot:
    "pointer-events-none absolute top-0 right-0 bottom-0 z-20 w-[var(--scrollbar-size)]",
  verticalThumb:
    "pointer-events-auto absolute left-0 w-full cursor-default bg-[var(--scrollbar-thumb)] transition-colors hover:bg-[var(--scrollbar-thumb-hover)]",
  horizontalRoot:
    "pointer-events-none absolute right-0 bottom-0 left-0 z-20 h-[var(--scrollbar-size)]",
  horizontalThumb:
    "pointer-events-auto absolute top-0 h-full cursor-default bg-[var(--scrollbar-thumb)] transition-colors hover:bg-[var(--scrollbar-thumb-hover)]",
  globalRoot:
    "pointer-events-none fixed top-0 right-0 bottom-0 z-[var(--z-max)] w-[var(--scrollbar-size)]",
  globalThumb:
    "pointer-events-auto absolute left-0 w-full cursor-default bg-[var(--scrollbar-thumb)] transition-colors hover:bg-[var(--scrollbar-thumb-hover)]",
} as const;
