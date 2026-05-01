#!/usr/bin/env bash
# FluxTV — Install git hooks
# Run once after cloning: ./scripts/install-hooks.sh

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

echo "📌 Configuring git hooks path to .githooks/ ..."
git -C "$REPO_ROOT" config core.hooksPath .githooks

echo "🔒 Making hooks executable ..."
chmod +x "$REPO_ROOT/.githooks/pre-commit" 2>/dev/null || true

echo "✅ Hooks installed. The pre-commit hook will now enforce HANDOFF.md reads."
echo "   Run ./scripts/ack-handoff.sh after reading HANDOFF.md to acknowledge."
