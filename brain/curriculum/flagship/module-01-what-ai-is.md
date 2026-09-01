# Module 1 — What AI Actually Is

**Format:** Live 90 min · Workshop 60 min · Self-paced 35 min
**Outcome:** The student can look at a task and predict, before trying, whether
AI will do it well — and say why.

---

## Why this matters (3 min)

People fail with AI because they have the wrong mental model. If you think
it's a search engine, you'll ask it for facts and get burned. If you think
it's a person, you'll trust it and get burned. If you think it's magic, you'll
be disappointed the first time it's wrong.

One accurate mental model prevents a hundred specific mistakes.

## The concept (20 min)

### It's a prediction engine, not a knowledge box

The honest, non-technical explanation:

> "It read an enormous amount of text. From that, it got extremely good at one
> narrow thing: given some text, predicting what text should come next. That's
> it. That's the whole trick. Everything it does — writing your email,
> summarizing your report, answering your question — is that one ability,
> applied."

**Why this explains everything they'll experience:**

| Behavior they'll hit | What the model explains |
| --- | --- |
| It writes fluently about anything | Fluency is literally the skill it was trained on |
| It makes up a citation that doesn't exist | A plausible-looking citation is a *great* prediction of what comes next. It has no separate "is this true" step. |
| It gets better when you give it more context | More text to predict from = better predictions |
| Two identical questions give different answers | There's deliberate randomness. It isn't a lookup table. |
| It can't tell you what it doesn't know | Uncertainty isn't something it tracks. It predicts confident-sounding text because most text sounds confident. |

**The line to make them write down:**
> *It is not trying to be right. It is trying to be plausible. Usually those
> are the same thing. The whole skill is knowing when they aren't.*

### The four words worth knowing

Define each in the sentence you use it (per house style). Only four.

- **Model** — the trained system itself. Different models = different
  capability, speed, and cost, like different employees.
- **Tokens** — the chunks of text it reads and writes, roughly ¾ of a word.
  Everything is measured and priced in these.
- **Context window** — how much it can hold in mind at once. Big, but finite.
  Long conversations push early things out — which is why a rambling chat gets
  dumber.
- **Hallucination** — when it states something false with complete confidence.
  Not a bug being fixed; a direct consequence of how it works.

Four words. Resist adding more. Every extra term is a student deciding this
isn't for them.

### The fit test

Where it's genuinely strong, where it's genuinely weak:

| Strong | Weak |
| --- | --- |
| Transforming text you give it (summarize, rewrite, reformat, translate) | Facts it has to recall — especially numbers, dates, citations, names |
| First drafts of anything | Arithmetic and precise counting, unless it's given a tool |
| Explaining something at your level | Anything after its training cutoff, without web access |
| Structure — turning mess into an outline | Knowing your specific situation unless you tell it |
| Being a thinking partner / critic | Judgment where being wrong is expensive |
| Doing something tedious 40 times consistently | Knowing when it's wrong |

**The compressed heuristic:** *the more the answer depends on material you
give it, the better it does. The more it depends on material it must recall,
the worse.* That one sentence is the most useful thing in this module.

## Live demo (15 min) — including the planned failure

Three demos, escalating. Narrate your thinking throughout, not just the
result.

**Demo 1 — strength.** Paste a long, messy document (real meeting notes,
ideally ugly). Ask for a summary plus action items with owners. It'll be
good. Say why: *"Everything it needed was in what I gave it."*

**Demo 2 — the planned failure.** Ask for something factual and specific that
it will get wrong or hedge on — a niche statistic with a source, a recent local
detail, precise numbers from memory. **Rehearse this beforehand** so you know
what it does.

Then, the key move — do it again *with the source pasted in.* It's now
correct. Say the line:

> "Same question. Same model. The difference is I stopped asking it to
> remember and started asking it to read. That's ninety percent of using this
> well."

**Demo 3 — the fluency trap.** Ask it to argue a position that's wrong. Watch
it argue beautifully. Point at the screen:

> "That was persuasive and it was wrong. Confidence in the output tells you
> nothing about correctness. Nothing. Your gut is calibrated on humans, where
> confidence usually means competence. Recalibrate it here."

## Your turn (30 min)

**Part A — Predict, then test (20 min).** Students write down five things
about their brought task. For each, they predict *before running it:* will AI
do this well, badly, or is it unclear? Then they test all five.

The prediction step is the entire exercise. Testing without predicting teaches
nothing — the surprises are where the learning is.

**Part B — Find the edge (10 min).** Deliberately get it to fail on something
in their domain. A fact only an insider would know. A judgment call requiring
context it doesn't have.

Two-birds design: this permanently inoculates them against blind trust, and it
gives skeptics permission to enjoy the course.

## Debrief (15 min)

Ask: *"Who predicted wrong? In which direction?"*

The near-universal pattern: **people underestimate it on transformation tasks
and overestimate it on recall tasks.** Name that out loud. It's the whole
module in one sentence.

Then the takeaway they leave with:
> *Give it material and ask it to work on that material. Don't ask it to
> remember. Everything else this course teaches is a variation on that.*

## Common misconceptions

| They believe | The correction |
| --- | --- |
| "It's basically Google" | Google retrieves what exists. This generates what's plausible. Opposite failure modes: Google gives you nothing, this gives you something wrong. |
| "It's connected to the internet and knows today's news" | Sometimes yes, sometimes no, depending on tool and settings — and it usually won't tell you which. Check. |
| "If it sounds confident, it's probably right" | Confidence and correctness are unrelated here. This is the hardest habit to break because it's correct for humans. |
| "It learns from our conversation and remembers me" | Depends entirely on the tool and settings. Default assumption: it forgets. Also a privacy question — Module 6. |
| "Bigger/newer model = better at everything" | Better at hard reasoning. Not better at knowing your business, which no model will ever know unless you tell it. |

## Homework

Keep a **failure log** for the week. Every time AI gives you something wrong,
useless, or weird, write down what you asked and what you got.

Bring it to Module 2. The failure log becomes the raw material for the whole
prompting session — students diagnosing their own real failures, not
hypothetical ones.

## Delivery notes

**Live cohort:** Full 90. Protect the 30-minute "your turn" — it's where the
model actually installs.
**Workshop (60 min):** Cut Demo 3 and Part B. Keep Demo 2 (the failure) — it
is the most important 5 minutes of the module and cutting it produces
overconfident students, which is worse than not teaching them.
**Self-paced:** Split into four videos: prediction engine (8 min), the four
words (6 min), the fit test (6 min), demos (12 min). Downloadable prediction
worksheet. **Require the failure log as a submission** or nobody does it.

## Field notes

*Not yet taught.*
