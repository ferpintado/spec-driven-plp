# PLP human-testable checkpoints

- Date: 2026-12-22
- Status: accepted
- Spec: [Product Listing Page spec](./spec.md)
- Updates: [PLP mock-first render, product schema, and grouped checkpoints](./2026-12-22-1739-mock-first-schema-and-checkpoints.md)

## Decision

PLP checkpoints stay grouped by feature, and each implementation checkpoint is a large deliverable that a human can test. The mock page still comes before the live product request.

## Reason

The user asked not to make checkpoints super atomic, and to use big deliverables that a human can test.

## Alternatives rejected

- Keeping one checkpoint per small behavior, such as apply filter and clear filter as separate items: rejected because those are too atomic for a human review pass.
