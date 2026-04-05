# Lesson 1: Your First 15 Minutes

**Time:** 20 minutes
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

```bash
curl -o .claude/commands/optimize.md \
  https://raw.githubusercontent.com/luongnv89/claude-howto/main/01-slash-commands/optimize.md
```

Or create the file manually with your own instructions:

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

```bash
curl -o .claude/commands/pr.md \
  https://raw.githubusercontent.com/luongnv89/claude-howto/main/01-slash-commands/pr.md
```

This command prepares a pull request summary from your current changes — diff analysis, what changed, why it matters, and potential risks.

### Step 4: Install the API docs command

```bash
curl -o .claude/commands/generate-api-docs.md \
  https://raw.githubusercontent.com/luongnv89/claude-howto/main/01-slash-commands/generate-api-docs.md
```

### Step 5: Test it

Open Claude Code in your project:

```bash
claude
```

Type `/` and press space. You should see your three new commands in the menu. Select `/optimize` and point it at a file.

## Your Deliverable

You now have three slash commands living in `.claude/commands/`. They're part of your project — commit them to git and every developer on your team gets them automatically. The `/optimize` command gives you a consistent code review on demand. The `/pr` command generates PR summaries in seconds. The `/generate-api-docs` command writes your API documentation so you don't have to.

**Quick check:** Type `/` in Claude Code — do your three commands appear in the autocomplete menu?

## What's Next

Slash commands save you keystrokes. But you're still starting every session from scratch — Claude doesn't know your project, your standards, or your preferences until you tell it. Lesson 2 fixes that permanently. You'll set up a `CLAUDE.md` file that loads context automatically, so Claude walks into every session already knowing your codebase.

---

*Claude Code Unlocked — Lesson 1 of 16*
*claudecodeunlocked.com*
