# I1 infinite scrolling

- Date: 2026-12-22
- Time: 18:00
- Status: accepted
- Spec: [Product Listing Page spec](./spec.md)
- Updates: [F1 approved](./2026-12-22-1800-f1-approved.md)

## Decision

I1 loads products progressively on scroll.

- The full product list is still fetched once with React Query.
- Duplicate product ids are removed before filtering and paging.
- The page shows 8 matching products at a time.
- Scrolling to the sentinel reveals the next 8 products.
- Loading more stops when every matching product is visible.
- Changing the category filter resets the visible count to 8.
- Loading, error, success, and the category filter stay in place.

## Reason

The spec requires infinite scrolling with no duplicates, an 8-product batch size, and client-side paging after the full list is fetched.

## Alternatives rejected

- Fetching the next page from the API on scroll: rejected because the spec filters and pages on the client.
- Adding the rich insert in I1: rejected because that belongs to R1.
