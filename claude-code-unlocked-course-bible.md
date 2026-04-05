# Claude Code Unlocked
### Course Production Bible
**By Kerry Morrison | BetterStory**
Version 2.0 | April 2026

---

## The One-Line Pitch

The official docs describe Claude Code. This course shows you how to use it.

---

## The Model

All 16 lessons are free. The email address is the price of admission.

What you sell is the done-for-you version: pre-built artifacts, custom setups, and consulting for teams that want it built for them. The lesson content is the marketing. The files are the product.

This is the Tailwind UI model. Free documentation that's genuinely excellent. Paid artifacts that save hours of work. Custom builds for organizations that want it done.

---

## Who This Is For

**Solo Developer**
You installed Claude Code. You ran a few prompts. Now you're leaving 90% of its power untouched because nobody showed you how the pieces fit together. This course fixes that in a weekend — and everything you build, you keep.

**Engineering Leader / Corporate Buyer**
You need a Claude Code setup that works consistently across a team, with governance and security your CTO can sign off on. The enterprise modules give you the architecture. BetterStory builds it.

---

## Products

Four things for sale. No tiers to explain. No pricing page to second-guess.

### Starter Pack — $47
A complete, pre-built `.claude/` setup ready to clone or download. Everything from all 16 lessons, already written, reviewed, and organized:
- Slash commands: `/optimize`, `/pr`, `/generate-api-docs`, `/review`, `/explain`
- CLAUDE.md templates: solo developer and team variants
- Skills: code review, PR prep, docs generation, security scan
- Hooks: auto-formatter, pre-commit validator, credential scanner
- Subagents: code reviewer, test engineer, documentation writer
- GitHub Actions workflow with Claude Code integration

Saves 3-4 hours of setup. Drop it in and start using it today.

### Team Pack — $197
Everything in the Starter Pack, configured for teams:
- Shared skills library designed for version control
- Governance CLAUDE.md as enforceable policy
- Plugin install script for one-command team onboarding
- Onboarding guide for rolling Claude Code out to 5-50 developers

### Custom Build — $997+
Kerry's team builds your Claude Code setup from scratch, tailored to your stack and codebase. You get:
- A custom CLAUDE.md written for your actual project
- Skills built around your specific workflows
- Hooks tuned to your toolchain
- A 60-minute handoff call

Delivered in 5 business days. Order via the custom build form.

### BetterStory Retainer — Custom
Enterprise deployment at scale. Governance architecture, security review, multi-agent system design, ongoing support. [Book a discovery call]

---

## Course Architecture

Sixteen lessons. All free. Organized in three sections that build on each other.

### Section 1: Your Personal Setup (Lessons 1-5)

**Promise:** In two hours, you'll have a personal Claude Code environment that saves you real time every day.

**Format:** Self-paced. Each lesson ends with a downloadable file the student drops into `.claude/`.

#### Lesson 1: Your First 15 Minutes
**The problem:** You installed Claude Code but you're still typing prompts like it's ChatGPT.
**The lesson:** Slash commands. What they are, how they work, why they change everything.
**Deliverable:** Three custom slash commands installed and working: `/optimize`, `/pr`, `/generate-api-docs`
**Source material:** `01-slash-commands/`
**Time:** 20 minutes

#### Lesson 2: Claude Remembers (So You Don't Have To)
**The problem:** Every session starts from zero. You re-explain your project, your standards, your preferences every single time.
**The lesson:** Memory via CLAUDE.md. Project memory vs. personal memory. What to put in each.
**Deliverable:** A working `CLAUDE.md` file for their current project
**Source material:** `02-memory/`
**Time:** 25 minutes

#### Lesson 3: Never Lose Work Again
**The problem:** You tried something, it went sideways, you can't get back to where you were.
**The lesson:** Checkpoints and rewind. Safe experimentation. A/B testing approaches.
**Deliverable:** First checkpoint workflow configured
**Source material:** `08-checkpoints/`
**Time:** 20 minutes

#### Lesson 4: Claude From the Command Line
**The problem:** You're limited to the interactive session. You can't pipe Claude into your existing scripts.
**The lesson:** CLI basics. Print mode, piping, JSON output, processing files.
**Deliverable:** One working shell script that uses Claude non-interactively
**Source material:** `10-cli/`
**Time:** 25 minutes

#### Lesson 5: Your Personal AI Dev Environment (Capstone)
**The problem:** You have four separate tools that don't talk to each other.
**The lesson:** Wire everything together. A complete daily workflow.
**Deliverable:** A complete `.claude/` setup — original content, no source folder
**Time:** 30 minutes

