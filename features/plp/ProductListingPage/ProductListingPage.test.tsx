import { mockProducts } from "../mockProducts";

export function testMockCatalogHasProductsForFirstRender() {
  if (mockProducts.length === 0) {
    throw new Error("Expected mock products for the first page render");
  }
}
