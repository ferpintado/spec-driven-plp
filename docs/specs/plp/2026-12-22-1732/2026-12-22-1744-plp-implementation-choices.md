# PLP implementation choices

- Date: 2026-12-22
- Time: 17:44
- Status: accepted
- Spec: [Product Listing Page spec](./spec.md)
- Plan: [Product Listing Page Implementation Plan](./implementation-plan.md)

## Decision

Implementation follows the agreed spec and these additional choices:

- Desktop layout starts at Tailwind `md` (`768px`). Below that is mobile.
- The mock catalog has 16 products across the four Fake Store categories.
- G1 renders mock products only, with no product request.
- G2 uses those mock products as React Query `placeholderData`, then replaces them with `https://fakestoreapi.com/products`.
- The category filter is a select of unique category strings. All categories clears the filter.
- Infinite scroll reveals 8 already-fetched products at a time through an intersection sentinel.
- The rich insert is configured in `features/plp/plpConfig.ts` with `row: 2` and `PromoBanner`.
- Feature code lives in `/features/plp`. The Fake Store client lives in `/services/products`.
- Test files are created to match the component naming rule. They are not run until the user asks.
- Browser checkpoint reviews wait until the user asks.

## Reason

The spec left breakpoint, mock catalog size, filter control, and insert fallback unspecified. These choices keep the implementation aligned with AGENTS.md, the mock-first checkpoint order, and the agreed client-side filter and paging model.

## Alternatives rejected

- Fetching products during G1: rejected because the spec requires a mock page before any product request.
- Paging on the server: rejected because the spec fetches the full list, then filters and pages on the client.
- Extracting tile or grid components into `/shared` immediately: rejected because they are not used 3 times.
- Running tests or opening the browser during implementation: rejected because AGENTS.md forbids that until the user explicitly says so.
