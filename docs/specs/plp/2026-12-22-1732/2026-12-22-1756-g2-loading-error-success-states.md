# G2 loading, error, and success states

- Date: 2026-12-22
- Time: 17:56
- Status: accepted
- Spec: [Product Listing Page spec](./spec.md)
- Updates: [G2 React Query live products](./2026-12-22-1754-g2-react-query-live-products.md)

## Decision

The product listing page now has explicit UI states for the React Query request:

- `loading`: show `Loading products...` while the request is pending
- `error`: show `Could not load products.` and a Try again button that refetches
- `success`: render the product grid with the live products

Mock products are no longer used as React Query `placeholderData`.

## Reason

The user asked for UI state management for loading, error, and success handling. Placeholder mock data hid the loading state and kept the grid visible after a failed request.

## Alternatives rejected

- Keeping mock products visible during loading and error: rejected because that conceals the request state.
- Adding a separate state library: rejected because React Query already exposes pending, error, and success.
