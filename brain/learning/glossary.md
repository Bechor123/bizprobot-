# Glossary

Plain-English definitions. The ones we use in class, worded the way we say
them out loud.

**Rules:** no definition may use a term that isn't also defined here or
obvious. If a definition needs more than three sentences, it's probably too
advanced for our courses — mark it 🔧 *(background only, don't teach)*.

**Growing this file:** dump terms you don't understand into
`learning/inbox.md` and say "process my inbox." They land here.

---

## The four we actually teach

**Model** — the trained AI system itself. Different models have different
capability, speed, and cost, like different employees. When someone says
"which AI should I use," they usually mean which model.

**Token** — the chunks of text the model reads and writes, roughly ¾ of a word.
Everything is measured and priced in tokens. Mostly matters because it
explains limits and costs.

**Context window** — how much text the model can hold in mind at once. Large
but finite. In a long conversation, early things fall out — which is why a
rambling chat gets noticeably worse. *(Practical takeaway: start fresh chats
often.)*

**Hallucination** — when the model states something false with complete
confidence. Not a bug that's being fixed; a direct consequence of how it
works. It predicts plausible text, and a plausible-looking fake citation is a
great prediction.

---

## Worth knowing

**Prompt** — what you type. The instruction plus whatever context and material
you give it.

**Grounding** — giving the model the actual source material so it works from
what's in front of it instead of what it half-remembers. The single most
reliable quality improvement available.

**System prompt / custom instructions** — standing instructions that apply to
every conversation, instead of being retyped. Where "always write in this
voice" lives.

**Chain / chaining** — breaking a big task into steps and passing each output
into the next. Works better than one giant prompt because each step is small
and well-specified.

**Agent** — AI that pursues a goal by taking steps, rather than just answering
a question. It tries, checks, adjusts, repeats. *(Also currently the most
oversold word in the industry — see flagship Module 5.)*

**Tool use** — giving the model the ability to do things beyond producing text:
search the web, read a file, run a program. How an assistant becomes an agent.

**MCP (Model Context Protocol)** — a common standard for plugging tools and
data sources into AI, roughly the way USB is a common standard for plugging
things into a computer. Worth naming so it isn't intimidating; the details
aren't needed.

**Training cutoff** — the point after which the model didn't see any new
information. Ask it about last week and it either doesn't know, or searches
the web — and it may not tell you which.

**Multimodal** — handles more than text: images, audio, sometimes video. Why
you can screenshot a spreadsheet and ask about it.

**Fine-tuning** — further training of a model on specific material to
specialize it. Mostly relevant to companies, not individuals. **Commonly
confused with grounding** — grounding is giving it material *now*; fine-tuning
changes the model itself. For nearly every business use, grounding is what you
actually want.

**RAG (Retrieval-Augmented Generation)** 🔧 — the machinery behind automatic
grounding: it finds relevant chunks of your documents and feeds them in.
Name it so the acronym isn't scary; teach *grounding*, not RAG.

**Temperature** 🔧 — a setting controlling randomness. Higher is more varied,
lower is more predictable. Explains why the same question gives different
answers.

**LLM (Large Language Model)** — the technical name for the kind of model
we're talking about. Say "AI" or "the model" in class; students don't need
this and it makes the room feel excluded.

---

## Terms to avoid saying in class

Not because they're wrong — because they cost more attention than they return
for our audience.

| Avoid | Say instead |
| --- | --- |
| LLM | the model, or just AI |
| Inference | when it's generating an answer |
| Parameters | *(skip entirely — it never helps)* |
| Zero-shot / few-shot | with an example / without an example |
| Prompt engineering | writing a good prompt |
| Embeddings, vector database | *(skip — it's plumbing)* |
| Transformer, neural network | *(skip unless directly asked)* |

If someone asks about one of these, answer honestly and briefly, then return
to the point. Refusing to explain feels condescending; a five-minute detour
loses the room. Two sentences and move on.
