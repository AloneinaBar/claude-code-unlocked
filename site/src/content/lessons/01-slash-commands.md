---
title: "Your First 15 Minutes"
lesson: 1
section: 1
tier: free
time: "20 minutes"
description: "You installed Claude Code but you're still typing prompts like it's ChatGPT. Slash commands change that in one keystroke."
artifact: "three slash commands (optimize, pr, generate-api-docs)"
---

**What you'll build:** Three working slash commands installed in your project — `/optimize`, `/pr`, and `/generate-api-docs` — ready to use the moment you finish this lesson.

## The Problem

You installed Claude Code. You ran a few prompts. And now you're using it the same way you'd use ChatGPT — typing long instructions from scratch every single time. You're re-explaining what you want, how you want it, and what format to use. Every. Single. Session.

There's a better way. You just haven't found it yet.

## Why This Changes Everything

A slash command turns a paragraph of instructions into one keystroke. Instead of typing "review this code for performance issues, check for n+1 queries, and suggest refactors with examples," you type `/optimize` and Claude already knows exactly what to do. Every team member gets the same quality, every time. No copy-pasting prompts. No forgetting steps.

## How It Works

Slash commands are Markdown files. That's it. You write your instructions in a `.md` file, drop it in your project's `.claude/commands/` folder, and Claude Code picks it up automatically. Type `/` in Claude Code and your command appears in the menu. Select it and Claude runs the instructions in the file — applied to whatever context you're working in.

Think of it like a saved search, but for AI instructions. You write it once. You use it forever.

```
Your project/
└── .claude/
    └── commands/
        ├── optimize.md    ← /optimize command
        ├── pr.md          ← /pr command
        └── generate-api-docs.md  ← /generate-api-docs command
```

## Build It

### Step 1: Create the commands folder

```bash
mkdir -p .claude/commands
```

Run this in your project root. The `-p` flag creates the full path if it doesn't exist.

### Step 2: Install the optimize command

Create `.claude/commands/optimize.md`:

```markdown
# Optimize

Review the current file or selected code for performance issues.

1. Identify any N+1 queries or inefficient loops
2. Flag expensive operations that run more than needed
3. Suggest specific refactors with before/after examples
4. Note any quick wins vs. larger structural changes

Be specific. Show the actual code change, not just the idea.
```

### Step 3: Install the PR preparation command

Create `.claude/commands/pr.md`:

```markdown
# PR

Prepare a pull request summary from the current branch.

1. Summarize what changed and why
2. List any breaking changes or migration steps
3. Flag potential risks or areas that need review
4. Suggest a concise PR title

Base the summary on the actual diff. Do not invent changes.
```

### Step 4: Install the API docs command

Create `.claude/commands/generate-api-docs.md`:

```markdown
# Generate API Docs

Generate documentation for the API endpoints in the current file.

For each endpoint:
1. Method and path
2. Description of what it does
3. Request parameters and body schema
4. Response schema with example
5. Any authentication requirements

Use the actual code as the source of truth.
```

### Step 5: Test it

Open Claude Code in your project:

```bash
claude
```

Type `/` and press space. You should see your three new commands in the menu. Select `/optimize` and point it at a file.

## Your Deliverable

You now have three slash commands living in `.claude/commands/`. They're part of your project — commit them to git and every developer on your team gets them automatically. The `/optimize` command gives you consistent code review on demand. The `/pr` command generates PR summaries in seconds. The `/generate-api-docs` command writes your API documentation so you don't have to.

**Quick check:** Type `/` in Claude Code — do your three commands appear in the autocomplete menu?

## What's Next

Slash commands save you keystrokes. But you're still starting every session from scratch — Claude doesn't know your project, your standards, or your preferences until you tell it. Lesson 2 fixes that permanently. You'll set up a `CLAUDE.md` file that loads context automatically, so Claude walks into every session already knowing your codebase.
