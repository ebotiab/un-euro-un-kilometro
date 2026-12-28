#!/usr/bin/env bash
# Prepara una sesión de Claude Code en la nube (.claude/settings.json). En local no hace nada.
set -euo pipefail

[ "${CLAUDE_CODE_REMOTE:-}" = "true" ] || exit 0
cd "$(dirname "$0")/.."
[ node_modules/.package-lock.json -nt package-lock.json ] || npm ci --no-audit --no-fund
