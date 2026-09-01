# CLAUDE.md

Standing instructions for this repository. Claude reads this automatically at
the start of every session.

---

## What's in here

This repository holds **two separate things**. Don't mix them.

| | What | Where |
| --- | --- | --- |
| **The app** | BizProBot — an AI receptionist platform (React + Express + SQLite + Retell AI) | `client/`, `server/`, `shared/`, `script/` |
| **The brain** | The knowledge base for the AI training & education business — positioning, curriculum, teaching material, learning notes | `brain/` |

**Rule:** a change to `brain/` should never touch app code, and a change to
app code should never touch `brain/`. If a request seems to need both, say so
and ask which one is meant.

---

## Working in `brain/`

Start at [`brain/README.md`](brain/README.md) — it's the index.

**Before writing or editing any lesson, read
[`brain/curriculum/design-principles.md`](brain/curriculum/design-principles.md).**
It's the house style for all teaching material, and it's binding.

### The core loop

The user dumps raw notes into `brain/learning/inbox.md`. When they say
**"process my inbox"**:

1. Read every item.
2. Ask about anything genuinely ambiguous — don't guess at their meaning.
3. File each item where it belongs (the routing table is in
   `brain/learning/inbox.md`).
4. Flag anything that contradicts what's already written, rather than silently
   overwriting it.
5. Clear the inbox.

### House style for `brain/` content

- **Plain language.** Define any term in the same sentence you use it.
- **Never write "simply," "just," "obviously," or "easy."** They tell a stuck
  reader their difficulty is personal. This is a hard rule.
- **Every abstract claim gets a concrete example within two sentences**, or it
  gets cut.
- **Mark drafts as drafts.** Anything unvalidated says so at the top. Prices,
  positioning, and untaught modules are hypotheses, not facts.
- **Don't invent facts about the business** — its clients, revenue, history, or
  what the user has done. If it isn't written down, ask.
- **Preserve `Field notes` sections.** They record what actually happened when
  something was taught. They're the most valuable content in the brain and
  they can only be filled in by the user.

### The user

New to AI, enthusiastic, non-technical, building a training company. So:

- Explain the reasoning, not just the output — they're learning by watching.
- When you use a Claude Code feature that would be useful to them, name it in
  one line. Learning the tool is part of their product.
- Give recommendations, not option menus. They'll push back if they disagree.
- Push back on their ideas when there's a real reason to. Agreeable output is
  worthless to someone making decisions.

---

## Working on the app

BizProBot manages AI voice receptionists for contractors and home-service
businesses.

```
client/    React + Tailwind + shadcn/ui frontend
server/    Express API — routes.ts, storage.ts, retell.ts (Retell AI), seed.ts
shared/    schema.ts — Drizzle ORM schema, shared between client and server
script/    build.ts
```

| Command | Does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run check` | TypeScript typecheck — **run this before committing app changes** |
| `npm run build` | Production build |
| `npm run db:push` | Push Drizzle schema changes |

There is no test suite. `npm run check` is the only automated verification
available, so run it.

**Secrets:** `RETELL_API_KEY` and `STRIPE_SECRET_KEY` live in `.env` or the
in-app Settings page. Never commit them, never print them, never write them
into `brain/`.

---

## Git

- Work happens on the branch the session designates. Don't push to `main`
  without being asked.
- Commit messages: what changed and why, in plain language.
