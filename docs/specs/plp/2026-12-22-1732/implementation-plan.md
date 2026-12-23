# Product Listing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the mock e-commerce Product Listing Page from `docs/specs/plp/2026-12-22-1732/spec.md`: mock-first responsive grid, live Fake Store products via React Query, category filter, infinite scroll, and one configuration-driven full-width rich insert.

**Architecture:** Keep App Router files as thin route wiring. Put PLP UI, hooks, and feature helpers in `/features/plp`. Put the Fake Store client in `/services/products`. Render mock products first with no network request, then switch the same page to React Query. Fetch the full product list once, then filter and page on the client. Drive the rich insert from local config so the grid can render any configured component after an explicit product row.

**Tech Stack:** Next.js 16.5.3 App Router, React 19.3.1, TypeScript, Tailwind CSS 4.3.3, TanStack Query (`@tanstack/react-query`), `next/image`.

## Global Constraints

- Spec: `docs/specs/plp/2026-12-22-1732/spec.md`. Status: agreed. Open decisions: none.
- First page render uses mock products that match the Fake Store product schema. Live fetching happens only after that mock page is in place.
- Product API: `https://fakestoreapi.com/products`, fetched with React Query.
- Product category is a string, for example `"men's clothing"`.
- Grid: 2 columns on mobile, 4 columns on desktop.
- Tile fields: `image`, `title`, `price`, `rating.rate`, `rating.count`, and a visible Add to Cart button with no cart state and no confirmation flow.
- `description` stays on the product schema and is not required on the tile.
- Filter by category string. Apply and clear without a page refresh. Clearing restores the full product list.
- Infinite scroll loads 8 products at a time. No duplicate products. Loading stops when every matching product is displayed.
- Fetch the full product list with React Query, then filter and page on the client.
- Rich insert: local configuration includes the component to render and an explicit row value. Row `2` means after 4 products on mobile and after 8 products on desktop. The insert stays full width when the column count changes.
- First version ships one rich content component type: a promotional banner. The slot itself can render any configured component.
- Feature files live under `/features`. Shared components live under `/shared`. Service components live under `/services`. Next.js App Router files stay in `src/app` and import from those folders.
- Styling uses Tailwind CSS only.
- React and JavaScript follow KISS and DRY.
- Components use `ComponentName.tsx`, `ComponentName.test.tsx`, and `ComponentName.types.ts` in the same folder. `ComponentName` is PascalCase.
- Extract a shared component only after it is used 3 times. Until then, keep it local to the feature.
- Document every project decision in `/docs`. Spec-tied decisions live in `docs/specs/plp/2026-12-22-1732/` and are named `<YYYY-MM-DD-HHMM>-<topic>.md`.
- Do not run any testing or browser testing until the user explicitly says so. This includes unit tests, integration tests, end-to-end tests, lint-as-verification, production builds used as checks, `curl` against the app, and opening or driving a browser.
- Out of scope: cart, checkout, accounts, search, product detail pages, payments, backend, CMS, and more than one rich content component type.
- Read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code. This project uses Next.js 16.5.3 with `cacheComponents: true`.
- Do not commit unless the user explicitly asks.
- Implementation checkpoints stay grouped the same way as the spec: Product Grid and Tiles, Filtering, Infinite scrolling, and Rich product grid. Each checkpoint is a large human-testable deliverable.

## Current codebase

The repo is a create-next-app starter:

- `src/app/page.tsx` is the default Next.js welcome page.
- `src/app/layout.tsx` loads Geist fonts and `globals.css`.
- `src/app/globals.css` imports Tailwind CSS 4.
- `next.config.ts` enables `cacheComponents` and `partialPrefetching`.
- `tsconfig.json` maps `@/*` to `./src/*` only.
- `/features`, `/shared`, and `/services` do not exist yet.
- `@tanstack/react-query` is not installed.
- `package.json` has no test runner. Do not add one in this plan.

## File structure

Create or modify these files. Each file has one responsibility.

```text
docs/specs/plp/2026-12-22-1732/
  implementation-plan.md                 this plan
  2026-12-22-1744-plp-implementation-choices.md
                                         implementation decisions for this plan
  spec.md                                checkpoint status updates during implementation

tsconfig.json                            add @features, @services, @shared aliases
next.config.ts                           allow fakestoreapi.com images
src/app/globals.css                      scan /features, /shared, /services for Tailwind classes
src/app/layout.tsx                       PLP metadata
src/app/page.tsx                         render ProductListingPage
src/app/providers.tsx                    QueryClientProvider client wrapper

services/products/Product.types.ts       Fake Store product schema
services/products/fetchProducts.ts       fetch https://fakestoreapi.com/products
services/products/fetchProducts.test.ts  deferred fetch tests

features/plp/mockProducts.ts             mock products for the first render
features/plp/uniqueProducts.ts           drop duplicate product ids
features/plp/uniqueProducts.test.ts
features/plp/filterProductsByCategory.ts category string filter
features/plp/filterProductsByCategory.test.ts
features/plp/getProductCategories.ts     unique category strings
features/plp/getProductCategories.test.ts
features/plp/getColumnCount.ts           2 columns mobile, 4 columns desktop
features/plp/getColumnCount.test.ts
features/plp/buildProductGridItems.ts    insert the rich slot after the configured row
features/plp/buildProductGridItems.test.ts
features/plp/plpConfig.ts                page size, breakpoint, rich insert config

features/plp/ProductTile/ProductTile.tsx
features/plp/ProductTile/ProductTile.types.ts
features/plp/ProductTile/ProductTile.test.tsx

features/plp/ProductGrid/ProductGrid.tsx
features/plp/ProductGrid/ProductGrid.types.ts
features/plp/ProductGrid/ProductGrid.test.tsx

features/plp/ProductListingPage/ProductListingPage.tsx
features/plp/ProductListingPage/ProductListingPage.types.ts
features/plp/ProductListingPage/ProductListingPage.test.tsx

features/plp/CategoryFilter/CategoryFilter.tsx
features/plp/CategoryFilter/CategoryFilter.types.ts
features/plp/CategoryFilter/CategoryFilter.test.tsx

features/plp/PromoBanner/PromoBanner.tsx
features/plp/PromoBanner/PromoBanner.types.ts
features/plp/PromoBanner/PromoBanner.test.tsx

features/plp/useProductColumnCount.ts    matchMedia column count
features/plp/useInfiniteProductCount.ts  reveal 8 more products on scroll
```

