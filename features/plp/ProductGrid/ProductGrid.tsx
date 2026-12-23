import { ProductTile } from "../ProductTile/ProductTile";
import type { ProductGridProps } from "./ProductGrid.types";

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {products.map((product) => (
        <ProductTile key={product.id} product={product} />
      ))}
    </div>
  );
}
