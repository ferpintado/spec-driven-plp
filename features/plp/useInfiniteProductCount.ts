"use client";

import { useEffect, useRef, useState } from "react";
import { PLP_PAGE_SIZE } from "./plpConfig";

export function useInfiniteProductCount(totalCount: number, resetKey: string) {
  const [visibleCount, setVisibleCount] = useState(PLP_PAGE_SIZE);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const hasMore = visibleCount < totalCount;

  useEffect(() => {
    setVisibleCount(PLP_PAGE_SIZE);
  }, [resetKey]);

  useEffect(() => {
    const sentinel = sentinelRef.current;

    if (!sentinel || !hasMore) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        setVisibleCount((current) =>
          Math.min(current + PLP_PAGE_SIZE, totalCount),
        );
      }
    });

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [hasMore, totalCount, visibleCount]);

  return { visibleCount, sentinelRef, hasMore };
}
