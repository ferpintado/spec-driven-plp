import { PromoBanner } from "./PromoBanner/PromoBanner";
import type { RichInsertConfig } from "./ProductGrid/ProductGrid.types";

export const PLP_PAGE_SIZE = 8;
export const PLP_MOBILE_COLUMN_COUNT = 2;
export const PLP_DESKTOP_COLUMN_COUNT = 4;
export const PLP_DESKTOP_MEDIA_QUERY = "(min-width: 768px)";
export const PLP_GRID_GAP_PX = 16;
export const PLP_ESTIMATED_ROW_HEIGHT_PX = 420;
export const PLP_ESTIMATED_INSERT_HEIGHT_PX = 160;
export const PLP_RICH_INSERT_ROW = 2;

export const richInsert: RichInsertConfig = {
  row: PLP_RICH_INSERT_ROW,
  Component: PromoBanner,
};
