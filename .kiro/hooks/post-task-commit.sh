#!/bin/bash

# Post-task commit hook for automated git commits
# Usage: ./post-task-commit.sh "Task 1.1 Complete: Description of what was done"

if [ -z "$1" ]; then
    echo "Usage: $0 'commit message'"
    exit 1
fi

# Stage all changes
git add .

# Check if there are changes to commit
if git diff --staged --quiet; then
    echo "No changes to commit"
    exit 0
fi

# Commit with the provided message
git commit -m "$1"

echo "✅ Committed changes: $1"