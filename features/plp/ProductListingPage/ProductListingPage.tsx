import { mockProducts } from "../mockProducts";
import { ProductGrid } from "../ProductGrid/ProductGrid";

export function ProductListingPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
        Products
      </h1>
      <ProductGrid products={mockProducts} />
    </main>
  );
}