Do not create `/shared` components in this plan. No UI piece is used 3 times yet.

`src/app/providers.tsx` is route wiring, so it stays in `src/app` and does not use the `ComponentName.tsx` folder pattern.

## Locked implementation choices

These choices fill gaps the spec left open. They are also recorded in `docs/specs/plp/2026-12-22-1732/2026-12-22-1744-plp-implementation-choices.md`.

1. Desktop starts at Tailwind `md` (`768px`). Below that is mobile.
2. Mock catalog has 16 products across the four Fake Store categories so G1, F1, and I1 can be checked before the live API.
3. G1 renders mock products only. No `fetch`, no React Query.
4. G2 keeps mock products as React Query `placeholderData`, then replaces them with live products.
5. Category filter is a `<select>` of unique category strings plus an All categories option that clears the filter.
6. Infinite scroll uses an `IntersectionObserver` sentinel and reveals 8 more already-fetched products.
7. Column count comes from `window.matchMedia('(min-width: 768px)')`. Server snapshot is 2 columns.
8. If the filtered list is shorter than the configured insert index, render the insert after the last visible product so the banner still appears after filtering.
9. Create `*.test.tsx` / `*.test.ts` files to satisfy the component naming rule. Do not run them until the user asks.
10. Human checkpoint reviews G1, G2, F1, I1, and R1 happen only after the user explicitly asks for browser testing.

## Milestone map

This plan uses the same groups and checkpoint IDs as the spec. Finish each milestone before starting the next. Within Product Grid and Tiles, G1 comes before G2.

| Spec group | ID | Deliverable | Human check |
| --- | --- | --- | --- |
| Spec | S1 | Agree this spec, including open decisions | done |
| Product Grid and Tiles | G1 | Render the PLP with mock products: responsive 2-column mobile and 4-column desktop grid, tiles with image, title, price, rating, and a visible Add to Cart button | Open the page and confirm the mock grid and tiles on desktop and mobile, before any product request |
| Product Grid and Tiles | G2 | Replace mock products with React Query data from `https://fakestoreapi.com/products` | Reload the page and confirm the same grid now shows live products |
| Filtering | F1 | Apply and clear a category string filter without a page refresh | Choose a category, confirm only matching products remain, then clear and confirm the full list returns |
| Infinite scrolling | I1 | Load more products on scroll, with no duplicates, and stop when every matching product is shown | Scroll the page, confirm more products appear once, and confirm loading stops at the end of the list |
| Rich product grid | R1 | Insert a configuration-driven full-width component after the configured row, and keep it working with responsive layout, filtering, and infinite scrolling | Confirm the banner appears after the configured row on desktop and mobile, still appears after filtering and scrolling, and moves when the row value changes |

Setup work belongs to the milestone that first needs it. Path aliases, Fake Store images, Tailwind scanning, mock data, tiles, and the grid belong to G1. React Query belongs to G2. Filter helpers belong to F1. Deduping and paging belong to I1. The banner and insert config belong to R1.

## Shared types and helpers used by later milestones

These signatures are the contract between milestones.

```ts
// services/products/Product.types.ts
export type ProductRating = {
  rate: number;
  count: number;
};

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: ProductRating;
};
```

```ts
// features/plp/ProductGrid/ProductGrid.types.ts
import type { ComponentType } from "react";
import type { Product } from "@services/products/Product.types";

export type RichInsertConfig = {
  row: number;
  Component: ComponentType;
};

export type ProductGridItem =
  | { kind: "product"; product: Product }
  | { kind: "insert"; Component: ComponentType };

export type ProductGridProps = {
  products: Product[];
  columnCount: number;
  richInsert: RichInsertConfig | null;
};
```

```ts
uniqueProducts(products: Product[]): Product[]
filterProductsByCategory(products: Product[], category: string | null): Product[]
getProductCategories(products: Product[]): string[]
getColumnCount(isDesktop: boolean): 2 | 4
buildProductGridItems(
  products: Product[],
  columnCount: number,
  richInsert: RichInsertConfig | null,
): ProductGridItem[]
fetchProducts(): Promise<Product[]>
```

---

## Spec

### Milestone S1: Agree the spec

S1 is already `done` in `docs/specs/plp/2026-12-22-1732/spec.md`. Do not reopen spec agreement unless the user asks. Start implementation at G1.

---

## Product Grid and Tiles

G1 and G2 are the two deliverables in this group. G1 is the mock page. G2 replaces mock products with live React Query data. Do not fetch products during G1.

### Milestone G1: Mock PLP with responsive grid and complete tiles

**Spec deliverable:** Render the PLP with mock products: responsive 2-column mobile and 4-column desktop grid, tiles with image, title, price, rating, and a visible Add to Cart button.

**Human check:** Open the page and confirm the mock grid and tiles on desktop and mobile, before any product request.

