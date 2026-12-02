#!/usr/bin/env bash
#
# Run every lint/format/security gate for evidential.
#
# Usage:
#   ./scripts/lint.sh          # check only (CI, pre-commit parity)
#   ./scripts/lint.sh --fix    # auto-fix formatting and lint issues
#
# Mirrors .pre-commit-config.yaml so the two never drift.
set -euo pipefail

FIX=""
[[ "${1:-}" == "--fix" ]] && FIX="1"

echo "=== ruff lint ==="
if [[ -n "$FIX" ]]; then
    uv run ruff check . --fix
    uv run ruff format .
else
    uv run ruff check .
    uv run ruff format --check .
fi

echo "=== frontend lint ==="
if [[ -n "$FIX" ]]; then
    npm --prefix frontend run lint:fix
else
    npm --prefix frontend run lint
fi
npm --prefix frontend run typecheck

echo "=== bandit ==="
uv run bandit -r -c .bandit -q src/evidential

echo "=== pip-audit ==="
uv run pip-audit

echo "=== pyrefly ==="
uv run pyrefly check

echo "=== shellcheck ==="
find scripts -name '*.sh' -exec shellcheck -x -e SC2016 -e SC1091 {} +

echo "=== checkmake ==="
checkmake --config=.checkmake Makefile

echo "=== rumdl ==="
if [[ -n "$FIX" ]]; then
    uv run rumdl fmt README.md CHANGELOG.md docs notebooks skills src/evidential/skills
else
    uv run rumdl check README.md CHANGELOG.md docs notebooks skills src/evidential/skills
fi

echo "=== readme-check ==="
uv run python -m scripts.generate_readme --check

echo "All lints passed"
