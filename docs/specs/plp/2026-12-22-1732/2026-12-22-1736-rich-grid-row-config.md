# PLP rich grid row configuration

- Date: 2026-12-22
- Status: accepted
- Spec: [Product Listing Page spec](./spec.md)

## Decision

Rich product grid configuration includes an explicit row value. The grid uses that value to know exactly which product row the rich component is rendered after.

Example: a row value of `2` places the insert after the second product row.

## Reason

The user asked for the rich grid configuration to pass a value that identifies the exact row for rendering.

## Alternatives rejected

- Hardcoding the insertion row in grid rendering logic: rejected because the insertion position must come from configuration.
- Inferring the row from product count alone, with no configured row value: rejected because the grid needs an explicit row value.
