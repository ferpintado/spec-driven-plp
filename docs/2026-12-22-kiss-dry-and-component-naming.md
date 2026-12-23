# KISS, DRY, and component naming

- Date: 2026-12-22
- Status: accepted

## Decision

React and JavaScript implementation follows KISS and DRY.

Components use this naming pattern:

- `ComponentName.tsx` for the component
- `ComponentName.test.tsx` for the test
- `ComponentName.types.ts` for types

`ComponentName` is PascalCase. A component, its test, and its types stay together in the same folder.

## Reason

The user asked for KISS and DRY on React and JavaScript work, and for this component file naming convention.

## Alternatives rejected

- kebab-case or camelCase component filenames: rejected because the user specified `ComponentName.tsx`.
- Colocating types inside the component file by default: rejected because the user specified a separate `ComponentName.types.ts` file.
