# Claude Code Unlocked

> The official docs describe Claude Code. This course shows you how to use it.

**16 lessons. All free.** Built by [Kerry Morrison](https://betterstory.co) / BetterStory.

→ [claudecodeunlocked.com](https://claudecodeunlocked.com) *(launching soon)*

---

## What This Is

Claude Code Unlocked is a structured course that bridges the gap between "I installed Claude Code" and "I have a Claude Code system that saves me hours every day."

Most developers use 10% of what Claude Code can do. Not because it's hard — because nobody shows you how slash commands, memory, subagents, hooks, and MCP fit together into a workflow that actually runs.

This course shows you that. In a weekend.

---

## Course Structure

Sixteen lessons organized in three sections that build on each other.

### Section 1: Your Personal Setup *(Free — ~2 hours)*

| # | Lesson | What you build |
|---|--------|----------------|
| 1 | Your First 15 Minutes | Three working slash commands: `/optimize`, `/pr`, `/generate-api-docs` |
| 2 | Claude Remembers (So You Don't Have To) | A working `CLAUDE.md` for your current project |
| 3 | Never Lose Work Again | Your first checkpoint workflow configured |
| 4 | Claude From the Command Line | A shell script that uses Claude non-interactively |
| 5 | Your Personal AI Dev Environment | A complete `.claude/` setup you'll actually use every day |

### Section 2: From Assistant to System *(Free — ~7 hours)*

| # | Lesson | What you build |
|---|--------|----------------|
| 6 | Skills — Teach Claude Your Way of Working | A custom skill for your most repetitive task |
| 7 | Subagents — Build a Team of One | Three specialist subagents: code reviewer, test engineer, docs writer |
| 8 | Hooks — Automate the Boring Parts | Three hooks: auto-formatter, pre-commit validator, credential scanner |
| 9 | MCP — Give Claude Real-World Access | GitHub MCP configured; Claude reads and comments on real PRs |
| 10 | Plugins — Package Everything Into One Command | A plugin that installs your full workflow in one command |
| 11 | Automated Code Review Pipeline *(Capstone)* | A fully automated code review pipeline |

### Section 3: Enterprise *(Free — ~7 hours)*

| # | Lesson | What you build |
|---|--------|----------------|
| 12 | Security First — Running Claude in Production | A security config template and audit hook system |
| 13 | Governance at Scale | A team onboarding kit: shared CLAUDE.md, skill library, install script |
| 14 | Multi-Agent Architecture | A five-agent architecture diagram and implementation template |
| 15 | CI/CD Integration — Claude in Your Pipeline | A working GitHub Actions workflow with Claude Code |
| 16 | Enterprise Capstone — DevOps Automation System | A production-ready DevOps automation blueprint |

---

## The Model

All lessons are free with an email gate. The paid products are the done-for-you artifacts.

| Product | Price | What it is |
|---------|-------|------------|
| **Starter Pack** | $47 | Every deliverable file from all 16 lessons, pre-built and ready to drop in |
| **Team Pack** | $197 | Starter Pack configured for teams — shared skills, governance CLAUDE.md, onboarding script |
| **Custom Build** | $997+ | BetterStory builds your Claude Code setup from scratch for your stack |
| **BetterStory Retainer** | Custom | Enterprise deployment: governance, security, multi-agent architecture, ongoing support |

Each lesson ends with a "Download your files" CTA — a Kit form that delivers the lesson artifact and adds the reader to the email sequence.

---

## How the Site Works

The course is a static [Astro](https://astro.build) site deployed on Vercel.

```
site/
├── src/
│   ├── content/
│   │   └── lessons/         ← drop finished lesson .md files here
│   ├── layouts/
│   │   ├── BaseLayout.astro ← nav, Mermaid script, global styles
│   │   └── LessonLayout.astro ← lesson header, download CTA, prev/next nav
│   ├── pages/
│   │   ├── index.astro      ← homepage + lesson index (auto-updates)
│   │   └── lessons/[slug].astro ← dynamic lesson pages
│   └── styles/
│       └── global.css       ← dark theme, typography, components
└── package.json
```

**Key behaviors:**
- The index page auto-discovers published lessons and grays out unpublished ones
- Mermaid diagrams in lesson markdown render client-side via CDN — no build-time dependency
- Adding a new lesson is one file drop into `src/content/lessons/`

**Run locally:**
```bash
cd site
npm install
npm run dev   # http://localhost:4321
```

**Deploy:**
```bash
npx vercel   # one-time setup
npm run build && npx vercel --prod
```

---

## How Lessons Are Produced

Every lesson follows a five-stage pipeline.

### Stage 1: Generate

The `lesson-generator.html` tool (open it in your browser) calls the Claude API with a structured system prompt and source material from the [claude-howto](https://github.com/luongnv89/claude-howto) repo. Output is 600–900 words of structured lesson markdown.

**Setup:**
1. Clone the source repo: `git clone https://github.com/luongnv89/claude-howto.git`
2. Open `lesson-generator.html` in your browser
3. Enter your Anthropic API key (never stored)
4. Select a module, paste the relevant source folder contents, click Generate

### Stage 2: QA

Use the `/qa-lesson` Claude Code slash command. It runs each lesson against a voice, structure, accuracy, and completeness checklist and returns a `READY` or `NEEDS WORK` verdict with specific line-level fixes.

```
/qa-lesson
[paste lesson content]
```

### Stage 3: Produce

Use the `/produce-lesson` slash command on a reviewed lesson file. It outputs:
- `mmdc` render commands for every Mermaid diagram
- A `vhs` tape script for every terminal screenshot in the Build It steps
- Complete YAML frontmatter
- A per-lesson production checklist

**Tools required:**
```bash
npm install -g @mermaid-js/mermaid-cli   # diagram rendering
brew install vhs                          # terminal screenshot automation
```

### Stage 4: Assemble

Drop the finished `.md` file (with frontmatter) into `site/src/content/lessons/`. Add rendered images alongside it or reference them from a `public/` path. The lesson page is live on next deploy.

### Stage 5: Publish

```bash
npm run build && npx vercel --prod
```

The index page picks up the new lesson automatically.

---

## How the Automation Works

The funnel runs on three tools:

**[Kit](https://kit.com)** handles all email:
- Two forms: lesson access signup, and per-lesson artifact download
- Subscriber tags: `free-course`, `lesson-download`, `starter-pack-buyer`, `team-pack-buyer`, `custom-build-inquiry`
- Six-email welcome sequence with conditional branching (no purchase → Starter Pack pitch; team signals → Team Pack; enterprise signals → BetterStory call)
- Re-engagement sequence for cold subscribers after 14 days

**[Gumroad](https://gumroad.com)** handles payments and file delivery:
- Starter Pack ($47) and Team Pack ($197)
- Native Kit integration — buyers are auto-tagged and dropped into the right sequence

**[Make](https://make.com)** handles the rest:
- Tally custom build form submissions → Kit tag + Slack notification to Kerry + auto-reply to prospect within 5 minutes
- Any other cross-tool automation Kit can't handle natively

Kerry's only manual action: answering BetterStory discovery calls.

---

## Slash Commands

Three Claude Code slash commands are included in `.claude/commands/` for use during course production:

| Command | What it does |
|---------|-------------|
| `/generate-lesson` | Structured prompt for generating a lesson draft from source material |
| `/qa-lesson` | Runs a finished lesson through a voice/structure/accuracy checklist |
| `/produce-lesson` | Extracts diagrams, generates terminal screenshot scripts, outputs production checklist |

Use these inside the cloned `claude-howto` repo.

---

## Lesson Status

See [COURSE_STATUS.md](./COURSE_STATUS.md) for current progress on all 16 lessons.

---

## Built With

- [Astro](https://astro.build) — static site framework
- [Mermaid](https://mermaid.js.org) — diagram rendering (client-side)
- [vhs](https://github.com/charmbracelet/vhs) — terminal screenshot automation
- [mermaid-cli](https://github.com/mermaid-js/mermaid-cli) — diagram PNG rendering
- [Kit](https://kit.com) — email sequences and automations
- [Gumroad](https://gumroad.com) — payments and file delivery
- [Make](https://make.com) — cross-tool automation
- Claude API — lesson generation

---

## About

Built by Kerry Morrison. 25+ years leading companies and agencies. Currently helping teams at Practice Better, Shopify, and others build AI systems that compound.

[BetterStory](https://betterstory.co) — AI systems for engineering teams.

---

*claudecodeunlocked.com — launching 2026*
