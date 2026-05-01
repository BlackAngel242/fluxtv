#!/usr/bin/env bash
# FluxTV — Acknowledge HANDOFF.md has been read
# Run after reading HANDOFF.md: ./scripts/ack-handoff.sh

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
STATE_FILE="$REPO_ROOT/.agent-state"

echo "$(date -u +%s)" > "$STATE_FILE"
echo "✅ HANDOFF.md acknowledged at $(date -u '+%Y-%m-%d %H:%M UTC')"
echo "   .agent-state updated. Pre-commit hook will now allow commits."
