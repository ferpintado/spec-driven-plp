<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Project agent rules

These rules apply to all work in this repository.

## Testing

Do not run any testing or browser testing until the user explicitly says so.

This includes unit tests, integration tests, end-to-end tests, lint-as-verification, production builds used as checks, `curl` against the app, and opening or driving a browser.

`ComponentName.test.tsx` files are only for unit testing. Put only unit tests in those files. Move any other function out of a `.test.tsx` file and into the component, types, or helper file that owns that behavior. Do not keep placeholder checks, mock-data assertions, or production helpers in `.test.tsx` files.

## Project structure

- Keep feature files under `/features`.
- Keep shared components under `/shared`.
- Keep service components under `/services`.
- Next.js App Router files stay in `src/app` and should import from `/features`, `/shared`, and `/services`.

Suggested layout:

```text
/features/<feature-name>/   feature UI, hooks, types, and feature-only helpers
/shared/                    shared UI components used across features
/services/                  service components: API clients, data access, integrations
/docs/                      project-wide decision records
/docs/specs/<main-spec>/<YYYY-MM-DD-HHMM>/
                            main spec and its dated decision records
src/app/                    Next.js routes, layouts, and route-level wiring
```

## React and JavaScript

- Follow KISS: keep implementations simple and direct.
- Follow DRY: do not duplicate logic. Extract shared code only when the same behavior is actually repeated.

## Component naming

Use this file pattern for components:

- `ComponentName.tsx` — component
- `ComponentName.test.tsx` — unit tests only
- `ComponentName.types.ts` — types

Use PascalCase for `ComponentName`. Keep a component, its test, and its types together in the same folder.

## Styling

- Use Tailwind CSS for all styling.
- Do not add CSS modules, styled-components, Emotion, or other CSS-in-JS libraries unless a decision is recorded in `/docs`.

## Shared components

- Identify common components as they appear.
- Extract a component into `/shared` only after it is used 3 times.
- Until the third use, keep the component local to the feature that needs it.

## Specs

- Group specs by the main spec and the date-time the spec was created.
- Put each spec in `/docs/specs/<main-spec>/<YYYY-MM-DD-HHMM>/`.
- Keep the main spec file at `/docs/specs/<main-spec>/<YYYY-MM-DD-HHMM>/spec.md`.
- Keep decision records for that spec in the same folder.
- Name those decision records `<YYYY-MM-DD-HHMM>-<topic>.md`.
- Example: `/docs/specs/plp/2026-12-22-1732/spec.md`.

## Documentation

- Document every project decision in `/docs`.
- Keep project-wide decisions that are not tied to a spec in `/docs`.
- Each decision record should include the date, the decision, the reason, and any alternatives that were rejected.
- When a later change reverses or updates a decision, add a new record and link it to the earlier one.
