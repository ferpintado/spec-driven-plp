import type { ComponentType } from "react";
import type { Product } from "@services/products/Product.types";

export type RichInsertConfig = {
  row: number;
  Component: ComponentType;
};

export type ProductGridRow =
  | { kind: "products"; products: Product[] }
  | { kind: "insert"; Component: ComponentType };

export type ProductGridProps = {
  products: Product[];
  richInsert: RichInsertConfig | null;
};