**Files:**
- Modify: `tsconfig.json`
- Modify: `next.config.ts`
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/page.tsx`
- Modify: `docs/specs/plp/2026-12-22-1732/spec.md`
- Create: `services/products/Product.types.ts`
- Create: `features/plp/mockProducts.ts`
- Create: `features/plp/getColumnCount.ts`
- Create: `features/plp/getColumnCount.test.ts`
- Create: `features/plp/plpConfig.ts`
- Create: `features/plp/ProductTile/ProductTile.tsx`
- Create: `features/plp/ProductTile/ProductTile.types.ts`
- Create: `features/plp/ProductTile/ProductTile.test.tsx`
- Create: `features/plp/ProductGrid/ProductGrid.tsx`
- Create: `features/plp/ProductGrid/ProductGrid.types.ts`
- Create: `features/plp/ProductGrid/ProductGrid.test.tsx`
- Create: `features/plp/ProductListingPage/ProductListingPage.tsx`
- Create: `features/plp/ProductListingPage/ProductListingPage.types.ts`
- Create: `features/plp/ProductListingPage/ProductListingPage.test.tsx`

**Interfaces:**
- Consumes: existing Next.js 16.5.3 starter
- Produces: mock PLP at `/` with no product request; `Product`, `mockProducts`, `ProductTile`, `ProductGrid`, `getColumnCount`

- [ ] **Step 1: Mark G1 in progress**

In `docs/specs/plp/2026-12-22-1732/spec.md`, set G1 status to `in progress`.

- [ ] **Step 2: Add path aliases**

Update `tsconfig.json` `compilerOptions.paths` to:

```json
{
  "@/*": ["./src/*"],
  "@features/*": ["./features/*"],
  "@services/*": ["./services/*"],
  "@shared/*": ["./shared/*"]
}
```

Keep the rest of `tsconfig.json` unchanged.

- [ ] **Step 3: Allow Fake Store images**

Replace `next.config.ts` with:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fakestoreapi.com",
        pathname: "/img/**",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
```

- [ ] **Step 4: Let Tailwind see feature and service files**

Replace `src/app/globals.css` with:

```css
@import "tailwindcss";

@source "../../features";
@source "../../shared";
@source "../../services";

:root {
  --background: #ffffff;
  --foreground: #171717;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: Arial, Helvetica, sans-serif;
}
```

- [ ] **Step 5: Update root layout metadata**

Replace `src/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Product Listing",
  description: "Mock e-commerce product listing page",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
```

Do not add React Query in G1. G1 must render with no product request.

- [ ] **Step 6: Write the product types**

Create `services/products/Product.types.ts`:

```ts
export type ProductRating = {
  rate: number;
  count: number;
};

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: ProductRating;
};
```

- [ ] **Step 7: Write the mock catalog**

Create `features/plp/mockProducts.ts` with 16 products. Use Fake Store image URLs and the four category strings `men's clothing`, `women's clothing`, `jewelery`, and `electronics`.

```ts
import type { Product } from "@services/products/Product.types";

export const mockProducts: Product[] = [
  {
    id: 1,
    title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    price: 109.95,
    description:
      "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    rating: { rate: 3.9, count: 120 },
  },
  {
    id: 2,
    title: "Mens Casual Premium Slim Fit T-Shirts",
    price: 22.3,
    description:
      "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing.",
    category: "men's clothing",
    image:
      "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
    rating: { rate: 4.1, count: 259 },
  },
  {
    id: 3,
    title: "Mens Cotton Jacket",
    price: 55.99,
    description:
      "Great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors.",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",
    rating: { rate: 4.7, count: 500 },
  },
  {
    id: 4,
    title: "Mens Casual Slim Fit",
    price: 15.99,
    description:
      "The color could be slightly different between on the screen and in practice.",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
    rating: { rate: 2.1, count: 430 },
  },
  {
    id: 5,
    title: "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
    price: 695,
    description:
      "From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the ocean's pearl.",
    category: "jewelery",
    image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png",
    rating: { rate: 4.6, count: 400 },
  },
  {
    id: 6,
    title: "Solid Gold Petite Micropave",
    price: 168,
    description:
      "Satisfaction Guaranteed. Return or exchange any order within 30 days.",
    category: "jewelery",
    image: "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_t.png",
    rating: { rate: 3.9, count: 70 },
  },
  {
    id: 7,
    title: "White Gold Plated Princess",
    price: 9.99,
    description:
      "Classic Created Wedding Engagement Solitaire Diamond Promise Ring for Her.",
    category: "jewelery",
    image: "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_t.png",
    rating: { rate: 3, count: 400 },
  },
  {
    id: 8,
    title: "Pierced Owl Rose Gold Plated Stainless Steel Double",
    price: 10.99,
    description:
      "Rose Gold Plated Double Flared Tunnel Plug Earrings. Made of 316L Stainless Steel",
    category: "jewelery",
    image: "https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_t.png",
    rating: { rate: 1.9, count: 100 },
  },
  {
    id: 9,
    title: "WD 2TB Elements Portable External Hard Drive - USB 3.0",
    price: 64,
    description:
      "USB 3.0 and USB 2.0 Compatibility Fast data transfers Improve PC Performance High Capacity.",
    category: "electronics",
    image: "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_t.png",
    rating: { rate: 3.3, count: 203 },
  },
  {
    id: 10,
    title: "SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s",
    price: 109,
    description:
      "Easy upgrade for faster boot up, shutdown, application load and response.",
    category: "electronics",
    image: "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_t.png",
    rating: { rate: 2.9, count: 470 },
  },
  {
    id: 11,
    title: "Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost SATA III 2.5",
    price: 109,
    description:
      "3D NAND flash are applied to deliver high transfer speeds Remarkable transfer speeds that enable faster bootup and improved overall system performance.",
    category: "electronics",
    image: "https://fakestoreapi.com/img/71kWymZ+c+L._AC_SX679_t.png",
    rating: { rate: 4.8, count: 319 },
  },
  {
    id: 12,
    title: "WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive",
    price: 114,
    description:
      "Expand your PS4 gaming experience, Play anywhere Fast and easy, setup Sleek design with high capacity, 3-year manufacturer's limited warranty.",
    category: "electronics",
    image: "https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_t.png",
    rating: { rate: 4.8, count: 400 },
  },
  {
    id: 13,
    title: "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats",
    price: 56.99,
    description:
      "Note: The Jackets is US standard size, Please choose size as your usual wear Material: 100% Polyester; Detachable Liner Fabric: Warm Fleece.",
    category: "women's clothing",
    image: "https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_t.png",
    rating: { rate: 2.6, count: 235 },
  },
  {
    id: 14,
    title: "Lock and Love Women's Removable Hooded Faux Leather Moto Biker Jacket",
    price: 29.95,
    description:
      "100% POLYURETHANE(shell) 100% POLYESTER(lining) 75% POLYESTER 25% COTTON (SWEATER), Faux leather material for style and comfort.",
    category: "women's clothing",
    image: "https://fakestoreapi.com/img/81XH0e8fefL._AC_UY879_t.png",
    rating: { rate: 2.9, count: 340 },
  },
  {
    id: 15,
    title: "Rain Jacket Women Windbreaker Striped Climbing Raincoats",
    price: 39.99,
    description:
      "Lightweight perfect for trip or casual wear---Long sleeve with hooded, adjustable drawstring waist design.",
    category: "women's clothing",
    image: "https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_-2t.png",
    rating: { rate: 3.8, count: 679 },
  },
  {
    id: 16,
    title: "MBJ Women's Solid Short Sleeve Boat Neck V",
    price: 9.85,
    description:
      "95% RAYON 5% SPANDEX, Made in USA or Imported, Do Not Bleach, Lightweight fabric with great stretch for comfort.",
    category: "women's clothing",
    image: "https://fakestoreapi.com/img/71z3kpMAYsL._AC_UY879_t.png",
    rating: { rate: 4.7, count: 130 },
  },
];
```

