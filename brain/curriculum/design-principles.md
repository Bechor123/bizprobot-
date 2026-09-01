# Design Principles

**Read this before writing or editing any lesson.** These are the house rules.
When Claude drafts a module, it should follow this file; when you review a
draft, check it against this file.

---

## 1. Every module ends with the student having *done* something

Not understood something. Done something. The test for any lesson: can the
student point at a thing that exists now and didn't before?

Understanding is a byproduct of doing, not a prerequisite for it. Adults
especially will forgive being briefly confused if they're producing something;
they will not forgive twenty minutes of theory before touching anything.

## 2. Their work, not our examples

The student brings a real task from their real job. Every exercise runs on it.
Toy examples ("write a haiku about a cat") teach that AI is a toy — which is
exactly the belief we're paid to dismantle.

**Practical consequence:** pre-work for every course includes *"bring one task
you do repeatedly that you don't enjoy."* If they arrive without one, the
first ten minutes is spent finding one. It is not optional.

## 3. Show failure on purpose

Every module includes at least one moment where AI gets it wrong *and we
planned for it.* A hallucinated fact, a confidently wrong answer, a refusal.

This is the highest-trust moment in the whole course. It inoculates students
against the two failure modes that ruin people: blind trust, and total
dismissal after one bad answer. Both come from not knowing where the edges
are. So we walk them to the edges deliberately.

## 4. Concept → demo → their turn → debrief

The rhythm of every teaching block. Roughly 10 / 10 / 20 / 10 minutes.

| Beat | What happens | Why |
| --- | --- | --- |
| Concept | Short. One idea. Plain language. | Sets up the demo |
| Demo | You do it live, narrating your thinking | They see the *judgment*, not just the result |
| Their turn | They do it on their own task | Where learning actually occurs |
| Debrief | 3–4 people share; you name the pattern | Turns one person's discovery into everyone's |

**The debrief is the part people skip and it's the part that makes it a
course instead of a video.** Protect it.

## 5. Never say "simply" or "just"

"Just type this." "Simply add..." Those words tell a struggling student the
thing they're stuck on is trivial, so their difficulty must be personal. That
is how you lose the Quiet Worrier for good.

Banned list: *simply, just, obviously, of course, easy, trivial, everyone
knows.*

## 6. Define jargon in the same sentence you use it

"Tokens — the chunks of text the model actually reads, roughly ¾ of a word
each — are how usage gets measured."

Not a glossary at the end. Not "we'll cover that later." Same sentence. If it
can't be defined in one clause, it probably doesn't belong in this course.

## 7. Teach judgment, not buttons

Interfaces change every few months. A course built on "click here, then here"
is stale before it's recorded and, worse, teaches nothing transferable.

Anchor on the durable questions: *Is this a good task for AI? Did it actually
do it well? How would I know? What did I have to give it to make it work?*
Those survive every model release.

## 8. Assume real fear, address it early

Some students are worried about their job. Name it in the first 15 minutes,
plainly, without dismissing it or catastrophizing. Ignoring it doesn't make it
go away; it makes the student quietly stop listening.

Honest framing: *"The realistic risk isn't a robot taking your job. It's a
colleague who uses this well doing your job's boring 40% in an hour. Which is
why you're here."*

## 9. Modules are self-contained

Each module must work as: one live session, one segment of a longer workshop,
or one recorded lesson. That means each module file carries its own outcome,
its own exercise, and its own delivery notes for all three formats.

Cross-references between modules are allowed. Hard dependencies are not.

## 10. Nothing is taught that hasn't been tested on a human

Every module gets marked with when it was last actually delivered and what
went wrong. A module that's never been taught is a hypothesis. Label it as
one.

---

## Standard module template

Every module file uses this structure:

```
# Module N — Title
Format: live / workshop / self-paced timing
Outcome: one sentence. Something the student can DO.

## Why this matters (2 min)
## The concept (10 min)
## Live demo (10 min)          — including the planned failure
## Your turn (20 min)          — on the student's own task
## Debrief (10 min)            — with the pattern you're naming
## Common misconceptions       — what people believe that's wrong
## Homework
## Delivery notes              — live cohort / workshop / self-paced
## Field notes                 — what actually happened when taught
```
