# Project agent rules

- Date: 2026-12-22
- Status: superseded by [Keep project rules in AGENTS.md](./2026-12-22-keep-rules-in-agents-md.md)

## Decision

Project agent rules live in `agent.md`. `AGENTS.md` points to that file and repeats the core constraints so coding agents pick them up.

The rules are:

- Do not run any testing or browser testing until the user explicitly says so.
- Keep feature files under `/features`.
- Keep shared components under `/shared`.
- Keep service components under `/services`.
- Use Tailwind CSS for styling.
- Identify common components, and extract them into `/shared` only after 3 uses.
- Document every project decision in `/docs`.

## Reason

The user asked for a project agent rules file covering structure, styling, shared-component extraction, documentation, and a hold on testing.

## Alternatives rejected

- Extracting shared components on first reuse: rejected because the user asked to wait until 3 uses.
- Running tests or browser checks as part of setup: rejected because the user said not to test until they say so.
