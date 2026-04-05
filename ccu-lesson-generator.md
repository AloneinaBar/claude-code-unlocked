# Claude Code Unlocked — Lesson Generator Prompt

Use this prompt in Claude Code with the repo cloned locally. Swap the four variables for each module.

---

## Setup

```bash
git clone https://github.com/luongnv89/claude-howto.git
cd claude-howto
claude  # open Claude Code inside the repo
```

Claude Code will have full read access to every file in every folder.

---

## The Master Prompt

```
MODULE_FOLDER: 01-slash-commands
LESSON_NUMBER: 1
LESSON_TITLE: Your First 15 Minutes
STUDENT_PROBLEM: You installed Claude Code but you're still typing prompts like it's ChatGPT. You're not using slash commands, which means you're doing manually what Claude could do in one keystroke.

---

You are writing a lesson for Claude Code Unlocked, a course by Kerry Morrison / BetterStory.

Read everything in the [MODULE_FOLDER] directory: all README files, all example files, all config files, all scripts. Do not summarize them — read the actual content so your examples are grounded in what's really there.

Then write a complete lesson using EXACTLY this structure:

---

# Lesson [LESSON_NUMBER]: [LESSON_TITLE]

**Time:** [estimate in minutes]
**What you'll build:** [one sentence — the concrete file or workflow the student walks away with]

## The Problem

[2-3 sentences in the student's voice. Make them feel seen. Start with "You" not "Many developers." Be specific. No jargon.]

## Why This Changes Everything

[2-3 sentences connecting this feature to a real outcome: time saved, risk eliminated, or leverage gained. One honest number or comparison if you can make one.]

## How It Works

[Plain language. Seventh-grade readability. Active voice. 3-5 sentences. Include the best diagram from the source material if one exists. If not, describe the mental model in one analogy.]

## Build It

[Step-by-step. Pull real examples from the repo files — do not invent them. Each step is one atomic action. Include exact commands and file contents the student can copy-paste.]

### Step 1: [action]
[instruction + code block]

### Step 2: [action]
[instruction + code block]

[3-6 steps total]

## Your Deliverable

[One paragraph. Name the specific files. Describe what they do. Make it feel earned.]

**Quick check:** [One yes/no question confirming it works. E.g., "Type /optimize in Claude Code — does it respond?"]

## What's Next

[2-3 sentences. Name the next lesson. Explain why it builds on this one. Create curiosity without hype.]

---

Voice rules — every word:
- Seventh-grade readability
- Active voice always
- Short sentences carry weight. Vary length for rhythm.
- No exclamation points
- No horizontal rules
- No buzzwords
- Write like you're talking to a smart developer over coffee
- "You" not "developers" or "users"
- Every sentence earns its place or gets cut
```

---

## Batch Run Table

Run these in order. One session in Claude Code. One afternoon.

| Run | MODULE_FOLDER | LESSON_NUMBER | LESSON_TITLE | STUDENT_PROBLEM |
|-----|--------------|---------------|--------------|-----------------|
| 1 | 01-slash-commands | 1 | Your First 15 Minutes | You installed Claude Code but you're still typing prompts like it's ChatGPT |
| 2 | 02-memory | 2 | Claude Remembers So You Don't Have To | Every session starts from zero — you re-explain your project every single time |
| 3 | 08-checkpoints | 3 | Never Lose Work Again | You tried something, it went sideways, and you can't get back |
| 4 | 10-cli | 4 | Claude From the Command Line | You're stuck in the interactive session — you can't pipe Claude into your scripts |
| 5 | 03-skills | 6 | Teach Claude Your Way of Working | You keep giving Claude the same context over and over |
| 6 | 06-hooks | 8 | Automate the Boring Parts | You forget to run the linter, write tests, check for hardcoded credentials |
| 7 | 05-mcp | 9 | Give Claude Real-World Access | Claude only knows what's in the conversation — it can't see your GitHub PRs |
| 8 | 04-subagents | 7 | Build a Team of One | You're using one agent for everything, even tasks that need different kinds of thinking |
| 9 | 07-plugins | 10 | Package Everything Into One Command | You've built slash commands and hooks — sharing them with your team is a mess |
| 10 | 09-advanced-features | 5 | Claude at Full Power | You didn't know Claude Code had planning mode, extended thinking, or headless CI/CD |

---

## Review Checklist (10-15 min per lesson)

- [ ] Does the Problem section sound like a real person or a press release?
- [ ] Is every Build It step copy-paste ready?
- [ ] Does the Deliverable feel concrete and earned?
- [ ] Read the first sentence out loud — does it stop you?
- [ ] Any sentence over 25 words? Cut or split it.
- [ ] Do you have a personal anecdote to add? (optional but powerful)

Ten lessons reviewed = one focused afternoon.

---

## Enterprise Modules 12-16

These draw on multiple folders plus your IP. Use this modified prompt:

```
LESSON_NUMBER: 12
LESSON_TITLE: Security First — Running Claude in Production
SOURCE_FILES: 04-subagents/secure-reviewer.md, 06-hooks/ (all), 09-advanced-features/config-examples.json

You are writing an enterprise lesson for Claude Code Unlocked.

Read the SOURCE_FILES above. Follow the standard lesson structure.

For "How It Works": cover permission modes, read-only subagents, audit hooks, credential hygiene.
For "Build It": produce a security config template the student drops into any project.

Flag with [KERRY TO ADD] anywhere a real-world example or case study would strengthen the lesson.
```

Enterprise lesson source map:

| Lesson | Primary Source Files | Core Focus |
|--------|---------------------|------------|
| 12 | 04-subagents/secure-reviewer.md, 06-hooks/, 09-advanced-features/ | Permissions, audit logging, credential hygiene |
| 13 | 02-memory/, 03-skills/, 07-plugins/ | Team CLAUDE.md as policy, shared skill library |
| 14 | 04-subagents/ (all), 09-advanced-features/ | Five-agent architecture [KERRY TO ADD IP] |
| 15 | 10-cli/, 06-hooks/, 09-advanced-features/ | Headless mode, GitHub Actions integration |
| 16 | All folders | Full DevOps automation capstone blueprint |

[KERRY TO ADD] is your editing flag. Go straight to those in your review pass — that's where your BetterStory and Practice Better experience goes in.

---

## Your First Move

Open Claude Code inside the cloned repo and paste Run 1 from the batch table above. If the output is directionally right in structure and voice, your pipeline is working. Run the other nine modules the same session.

Expected output per lesson: 600-900 words of structured, copy-paste-ready course content.
Expected generation time: 2-3 minutes per lesson.
Expected review time: 10-15 minutes per lesson.

Total time from clone to reviewed Tier 1 + Tier 2 content: one full day.

---

*Claude Code Unlocked — Lesson Generator v1.0*
*Kerry Morrison / BetterStory*
