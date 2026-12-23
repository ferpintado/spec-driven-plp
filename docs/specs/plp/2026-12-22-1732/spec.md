# Product Listing Page (PLP) spec

- Date: 2026-12-22
- Time: 17:32
- Status: agreed
- Type: high-level requirements spec
- Implementation plan: not in scope for this document

This is the main requirements reference for the mock e-commerce Product Listing Page. Everything is created from scratch. The spec is agreed. G1, G2, and F1 are approved. I1 is implemented. R1 has not started.

## Goal

Build a mock e-commerce Product Listing Page with a responsive product grid, a category filter, infinite scrolling, and one configuration-driven full-width rich content insert.

The first rendered page uses mock product values. Live fetching happens only after that mock page is in place.

## Out of scope

- Shopping cart functionality
- Checkout, accounts, search, product detail pages, and payments
- Building a backend or CMS
- Shipping more than one rich content component type in the first version
- Automated or browser testing until the user explicitly asks for it

## Requirements

### Product grid and tiles

- The first page render uses mock products that match the product schema below.
- The product grid is responsive and adapts to desktop and mobile screen sizes.
- Desktop uses 4 columns. Mobile uses 2 columns.
- Each product tile shows an image, title, price, customer rating, and an Add to Cart button.
- Rating uses `rating.rate` and `rating.count`.
- Add to Cart is a visible button only. It has no cart state and no confirmation flow.

### Product data

- Mock products come first, so the page can be rendered before any network request.
- After the mock page is in place, products are fetched from `https://fakestoreapi.com/products`.
- Fetching uses React Query.
- Product category is a string, for example `"men's clothing"`.

Product schema:

```json
{
  "id": 1,
  "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
  "price": 109.95,
  "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
  "category": "men's clothing",
  "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  "rating": {
    "rate": 3.9,
    "count": 120
  }
}
```

The tile uses `image`, `title`, `price`, and `rating`. `description` is part of the product schema and is not required on the tile.

### Filtering

- The filter is product category.
- Category is a string.
- The user can apply and clear the filter without a page refresh.
- Clearing the filter restores the full product list.

### Infinite scrolling

- Additional products appear progressively as the user scrolls.
- Duplicate products are not shown.
- Loading stops when every matching product is displayed.

### Rich product grid

- The grid can insert a full-width content component between product rows.
- The insert slot is flexible: configuration can point at any component, not only a promotional banner.
- Local configuration must include the component to render and an explicit row value.
- The row value tells the grid exactly which product row the rich component is rendered after.
- The first version ships one rich content component type: a promotional banner.
- Example: a row value of `2` places the promotional banner after the second product row, then more product rows follow.
- A row is one horizontal line of product tiles at the current breakpoint. After the second product row means after 4 products on mobile and after 8 products on desktop.
- Changing the configured row value is enough to move the insert. Core grid rendering logic stays the same.
- The insert stays full width when the column count changes.
- The rich component works with responsive layouts, filtering, and infinite scrolling.
- Adding another component type later should require a new component and a configuration change, with minimal change to the grid.

## Project constraints

These come from `AGENTS.md` and apply to later implementation:

- Feature files live under `/features`
- Shared components live under `/shared`
- Service components live under `/services`
- Styling uses Tailwind CSS
- React and JavaScript follow KISS and DRY
- Components use `ComponentName.tsx`, `ComponentName.test.tsx`, and `ComponentName.types.ts`
- `ComponentName.test.tsx` files are only for unit testing
- Extract a shared component only after 3 uses
- Document decisions in `/docs`

## Checkpoints

Status values: `not started`, `in progress`, `done`, `blocked`.

Spec agreement stays first. Implementation checkpoints are grouped by feature and kept as large human-testable deliverables. Within Product Grid and Tiles, the mock page comes before any product request.

### Spec

| ID | Deliverable | Human check | Status |
| --- | --- | --- | --- |
| S1 | Agree this spec, including open decisions below | Review the spec and confirm remaining decisions | done |

### Product Grid and Tiles

| ID | Deliverable | Human check | Status |
| --- | --- | --- | --- |
| G1 | Render the PLP with mock products: responsive 2-column mobile and 4-column desktop grid, tiles with image, title, price, rating, and a visible Add to Cart button | Open the page and confirm the mock grid and tiles on desktop and mobile, before any product request | done |
| G2 | Replace mock products with React Query data from `https://fakestoreapi.com/products` | Reload the page and confirm the same grid now shows live products | done |

### Filtering

| ID | Deliverable | Human check | Status |
| --- | --- | --- | --- |
| F1 | Apply and clear a category string filter without a page refresh | Choose a category, confirm only matching products remain, then clear and confirm the full list returns | done |

### Infinite scrolling

| ID | Deliverable | Human check | Status |
| --- | --- | --- | --- |
| I1 | Load more products on scroll, with no duplicates, and stop when every matching product is shown | Scroll the page, confirm more products appear once, and confirm loading stops at the end of the list | done |

### Rich product grid

| ID | Deliverable | Human check | Status |
| --- | --- | --- | --- |
| R1 | Insert a configuration-driven full-width component after the configured row, and keep it working with responsive layout, filtering, and infinite scrolling | Confirm the banner appears after the configured row on desktop and mobile, still appears after filtering and scrolling, and moves when the row value changes | not started |

## Agreed decisions

1. **Filter:** category, stored and compared as a string.
2. **Grid columns:** 2 on mobile, 4 on desktop.
3. **Row meaning:** after the second product row means after 4 products on mobile and after 8 products on desktop. The insert stays full width.
4. **Rich insert:** first version uses a promotional banner. The slot itself is flexible and can render any configured component.
5. **Rich insert row:** configuration passes an explicit row value so the grid knows exactly which product row the rich component is rendered after.
6. **Mock first:** render the page with mock products before making a request.
7. **Product schema:** use the Fake Store product shape, including `rating.rate` and `rating.count`.
8. **Product API:** `https://fakestoreapi.com/products`, fetched with React Query after the mock page exists.
9. **Add to Cart:** visible button only.
10. **Rating display:** show `rating.rate` and `rating.count`.
11. **Infinite scroll batch size:** load 8 products at a time.
12. **Filtering and paging:** fetch the full product list with React Query, then filter and page on the client.
13. **Spec location:** `docs/specs/plp/2026-12-22-1732/spec.md`.
14. **Checkpoint plan:** grouped human-testable deliverables G1, G2, F1, I1, and R1.

## Open decisions

None. The spec is agreed.

## Acceptance summary

The PLP is complete when a user can first see a mock-rendered page, then browse a responsive 2-column mobile and 4-column desktop grid of products from `https://fakestoreapi.com/products`, filter by category string and clear without refresh, scroll to load every matching product once, and see one configuration-driven full-width insert in the correct row on desktop and mobile.
