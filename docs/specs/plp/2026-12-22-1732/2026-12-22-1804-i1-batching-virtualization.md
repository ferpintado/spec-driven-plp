# I1 client batching, end-of-list text, and virtualization

- Date: 2026-12-22
- Time: 18:04
- Status: accepted
- Spec: [Product Listing Page spec](./spec.md)
- Updates: [I1 infinite scrolling](./2026-12-22-1800-i1-infinite-scroll.md)

## Decision

I1 still fetches the full product list once, because `https://fakestoreapi.com/products` does not accept pagination parameters.

The page then:

- Shows 8 matching products on the first load.
- Reveals the next 8 products when the infinite-scroll sentinel intersects.
- Shows `No more items` when every matching product is already visible.
- Virtualizes the grid by product row with `@tanstack/react-virtual`, so only nearby rows mount.

Row virtualization uses the current column count: 2 on mobile and 4 on desktop. That keeps each virtual item aligned with one visual product row, which R1 will need when it inserts a full-width component after a configured row.

## Reason

The user asked to keep client-side paging because the API has no pagination, load 8 items at a time, show end-of-list text, and consider virtualization in the implementation.

## Alternatives rejected

- Adding fake pagination query params to the Fake Store request: rejected because the API ignores them and still returns the full list.
- Rendering every loaded product without virtualization: rejected because the user asked to consider virtualization, and row windowing stays compatible with the later rich insert.
- Virtualizing individual tiles with lanes: rejected because R1 inserts after a full product row, and row virtualization matches that layout.