---

### Section 2: From Assistant to System (Lessons 6-11)

**Promise:** Stop using Claude as a fancy autocomplete. Start using it as a system that works while you focus on harder problems.

**Format:** Builds on Section 1. Each module includes a production-ready template.

#### Lesson 6: Skills — Teach Claude Your Way of Working
**The problem:** You keep giving Claude the same context over and over.
**The lesson:** Skills as reusable, auto-invoked capabilities.
**Deliverable:** A custom skill for their most repetitive task
**Source material:** `03-skills/`
**Time:** 45 minutes

#### Lesson 7: Subagents — Build a Team of One
**The problem:** Complex tasks need different kinds of thinking. One agent can't do everything well.
**The lesson:** Subagents with isolated contexts. How delegation works.
**Deliverable:** Three specialist subagents: code reviewer, test engineer, documentation writer
**Source material:** `04-subagents/`
**Time:** 60 minutes

#### Lesson 8: Hooks — Automate the Boring Parts
**The problem:** You forget to run the linter. You forget to write tests. You forget to check for hardcoded credentials.
**The lesson:** Event-driven hooks. How to make bad habits structurally impossible.
**Deliverable:** Three working hooks: auto-formatter, pre-commit validator, security scanner
**Source material:** `06-hooks/`
**Time:** 60 minutes

#### Lesson 9: MCP — Give Claude Real-World Access
**The problem:** Claude only knows what's in the conversation. It can't see your GitHub PRs, your database, your filesystem.
**The lesson:** Model Context Protocol. How to wire Claude into live data.
**Deliverable:** GitHub MCP configured. Claude can read and comment on real PRs.
**Source material:** `05-mcp/`
**Time:** 60 minutes

#### Lesson 10: Plugins — Package Everything Into One Command
**The problem:** You've built slash commands, subagents, hooks, and MCP configs. Sharing them with your team is a mess.
**The lesson:** Plugins as bundled feature sets. One-command team adoption.
**Deliverable:** A working plugin that installs a full code review workflow in one command
**Source material:** `07-plugins/`
**Time:** 60 minutes

#### Lesson 11: Automated Code Review Pipeline (Capstone)
**The problem:** Code review is your biggest time sink. Junior devs need feedback. Senior devs need their time back.
**The lesson:** Wire everything together: slash command triggers a subagent team, pulls PR data via MCP, runs hooks, outputs a structured review.
**Deliverable:** A fully automated code review pipeline — original content
**Time:** 90 minutes

---

### Section 3: Enterprise (Lessons 12-16)

**Promise:** Deploy Claude Code across your engineering organization with the security, governance, and consistency your CTO needs to say yes.

**Audience:** Engineering leaders, DevOps leads, CTOs, the consultants serving them.

**Format:** Deeper modules. Architecture-first. Real-world examples. Direct line to BetterStory.

#### Lesson 12: Security First — Running Claude in Production
**The lesson:** Permission modes, read-only subagents, credential hygiene, audit logging.
**Deliverable:** A security configuration template and audit hook system
**Source material:** `04-subagents/secure-reviewer.md`, `06-hooks/`, `09-advanced-features/`
**Time:** 75 minutes

#### Lesson 13: Governance at Scale
**The lesson:** Version-controlled CLAUDE.md as policy. Shared skills as enforced standards. Team rollout via git.
**Deliverable:** A team onboarding kit: shared CLAUDE.md, skill library, plugin install script
**Source material:** `02-memory/`, `03-skills/`, `07-plugins/`
**Time:** 60 minutes

#### Lesson 14: Multi-Agent Architecture
**The lesson:** The five-agent architecture. Isolation, context management, failure handling.
**Deliverable:** A multi-agent architecture diagram and implementation template
**Source material:** `04-subagents/` — [KERRY TO ADD IP]
**Time:** 90 minutes

#### Lesson 15: CI/CD Integration — Claude in Your Pipeline
**The lesson:** Headless mode, GitHub Actions integration, hook-based CI validation.
**Deliverable:** A working GitHub Actions workflow with Claude Code integration
**Source material:** `10-cli/`, `06-hooks/`, `09-advanced-features/`
**Time:** 90 minutes

#### Lesson 16: The Enterprise Capstone — A DevOps Automation System
**The lesson:** PR review pipeline, automated docs generation, deployment validation, security audit — all Claude-powered, all auditable.
**Deliverable:** A production-ready DevOps automation blueprint — original content
**Time:** 2 hours

