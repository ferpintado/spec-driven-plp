# G2 React Query live products

- Date: 2026-12-22
- Time: 17:54
- Status: accepted
- Spec: [Product Listing Page spec](./spec.md)
- Plan: [Product Listing Page Implementation Plan](./implementation-plan.md)
- Updates: [G1 simple mock page](./2026-12-22-1751-g1-simple-mock-page.md)

## Decision

G2 replaces mock products with React Query data from `https://fakestoreapi.com/products`.

The implementation stays simple:

- `services/products/fetchProducts.ts` fetches the full product list.
- `src/app/providers.tsx` wraps the app in `QueryClientProvider`.
- `ProductListingPage` is a Client Component and uses `useQuery`.
- Mock products remain `placeholderData`, so the first render still shows the G1 grid.
- Filtering, infinite scrolling, and the rich insert stay out of G2.

## Reason

The spec requires live Fake Store products through React Query after the mock page exists. The user asked to keep the implementation simple.

## Alternatives rejected

- Fetching products in a Server Component without React Query: rejected because the spec requires React Query.
- Removing mock products entirely: rejected because placeholder mock data keeps the first render populated while the live request runs.
- Adding filter or paging in G2: rejected because those belong to later milestones.
