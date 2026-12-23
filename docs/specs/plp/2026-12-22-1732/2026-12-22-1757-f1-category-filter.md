# F1 category filter

- Date: 2026-12-22
- Time: 17:57
- Status: accepted
- Spec: [Product Listing Page spec](./spec.md)
- Updates: [G2 approved and F1 started](./2026-12-22-1757-g2-approved-f1-started.md)

## Decision

F1 adds a client-side category filter.

- Categories are unique strings from the loaded product list.
- The filter is a select with an All categories option.
- Choosing a category keeps only matching products.
- Choosing All categories clears the filter and restores the full list.
- Filtering happens without a page refresh.
- Loading, error, and success states from G2 stay in place. The filter appears only on success.

## Reason

The spec requires applying and clearing a category string filter without a page refresh. The agreed model is to fetch the full list, then filter on the client.

## Alternatives rejected

- Fetching a category from the API on each change: rejected because the spec filters the already fetched list on the client.
- Adding infinite scroll in F1: rejected because that belongs to I1.
