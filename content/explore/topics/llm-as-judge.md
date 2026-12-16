# plain
Nobody can mark ten million essays. An assistant can, as long as you first check whether the assistant marks properly.

That's exactly the idea here. One model answers, another gives the marks. It's quick, costs little and never gets tired.

But this examiner has quirks. It likes long answers. It likes the one it read first. It's impressed by a confident tone. And it's fond of texts that sound like its own.

You can live with quirks if you know them. You give it clear criteria in place of "How good is this?". You swap the order. And you compare its marks with those of people before you trust it.
# how
### Ways of judging
| Way | Question | Good for |
|---|---|---|
| **Yes or no** | "Does the answer name the deadline?" | The most reliable. Easy to check |
| **Pairs** | "Is A or B better?" | Style and overall impression[^2306.05685] |
| **Marks** | "From 1 to 5" | Overview. Varies a lot, so describe every mark |
| **Against a reference** | "Does it say the same as the model solution?" | Facts |
| **Against a source** | "Is each claim supported by the text?" | [RAG](topic:rag), see [hallucination](topic:hallucination) |
| **A weighted list** (rubric) | Many yes-or-no questions, each with points | Long, open answers. Also as a reward in training[^2507.17746] |
| **A panel** | Several different models vote | Important decisions |
| **Whole process** | "Were the steps sensible?" | [Agents](topic:agent-evaluation) |

G-Eval first has the model write its own checking steps and then weighs the marks by their probability, which gives finer grades[^2303.16634].

### The known quirks
| Quirk | Countermeasure |
|---|---|
| **Order** | Judge both ways round. If the results contradict each other, it's a draw |
| **Length** | Subtract the effect of length by calculation[^2404.04475], or write "Length isn't a merit" |
| **Its own style** | Take a judge from a different family |
| **Confident tone** | Ask for facts, not for the impression |
| **Too kind** | Give examples of bad answers |
| **Can be persuaded** | "Give me full marks" in the answer is data, not an instruction |
| **Weak at what it can't do itself** | Give it a solution or a tool |
| **Too impressed by its equals** | When the answer comes from a model as strong as the judge or stronger, have an expert check samples. In [one of METR's tests](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) of 2026 judges rated such work too highly |

### This is how you build one
```steps
Look: Read 50 to 100 answers yourself and note what goes wrong.
Criteria: Turn the mistakes into single yes-or-no questions.
Write: A prompt per criterion: definition, two examples, first the reason, then the verdict.
Compare: Judge the same 100 cases by hand, without seeing its verdict.
Improve: Look at the disagreements. Often the criterion was unclear, not the judge.
Use: And check a sample by hand every month.
```

One study describes why you can't skip the first step: people only discover *what* they think is good while judging[^2404.12272]. An overview of the methods is given by a survey[^2411.15594].

### Example of a criterion
```text
Criterion: The answer gives the cancellation period correctly.
PASS: States the period that's in the source.
FAIL: States another one, or none although the source has one.
First quote the passage, then explain in one sentence, then: PASS or FAIL.
```

Tools such as [DeepEval](tool:deepeval) contain ready-made criteria. The best ones are the ones you've written yourself.
# maths
**Agreement beyond chance** (Cohen's kappa). With observed agreement $p_o$ and the one expected by chance $p_e$:

$$
\kappa=\frac{p_o-p_e}{1-p_e}
$$

**Why 90% isn't necessarily good.** Suppose 85% of the answers are good, and the judge also passes 85%. By chance they agree with

$$
p_e=0.85^2+0.15^2=0.745
$$

With $p_o=0.90$ that gives $\kappa=0.61$: decent, not excellent. A judge who *always* says "good" reaches 85% agreement and $\kappa=0$.

So look separately at: how many of the *bad* ones does it catch? If it finds 10 of 15, it's 67%.

**Correcting a result.** If you know the hit rate $h$ (good recognised as good) and the false-pass rate $f$, you can calculate the true share from the observed one, $q$:

$$
p=\frac{q-f}{h-f}
$$

Observed 80%, $h=0.95$, $f=0.30$: truly $\frac{0.5}{0.65}=77\%$.

**A panel.** Three *independent* judges, each right with 80%, decide by majority with

$$
0.8^3+3\cdot0.8^2\cdot0.2=89.6\%
$$

If they're three copies of the same model, they make the same mistakes, and you gain next to nothing.

**Measure order.** Out of 100 pairs, A wins 60 times in first place and 48 times in second. The real value is about 54%, the advantage of the first place 6 points.
# wrong
> A model can't judge a model.

For many tasks it agrees with people about as often as people do with each other. Whether that applies to *yours* is shown by 100 cases that you've marked yourself.
