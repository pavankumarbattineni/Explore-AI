# plain
A good cook who wants to change the soup doesn't do so for the entire restaurant at once. First they taste it themselves. Then one table gets it. Then the whole room. And the old recipe stays in the drawer.

It should be the same with AI features. The difficulty: you change one word in the prompt to repair one case, and break three others without noticing. With ordinary software a test shows that immediately. With language models, "right" is often a question of degree.

**LLMOps** is the set of habits that makes improvement possible all the same. Collect real cases. Test before every change. Roll it out carefully. Watch what happens. And be able to go back.

It isn't exciting. But it's the difference between teams that get better every week and those that go round in circles.
# how
```steps
Collect: Real cases from operation, the failures above all.
Curate: Make a test collection from them, with expected results.
Change: Prompt, model, tool or search. One thing at a time.
Test: Run everything automatically and compare with the previous version.
Decide: Better overall, and nothing important got worse?
Release: First to 5%, then to everyone.
Watch: Quality, cost, complaints. Back to the beginning.
```

### The techniques
| Technique | Idea |
|---|---|
| **Versions** | Prompt, model, tools, search index and settings belong together. A result applies to *this* combination only |
| **Tests at every change** | As with software: no release if the test fails |
| **Golden set** | 50 to 200 carefully checked cases, small enough to read |
| **Regression set** | Every repaired failure, so that it never returns |
| **Shadow mode** | The new version runs along, and nobody sees its answers |
| **Canary** | A small share of real requests |
| **A/B test** | Two versions at random, compare what people *do* |
| **Switch** | Turn off a feature or go back without a new release |
| **Feedback loop** | Thumbs down → trace → test case |
| **[Automatic prompt search](topic:prompt-optimization)** | A program tries variants of the prompt and keeps what scores best on the test collection |

### Three kinds of check
| Kind | Good for | Cost |
|---|---|---|
| **By program** | Format, required words, forbidden things, sums | Nothing |
| **[Judge model](topic:llm-as-judge)** | Tone, accuracy, helpfulness | Little |
| **People** | Setting the standard, disputed cases | Much |

Begin with as many program checks as possible.

### What makes it different from [MLOps](topic:mlops)
You usually don't train anything, you *configure*. The model belongs to somebody else and can change or be retired. Ask for a fixed, dated version where there is one. The inputs are free text. And an error isn't "0.3 off" but, say, an invented promise.

### Changing the model
1. Run the test collection with the old and the new one.
2. Read all the cases where they differ.
3. Adapt the prompt to the new one. Old tricks may do harm.
4. Compare cost and speed.
5. Canary, then switch, and keep the old one for a while.

### Tools
[LangSmith](tool:langsmith) and [Langfuse](tool:langfuse) connect traces, test collections and comparisons. [promptfoo](tool:promptfoo), which has been part of OpenAI since 2026 but stays open source, and [DeepEval](tool:deepeval) run tests in the build process. OpenAI's own hosted Evals ended on 30 November 2026. So keep test cases as plain files in your project, not only in somebody's service. More under [observability](topic:llm-observability) and [evaluating models](topic:llm-evaluation).
# maths
**When may it be released?** Compare case by case. Of 200 cases, 14 got better, 5 worse, 181 stayed the same. If nothing had changed, better and worse would be equally likely. The probability of 14 or more out of 19 by chance is

$$
\sum_{k=14}^{19}\binom{19}k2^{-19}=3.2\%
$$

So probably a real improvement. But *read* the five that got worse. If a legal commitment is among them, the average doesn't help.

**How long does the A/B test have to run?** To recognise a rise from $p$ to $p+\delta$ with the usual certainty, you need per group about

$$
n\approx\frac{16\,p(1-p)}{\delta^2}
$$

For $p=0.20$ and $\delta=0.02$ that's $6{,}400$ people in each group. With 300 a day, it takes 43 days. Small teams are better off with a good test collection.

**What does a canary cost if it goes wrong?** 5% of 10,000 requests a day, a fault in 10% of them, noticed after 6 hours:

$$
0.05\cdot10{,}000\cdot0.1\cdot\frac6{24}=12.5
$$

bad answers in place of 250 with a release to everybody.

**The same input, different results.** Run every case 3 times. If one passes 2 of 3, its value is 0.67 and it counts as unsteady. Unsteady cases often point to an unclear instruction.
# wrong
> We'll try it out by hand, that's enough.

That way you find the problems you *think* of. Your users have others. And nobody tries out 200 cases by hand after every changed word.
