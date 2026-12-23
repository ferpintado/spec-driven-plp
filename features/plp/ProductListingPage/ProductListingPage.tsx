"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { fetchProducts } from "@services/products/fetchProducts";
import { CategoryFilter } from "../CategoryFilter/CategoryFilter";
import { filterProductsByCategory } from "../filterProductsByCategory";
import { getProductCategories } from "../getProductCategories";
import { richInsert } from "../plpConfig";
import { ProductGrid } from "../ProductGrid/ProductGrid";
import { uniqueProducts } from "../uniqueProducts";
import { useInfiniteProductCount } from "../useInfiniteProductCount";
import type { ProductListingStatus } from "./ProductListingPage.types";

function getProductListingStatus(
  isPending: boolean,
  isError: boolean,
): ProductListingStatus {
  if (isPending) {
    return "loading";
  }

  if (isError) {
    return "error";
  }

  return "success";
}

export function ProductListingPage() {
  const [category, setCategory] = useState<string | null>(null);
  const query = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const status = getProductListingStatus(query.isPending, query.isError);
  const products = uniqueProducts(query.data ?? []);
  const categories = useMemo(() => getProductCategories(products), [products]);
  const matchingProducts = filterProductsByCategory(products, category);
  const { visibleCount, sentinelRef, hasMore } = useInfiniteProductCount(
    matchingProducts.length,
    category ?? "all",
  );
  const visibleProducts = matchingProducts.slice(0, visibleCount);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
        Products
      </h1>
      {status === "loading" ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Loading products...
        </p>
      ) : null}
      {status === "error" ? (
        <div className="flex flex-col items-start gap-3">
          <p className="text-sm text-red-600">Could not load products.</p>
          <button
            type="button"
            className="rounded-md bg-zinc-900 px-3 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
            onClick={() => query.refetch()}
          >
            Try again
          </button>
        </div>
      ) : null}
      {status === "success" ? (
        <>
          <CategoryFilter
            categories={categories}
            value={category}
            onChange={setCategory}
          />
          <ProductGrid products={visibleProducts} richInsert={richInsert} />
          {hasMore ? (
            <div ref={sentinelRef} className="h-8" aria-hidden="true" />
          ) : (
            <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
              No more items
            </p>
          )}
        </>
      ) : null}
    </main>
  );
}
