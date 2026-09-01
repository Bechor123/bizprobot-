# The Brain

This is the company knowledge base for the AI training & education business.
Everything the company knows lives here: positioning, curriculum, teaching
material, and the notes you take as you learn.

It is plain Markdown on purpose. No app, no database, no login. You can read it
on GitHub, edit it in any text editor, and Claude can read all of it instantly.

---

## Start here

| If you want to... | Open |
| --- | --- |
| Learn how to actually use this thing (and Claude Code) | [`00-how-to-use-this-brain.md`](00-how-to-use-this-brain.md) |
| Know what the company is and who it serves | [`company/identity.md`](company/identity.md) |
| See the flagship course | [`curriculum/flagship/README.md`](curriculum/flagship/README.md) |
| See the short intro course | [`curriculum/catalog/ai-basics.md`](curriculum/catalog/ai-basics.md) |
| See every course idea, built or not | [`curriculum/README.md`](curriculum/README.md) |
| Dump something you just learned | [`learning/inbox.md`](learning/inbox.md) |
| Look up a term you don't know | [`learning/glossary.md`](learning/glossary.md) |
| Find open decisions that are blocking things | [`company/open-questions.md`](company/open-questions.md) |

---

## Map of the brain

```
brain/
├── 00-how-to-use-this-brain.md   Your onboarding. Read this first.
│
├── company/                      Who we are and how we make money
│   ├── identity.md               Positioning, audience, promise, offer ladder
│   ├── business-model.md         Pricing, revenue math, sales motion
│   └── open-questions.md         Decisions not yet made. Blocking work.
│
├── curriculum/                   Everything we teach
│   ├── README.md                 Course catalog + build roadmap
│   ├── design-principles.md      HOW we teach. Read before writing a lesson.
│   ├── flagship/                 The main course, module by module
│   └── catalog/                  Other courses: built, drafted, or just ideas
│
├── teaching/                     Reusable material across courses
│   ├── exercises.md              Lab exercises you can drop into any module
│   ├── prompt-library.md         Prompts we hand students
│   └── demo-scripts.md           Live demos, beat by beat, with failure plans
│
├── learning/                     Your own learning, captured
│   ├── inbox.md                  Raw dump zone. Paste anything here.
│   ├── glossary.md               Plain-English definitions
│   └── notes/                    Processed notes, one file per topic
│
└── operations/                   Running the business
    └── delivery-checklist.md     What to do before/during/after a session
```

---

## The one rule

**Everything you learn goes in `learning/inbox.md` first.** Don't try to file it
correctly. Don't format it. Paste the raw thing — a link, a screenshot
description, a half-remembered idea from a podcast.

Then tell Claude: *"Process my inbox."* Claude reads it, asks you what it means
if unclear, writes it into the right place, and clears the inbox. That loop is
the whole system.

---

## Status

| Area | State |
| --- | --- |
| Company positioning | Draft — needs your review |
| Flagship course | Structure + all 7 modules drafted |
| AI Basics (intro) | Drafted |
| Other courses | Ideas only, sized and prioritized |
| Pricing | Draft numbers, unvalidated |
| Delivery ops | Checklist drafted, never run live |

Last meaningful update: see `git log`.
