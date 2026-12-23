import type { Product } from "@services/products/Product.types";
import { chunkProducts } from "./chunkProducts";
import type {
  ProductGridRow,
  RichInsertConfig,
} from "./ProductGrid/ProductGrid.types";

export function buildProductGridRows(
  products: Product[],
  columnCount: number,
  richInsert: RichInsertConfig | null,
): ProductGridRow[] {
  const rows: ProductGridRow[] = chunkProducts(products, columnCount).map(
    (rowProducts) => ({
      kind: "products",
      products: rowProducts,
    }),
  );

  if (!richInsert || products.length === 0) {
    return rows;
  }

  const insertIndex = Math.min(richInsert.row, rows.length);
  rows.splice(insertIndex, 0, {
    kind: "insert",
    Component: richInsert.Component,
  });

  return rows;
}
