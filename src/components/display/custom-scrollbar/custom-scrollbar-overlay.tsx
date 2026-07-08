"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { CUSTOM_SCROLLBAR_STYLES } from "./variable";
import type { CustomScrollbarOverlayProps } from "./type";

type ScrollbarAxisState = {
  visible: boolean;
  size: number;
  offset: number;
};

type DragState = {
  axis: "vertical" | "horizontal";
  startPointer: number;
  startScroll: number;
  scrollable: number;
  track: number;
  thumb: number;
};

const MIN_THUMB_SIZE = 24;

function getAxisState(
  viewport: number,
  scrollSize: number,
  scrollOffset: number
): ScrollbarAxisState {
  const scrollable = scrollSize - viewport;

  if (viewport <= 0 || scrollable <= 1) {
    return { visible: false, size: 0, offset: 0 };
  }

  const size = Math.max(MIN_THUMB_SIZE, (viewport / scrollSize) * viewport);
  const maxOffset = viewport - size;
  const offset = maxOffset > 0 ? (scrollOffset / scrollable) * maxOffset : 0;

  return {
    visible: true,
    size,
    offset,
  };
}

export function CustomScrollbarOverlay({
  targetRef,
  orientation = "both",
}: CustomScrollbarOverlayProps) {
  const [vertical, setVertical] = useState<ScrollbarAxisState>({
    visible: false,
    size: 0,
    offset: 0,
  });
  const [horizontal, setHorizontal] = useState<ScrollbarAxisState>({
    visible: false,
    size: 0,
    offset: 0,
  });
  const dragRef = useRef<DragState | null>(null);

  const update = useCallback(() => {
    const target = targetRef.current;
    if (!target) return;

    setVertical(
      getAxisState(target.clientHeight, target.scrollHeight, target.scrollTop)
    );
    setHorizontal(
      getAxisState(target.clientWidth, target.scrollWidth, target.scrollLeft)
    );
  }, [targetRef]);

  useLayoutEffect(() => {
    const target = targetRef.current;
    if (!target) return;

    let frame = 0;
    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    scheduleUpdate();
    target.addEventListener("scroll", scheduleUpdate, { passive: true });

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(target);
    Array.from(target.children).forEach((child) => resizeObserver.observe(child));

    const mutationObserver = new MutationObserver(scheduleUpdate);
    mutationObserver.observe(target, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    window.addEventListener("resize", scheduleUpdate);

    return () => {
      cancelAnimationFrame(frame);
      target.removeEventListener("scroll", scheduleUpdate);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [targetRef, update]);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const target = targetRef.current;
      const drag = dragRef.current;
      if (!target || !drag) return;

      const currentPointer =
        drag.axis === "vertical" ? event.clientY : event.clientX;
      const delta = currentPointer - drag.startPointer;
      const movable = drag.track - drag.thumb;
      const ratio = movable > 0 ? drag.scrollable / movable : 0;

      if (drag.axis === "vertical") {
        target.scrollTop = drag.startScroll + delta * ratio;
      } else {
        target.scrollLeft = drag.startScroll + delta * ratio;
      }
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
  }, [targetRef]);

  const startDrag = (
    axis: "vertical" | "horizontal",
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    const target = targetRef.current;
    if (!target) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    document.body.style.userSelect = "none";

    dragRef.current =
      axis === "vertical"
        ? {
            axis,
            startPointer: event.clientY,
            startScroll: target.scrollTop,
            scrollable: target.scrollHeight - target.clientHeight,
            track: target.clientHeight,
            thumb: vertical.size,
          }
        : {
            axis,
            startPointer: event.clientX,
            startScroll: target.scrollLeft,
            scrollable: target.scrollWidth - target.clientWidth,
            track: target.clientWidth,
            thumb: horizontal.size,
          };
  };

  return (
    <>
      {(orientation === "vertical" || orientation === "both") &&
        vertical.visible && (
          <div
            aria-hidden="true"
            className={CUSTOM_SCROLLBAR_STYLES.verticalRoot}
            data-custom-scrollbar="vertical"
          >
            <div
              className={CUSTOM_SCROLLBAR_STYLES.verticalThumb}
              data-custom-scrollbar-thumb="vertical"
              onPointerDown={(event) => startDrag("vertical", event)}
              style={{
                height: vertical.size,
                transform: `translateY(${vertical.offset}px)`,
              }}
            />
          </div>
        )}

      {(orientation === "horizontal" || orientation === "both") &&
        horizontal.visible && (
          <div
            aria-hidden="true"
            className={CUSTOM_SCROLLBAR_STYLES.horizontalRoot}
            data-custom-scrollbar="horizontal"
          >
            <div
              className={CUSTOM_SCROLLBAR_STYLES.horizontalThumb}
              data-custom-scrollbar-thumb="horizontal"
              onPointerDown={(event) => startDrag("horizontal", event)}
              style={{
                width: horizontal.size,
                transform: `translateX(${horizontal.offset}px)`,
              }}
            />
          </div>
        )}
    </>
  );
}
