# Claude Code Unlocked — Platform Setup

Manual steps to complete before launch. Do these in order.

---

## Step 1: Domain (you're handling this)

Register `claudecodeunlocked.com`.

---

## Step 2: Email Platform — Kit (ConvertKit)

**Why Kit:** Best-in-class for course creators. Tags, sequences, and landing pages in one tool. Free up to 10,000 subscribers.

1. Sign up at `kit.com`
2. Create a new form: **"Start Lesson 1 — Free"**
   - Single field: email only
   - Confirmation: double opt-in
   - Thank-you redirect: Lesson 1 page (or plain thank-you for now)
3. Create a second form: **"Download Your Files"**
   - Used at the end of each lesson to gate the artifact download
   - Same setup, tag: `lesson-download`
4. Create a new sequence: **"CCU Welcome Sequence"** (6 emails, see course bible)
5. Tags to create:
   - `free-course` — anyone who signs up for lesson access
   - `lesson-download` — anyone who downloads a lesson artifact
   - `starter-pack` — buyers (set via Gumroad integration)
   - `team-pack` — buyers
   - `custom-build-inquiry` — anyone who submits the custom build form
6. Copy the form embed codes — you'll need them for the landing page and lesson pages

---

## Step 3: Payment — Gumroad

**Why Gumroad:** Fastest path to selling. Handles payment, file delivery, and VAT. No monthly fee on free plan.

### Starter Pack ($47)
1. Sign up at `gumroad.com`
2. Create product: **"Claude Code Unlocked — Starter Pack"**
   - Price: $47
   - Deliver: a `.zip` of the full `.claude/` setup (build this as you complete lessons)
   - Description: "Every file from every lesson — slash commands, CLAUDE.md templates, skills, hooks, subagents, GitHub Actions workflow. Pre-built, ready to drop in."
3. Connect to Kit: tag buyers as `starter-pack`

### Team Pack ($197)
1. Create product: **"Claude Code Unlocked — Team Pack"**
   - Price: $197
   - Deliver: Starter Pack + team-configured versions + onboarding guide
2. Connect to Kit: tag buyers as `team-pack`

### Custom Build (inquiry, not direct purchase)
- No Gumroad product needed — use a Tally or Typeform form
- Create form: Name, email, stack, team size, biggest Claude Code frustration, timeline
- Embed on landing page and lesson capstone pages
- Form submissions → Kit tag `custom-build-inquiry` → notify you via email

---

## Step 4: Lesson Generator — API Key

The `lesson-generator.html` tool calls the Anthropic API directly from your browser.

1. Go to `console.anthropic.com` → API Keys → Create Key
2. Name it: `ccu-lesson-generator`
3. Copy the key — paste it into the tool each session (it is not stored anywhere)
4. Open `lesson-generator.html` in your browser, enter the key, generate

**Never commit the API key to git.**

---

## Step 5: Source Repo

Clone the source material before running the lesson generator:

```bash
git clone https://github.com/luongnv89/claude-howto.git
cd claude-howto
```

Verify these folders exist:

```
01-slash-commands/   → Lesson 1
02-memory/           → Lesson 2
08-checkpoints/      → Lesson 3
10-cli/              → Lesson 4
03-skills/           → Lesson 6
04-subagents/        → Lessons 7, 14
06-hooks/            → Lesson 8
05-mcp/              → Lesson 9
07-plugins/          → Lesson 10
09-advanced-features/ → Lesson 12
```

Lessons 5, 11, 16 are capstones — write from scratch, no source folder.
Lessons 12-16 need [KERRY TO ADD] flags filled in with BetterStory IP.

---

## Step 6: Artifact Builds

The Starter Pack is a `.zip` of a `.claude/` directory. Build it incrementally as you complete lessons:

```
.claude/
├── CLAUDE.md                    ← Lesson 2
├── commands/
│   ├── optimize.md              ← Lesson 1
│   ├── pr.md                    ← Lesson 1
│   ├── generate-api-docs.md     ← Lesson 1
│   └── review.md                ← Lesson 7
├── skills/
│   ├── code-review.md           ← Lesson 6
│   ├── pr-prep.md               ← Lesson 6
│   └── security-scan.md        ← Lesson 8
├── agents/
│   ├── code-reviewer.md         ← Lesson 7
│   ├── test-engineer.md         ← Lesson 7
│   └── docs-writer.md           ← Lesson 7
└── hooks/
    ├── pre-tool-formatter.sh    ← Lesson 8
    ├── pre-commit-validator.sh  ← Lesson 8
    └── credential-scanner.sh   ← Lesson 8
```

Ship a v1 Starter Pack after Lesson 5. Update it as each section is completed.

---

## Step 7: Coming Soon Page

Fastest option: Kit's built-in landing page builder.
- Headline: "Claude Code Unlocked"
- Subhead: "The official docs describe Claude Code. This course shows you how to use it."
- Form: email capture
- "16 lessons. All free. Launching [month] 2026."

---

## Launch Sequence

| Week | Action |
|------|--------|
| 1 | Domain live, coming soon page with email capture, generate + review Lessons 1-4 |
| 2 | Finalize Lessons 1-5, build Starter Pack v1, set up Gumroad, soft launch + LinkedIn post |
| 3-4 | Generate + review Lessons 6-11, update Starter Pack, add Team Pack |
| 5-6 | Write Lessons 12-16 (add BetterStory IP), add custom build form, full launch |

---

*Last updated: 2026-04-05*
