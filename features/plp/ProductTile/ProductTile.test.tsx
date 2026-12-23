import { mockProducts } from "../mockProducts";

export function testProductTileUsesRequiredFields() {
  const product = mockProducts[0];
  const required = [
    product.image,
    product.title,
    String(product.price),
    String(product.rating.rate),
    String(product.rating.count),
  ];

  if (required.some((value) => value.length === 0)) {
    throw new Error("Expected tile source fields to be present");
  }
}
