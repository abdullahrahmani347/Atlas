#!/usr/bin/env bash
#
# push-atlas-to-github.sh
#
# Pushes the bundled Atlas repository to https://github.com/abdullahrahmani347/Atlas
#
# Prerequisites:
#   - Git installed
#   - Either:
#       (a) SSH key added to your GitHub account, OR
#       (b) A GitHub Personal Access Token (PAT) with `repo` scope
#           Create one at: https://github.com/settings/tokens
#
# Usage:
#   chmod +x push-atlas-to-github.sh
#   ./push-atlas-to-github.sh
#
set -euo pipefail

REMOTE_URL="https://github.com/abdullahrahmani347/Atlas.git"
BUNDLE="atlas.bundle"
TARGET_DIR="Atlas"

echo "=== Atlas → GitHub push script ==="
echo ""

# 1. Check the bundle exists
if [ ! -f "$BUNDLE" ]; then
  echo "❌ Bundle file '$BUNDLE' not found in the current directory."
  echo "   Make sure you run this script from the same folder as atlas.bundle."
  exit 1
fi

# 2. Clone the bundle into a fresh directory
if [ -d "$TARGET_DIR" ]; then
  echo "❌ Directory '$TARGET_DIR' already exists. Remove it first:"
  echo "   rm -rf $TARGET_DIR"
  exit 1
fi

echo "→ Cloning from bundle..."
git clone "$BUNDLE" "$TARGET_DIR"
cd "$TARGET_DIR"

# 3. Set the remote to the GitHub repo
echo "→ Setting remote origin to $REMOTE_URL"
git remote remove origin 2>/dev/null || true
git remote add origin "$REMOTE_URL"

# 4. Push to GitHub
echo "→ Pushing main branch to GitHub..."
echo "   (you may be prompted for your GitHub username and Personal Access Token)"
echo ""
git push -u origin main

echo ""
echo "✅ Done! Your code is now live at:"
echo "   https://github.com/abdullahrahmani347/Atlas"
echo ""
echo "Next time you want to push updates, just run inside the Atlas/ directory:"
echo "   git add . && git commit -m 'your message' && git push"
