# Module 5 — When AI Can Act

**Format:** Live 90 min · Workshop 30 min (compressed) · Self-paced 30 min
**Outcome:** The student can explain the difference between AI that answers and
AI that acts, and can name one thing they'd delegate and one they never would.

---

## Why this matters (3 min)

> "Everything so far has been AI that *answers.* You ask, it responds, you take
> the answer somewhere. Today: AI that *acts.* It reads your files, uses your
> tools, does the steps. This is where the field is going, and understanding
> the difference is what keeps you from being surprised by it in two years."

**Honest positioning:** this is the least immediately practical module and the
most strategically important. Say that. Students respect being told which
parts are for Monday and which are for next year.

## The concept (20 min)

### The one distinction

| Assistant | Agent |
| --- | --- |
| Answers your question | Pursues your goal |
| You do the steps | It does the steps |
| One exchange | A loop: try → check → adjust → repeat |
| Wrong answer = you notice and ignore it | Wrong action = something actually happened |

**The line that matters:**
> *The moment AI can act, "it was confidently wrong" stops being annoying and
> starts being consequential.*

Everything about agent safety follows from that one sentence.

### What "using tools" actually means

Demystify it plainly:

> "On its own, it can only produce text. But you can give it tools — search
> the web, read a file, write a file, run a program, send a message. Then
> instead of just describing what should happen, it produces the actual
> instruction to do it, and something carries it out."

That's the whole mechanism. Not magic. A text-predictor with hands attached.

Worth naming so it isn't scary when they hear it: **MCP** — a common standard
for plugging tools and data sources into AI, the way USB is a common standard
for plugging things into a computer. That's the depth this audience needs.

### The three-question delegation test

The practical takeaway. Before letting AI *act* on anything:

1. **What's the worst realistic outcome if it gets this wrong?**
2. **Would I notice?**
3. **Could I undo it?**

| | Green | Yellow | Red |
| --- | --- | --- | --- |
| Example | Draft a file, sort documents, research and summarize | Draft an email for review, update an internal record | Send to a customer, move money, delete anything, post publicly |
| Why | Reversible, low stakes, you review before it counts | Real consequence but with a human gate | Irreversible or public |

**Green now, yellow with a review step, red never — until you've watched it do
the yellow ones correctly for a long time.** That's a rule they can carry into
every AI product they'll be sold for the next decade.

### The word "agent" is being oversold

Say this plainly; it builds enormous trust:

> "'Agent' is currently the most abused word in this industry. Most things
> marketed as agents are a chatbot with two extra features. Real agentic
> systems exist and they're genuinely impressive. Ask one question of any
> vendor: *what can it actually do without a human approving each step?* The
> honest answer is usually 'not much,' and that's fine — just don't pay
> agent prices for assistant capability."

## Live demo (20 min) — the showpiece

**This is the most impressive 20 minutes of the course. Rehearse it.**

Use Claude Code — or whatever agentic tool you're teaching on — with a real,
small, safe task on your own machine.

Good demo candidates:
- Point it at a folder of messy documents: "read all of these, tell me what's
  in them, make me a summary table."
- Give it a spreadsheet of real data and a question that requires actually
  processing the rows.
- Show it building something small, live, from a plain-English description.

**Narrate the loop, not the result.** The reveal isn't the output — it's
watching it decide what to do next, hit a problem, and adjust:

> "Watch — it just tried something, that didn't work, and it's now trying a
> different approach. Nobody told it to do that. That loop is the actual
> difference."

**Then the planned failure — mandatory here.** Give it something ambiguous and
watch it confidently do the wrong thing, or make an assumption you didn't
intend.

> "It didn't ask. It assumed and proceeded. That's exactly why the three
> questions matter. If that had been a customer email instead of a scratch
> file, we'd be having a different conversation."

**Show the undo.** Reverse the change in front of them. The reversibility is
the safety mechanism, and seeing it is more convincing than hearing about it.

## Your turn (25 min)

Most students won't have an agentic tool set up. Don't fight that — it's not
the point of the module.

**Part A — The delegation audit (15 min).** List 10 things from their work
week. Sort each into green / yellow / red using the three questions. Then:
circle the one green item they'd hand over tomorrow, and the one red item
they'd never hand over, ever.

**Part B — Try one, if the tool allows (10 min).** If the tool has any
file-reading or web-searching capability, use it. Even "read this document and
this other document, then compare them" demonstrates the loop.

## Debrief (15 min)

Ask for red-list items and *why*. The reasons are the interesting part —
they're usually about accountability, not capability: *"because if it's wrong,
it's my name on it."*

That's exactly right, and it's the takeaway:

> "The limit on delegation isn't what the AI can do. It's what you can stand
> behind. That won't change when the models get better. Keep that rule."

## Common misconceptions

| They believe | The correction |
| --- | --- |
| "Agents can just do my job now" | They can do bounded, well-specified, checkable pieces. The bounding and the checking is your job, and it's a real skill. |
| "This is only for programmers" | Agentic tools started with developers, and are moving outward fast. The judgment is what transfers, and you're learning it now. |
| "If it can act, it's out of control" | It acts within permissions you grant. Understanding permissions is the skill — the same one that keeps you safe with any software. |
| "I should automate my whole workflow" | Start with one green task. People who automate everything at once end up debugging a system they don't understand. |
| "It'll ask me if it's unsure" | **It often won't.** It will assume and proceed. Demo this — don't just say it. |

## Homework

Take one green-list item and actually delegate it this week, with review.
Note what you had to explain that you assumed was obvious.

## Delivery notes

**Live cohort:** Full 90 min. This module generates the most excitement and
the most anxiety — the debrief handles both, don't shorten it.
**Workshop (30 min):** Concept (8) + demo (15) + delegation audit as a
5-minute solo write. **This is the first module to compress and, if you must,
the first to cut** — it's the least immediately actionable. But cutting it
costs you the "wow" moment that people tell colleagues about, which is your
best marketing.
**Self-paced:** The demo must be a real, unedited screen recording including
the failure and the recovery. A polished demo where everything works is
actively harmful here — it teaches the exact overconfidence the module exists
to prevent.

## Field notes

*Not yet taught. This module's demo is the one most likely to break live —
rehearse it twice with the exact same files, and have a screen recording ready
as a fallback.*
