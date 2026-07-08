"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { cn } from "@/libs";
import { CustomScrollArea } from "@/components/display/custom-scrollbar";
import { ListViewerProps } from "./type";
import { LIST_VIEWER_STYLES } from "./variable";

export function ListViewer({
  items,
  hasMore = true,
  isLoading = false,
  onLoadMore,
  emptyText = "No items",
  loadingText = "Loading more items",
  loadMoreText = "Scroll to load more",
  className,
}: ListViewerProps) {
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !onLoadMore || !hasMore) return;

    const viewport = sentinel.closest<HTMLElement>("[data-custom-scroll-area='viewport']");
    if (!viewport) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) onLoadMore();
      },
      { root: viewport, threshold: 0.2 }
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [hasMore, onLoadMore]);

  return (
    <CustomScrollArea
      orientation="vertical"
      className={cn(LIST_VIEWER_STYLES.root, className)}
      viewportClassName="h-full"
      contentClassName={LIST_VIEWER_STYLES.content}
      data-slot="list-viewer"
      data-list-viewer="infinite"
    >
      {items.length === 0 ? (
        <div className={LIST_VIEWER_STYLES.empty}>{emptyText}</div>
      ) : (
        items.map((item) => (
          <article
            key={item.id}
            className={LIST_VIEWER_STYLES.item}
            data-slot="list-viewer-item"
            data-list-viewer-item="true"
          >
            <Image
              src={item.imageSrc}
              alt={item.imageAlt ?? `${item.title} thumbnail`}
              width={80}
              height={80}
              unoptimized
              className={LIST_VIEWER_STYLES.image}
            />
            <div className={LIST_VIEWER_STYLES.body}>
              <div className={LIST_VIEWER_STYLES.eyebrow}>
                {item.category ? <span className={LIST_VIEWER_STYLES.category}>{item.category}</span> : null}
                {item.meta ? <span className={LIST_VIEWER_STYLES.meta}>{item.meta}</span> : null}
              </div>
              <h4 className={LIST_VIEWER_STYLES.title}>{item.title}</h4>
              <p className={LIST_VIEWER_STYLES.contentText}>{item.content}</p>
            </div>
          </article>
        ))
      )}
      <div ref={sentinelRef} className={LIST_VIEWER_STYLES.sentinel}>
        {isLoading ? loadingText : hasMore ? loadMoreText : null}
      </div>
    </CustomScrollArea>
  );
}
