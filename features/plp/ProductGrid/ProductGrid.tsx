"use client";

import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { buildProductGridRows } from "../buildProductGridRows";
import {
  PLP_ESTIMATED_INSERT_HEIGHT_PX,
  PLP_ESTIMATED_ROW_HEIGHT_PX,
  PLP_GRID_GAP_PX,
} from "../plpConfig";
import { ProductTile } from "../ProductTile/ProductTile";
import { useProductColumnCount } from "../useProductColumnCount";
import type { ProductGridProps } from "./ProductGrid.types";

export function ProductGrid({ products, richInsert }: ProductGridProps) {
  const columnCount = useProductColumnCount();
  const rows = useMemo(
    () => buildProductGridRows(products, columnCount, richInsert),
    [products, columnCount, richInsert],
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
  }, [columnCount, products.length, richInsert?.row]);

  const virtualizer = useWindowVirtualizer({
    count: rows.length,
    estimateSize: (index) =>
      rows[index]?.kind === "insert"
        ? PLP_ESTIMATED_INSERT_HEIGHT_PX
        : PLP_ESTIMATED_ROW_HEIGHT_PX,
    getItemKey: (index) => {
      const row = rows[index];

      if (!row) {
        return index;
      }

      if (row.kind === "insert") {
        return "rich-insert";
      }

      return row.products[0]?.id ?? index;
    },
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
        const row = rows[virtualRow.index];

        if (!row) {
          return null;
        }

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
            {row.kind === "insert" ? (
              <row.Component />
            ) : (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {row.products.map((product) => (
                  <ProductTile key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
