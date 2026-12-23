import Image from "next/image";
import type { ProductTileProps } from "./ProductTile.types";

export function ProductTile({ product }: ProductTileProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="relative aspect-square bg-zinc-50 dark:bg-zinc-900">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-contain p-4"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <h2 className="line-clamp-2 text-sm font-medium text-zinc-900 dark:text-zinc-50">
          {product.title}
        </h2>
        <p className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
          ${product.price.toFixed(2)}
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {product.rating.rate} ({product.rating.count})
        </p>
        <button
          type="button"
          className="mt-auto rounded-md bg-zinc-900 px-3 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
