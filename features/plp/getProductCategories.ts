import type { Product } from "@services/products/Product.types";

export function getProductCategories(products: Product[]): string[] {
  return [...new Set(products.map((product) => product.category))].sort();
}