---

## Lesson Structure

Every lesson follows the same structure:

1. **The problem** — one paragraph in the student's voice
2. **Why this changes everything** — connect to time saved, risk reduced, or leverage gained
3. **How it works** — concept explanation with a diagram where relevant
4. **Build it** — step-by-step, copy-paste ready
5. **Your deliverable** — the file or workflow they now own
6. **Download your files** — email gate CTA (free tier) or link to Starter Pack
7. **What's next** — bridge to the next lesson

No lesson ends without a tangible artifact. The "Download your files" section is how you collect the email.

---

## The Funnel

```
LinkedIn post / organic search / word of mouth
→ Free lesson (no gate, no friction)
→ "Download the ready-to-use files" → email captured
→ 6-email sequence
→ Email 4: "Want the full Starter Pack?" → $47
→ Email 6: "Want it built for your stack?" → discovery call
```

---

## Email Sequence

- **Email 1 (Day 0):** Welcome + download link for Lesson 1 files
- **Email 2 (Day 2):** "Did you get your CLAUDE.md set up?" + one tip from Lesson 2
- **Email 3 (Day 5):** Case study — what a developer unlocked in their first week
- **Email 4 (Day 8):** "Here's the shortcut" — introduce Starter Pack ($47) with specific outcome hook
- **Email 5 (Day 14):** Corporate angle — "Are you doing this for a team?" → Team Pack ($197)
- **Email 6 (Day 21):** "Want it built for you?" → Custom Build / BetterStory discovery call

---

## BetterStory Integration Points

**In-course (light touch):**
Each enterprise lesson ends with: "Want this built for your organization? This is exactly what BetterStory does."

**Custom Build form:**
Linked from Lesson 5 capstone, Lesson 11 capstone, and every enterprise lesson footer.

**Discovery call:**
The endpoint for Email 6 and all enterprise lesson CTAs.

---

## Landing Page Copy

**Headline:**
Claude Code Unlocked

**Subhead:**
The official docs describe Claude Code. This course shows you how to use it.

**Body (above the fold):**
You installed Claude Code. You ran a few prompts. And now you're using 10% of what it can do.

The problem isn't Claude Code. It's that nobody shows you how slash commands, memory, subagents, hooks, and MCP fit together into a system that actually saves hours.

This course does that. All 16 lessons. Free.

**CTA:**
[Start Lesson 1 — Free]

**Below the fold:**
Want the done-for-you version? Every file from every lesson, pre-built and ready to drop in.
[Get the Starter Pack — $47]

**Authority line:**
Built by Kerry Morrison. 25+ years leading companies and agencies. Currently helping teams at Practice Better, Shopify, and others build AI systems that compound.

---

## LinkedIn Launch Post (Draft)

I built a course.

Not because the world needs another AI tutorial. Because the gap between "I use Claude" and "I have a Claude system" is costing developers hours every week — and nobody was bridging it.

Claude Code Unlocked is that bridge. All 16 lessons. Free.

The source material is a 1,100-star open-source repo. I rebuilt it into a structured course organized around problems, not features. Because nobody wakes up wanting to "learn hooks." They want to stop forgetting to run their linter.

If you want the done-for-you version — every file from every lesson, pre-built and ready to drop in — that's the Starter Pack at $47.

If you want it built for your team, that's BetterStory.

claudecodeunlocked.com — launching soon.

---

## Production Checklist

**Week 1**
- [ ] Register claudecodeunlocked.com
- [ ] Build coming soon page with email capture (Kit form)
- [ ] Write full Lessons 1-5 content
- [ ] Build Lesson 1-5 downloadable artifacts
- [ ] Set up email sequence (6 emails)

**Week 2**
- [ ] Finalize Lessons 1-5
- [ ] Build Starter Pack v1 (Lessons 1-5 artifacts only)
- [ ] Set up Gumroad: Starter Pack ($47)
- [ ] Soft launch to existing network
- [ ] Publish LinkedIn launch post

**Week 3-4**
- [ ] Write and build Lessons 6-11
- [ ] Add Lessons 6-11 artifacts to Starter Pack
- [ ] Build Team Pack ($197)
- [ ] Add custom build order form

**Week 5-6**
- [ ] Write and build Lessons 12-16 (add BetterStory IP)
- [ ] Add enterprise artifacts to Starter Pack
- [ ] Add discovery call integration
- [ ] Full launch

---

*Production Bible v2.0 — Kerry Morrison / BetterStory / claudecodeunlocked.com*
