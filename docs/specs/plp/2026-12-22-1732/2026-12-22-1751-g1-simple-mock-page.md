# G1 simple mock page

- Date: 2026-12-22
- Time: 17:51
- Status: accepted
- Spec: [Product Listing Page spec](./spec.md)
- Plan: [Product Listing Page Implementation Plan](./implementation-plan.md)

## Decision

G1 is a mock-only Product Listing Page with no product request.

The implementation stays simple:

- The listing page, grid, and tiles are Server Components.
- The grid uses Tailwind `grid-cols-2 md:grid-cols-4`.
- Column-count helpers and React Query wait until a later milestone needs them.
- Mock products live in `features/plp/mockProducts.ts`.
- Product types live in `services/products/Product.types.ts`.

## Reason

The user asked to implement G1 simply and not overengineer it. G1 only needs a mock grid and complete tiles.

## Alternatives rejected

- Making the G1 page a Client Component: rejected because G1 has no state, effects, or browser APIs.
- Adding `getColumnCount` and `plpConfig` during G1: rejected because the CSS grid already handles 2 and 4 columns.
- Fetching Fake Store products during G1: rejected because the spec requires the mock page before any product request.
