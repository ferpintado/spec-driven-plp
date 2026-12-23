import type { Product } from "./Product.types";

const PRODUCTS_URL = "https://fakestoreapi.com/products";

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(PRODUCTS_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json() as Promise<Product[]>;
}
