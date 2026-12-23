import type { Product } from "@services/products/Product.types";

export function chunkProducts(
  products: Product[],
  columnCount: number,
): Product[][] {
  const rows: Product[][] = [];

  for (let index = 0; index < products.length; index += columnCount) {
    rows.push(products.slice(index, index + columnCount));
  }

  return rows;
}
