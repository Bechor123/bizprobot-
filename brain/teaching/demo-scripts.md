# Demo Scripts

Live demos, beat by beat. Every one includes what to say, what will go wrong,
and the fallback.

---

## The rules of live demo

1. **Rehearse with the exact files you'll use.** Not similar files. The same
   ones.
2. **Have a screen recording of every demo as a fallback.** Network dies, a
   service is slow, the model behaves differently today. Always.
3. **Narrate your thinking, not your clicking.** "I'm adding this because it
   doesn't know who the client is" teaches. "Now I click here" doesn't.
4. **When something breaks, don't apologize — teach it.** An unexpected
   failure in front of a room is a gift. "This is exactly what I was going to
   warn you about" turns a disaster into your best moment.
5. **Never demo something you haven't seen work twice.**

---

## D1 — The Layered Prompt
*Module 2, AI Basics. ~12 min. The single most important demo in the course.*

**Prep:** one real task of yours, and 2–3 samples of your own past writing in
a file, ready to paste.

| Beat | Do | Say |
| --- | --- | --- |
| 1 | Type a genuinely lazy prompt. Let the generic answer sit on screen. | "That's the answer everyone gets. That's why everyone thinks this is overrated." |
| 2 | Add a specific task verb. Rerun. | "Slightly better. All I did was say what I actually want." |
| 3 | Add the situation. Rerun. | "That's the big one. Everything it needed to know, that I knew and it didn't." |
| 4 | Add format — length, tone, what to avoid. Rerun. | "Now it's usable." |
| 5 | Paste your writing samples. Rerun. | *(Say nothing. Let them react.)* |
| 6 | Push back: "Second paragraph is too corporate, and you invented a deadline. Fix both." | "You can just... tell it. Most people never try this." |

**What goes wrong:** step 1 produces something surprisingly decent. **Fix:**
make the prompt lazier and more ambiguous than feels natural — genuinely
under-specified, the way a real rushed person types.

---

## D2 — The Planned Hallucination
*Modules 1, 6, intro talk. ~5 min. Highest-trust moment available to you.*

**Prep:** find a question that reliably produces a fabricated or hedged answer
— a niche statistic with a citation, a specific local detail, precise numbers
from memory. **Test it the day before**; model behavior changes.

| Beat | Do | Say |
| --- | --- | --- |
| 1 | Ask for the specific fact with a source. | "Watch how confident this is about to be." |
| 2 | Open a browser. Check the source live. | *(Silence while searching. Let the room lean in.)* |
| 3 | It doesn't exist, or doesn't say that. | "It didn't lie. It predicted what a source would look like. There's no step in there that checks whether it's real." |
| 4 | Paste the actual source. Ask again. | "Same question, same model. I stopped asking it to remember and started asking it to read. That's ninety percent of using this well." |

**What goes wrong:** the model refuses or hedges instead of hallucinating —
increasingly common, and a *good* sign for the technology. **Fix:** that's
still teachable ("notice it declined — that's the model being well-behaved,
and you cannot rely on it"). Have a screenshot of a real hallucination as
backup, or push into a more obscure area.

---

## D3 — Grounding, Three Rounds
*Module 3, AI Basics. ~8 min.*

**Prep:** a real pricing/policy document of yours, plus a question it doesn't
cover.

1. Ask a question about your business, nothing attached → generic or wrong.
2. Attach the document, ask again → correct and specific.
3. Ask what the document *doesn't* cover → confident invention.
4. Add *"answer only from the document; if it's not in there, say so"* → it
   declines.

**The point is rounds 3 and 4, not round 2.** Round 2 is obvious. The
invent-then-refuse pair is what people remember.

---

## D4 — Recipe Extraction
*Module 4. ~10 min.*

1. Giant everything-at-once prompt → mediocre, visibly half-does the later
   instructions.
2. Same task in three chained steps → better at each stage.
3. **Live, in front of them:** pull out everything constant, save it to a plain
   text file. Show the file. Its plainness is the point.
4. Paste new ingredients into the saved recipe → full result in ten seconds.
5. Add the self-check step → watch it catch something.

**What goes wrong:** the giant prompt works fine. **Fix:** add more competing
requirements until quality visibly degrades. Five or six "and"s usually does
it.

---

## D5 — The Agentic Showpiece
*Module 5, intro talk. ~15 min. Highest risk, highest reward.*

**Prep:** a real, small, safe task on your own machine. A folder of messy
documents to read and summarize is the most reliable. **Rehearse twice.**
**Have a recording ready.**

| Beat | Do | Say |
| --- | --- | --- |
| 1 | Give it the task in plain English. | "I'm not going to tell it how. Just what I want." |
| 2 | Let it work. Point at the screen as it decides steps. | "Watch — it just tried something, that didn't work, and it's adjusting. Nobody told it to do that." |
| 3 | Show the actual result. | |
| 4 | **Planned failure:** give it something ambiguous. It assumes and proceeds. | "It didn't ask. It assumed. If that had been a customer email instead of a scratch file, we'd be having a different conversation." |
| 5 | Undo the change. | "Everything it did is reversible. That's not a nice-to-have — that's the safety mechanism." |

**What goes wrong:** it takes too long, or it fails in an uninteresting way.
**Fix:** pick a task you've timed at under 90 seconds. If it's still running
past 2 minutes, narrate what it's doing and cut to your recording.

---

## D6 — Anonymization Side-by-Side
*Module 6, AI Basics. ~5 min.*

Two windows. Same question. One with real details (typed as a hypothetical —
**do not paste genuinely confidential material in front of a room**), one
anonymized: "a client in construction, 40 employees, six months behind on a
project."

Compare quality. It's essentially identical.

> "You almost never need the real names. This is how you use it at work
> tomorrow without a compliance conversation."

**Safety note for you:** never demo with real customer data, even to make the
point. Someone will screenshot it.
