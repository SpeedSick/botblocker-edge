#!/bin/bash
set -e

# Ensure we are in the root
cd "$(dirname "$0")/.."

echo "🚀 Preparing BotBlocker Edge release..."

# Build all packages
echo "📦 Building packages..."
export PATH="/home/linuxbrew/.linuxbrew/Cellar/node@24/24.13.0/bin:$PATH"
npm run build --workspaces

# Run tests (if any)
echo "🧪 Running tests..."
npm run test --workspaces

echo "✅ Ready to publish!"
echo "Run: npm publish --workspaces --access public"
