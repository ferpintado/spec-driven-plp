import type { Product } from "@services/products/Product.types";

export function uniqueProducts(products: Product[]): Product[] {
  const seen = new Set<number>();
  const unique: Product[] = [];

  for (const product of products) {
    if (seen.has(product.id)) {
      continue;
    }

    seen.add(product.id);
    unique.push(product);
  }

  return unique;
}