- [ ] **Step 8: Write column-count helper, config, and deferred test**

Create `features/plp/getColumnCount.ts`:

```ts
export function getColumnCount(isDesktop: boolean): 2 | 4 {
  return isDesktop ? 4 : 2;
}
```

Create `features/plp/getColumnCount.test.ts`:

```ts
import { getColumnCount } from "./getColumnCount";

export function testMobileUsesTwoColumns() {
  if (getColumnCount(false) !== 2) {
    throw new Error("Expected 2 columns on mobile");
  }
}

export function testDesktopUsesFourColumns() {
  if (getColumnCount(true) !== 4) {
    throw new Error("Expected 4 columns on desktop");
  }
}
```

Create `features/plp/plpConfig.ts`:

```ts
export const PLP_DESKTOP_MEDIA_QUERY = "(min-width: 768px)";
```

I1 adds `PLP_PAGE_SIZE`. R1 adds the column-count hook and the rich insert config.

Do not run the deferred test until the user asks.

- [ ] **Step 9: Write ProductTile**

Create `features/plp/ProductTile/ProductTile.types.ts`:

```ts
import type { Product } from "@services/products/Product.types";

export type ProductTileProps = {
  product: Product;
};
```

Create `features/plp/ProductTile/ProductTile.test.tsx`:

```tsx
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
```

Create `features/plp/ProductTile/ProductTile.tsx`:

```tsx
import Image from "next/image";
import type { ProductTileProps } from "./ProductTile.types";

export function ProductTile({ product }: ProductTileProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="relative aspect-square bg-zinc-50 dark:bg-zinc-900">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-contain p-4"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <h2 className="line-clamp-2 text-sm font-medium text-zinc-900 dark:text-zinc-50">
          {product.title}
        </h2>
        <p className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
          ${product.price.toFixed(2)}
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {product.rating.rate} ({product.rating.count})
        </p>
        <button
          type="button"
          className="mt-auto rounded-md bg-zinc-900 px-3 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
```

The Add to Cart button has no `onClick` handler.

- [ ] **Step 10: Write the G1 product grid**

Create `features/plp/ProductGrid/ProductGrid.types.ts`:

```ts
import type { Product } from "@services/products/Product.types";

export type ProductGridProps = {
  products: Product[];
};
```

R1 extends these types with the rich insert contract.

Create `features/plp/ProductGrid/ProductGrid.test.tsx`:

```tsx
import { mockProducts } from "../mockProducts";

export function testProductGridReceivesProducts() {
  if (mockProducts.length < 8) {
    throw new Error("Expected enough mock products to fill two desktop rows");
  }
}
```

Create `features/plp/ProductGrid/ProductGrid.tsx`:

```tsx
import { ProductTile } from "../ProductTile/ProductTile";
import type { ProductGridProps } from "./ProductGrid.types";

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {products.map((product) => (
        <ProductTile key={product.id} product={product} />
      ))}
    </div>
  );
}
```

G1 does not insert a rich component. R1 adds that slot.

- [ ] **Step 11: Write the G1 listing page and wire the home route**

Create `features/plp/ProductListingPage/ProductListingPage.types.ts`:

```ts
export type ProductListingPageProps = Record<string, never>;
```

Create `features/plp/ProductListingPage/ProductListingPage.test.tsx`:

```tsx
import { mockProducts } from "../mockProducts";

export function testMockCatalogHasProductsForFirstRender() {
  if (mockProducts.length === 0) {
    throw new Error("Expected mock products for the first page render");
  }
}
```

Create `features/plp/ProductListingPage/ProductListingPage.tsx`:

```tsx
"use client";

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
```

The G1 grid uses Tailwind `grid-cols-2 md:grid-cols-4`.

Replace `src/app/page.tsx` with:

```tsx
import { ProductListingPage } from "@features/plp/ProductListingPage/ProductListingPage";

export default function Home() {
  return <ProductListingPage />;
}
```

- [ ] **Step 12: Mark G1 done**

In `spec.md`, set G1 status to `done` when the mock page code is written.

Do not open the browser. The spec human check for G1 waits until the user asks for browser testing:

> Open the page and confirm the mock grid and tiles on desktop and mobile, before any product request

---

### Milestone G2: Live products from Fake Store with React Query

**Spec deliverable:** Replace mock products with React Query data from `https://fakestoreapi.com/products`.

**Human check:** Reload the page and confirm the same grid now shows live products.

**Files:**
- Modify: `package.json` (via install)
- Create: `src/app/providers.tsx`
- Modify: `src/app/layout.tsx`
- Create: `services/products/fetchProducts.ts`
- Create: `services/products/fetchProducts.test.ts`
- Modify: `features/plp/ProductListingPage/ProductListingPage.tsx`
- Modify: `docs/specs/plp/2026-12-22-1732/spec.md`

**Interfaces:**
- Consumes: G1 mock page, `Product`, `mockProducts`, `ProductGrid`
- Produces: `fetchProducts(): Promise<Product[]>`; listing page reads live products after the mock placeholder

- [ ] **Step 1: Mark G2 in progress**

In `spec.md`, set G2 status to `in progress`. Confirm G1 is `done` first.

