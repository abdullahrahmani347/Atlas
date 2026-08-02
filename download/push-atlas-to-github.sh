#!/usr/bin/env bash
#
# push-atlas-to-github.sh
#
# Force-pushes the bundled Atlas repository (with corrected authorship)
# to https://github.com/abdullahrahmani347/Atlas
#
# This OVERWRITES the existing GitHub history so every commit will be
# authored by abdullahrahmani347 instead of "Z User".
#
# Prerequisites:
#   - Git installed
#   - A GitHub Personal Access Token (PAT) with `repo` scope
#     Create one at: https://github.com/settings/tokens
#
# Usage:
#   chmod +x push-atlas-to-github.sh
#   ./push-atlas-to-github.sh
#
set -euo pipefail

REMOTE_URL="https://github.com/abdullahrahmani347/Atlas.git"
BUNDLE="atlas.bundle"
TARGET_DIR="Atlas"

echo "=== Atlas → GitHub force-push (authorship fix) ==="
echo ""

# 1. Check the bundle exists
if [ ! -f "$BUNDLE" ]; then
  echo "❌ Bundle file '$BUNDLE' not found in the current directory."
  echo "   Make sure you run this script from the same folder as atlas.bundle."
  exit 1
fi

# 2. Remove any previous clone
if [ -d "$TARGET_DIR" ]; then
  echo "→ Removing existing $TARGET_DIR/ directory..."
  rm -rf "$TARGET_DIR"
fi

# 3. Clone the bundle into a fresh directory
echo "→ Cloning from bundle (all commits authored as abdullahrahmani347)..."
git clone "$BUNDLE" "$TARGET_DIR"
cd "$TARGET_DIR"

# 4. Set the remote to the GitHub repo
echo "→ Setting remote origin to $REMOTE_URL"
git remote remove origin 2>/dev/null || true
git remote add origin "$REMOTE_URL"

# 5. Set local git identity for any future commits
git config user.name "abdullahrahmani347"
git config user.email "abdullahrahmani347@users.noreply.github.com"

# 6. Force-push to GitHub (overwrites the old "Z User" history)
echo "→ Force-pushing main branch to GitHub..."
echo "   (you may be prompted for your GitHub username and Personal Access Token)"
echo ""
git push --force -u origin main

echo ""
echo "✅ Done! Your code is now live at:"
echo "   https://github.com/abdullahrahmani347/Atlas"
echo ""
echo "All 41 commits are now authored by abdullahrahmani347."
echo ""
echo "Next time you want to push updates, just run inside the Atlas/ directory:"
echo "   git add . && git commit -m 'your message' && git push"
