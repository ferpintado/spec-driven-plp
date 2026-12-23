# PLP agreed decisions

- Date: 2026-12-22
- Status: accepted
- Spec: [Product Listing Page spec](./spec.md)

## Decision

The following PLP requirements are agreed:

- The filter is product category, and category is a string.
- The grid uses 2 columns on mobile and 4 columns on desktop.
- A row is one horizontal line of product tiles at the current breakpoint. After the second product row means after 4 products on mobile and after 8 products on desktop. The insert stays full width.
- The first rich insert is a promotional banner. The insert slot is flexible and can render any configured component.
- Products are fetched from a URL the user will provide, using React Query.
- Add to Cart is a visible button only.

## Reason

The user confirmed these choices while reviewing the draft PLP spec.

## Alternatives rejected

- Local in-repo mock catalog as the product source: rejected because products will be fetched from a provided URL.
- A banner-only insert slot: rejected because the user asked for a flexible component slot that can render any component.
