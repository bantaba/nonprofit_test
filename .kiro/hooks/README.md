# Git Hooks for Task Completion

This directory contains automated git hooks for committing changes after task completion.

## Usage

### Windows (PowerShell/CMD)
```bash
.kiro/hooks/post-task-commit.bat "Task 1.1 Complete: Initialize git repository and create initial commit"
```

### Linux/macOS (Bash)
```bash
./kiro/hooks/post-task-commit.sh "Task 1.1 Complete: Initialize git repository and create initial commit"
```

## Commit Message Format

Follow this format for consistent commit messages:
```
Task X.Y Complete: [Brief description]

Optional detailed description of changes made.

Requirements addressed: X.Y, X.Z
```

## Files

- `post-task-commit.bat` - Windows batch script for automated commits
- `post-task-commit.sh` - Unix shell script for automated commits  
- `commit-template.txt` - Template for consistent commit messages
- `README.md` - This documentation file

## How It Works

1. The script stages all changes with `git add .`
2. Checks if there are staged changes to commit
3. Creates a commit with the provided message
4. Provides confirmation of the commit

This ensures consistent commit history and automatic staging of relevant files after each task completion.