import type { Product } from "@services/products/Product.types";

export function filterProductsByCategory(
  products: Product[],
  category: string | null,
): Product[] {
  if (category === null) {
    return products;
  }

  return products.filter((product) => product.category === category);
}
