# PLP mock-first render, product schema, and grouped checkpoints

- Date: 2026-12-22
- Status: accepted
- Spec: [Product Listing Page spec](./spec.md)
- Updates: [PLP agreed decisions](./2026-12-22-1735-agreed-decisions.md)

## Decision

- The first PLP render uses mock products. Live fetching happens after that page exists.
- Products follow the Fake Store schema, including string `category` and `rating.rate` / `rating.count`.
- The live product API is `https://fakestoreapi.com/products`, fetched with React Query.
- Checkpoints are grouped by Product Grid and Tiles, Filtering, Infinite scrolling, and Rich product grid.

## Reason

The user asked to see a rendered page with mock values before making a request, provided the product schema and API URL, and asked to group checkpoints by those four feature areas.

## Alternatives rejected

- Fetching products before any mock render: rejected because the user wants the mock page first.
- Keeping a flat checkpoint list: rejected because the user asked to group checkpoints by feature.
