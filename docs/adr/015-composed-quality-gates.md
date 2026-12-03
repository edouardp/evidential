---
status: accepted
date: 2026-10-12
deciders: edouard
---

# ADR-015: Composed Quality Gates Mirrored in Pre-commit and a Script

Amended by [ADR-078](078-local-release-validation.md) (local validation),
[ADR-079](079-notebook-generated-readme.md) (`readme-check`) and
[ADR-092](092-frontend-quality-and-browser-measurement.md) (ESLint and TypeScript).
The decision below lists the original stages. See the current gate list in
[`scripts/lint.sh`](../../scripts/lint.sh).

## Context and Problem Statement

The project has Python, JavaScript, shell and Markdown. Quality checks must run
both on commit and during local release validation, and the two must not
drift apart.

## Decision Drivers

- One definition of "clean" for the whole repository.
- Same checks on commit and in local release validation.
- Fail fast, with the failing tool's output preserved.

## Considered Options

1. A composed gate defined once and invoked from both pre-commit and a script.
2. A different, ad hoc check list in each place.
3. Rely on CI only.

## Decision Outcome

Chosen option: "Composed gate", following the sibling projects. The stages are:
**ruff** (lint + format), **bandit**, **pip-audit**, **pyrefly** (types),
**shellcheck**, **checkmake** (Makefile) and **rumdl** (markdown, including the
ADRs). They are defined in `.pre-commit-config.yaml` and mirrored by
`scripts/lint.sh`, which fails fast. `make validate` runs the gate plus
`marimo check`, the tests and a build.

### Consequences

- Good, because contributors and local release gates agree on what "clean" means.
- Good, because a failure stops the run and keeps the diagnostic.
- Good, because the checks are exercised by tests
  ([ADR-017](017-release-workflow-tests.md)).
- Bad, because seven tools must be kept configured and in sync.
- Bad, because the gate is slower than any single tool.

## More Information

- Dependency auditing also runs as an always-run local pre-commit hook so
  lockfile-only changes receive the same audit as `make lint`.
- [Design & DX §3](../design-and-dx.md)
- [`.pre-commit-config.yaml`](../../.pre-commit-config.yaml), [`scripts/lint.sh`](../../scripts/lint.sh)