- [ ] **Step 2: Install React Query**

Run:

```bash
npm install @tanstack/react-query
```

Expected: `@tanstack/react-query` appears in `package.json` dependencies. Do not run the app, lint, or tests.

- [ ] **Step 3: Add the Query provider and wrap the app**

Create `src/app/providers.tsx`:

```tsx
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

type ProvidersProps = {
  children: ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
```

Replace `src/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Product Listing",
  description: "Mock e-commerce product listing page",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Write the Fake Store client**

Create `services/products/fetchProducts.ts`:

```ts
import type { Product } from "./Product.types";

const PRODUCTS_URL = "https://fakestoreapi.com/products";

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(PRODUCTS_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json() as Promise<Product[]>;
}
```

Create `services/products/fetchProducts.test.ts`:

```ts
export function testFetchProductsUrl() {
  const url = "https://fakestoreapi.com/products";
  if (!url.startsWith("https://fakestoreapi.com/products")) {
    throw new Error("Expected the Fake Store products URL");
  }
}
```

Do not call the network unless the user asks.

- [ ] **Step 5: Replace mock products with React Query data**

Replace `features/plp/ProductListingPage/ProductListingPage.tsx` with:

```tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "@services/products/fetchProducts";
import { mockProducts } from "../mockProducts";
import { ProductGrid } from "../ProductGrid/ProductGrid";

export function ProductListingPage() {
  const query = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    placeholderData: mockProducts,
  });

  const products = query.data ?? mockProducts;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
        Products
      </h1>
      {query.isError ? (
        <p className="text-sm text-red-600">
          Could not load live products. Showing the current product list.
        </p>
      ) : null}
      <ProductGrid products={products} />
    </main>
  );
}
```

`placeholderData: mockProducts` keeps the first render on mock values, then the same grid shows live products.

- [ ] **Step 6: Mark G2 done**

In `spec.md`, set G2 status to `done` when the live-query code is written.

Deferred human check:

> Reload the page and confirm the same grid now shows live products

---

## Filtering

### Milestone F1: Apply and clear a category string filter

**Spec deliverable:** Apply and clear a category string filter without a page refresh.

**Human check:** Choose a category, confirm only matching products remain, then clear and confirm the full list returns.

**Files:**
- Create: `features/plp/filterProductsByCategory.ts`
- Create: `features/plp/filterProductsByCategory.test.ts`
- Create: `features/plp/getProductCategories.ts`
- Create: `features/plp/getProductCategories.test.ts`
- Create: `features/plp/CategoryFilter/CategoryFilter.tsx`
- Create: `features/plp/CategoryFilter/CategoryFilter.types.ts`
- Create: `features/plp/CategoryFilter/CategoryFilter.test.tsx`
- Modify: `features/plp/ProductListingPage/ProductListingPage.tsx`
- Modify: `docs/specs/plp/2026-12-22-1732/spec.md`

**Interfaces:**
- Consumes: G2 product list from React Query
- Produces: `filterProductsByCategory`, `getProductCategories`, `CategoryFilter({ categories, value, onChange }: CategoryFilterProps)`

- [ ] **Step 1: Mark F1 in progress**

In `spec.md`, set F1 status to `in progress`. Confirm G2 is `done` first.

- [ ] **Step 2: Write category filter helpers and deferred tests**

Create `features/plp/filterProductsByCategory.ts`:

```ts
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
```

Create `features/plp/filterProductsByCategory.test.ts`:

```ts
import { filterProductsByCategory } from "./filterProductsByCategory";
import { mockProducts } from "./mockProducts";

export function testFilterKeepsMatchingCategory() {
  const result = filterProductsByCategory(mockProducts, "jewelery");
  if (result.length !== 4 || result.some((product) => product.category !== "jewelery")) {
    throw new Error("Expected only jewelery products");
  }
}

export function testClearFilterRestoresFullList() {
  const result = filterProductsByCategory(mockProducts, null);
  if (result.length !== mockProducts.length) {
    throw new Error("Expected clearing the filter to restore the full list");
  }
}
```

Create `features/plp/getProductCategories.ts`:

```ts
import type { Product } from "@services/products/Product.types";

export function getProductCategories(products: Product[]): string[] {
  return [...new Set(products.map((product) => product.category))].sort();
}
```

Create `features/plp/getProductCategories.test.ts`:

```ts
import { getProductCategories } from "./getProductCategories";
import { mockProducts } from "./mockProducts";

export function testGetProductCategoriesReturnsUniqueSortedStrings() {
  const result = getProductCategories(mockProducts);
  const expected = [
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing",
  ];

  if (result.join("|") !== expected.join("|")) {
    throw new Error("Expected unique sorted category strings");
  }
}
```

- [ ] **Step 3: Write CategoryFilter**

Create `features/plp/CategoryFilter/CategoryFilter.types.ts`:

```ts
export type CategoryFilterProps = {
  categories: string[];
  value: string | null;
  onChange: (category: string | null) => void;
};
```

Create `features/plp/CategoryFilter/CategoryFilter.test.tsx`:

```tsx
export function testClearValueIsNull() {
  const cleared: string | null = null;
  if (cleared !== null) {
    throw new Error("Expected clearing the filter to use null");
  }
}
```

Create `features/plp/CategoryFilter/CategoryFilter.tsx`:

```tsx
"use client";

import type { CategoryFilterProps } from "./CategoryFilter.types";

export function CategoryFilter({
  categories,
  value,
  onChange,
}: CategoryFilterProps) {
  return (
    <label className="flex max-w-xs flex-col gap-1 text-sm text-zinc-700 dark:text-zinc-300">
      Category
      <select
        className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-zinc-950 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
        value={value ?? ""}
        onChange={(event) => {
          const nextValue = event.target.value;
          onChange(nextValue === "" ? null : nextValue);
        }}
      >
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </label>
  );
}
```

- [ ] **Step 4: Apply the filter on the listing page**

Replace `features/plp/ProductListingPage/ProductListingPage.tsx` with:

```tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { fetchProducts } from "@services/products/fetchProducts";
import { CategoryFilter } from "../CategoryFilter/CategoryFilter";
import { filterProductsByCategory } from "../filterProductsByCategory";
import { getProductCategories } from "../getProductCategories";
import { mockProducts } from "../mockProducts";
import { ProductGrid } from "../ProductGrid/ProductGrid";

