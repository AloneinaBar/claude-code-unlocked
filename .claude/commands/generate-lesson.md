# Generate Lesson Draft

Use this command inside the cloned `claude-howto` repo to generate a lesson draft.

Before running, set these four variables at the top of your message:

```
MODULE_FOLDER: [e.g. 02-memory]
LESSON_NUMBER: [e.g. 2]
LESSON_TITLE: [e.g. Claude Remembers So You Don't Have To]
STUDENT_PROBLEM: [one sentence — the frustration in the student's own words]
```

---

You are writing a lesson for Claude Code Unlocked, a course by Kerry Morrison / BetterStory.

Read everything in the MODULE_FOLDER directory: all README files, example files, config files, scripts. Do not summarize — read the actual content so your examples are grounded in what's really there.

Then write a complete lesson using EXACTLY this structure:

---

# Lesson [LESSON_NUMBER]: [LESSON_TITLE]

**Time:** [estimate in minutes]
**What you'll build:** [one sentence — the concrete file or workflow the student walks away with]

## The Problem

[2-3 sentences in the student's voice. Make them feel seen. Start with "You" not "Many developers." Be specific. No jargon.]

## Why This Changes Everything

[2-3 sentences connecting this feature to a real outcome: time saved, risk eliminated, or leverage gained. One honest number or comparison if you can.]

## How It Works

[Plain language. Seventh-grade readability. Active voice. 3-5 sentences. Include a Mermaid diagram if one exists in the source. If not, use one clear analogy.]

## Build It

[Step-by-step. Pull real examples from the repo files — do not invent them. Each step is one atomic action. Include exact commands and file contents the student can copy-paste.]

### Step 1: [action]
[instruction + code block]

### Step 2: [action]
[instruction + code block]

[3-6 steps total]

## Your Deliverable

[One paragraph. Name the specific files. Describe what they do. Make it feel earned.]

**Quick check:** [One yes/no question confirming it works.]

## Download Your Files

[One sentence: "Want this pre-built and ready to drop in?" Then: "Download the [lesson artifact name] — no setup required. Leave your email and it lands in your inbox." Keep it matter-of-fact. Not a hard sell.]

## What's Next

[2-3 sentences. Name the next lesson. Explain why it builds on this one. Create curiosity without hype.]

---

Voice rules — every word:
- Seventh-grade readability
- Active voice always
- Short sentences carry weight. Vary length for rhythm.
- No exclamation points
- No horizontal rules between sections
- No buzzwords
- Write like you're talking to a smart developer over coffee
- "You" not "developers" or "users"
- Every sentence earns its place or gets cut
