# plain
A family doctor and a heart surgeon both studied medicine. For a cough you don't need the surgeon.

Companies often think they need their own AI: a legal model, a banking model, a medical model. Sometimes they do. More often a good general model with the right documents in front of it does better and costs a hundredth as much.

There are four ways to make a model know your field. Give it the documents when you ask. Show it examples of good answers. Let it read a library of your field. Or build one from nothing. Each step costs roughly ten times as much as the one before.

So the question isn't "should we have our own model?" It is "what exactly is missing?" If facts are missing, give it documents. If the style is wrong, show examples. Only if it doesn't understand the *language* of the field does it need to go back to school.
# how
| Way | Changes | Costs | Right when |
|---|---|---|---|
| **Prompts and [retrieval](topic:rag)** | Nothing in the model | Days | Facts are missing, or change often |
| **[Fine-tuning](topic:supervised-fine-tuning)** | Behaviour, format, tone | Weeks | It knows enough but answers the wrong way |
| **[Continued pretraining](topic:continued-pretraining)** | Vocabulary and background | Months | The field has its own language |
| **From scratch** | Everything | Millions | The data isn't ordinary language at all |

### What experience shows
- **[BloombergGPT](model:bloomberggpt)** (2023) mixed financial and general text, 50 billion parameters, and did well on finance tasks[^2303.17564]. General models soon caught up on many of them.
- **Reading more in the field helps**, above all when it differs a lot from ordinary text. The same study found that reading the *task's own* texts helps again[^2004.10964].
- **Code, proteins, DNA and weather** gain most. Their data is a language of its own. See [AI for science](topic:ai-for-science).
- **Medicine** moves fast: newer models join text with scans and laboratory values[^2611.34575].

### Field by field
| Field | What is special | Look out for |
|---|---|---|
| **Medicine** | Images, privacy, approval as a medical device | Harm from confident errors |
| **Law** | Exact quotation, different countries | [Invented cases](topic:hallucination) |
| **Finance** | Numbers, tables, freshness | Figures that are nearly right |
| **Industry** | Drawings, part numbers, sensor data | Words that mean something else in-house |

### The order that saves money
1. Collect 100 real questions with good answers.
2. Test a strong general model with good instructions.
3. Add your documents through retrieval.
4. Only then fine-tune, and measure against step 3.
5. Ask whether next year's general model will do it anyway.
# maths
**Does it pay?** Fine-tuning costs $F$ once and saves $s$ per request, perhaps because a smaller model is now enough. It pays after

$$
n=\frac Fs
$$

requests. With $F=20{,}000$ and $s=0.004$ that is five million requests. At 1,000 a day it takes nearly 14 years. At 200,000 a day, 25 days.

**Why field text must be mixed.** Suppose training draws a share $\alpha$ from the field and the rest from general text:

$$
L=\alpha\,L_{\text{field}}+(1-\alpha)\,L_{\text{general}}
$$

With $\alpha=1$ the general loss creeps up: the model forgets. Keeping 10 to 50% general text holds it in place. See [continued pretraining](topic:continued-pretraining).

**Errors matter more than averages.** Take a model that is right in 98% of cases where a single error costs 500 and a correct answer saves 5. The expected value per case is

$$
0.98\cdot5-0.02\cdot500=-5.1
$$

A loss, in spite of 98%. With a person checking the 10% the model is least sure about, and errors down to 0.2%, it is $4.99-1.0=+3.99$ before the cost of checking. In serious fields the design around the model matters more than one more point of accuracy.
# wrong
> Our company needs its own model.

Most need tidy documents, good search and a way to measure answers. Build those first. If a gap remains, you will know exactly what it is, and you'll have the data to close it.