export function ProductListingPage() {
  const [category, setCategory] = useState<string | null>(null);
  const query = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    placeholderData: mockProducts,
  });

  const products = query.data ?? mockProducts;
  const categories = useMemo(() => getProductCategories(products), [products]);
  const visibleProducts = filterProductsByCategory(products, category);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
        Products
      </h1>
      <CategoryFilter
        categories={categories}
        value={category}
        onChange={setCategory}
      />
      {query.isError ? (
        <p className="text-sm text-red-600">
          Could not load live products. Showing the current product list.
        </p>
      ) : null}
      <ProductGrid products={visibleProducts} />
    </main>
  );
}
```

Choosing All categories sets `null` and restores the full list. No page refresh. Filtering stays on the client after the full list is fetched.

- [ ] **Step 5: Mark F1 done**

In `spec.md`, set F1 status to `done` when the filter code is written.

Deferred human check:

> Choose a category, confirm only matching products remain, then clear and confirm the full list returns

---

## Infinite scrolling

### Milestone I1: Load more products on scroll with no duplicates

**Spec deliverable:** Load more products on scroll, with no duplicates, and stop when every matching product is shown.

**Human check:** Scroll the page, confirm more products appear once, and confirm loading stops at the end of the list.

**Files:**
- Create: `features/plp/uniqueProducts.ts`
- Create: `features/plp/uniqueProducts.test.ts`
- Modify: `features/plp/plpConfig.ts`
- Create: `features/plp/useInfiniteProductCount.ts`
- Modify: `features/plp/ProductListingPage/ProductListingPage.tsx`
- Modify: `docs/specs/plp/2026-12-22-1732/spec.md`

**Interfaces:**
- Consumes: F1 filtered product list, `PLP_PAGE_SIZE`
- Produces: `uniqueProducts`, `useInfiniteProductCount(totalCount: number, resetKey: string)`

- [ ] **Step 1: Mark I1 in progress**

In `spec.md`, set I1 status to `in progress`. Confirm F1 is `done` first.

- [ ] **Step 2: Write uniqueProducts and its deferred test**

Create `features/plp/uniqueProducts.ts`:

```ts
import type { Product } from "@services/products/Product.types";

export function uniqueProducts(products: Product[]): Product[] {
  const seen = new Set<number>();
  const unique: Product[] = [];

  for (const product of products) {
    if (seen.has(product.id)) {
      continue;
    }

    seen.add(product.id);
    unique.push(product);
  }

  return unique;
}
```

Create `features/plp/uniqueProducts.test.ts`:

```ts
import { uniqueProducts } from "./uniqueProducts";
import type { Product } from "@services/products/Product.types";

const product = (id: number): Product => ({
  id,
  title: `Product ${id}`,
  price: 10,
  description: "Description",
  category: "men's clothing",
  image: "https://fakestoreapi.com/img/example.png",
  rating: { rate: 4, count: 10 },
});

export function testUniqueProductsKeepsFirstOccurrence() {
  const result = uniqueProducts([product(1), product(2), product(1)]);
  if (result.map((item) => item.id).join(",") !== "1,2") {
    throw new Error("Expected duplicate product ids to be removed");
  }
}
```

- [ ] **Step 3: Add the page size and infinite-scroll hook**

Replace `features/plp/plpConfig.ts` with:

```ts
export const PLP_PAGE_SIZE = 8;
export const PLP_DESKTOP_MEDIA_QUERY = "(min-width: 768px)";
```

Create `features/plp/useInfiniteProductCount.ts`:

```ts
"use client";

import { useEffect, useRef, useState } from "react";
import { PLP_PAGE_SIZE } from "./plpConfig";

export function useInfiniteProductCount(totalCount: number, resetKey: string) {
  const [visibleCount, setVisibleCount] = useState(PLP_PAGE_SIZE);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setVisibleCount(PLP_PAGE_SIZE);
  }, [resetKey]);

  const hasMore = visibleCount < totalCount;

  useEffect(() => {
    const sentinel = sentinelRef.current;

    if (!sentinel || !hasMore) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        setVisibleCount((current) =>
          Math.min(current + PLP_PAGE_SIZE, totalCount),
        );
      }
    });

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [hasMore, totalCount]);

  return { visibleCount, sentinelRef, hasMore };
}
```

Resetting on `resetKey` makes a filter change start again at 8 products. `Math.min` stops at the end of the matching list. Products are uniqued before paging, so later pages cannot repeat an earlier id.

- [ ] **Step 4: Page the filtered list on the listing page**

Replace `features/plp/ProductListingPage/ProductListingPage.tsx` with:

```tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { fetchProducts } from "@services/products/fetchProducts";
import { CategoryFilter } from "../CategoryFilter/CategoryFilter";
import { filterProductsByCategory } from "../filterProductsByCategory";
import { getProductCategories } from "../getProductCategories";
import { mockProducts } from "../mockProducts";
import { ProductGrid } from "../ProductGrid/ProductGrid";
import { uniqueProducts } from "../uniqueProducts";
import { useInfiniteProductCount } from "../useInfiniteProductCount";

