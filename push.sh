#!/bin/bash
set -e

echo "========================================"
echo "  fileWeber - Push to Gitea + GitHub"
echo "========================================"
echo ""

# Step 1: Push master to Gitea
echo "[1/3] Pushing master to Gitea (origin)..."
git push origin master
echo "     Done."
echo ""

# Step 2: Sync github branch from master
echo "[2/3] Syncing github branch from master..."
git checkout github
git merge master --no-edit -X ours || true

# Re-remove resource/ from tracking (in case master added new files)
git rm -r --cached resource/ 2>/dev/null || true
git add .gitignore
if ! git diff --cached --quiet; then
    git commit -m "sync: merge from master (exclude resource/)"
fi
echo "     Done."
echo ""

# Step 3: Push github branch to GitHub
echo "[3/3] Pushing github to GitHub..."
git push github github:main
echo "     Done."
echo ""

# Switch back to master
git checkout master

echo "========================================"
echo "  All done! Pushed to both repos."
echo "========================================"
