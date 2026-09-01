# How to Use This Brain (and Claude Code)

You said you're new to AI and enthusiastic. Good — enthusiasm is the scarce
input. This file is your onboarding to two things at once:

1. **The workflow** — how you and Claude keep this knowledge base alive.
2. **Claude Code itself** — the tool you're holding. Learning it *is* part of
   your product, because "AI that can actually do things on your computer" is
   the most impressive demo you will ever run in a workshop.

---

## Part 1 — The loop

There is exactly one habit to build. Everything else is optional.

```
   You learn something          You paste it into
   (podcast, article,   ───▶    brain/learning/inbox.md   ───▶  "Claude,
    a client said X)             (raw, unformatted)              process
                                                                 my inbox"
                                          │
                                          ▼
                          Claude files it into the right place:
                          glossary / a course module / open-questions /
                          a new note — and asks you when it's unsure
```

**Why the inbox matters:** the reason knowledge bases die is that filing
something correctly is more work than the thought was worth. So people don't.
The inbox removes the filing decision. You get to be sloppy; Claude does the
librarian work.

### Things to say to Claude, verbatim

Copy these. They're your starter commands.

| Say this | What happens |
| --- | --- |
| `Process my inbox.` | Everything in `learning/inbox.md` gets filed and the inbox is emptied. |
| `What's in the brain about pricing?` | Claude searches every file and summarizes. |
| `I want to teach a 2-hour workshop on X. Draft it using our design principles.` | New course draft, in house style. |
| `Quiz me on Module 3.` | Claude tests you on your own material before you teach it. |
| `Play a skeptical student. I'm teaching Module 1 — push back on me.` | Rehearsal. Genuinely the highest-value thing here. |
| `What's inconsistent across the brain?` | Claude finds places where two files contradict each other. |
| `Update open-questions.md — I decided on X.` | Decision gets recorded with the reasoning. |

---

## Part 2 — Claude Code, for someone who has never used a terminal

### The mental model

Most AI chat tools are a **conversation**. You ask, it answers, you copy the
answer somewhere. Claude Code is a **coworker with hands**. It can:

- read every file in this project,
- write and change files,
- run commands,
- and use git (save history, make branches, push to GitHub).

That difference — *answers* vs. *actions* — is the single most important
concept to teach in your flagship course. You are living it right now.

### The five things that matter most

**1. `CLAUDE.md` is the standing instruction file.**
There's one at the root of this project. Claude reads it automatically at the
start of every session. Anything you want true *forever* goes there — house
style, what to never do, how you like things written. It's the difference
between re-explaining yourself every session and not.

**2. `/` gives you commands.**
Type `/` and a menu appears. The ones worth knowing on day one:

| Command | What it does |
| --- | --- |
| `/help` | Lists everything available. Your safety net. |
| `/clear` | Wipes the conversation and starts fresh. Use when you switch topics — a cluttered conversation makes Claude worse. |
| `/init` | Generates or refreshes a `CLAUDE.md` for a project. |
| `/config` | Settings — theme, model, behavior. |
| `/model` | Switch which Claude model you're using. |

**3. `@` points at a file.**
Typing `@brain/curriculum/flagship/module-02-prompting.md` attaches that exact
file to your message. Much better than describing it.

**4. Plan mode: make it think before it acts.**
For anything big, say **"Plan this first, don't write anything yet."** Claude
proposes an approach, you approve or redirect, *then* it builds. There is also a
key combo to toggle permission modes (check `/help` — shortcuts change between
versions). Planning first is the single biggest quality lever available to a
beginner.

**5. Escape interrupts. Nothing is unrecoverable.**
Hit Escape to stop Claude mid-action. And because every change is in git, any
mistake can be undone. Say **"undo your last change"** and it can be reverted.
Nothing you do here can permanently break anything.

### Two habits that separate good operators from frustrated ones

**Give context, not commands.** Compare:

> ❌ "Write a lesson on prompting."
>
> ✅ "Write Module 2 on prompting. Audience is professionals and curious
> beginners, no technical background. It's 90 minutes live. Follow
> `@brain/curriculum/design-principles.md`. Every concept needs a
> before/after example from real work, not toy examples. They should leave
> able to fix their own bad prompt."

The second one is not longer because longer is better. It's longer because it
answers the questions a good freelancer would ask you before starting.

**Push back on the first draft.** The first output is a starting point, not an
answer. "This is too abstract, give me three concrete examples" produces a
better result in ten seconds than a perfect opening prompt would have.

### What Claude Code is bad at

Teach this honestly — your credibility depends on it.

- **It sounds confident when it's wrong.** It will invent a statistic, a
  citation, or a feature that doesn't exist. Verify anything you'd stake money
  or reputation on.
- **It doesn't know what it doesn't know about you.** Your prices, your
  clients, your constraints — it only knows what's written down. Hence: the
  brain.
- **Long, sprawling conversations degrade.** `/clear` often.
- **It's not a strategist with skin in the game.** It's very good at
  structure, drafting, critique, and grunt work. The judgment calls are yours.

---

## Part 3 — Your first week

A concrete plan. Do these in order.

**Day 1 — Read.** Read `company/identity.md` and
`curriculum/flagship/README.md`. Argue with them. Tell Claude what's wrong.
The drafts are wrong in useful ways — they'll pull real opinions out of you.

**Day 2 — Decide.** Open `company/open-questions.md`. Answer even two. Every
answer unblocks real work.

**Day 3 — Rehearse.** Say: *"Play a smart, slightly skeptical student. I'm
teaching Module 1. Interrupt me with hard questions."* Do it out loud. You will
discover exactly what you don't understand yet — which is the fastest way to
learn it.

**Day 4 — Teach one person.** Not a paying customer. A friend. 30 minutes,
Module 1 only. Then come back and tell Claude what confused them.

**Day 5 — Feed the brain.** Everything from Day 4 goes in the inbox. Process
it. Watch the curriculum improve from real contact with a real human.

That fifth day is the whole business, in miniature.
