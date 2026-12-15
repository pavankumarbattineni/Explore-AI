# plain
You want to bake the best bread. You can think long and hard about the recipe. Or you bake twenty versions, let people taste them, keep the three best and vary those.

For prompts the second way works astonishingly well. You write down examples and define what a good result is. Then a program tries different wordings, measures each and goes on with the best.

The newest methods do more than try at random. They let a model read its own failures: "Three times I forgot the currency." From that comes a better instruction. It's like a cook who doesn't only count points but asks *why* it didn't taste good.

The result often beats prompts that experts fiddled with for days. There's one condition: you have to be able to say what "good" means.
# how
```steps
Examples: 30 to 300 inputs, if possible with desired results.
Measure: A function that gives points: exact, by rules or with a judge model.
Start: A simple first prompt.
Search: Generate variants, test them, keep the best and change them.
Check: Test the winner on examples the search has never seen.
```

### The methods
| Method | Idea | Tool |
|---|---|---|
| **Choosing examples** | Which few-shot examples bring the most? | [DSPy](tool:dspy) |
| **Generate and select** | A model proposes 50 instructions, the best wins (APE) | |
| **History as a guide** | Show the model earlier prompts with their points (OPRO) | |
| **Text as a gradient** | Criticism in words is passed backwards through the system | [TextGrad](tool:textgrad) |
| **Programs instead of prompts** | Declare inputs and outputs, and a compiler finds wording and examples[^2310.03714] | [DSPy](tool:dspy) |
| **Reflective evolution** | Read failures, propose changes, and keep a *varied* group of good candidates[^2507.19457] | [GEPA](tool:gepa) |
| **A growing handbook** | Collect lessons and add to them, without rewriting everything[^2510.04618] | ACE |
| **Evolving code** | The same search for entire programs | [OpenEvolve](tool:openevolve) |
| **Trained vectors** | Not words but numbers, see [prompt tuning](topic:lora) | |

### Compared with the alternatives
| | Data | Cost | Readable? |
|---|---|---|---|
| **By hand** | Few | Working time | Yes |
| **Optimised** | Tens to hundreds | A few hundred to thousands of calls | Mostly |
| **[Fine-tuning](topic:supervised-fine-tuning)** | Hundreds to thousands | Training and hosting | No |

Authors of GEPA report that on their tasks it needed far fewer trials than reinforcement learning. That fits a general pattern: a sentence about *why* something failed contains more than a single number.

### When it's worthwhile
Tasks that run thousands of times with a clear measure: extracting, sorting, answering from documents, steps in an agent. And when changing to a new model, because the old prompt rarely fits perfectly.

### When it isn't
One-off texts, questions of taste without a measure, or if you don't yet have any examples. Collect those first.
# maths
**The search problem.** For prompts $c$, examples $(x_i,y_i)$ and a score $\mu$:

$$
c^*=\arg\max_{c}\;\frac1n\sum_{i=1}^{n}\mu\big(f_c(x_i),\,y_i\big)
$$

There's no slope to follow, because words can't be changed by "a little". So people search by trying.

**Why the winner is overrated.** Test $K$ equally good variants with true quality $p$ on $n$ examples. The best *measured* one lies, by chance alone, at about

$$
p+\sqrt{2\ln K}\cdot\sqrt{\frac{p(1-p)}{n}}
$$

For $p=0.70$, $n=50$ and $K=30$: $0.70+2.61\cdot0.065=0.87$. This is an upper estimate, but the message stands: 17 points can be pure luck. That's why a separate test set is needed.

**Keeping variety (Pareto).** GEPA doesn't only keep the one with the best average but every one that is the best at some example:

| | Ex. 1 | Ex. 2 | Ex. 3 | Mean |
|---|---|---|---|---|
| A | 1 | 1 | 0 | 0.67 |
| B | 1 | 0 | 0 | 0.33 |
| C | 0 | 0 | 1 | 0.33 |

C stays in the race, as it can do something A can't. Combining both might solve everything. B is beaten by A everywhere and drops out.

**The cost:** 30 variants times 100 examples are 3,000 calls. At $0.002$ dollars each that's 6 dollars.
# wrong
> The computer always finds prompts you can understand.

Sometimes they're clear, sometimes long and odd. Read them before you use them. A search that only wants points also finds loopholes.