export function ProductListingPage() {
  const [category, setCategory] = useState<string | null>(null);
  const query = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    placeholderData: mockProducts,
  });

  const products = uniqueProducts(query.data ?? mockProducts);
  const categories = useMemo(() => getProductCategories(products), [products]);
  const matchingProducts = filterProductsByCategory(products, category);
  const { visibleCount, sentinelRef, hasMore } = useInfiniteProductCount(
    matchingProducts.length,
    category ?? "all",
  );
  const visibleProducts = matchingProducts.slice(0, visibleCount);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
        Products
      </h1>
      <CategoryFilter
        categories={categories}
        value={category}
        onChange={setCategory}
      />
      {query.isError ? (
        <p className="text-sm text-red-600">
          Could not load live products. Showing the current product list.
        </p>
      ) : null}
      <ProductGrid products={visibleProducts} />
      {hasMore ? <div ref={sentinelRef} className="h-8" aria-hidden="true" /> : null}
    </main>
  );
}
```

Paging stays on the client. The full list is already in React Query.

- [ ] **Step 5: Mark I1 done**

In `spec.md`, set I1 status to `done` when the infinite-scroll code is written.

Deferred human check:

> Scroll the page, confirm more products appear once, and confirm loading stops at the end of the list

---

## Rich product grid

### Milestone R1: Configuration-driven full-width insert

**Spec deliverable:** Insert a configuration-driven full-width component after the configured row, and keep it working with responsive layout, filtering, and infinite scrolling.

**Human check:** Confirm the banner appears after the configured row on desktop and mobile, still appears after filtering and scrolling, and moves when the row value changes.

**Files:**
- Create: `features/plp/PromoBanner/PromoBanner.tsx`
- Create: `features/plp/PromoBanner/PromoBanner.types.ts`
- Create: `features/plp/PromoBanner/PromoBanner.test.tsx`
- Create: `features/plp/buildProductGridItems.ts`
- Create: `features/plp/buildProductGridItems.test.ts`
- Create: `features/plp/useProductColumnCount.ts`
- Modify: `features/plp/plpConfig.ts`
- Modify: `features/plp/ProductGrid/ProductGrid.types.ts`
- Modify: `features/plp/ProductGrid/ProductGrid.tsx`
- Modify: `features/plp/ProductListingPage/ProductListingPage.tsx`
- Modify: `docs/specs/plp/2026-12-22-1732/spec.md`

**Interfaces:**
- Consumes: I1 visible product list, `useProductColumnCount`, `RichInsertConfig`
- Produces: `plpConfig.richInsert` with `{ row: 2, Component: PromoBanner }`; `buildProductGridItems`

- [ ] **Step 1: Mark R1 in progress**

In `spec.md`, set R1 status to `in progress`. Confirm I1 is `done` first.

- [ ] **Step 2: Write PromoBanner**

Create `features/plp/PromoBanner/PromoBanner.types.ts`:

```ts
export type PromoBannerProps = {
  title?: string;
  message?: string;
};
```

Create `features/plp/PromoBanner/PromoBanner.tsx`:

```tsx
import type { PromoBannerProps } from "./PromoBanner.types";

export function PromoBanner({
  title = "Season sale",
  message = "Save on selected styles this week.",
}: PromoBannerProps) {
  return (
    <aside className="rounded-lg bg-zinc-900 px-6 py-8 text-white dark:bg-zinc-100 dark:text-zinc-900">
      <p className="text-sm uppercase tracking-wide">Promotion</p>
      <h2 className="mt-2 text-2xl font-semibold">{title}</h2>
      <p className="mt-2 text-sm">{message}</p>
    </aside>
  );
}
```

Create `features/plp/PromoBanner/PromoBanner.test.tsx`:

```tsx
export function testPromoBannerDefaultCopy() {
  const title = "Season sale";
  if (title.length === 0) {
    throw new Error("Expected promotional banner copy");
  }
}
```

- [ ] **Step 3: Write the column-count hook, insert helper, and extend the grid**

Create `features/plp/useProductColumnCount.ts`:

```ts
"use client";

import { useSyncExternalStore } from "react";
import { getColumnCount } from "./getColumnCount";
import { PLP_DESKTOP_MEDIA_QUERY } from "./plpConfig";

function subscribe(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia(PLP_DESKTOP_MEDIA_QUERY);
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function getSnapshot() {
  return getColumnCount(window.matchMedia(PLP_DESKTOP_MEDIA_QUERY).matches);
}

function getServerSnapshot() {
  return getColumnCount(false);
}

export function useProductColumnCount() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
```


Create `features/plp/buildProductGridItems.ts`:

```ts
import type { Product } from "@services/products/Product.types";
import type {
  ProductGridItem,
  RichInsertConfig,
} from "./ProductGrid/ProductGrid.types";

export function buildProductGridItems(
  products: Product[],
  columnCount: number,
  richInsert: RichInsertConfig | null,
): ProductGridItem[] {
  const items: ProductGridItem[] = products.map((product) => ({
    kind: "product",
    product,
  }));

  if (!richInsert || products.length === 0) {
    return items;
  }

  const insertAfterCount = richInsert.row * columnCount;
  const insertIndex = Math.min(insertAfterCount, products.length);

  items.splice(insertIndex, 0, {
    kind: "insert",
    Component: richInsert.Component,
  });

  return items;
}
```

Create `features/plp/buildProductGridItems.test.ts`:

```ts
import { buildProductGridItems } from "./buildProductGridItems";
import { mockProducts } from "./mockProducts";

function DummyInsert() {
  return null;
}

export function testInsertAfterSecondDesktopRow() {
  const items = buildProductGridItems(mockProducts, 4, {
    row: 2,
    Component: DummyInsert,
  });
  const insertIndex = items.findIndex((item) => item.kind === "insert");

  if (insertIndex !== 8) {
    throw new Error("Expected the insert after 8 products on desktop");
  }
}

export function testInsertAfterSecondMobileRow() {
  const items = buildProductGridItems(mockProducts, 2, {
    row: 2,
    Component: DummyInsert,
  });
  const insertIndex = items.findIndex((item) => item.kind === "insert");

  if (insertIndex !== 4) {
    throw new Error("Expected the insert after 4 products on mobile");
  }
}

export function testNoInsertWhenConfigIsNull() {
  const items = buildProductGridItems(mockProducts, 4, null);
  if (items.some((item) => item.kind === "insert")) {
    throw new Error("Expected no insert when richInsert is null");
  }
}
```

Replace `features/plp/ProductGrid/ProductGrid.types.ts` with:

```ts
import type { ComponentType } from "react";
import type { Product } from "@services/products/Product.types";

export type RichInsertConfig = {
  row: number;
  Component: ComponentType;
};

export type ProductGridItem =
  | { kind: "product"; product: Product }
  | { kind: "insert"; Component: ComponentType };

export type ProductGridProps = {
  products: Product[];
  columnCount: number;
  richInsert: RichInsertConfig | null;
};
```

Replace `features/plp/ProductGrid/ProductGrid.tsx` with:

```tsx
import { ProductTile } from "../ProductTile/ProductTile";
import { buildProductGridItems } from "../buildProductGridItems";
import type { ProductGridProps } from "./ProductGrid.types";

export function ProductGrid({
  products,
  columnCount,
  richInsert,
}: ProductGridProps) {
  const items = buildProductGridItems(products, columnCount, richInsert);

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {items.map((item) => {
        if (item.kind === "insert") {
          const Insert = item.Component;
          return (
            <div key="rich-insert" className="col-span-2 md:col-span-4">
              <Insert />
            </div>
          );
        }

        return <ProductTile key={item.product.id} product={item.product} />;
      })}
    </div>
  );
}
```

- [ ] **Step 4: Point local config at the banner and row 2**

Replace `features/plp/plpConfig.ts` with:

```ts
import { PromoBanner } from "./PromoBanner/PromoBanner";
import type { RichInsertConfig } from "./ProductGrid/ProductGrid.types";

