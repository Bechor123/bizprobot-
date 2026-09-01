# Module 3 — Bring Your Own Material

**Format:** Live 90 min · Workshop 60 min · Self-paced 35 min
**Outcome:** The student gets a useful result grounded in their own documents,
and can explain why that's more reliable than asking from memory.

---

## Why this matters (3 min)

> "Last week you learned that context is what's missing. This week you stop
> typing context and start *giving* it. This is the difference between AI as a
> clever toy and AI that knows your business."

This module is where skeptics convert. A generic model producing generic
output is easy to dismiss. A model working accurately on *their own* pricing
sheet, *their own* client history, is not.

## The concept (15 min)

### Grounding: the one idea

> **Grounding** — giving the model the actual source material so it works from
> what's in front of it instead of what it half-remembers.

Reconnect to Module 1: *plausible* vs *correct*. When it's working from
material you provided, plausible and correct converge, because the right
answer is right there in the text. Hallucination doesn't vanish, but it drops
sharply, and it becomes *checkable* — you can point at the source.

### Three ways to get material in, easiest first

| Level | How | Best for | Watch out for |
| --- | --- | --- | --- |
| **1. Paste** | Copy text into the chat | One-off, small, right now | Long conversations push it out of the context window; it "forgets" |
| **2. Attach files** | Upload documents to the conversation | A handful of documents, one session | Formatting can get mangled — scanned PDFs and complex spreadsheets are the usual culprits |
| **3. Persistent workspace** | A project/workspace where reference material *stays* | Anything you do repeatedly | Setup cost; needs occasional maintenance |

**The one to actually teach:** Level 3. Levels 1 and 2 are obvious once seen.
Level 3 is where "I use AI sometimes" becomes "AI knows how my business
works," and most people never discover it exists.

### What belongs in a persistent workspace

Coach them to build a small standing reference set:

- How you write (2–3 real samples of your actual work)
- Who you serve (customer/client descriptions, common situations)
- What you sell (services, prices, what's included, what isn't)
- The rules (what you never say, promises you can't make, compliance limits)
- Recurring background (org chart, systems, terminology only you use)

**The framing that makes it land:**
> "This is your onboarding document. You'd write it for a new hire. Write it
> once here and every conversation starts with a colleague who's already read
> it."

### Where it still gets things wrong

Honest limits — say them:

- Long documents: it may weight the beginning and end more than the middle.
  For anything critical, ask about specific sections rather than "summarize
  this 90-page report."
- **It will still fill gaps.** If your document doesn't answer the question, it
  may quietly invent something plausible rather than say "not in there."
- **The countermeasure, taught as a habit:** *"Answer only from the document I
  gave you. If the answer isn't there, say so."* That instruction is worth
  more than any other single sentence in this module. Make them save it.

## Live demo (15 min) — including the planned failure

**Setup:** have three real documents ready. A messy one (meeting notes), a
structured one (pricing or a policy), and a voice sample (something you wrote).

1. **Ask a question about your business with nothing attached.** Generic or
   wrong. Baseline established.
2. **Attach the pricing document, ask again.** Correct and specific. Point at
   the difference.
3. **The planned failure:** ask something the document *doesn't* cover. Watch
   it produce a confident, plausible, invented answer.
   > "This is the failure mode of this whole technique. It didn't lie to you —
   > it did what it always does, predicted what should come next. Nothing in
   > it says 'stop, I don't have this.'"
4. **Same question, with the grounding instruction added.** It now says it
   doesn't know. Let that land — it's a genuinely surprising moment for most
   people.
5. **Voice sample + a new task.** Output sounds like them.

## Your turn (35 min)

**Part A — Build the workspace (20 min).** Each student creates a persistent
workspace/project and loads their standing reference set. Don't let them
gold-plate it — three rough documents beats one perfect one that isn't
finished by the end of the session.

**Part B — Run their real task through it (15 min).** Their brought task, now
grounded. Compare to the Module 2 version.

**Part C — Break it (if time).** Ask their workspace something it can't know.
Confirm it invents. Add the grounding instruction. Confirm it stops.

## Debrief (15 min)

Ask: *"What surprised you?"*

Common answers worth amplifying:
- "It got my pricing right without me retyping it"
- "It sounded like me"
- "It made something up and I almost didn't catch it" ← **the most valuable
  one in the room.** Spend time here.

The takeaway:
> "Grounding makes it more accurate and it makes it *checkable* — you can point
> at where the answer came from. That's the difference between something you'd
> send to a client and something you wouldn't."

## Common misconceptions

| They believe | The correction |
| --- | --- |
| "If I upload it, it can't be wrong anymore" | Wrong less often, but it still fills gaps. Grounding reduces hallucination; it does not eliminate it. |
| "It remembers everything I've ever told it" | Depends on tool and settings. Persistent workspaces persist; ordinary chats mostly don't. Know which you're in. |
| "I should upload everything I have" | More isn't better past a point. Curated and current beats comprehensive and stale. |
| "Uploading company files is fine" | **Depends entirely on the tool, the tier, and your employer's policy.** Flag it here and hold the real treatment for Module 6 — but do not let this pass unremarked. |
| "This is that 'RAG' thing" | Same family of idea, and worth naming so the term isn't scary — but they don't need the machinery. Grounding is the concept that matters. |

## Homework

Finish the workspace properly. Add the missing pieces. Then use it for
everything for a week — no bare chats.

Note in the failure log every time it gets something wrong *despite* having
the material. Those are the interesting failures now.

## Delivery notes

**Live cohort:** Full 90 min. Part A genuinely takes 20 minutes and people
need help; circulate.
**Workshop (60 min):** Cut Part C, shorten Part A to 12 min and require the
documents be brought pre-written as pre-work. **Do not cut the demo's step 3
and 4** — the invent/then-refuse pair is the memorable moment.
**Self-paced:** Screen-recorded walkthrough of building a workspace, start to
finish, unedited. Provide a template reference set they can fill in. This
module survives self-paced better than most because it's largely
setup-following.

## Field notes

*Not yet taught.*
