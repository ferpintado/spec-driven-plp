import { mockProducts } from "../mockProducts";

export function testProductGridReceivesProducts() {
  if (mockProducts.length < 8) {
    throw new Error("Expected enough mock products to fill two desktop rows");
  }
}