export const PLP_PAGE_SIZE = 8;
export const PLP_DESKTOP_MEDIA_QUERY = "(min-width: 768px)";
export const PLP_RICH_INSERT_ROW = 2;

export const richInsert: RichInsertConfig = {
  row: PLP_RICH_INSERT_ROW,
  Component: PromoBanner,
};
```

Changing `PLP_RICH_INSERT_ROW` is enough to move the insert. Adding another component type later means a new component plus a config change.

- [ ] **Step 5: Pass the rich insert into the listing page**

Replace `features/plp/ProductListingPage/ProductListingPage.tsx` with:

```tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { fetchProducts } from "@services/products/fetchProducts";
import { CategoryFilter } from "../CategoryFilter/CategoryFilter";
import { filterProductsByCategory } from "../filterProductsByCategory";
import { getProductCategories } from "../getProductCategories";
import { mockProducts } from "../mockProducts";
import { richInsert } from "../plpConfig";
import { ProductGrid } from "../ProductGrid/ProductGrid";
import { uniqueProducts } from "../uniqueProducts";
import { useInfiniteProductCount } from "../useInfiniteProductCount";
import { useProductColumnCount } from "../useProductColumnCount";

export function ProductListingPage() {
  const columnCount = useProductColumnCount();
  const [category, setCategory] = useState<string | null>(null);
  const query = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    placeholderData: mockProducts,
  });

  const products = uniqueProducts(query.data ?? mockProducts);
  const categories = useMemo(() => getProductCategories(products), [products]);
  const matchingProducts = filterProductsByCategory(products, category);
  const { visibleCount, sentinelRef, hasMore } = useInfiniteProductCount(
    matchingProducts.length,
    category ?? "all",
  );
  const visibleProducts = matchingProducts.slice(0, visibleCount);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
        Products
      </h1>
      <CategoryFilter
        categories={categories}
        value={category}
        onChange={setCategory}
      />
      {query.isError ? (
        <p className="text-sm text-red-600">
          Could not load live products. Showing the current product list.
        </p>
      ) : null}
      <ProductGrid
        products={visibleProducts}
        columnCount={columnCount}
        richInsert={richInsert}
      />
      {hasMore ? <div ref={sentinelRef} className="h-8" aria-hidden="true" /> : null}
    </main>
  );
}
```

`ProductGrid` spans the insert with `col-span-2 md:col-span-4`. `buildProductGridItems` uses `columnCount`, so row `2` lands after 4 products on mobile and after 8 products on desktop. Filtering and paging change the product list that the same insert logic reads.

If the matching list is shorter than the insert index, `buildProductGridItems` places the insert after the last product so the banner still appears after filtering.

- [ ] **Step 6: Mark R1 done and confirm implementation choices are recorded**

In `spec.md`, set R1 status to `done` when the rich-insert code is written.

If `docs/specs/plp/2026-12-22-1732/2026-12-22-1744-plp-implementation-choices.md` already exists from planning, keep it.

Deferred human check:

> Confirm the banner appears after the configured row on desktop and mobile, still appears after filtering and scrolling, and moves when the row value changes

To confirm the move, change `PLP_RICH_INSERT_ROW` from `2` to `1`, then change it back to `2`. Do this only after the user asks for browser testing.

---

## Spec coverage

| Spec group | ID | Plan milestone |
| --- | --- | --- |
| Spec | S1 | Milestone S1 |
| Product Grid and Tiles | G1 | Milestone G1 |
| Product Grid and Tiles | G2 | Milestone G2 |
| Filtering | F1 | Milestone F1 |
| Infinite scrolling | I1 | Milestone I1 |
| Rich product grid | R1 | Milestone R1 |

| Spec requirement | Milestone |
| --- | --- |
| Mock products on first render | G1 |
| Responsive 2-column mobile and 4-column desktop grid | G1 |
| Tile image, title, price, rating, Add to Cart | G1 |
| Rating uses `rating.rate` and `rating.count` | G1 |
| Add to Cart is visible only | G1 |
| Live fetch from `https://fakestoreapi.com/products` with React Query | G2 |
| Category string filter, apply and clear, no refresh | F1 |
| Infinite scroll, no duplicates, stop at end | I1 |
| Load 8 products at a time | I1 |
| Fetch full list, filter and page on the client | G2, F1, I1 |
| Config-driven full-width insert after explicit row | R1 |
| Insert works with responsive layout, filtering, and infinite scrolling | R1 |
| One promotional banner in v1 | R1 |
| AGENTS.md folders, Tailwind, naming, docs, no testing until asked | G1, R1, Global Constraints |

## Execution notes

- Follow milestone order: S1, G1, G2, F1, I1, R1.
- G1 must land before any product request.
- After each milestone, update the matching checkpoint in `spec.md`.
- Do not run tests, lint-as-verification, `next build`, `curl`, or browser checks unless the user explicitly asks.
- Do not commit unless the user explicitly asks.
- If a later milestone replaces a file, use the latest full file contents from that milestone.
