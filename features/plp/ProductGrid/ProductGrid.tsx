"use client";

import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { chunkProducts } from "../chunkProducts";
import {
  PLP_ESTIMATED_ROW_HEIGHT_PX,
  PLP_GRID_GAP_PX,
} from "../plpConfig";
import { ProductTile } from "../ProductTile/ProductTile";
import { useProductColumnCount } from "../useProductColumnCount";
import type { ProductGridProps } from "./ProductGrid.types";

export function ProductGrid({ products }: ProductGridProps) {
  const columnCount = useProductColumnCount();
  const rows = useMemo(
    () => chunkProducts(products, columnCount),
    [products, columnCount],
  );
  const listRef = useRef<HTMLDivElement | null>(null);
  const [scrollMargin, setScrollMargin] = useState(0);

  useLayoutEffect(() => {
    const list = listRef.current;

    if (!list) {
      return;
    }

    const updateScrollMargin = () => {
      setScrollMargin(list.getBoundingClientRect().top + window.scrollY);
    };

    updateScrollMargin();

    const observer = new ResizeObserver(updateScrollMargin);
    observer.observe(document.body);

    return () => observer.disconnect();
  }, [columnCount, products.length]);

  const virtualizer = useWindowVirtualizer({
    count: rows.length,
    estimateSize: () => PLP_ESTIMATED_ROW_HEIGHT_PX,
    overscan: 2,
    gap: PLP_GRID_GAP_PX,
    scrollMargin,
  });

  return (
    <div
      ref={listRef}
      className="relative w-full"
      style={{ height: virtualizer.getTotalSize() }}
    >
      {virtualizer.getVirtualItems().map((virtualRow) => {
        const row = rows[virtualRow.index] ?? [];

        return (
          <div
            key={virtualRow.key}
            data-index={virtualRow.index}
            ref={virtualizer.measureElement}
            className="absolute left-0 top-0 w-full"
            style={{
              transform: `translateY(${virtualRow.start - scrollMargin}px)`,
            }}
          >
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {row.map((product) => (
                <ProductTile key={product.id} product={product} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
