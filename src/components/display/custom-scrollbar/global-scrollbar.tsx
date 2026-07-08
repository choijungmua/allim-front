"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { CUSTOM_SCROLLBAR_STYLES } from "./variable";

type GlobalScrollbarState = {
  visible: boolean;
  size: number;
  offset: number;
};

const MIN_THUMB_SIZE = 24;

export function GlobalScrollbar() {
  const [state, setState] = useState<GlobalScrollbarState>({
    visible: false,
    size: 0,
    offset: 0,
  });
  const dragRef = useRef<{
    startY: number;
    startScroll: number;
    scrollable: number;
    track: number;
    thumb: number;
  } | null>(null);

  const update = useCallback(() => {
    const root = document.documentElement;
    const viewport = window.innerHeight;
    const scrollSize = root.scrollHeight;
    const scrollable = scrollSize - viewport;

    if (scrollable <= 1) {
      setState({ visible: false, size: 0, offset: 0 });
      return;
    }

    const size = Math.max(MIN_THUMB_SIZE, (viewport / scrollSize) * viewport);
    const maxOffset = viewport - size;
    const offset = maxOffset > 0 ? (window.scrollY / scrollable) * maxOffset : 0;

    setState({ visible: true, size, offset });
  }, []);

  useLayoutEffect(() => {
    document.documentElement.classList.add("scrollbar-native-hidden");
    document.body.classList.add("scrollbar-native-hidden");

    let frame = 0;
    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.documentElement);
    resizeObserver.observe(document.body);

    const mutationObserver = new MutationObserver(scheduleUpdate);
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      document.documentElement.classList.remove("scrollbar-native-hidden");
      document.body.classList.remove("scrollbar-native-hidden");
    };
  }, [update]);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;

      const movable = drag.track - drag.thumb;
      const ratio = movable > 0 ? drag.scrollable / movable : 0;
      window.scrollTo({ top: drag.startScroll + (event.clientY - drag.startY) * ratio });
    };

    const handlePointerUp = () => {
      dragRef.current = null;
      document.body.style.removeProperty("user-select");
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    document.body.style.userSelect = "none";

    dragRef.current = {
      startY: event.clientY,
      startScroll: window.scrollY,
      scrollable: document.documentElement.scrollHeight - window.innerHeight,
      track: window.innerHeight,
      thumb: state.size,
    };
  };

  if (!state.visible) return null;

  return (
    <div
      aria-hidden="true"
      className={CUSTOM_SCROLLBAR_STYLES.globalRoot}
      data-custom-scrollbar="global"
    >
      <div
        className={CUSTOM_SCROLLBAR_STYLES.globalThumb}
        data-custom-scrollbar-thumb="global"
        onPointerDown={startDrag}
        style={{
          height: state.size,
          transform: `translateY(${state.offset}px)`,
        }}
      />
    </div>
  );
}
