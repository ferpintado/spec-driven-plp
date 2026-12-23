# Test files are unit tests only

- Date: 2026-12-22
- Time: 18:01
- Status: accepted
- Updates: [KISS, DRY, and component naming](./2026-12-22-kiss-dry-and-component-naming.md)

## Decision

`ComponentName.test.tsx` files are only for unit testing.

Any function that is not a unit test must live outside the `.test.tsx` file, in the component, types, or helper file that owns that behavior.

Placeholder checks, mock-data assertions, and production helpers do not belong in `.test.tsx` files.

## Reason

The user asked to keep `.test.tsx` files for unit testing only, move out any other function, and document that rule in `AGENTS.md`.

## Alternatives rejected

- Keeping placeholder functions in `.test.tsx` files until a test runner exists: rejected because those files are only for unit testing.
- Moving dummy test helpers into production component files: rejected because those helpers were not production behavior.
