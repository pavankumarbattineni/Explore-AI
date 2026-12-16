# plain
A letter is nice to read. But someone who has to enter a thousand orders a day into a system prefers a form. Name here, number there, done.

Language models like writing letters. Ask for an address and you may get: "Of course! The address is…" A program can't do anything with that.

**Structured output** makes the model fill in a form. You define which fields there are and what may go into them. And it's not just a request. On demand the software makes sure, at every single character, that nothing can come out that breaks the form.

That turns a chatty model into a component you can build into software. One thing the form can't guarantee: that what's written in it is true.
# how
### Four ways, from loose to strict
| Way | How | Reliable? |
|---|---|---|
| **Ask** | "Answer only with JSON" plus an example | Mostly |
| **Ask and repair** | Check, and on errors ask again with the message. [Instructor](tool:instructor) | Good |
| **[Tool calling](topic:tool-calling)** | The answer is the argument of a function | Very good |
| **Enforce** | Forbidden tokens are blocked while writing | The form is guaranteed |

### How enforcing works
```steps
Describe: You give a schema, such as JSON Schema, a pattern or a grammar.
Translate: It's turned into a machine that knows what's allowed after each character.
Mask: At each step, all tokens that would break the form get probability zero.
Choose: The model picks among those that remain.
```

[Outlines](tool:outlines) made this efficient[^2307.09702], [XGrammar](tool:xgrammar) is built into many engines, and [Guidance](tool:guidance), like LMQL before it, mixes fixed text with gaps[^2212.06094]. Large providers offer it as a switch in their interface.

### Formats
JSON for programs, a fixed choice for sorting, SQL or code with a grammar, Markdown tables for people, and XML-like tags when long text has to be separated. For many small records, CSV or a compact format saves tokens.

### Designing a good schema
- **Meaningful names** and a short description per field. The model reads them as instructions.
- **Reasoning first.** Put a field for the considerations *before* the result.
- **A way out.** Allow `null` or "unknown". Otherwise it has to make something up.
- **Choices** in place of free text wherever possible.
- **Flat and small.** Deep nesting leads to mistakes. Several small calls are better than one giant one.
- **Evidence.** A field for the quotation the value comes from. [LangExtract](tool:langextract) does this.

### Does the form cost quality?
Sometimes. In a study from 2026 a strong model solved hard maths problems equally well with and without JSON. A small one, near its limits, lost 28 points. Letting it think freely first and fill in the form afterwards brought most of that back[^2606.09410]. So with hard questions and small models: first think, then format, if need be in two calls.

### Checking still has to be done
The form is right, but is the content? Check ranges, sums and dates with code, for example with [Pydantic AI](tool:pydantic-ai) or [Guardrails](tool:guardrails-ai). [BAML](tool:baml), [Mirascope](tool:mirascope) and [Marvin](tool:marvin) help to define types and prompts together.

### What can go wrong
Cut off because the length limit was reached. Refusals that don't fit the schema. Very complex schemas that slow down the start. And numbers as text.
# maths
**Masking.** With scores $z_i$ and the set $A$ of tokens allowed now:

$$
p_i=\begin{cases}\dfrac{e^{z_i}}{\sum_{j\in A}e^{z_j}}&i\in A\\[6pt]0&\text{otherwise}\end{cases}
$$

**Example.** The model wants to write "Sure" (0.70), "{" (0.20) or "The" (0.10). Only "{" is allowed. Its probability rises from 0.20 to 1. Everything continues from there inside the form.

**The machine.** A regular pattern becomes a finite automaton with states $q$ and transitions $\delta(q,\text{character})$. For every state you can work out *in advance* which tokens lead to a valid next state:

$$
A(q)=\{\,t:\delta^*(q,t)\text{ is valid}\,\}
$$

At each step, that's just looking up in a table. JSON nests to any depth, which needs an automaton with a stack, and therefore a little more work.

**A subtle side effect.** Masking decides token by token, not for the whole. Suppose only "yes" and "no" are allowed, and the model gives $P(\text{yes})=0.02$, $P(\text{no})=0.01$, and $0.97$ to "That depends". After masking it says "yes" with 67%. What it actually wanted to say got lost. If a field "unknown" exists, it isn't.
# wrong
> Valid JSON means the answer is right.

It means a program can read it. An invented invoice number fits into the field just as neatly as the real one.
