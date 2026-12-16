# plain
Ask ten people when a child is grown up. At eighteen? When it earns its own money? When it takes responsibility? They'll argue, and not because they don't know the child but because they mean different things by "grown up".

So it is with **AGI**, artificial general intelligence. One person means: can do every office job. Another: learns new things as quickly as a human. A third: has consciousness. If one says "in three years" and another "never", they may be talking about different things.

Today's systems make it harder. They solve Olympiad problems and stumble over things that a child can do. Is that already general? Or is it something new, for which we have no word?

This page doesn't decide it. It shows you what the arguments are about.
# how
### What people mean
| Definition | Yardstick | Weakness |
|---|---|---|
| **Economic** | Does most valuable work at least as well as people | Physical work? Who measures? |
| **Learning** | Acquires *new* skills with little practice[^1911.01547] | Hard to test. All three ARC puzzle tests made for it have been solved by now |
| **Like an adult** | Matches an educated person across all mental fields[^2510.18212] | Which person? |
| **Steps** | Scale from "emerging" to "superhuman", separately for breadth and performance[^2311.02462] | Where's the line? |
| **Conversation** (Turing) | Can't be told apart from a person | Measures imitation. Already passed in chats of five minutes[^2503.23674] |

The scale is useful because it replaces the question "yes or no?" by "how far, at what?". And it separates *ability* from *autonomy*: what a system can do, and what we let it do.

### The arguments
| It's coming soon | It'll take longer, or another way |
|---|---|
| Abilities have grown steadily with computing for years, see [scaling laws](topic:scaling-laws) | Scaling gets more and more expensive, data are running short |
| [Reasoning](topic:reasoning-models) and [agents](topic:agents) opened up new growth | Where nobody gives clear feedback, their judgement is still [worse than an expert's](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) |
| AI already helps with AI research, see [self-improvement](topic:self-improving-agents) | Ideas aren't the bottleneck, but experiments and chips |
| Tests that were "impossible" fall after months | Tests can be trained for, see [evaluation](topic:llm-evaluation) |
| One method works for text, pictures, protein and robots | Learning *continuously* after training is still weak. Understanding the physical world too |

A fresh example is ARC-AGI-3, a set of small games whose rules you have to discover yourself. It was built to show what AI lacks. In March 2026 people solved all of them and the best models less than 1%[^2603.24621]. By September one model was at [almost 100%](https://arcprize.org/blog/astra) and needed fewer moves than the typical person. The makers of the test don't call that AGI: they're working on the next version, about abilities in which people are still clearly ahead.

In 2023 researchers at Microsoft saw "sparks" of general intelligence in GPT-4[^2303.12712]. Critics objected that the examples were hand-picked and the training data unknown. This dispute has been repeated with every generation since.

### How to read forecasts
```steps
Definition: What exactly is supposed to happen?
Evidence: What is that based on, data or feeling?
Interest: Does the person sell AI, collect money, or sell books about its downfall?
Track record: What did the person predict five years ago?
Test: What would change their mind?
```

A large survey asks AI researchers when machines could do every task better and more cheaply than people. This is the year by which they see an even chance:

| Survey of | Year |
|---|---|
| 2022 | 2060 |
| 2023 | 2047 |
| 2024, [published in September 2026](https://aiimpacts.org/) | 2042 |

So the date moves closer faster than time passes. But the same people were also asked when every *occupation* could be fully automated. The answer in the latest survey was 2098. The wording alone shifts the result by more than 50 years, and single answers range from a few years to more than a century.

### What isn't the same
**Intelligent** doesn't mean **conscious**: nobody has a recognised test for consciousness. **General** doesn't mean **all-powerful**. And **AGI** isn't the moment at which everything changes: much of it will happen gradually, and the effects on [work](topic:ai-and-work) and [safety](topic:ai-safety) don't wait for a definition.
# maths
**Intelligence as efficiency in learning.** The idea behind the ARC tests, greatly simplified:

$$
\text{intelligence}\sim\frac{\text{skill reached on new tasks}}{\text{prior knowledge}+\text{experience}}
$$

Whoever has practised a million games plays well. Whoever plays well after ten shows more intelligence in this sense.

**Why curves deceive.** Two growth curves can look the same for a long time:

$$
\text{exponential: }e^{t},\qquad\text{saturated: }\frac{K}{1+Ke^{-t}}
$$

With $K=1{,}000$: at $t=2$ it's $7.39$ against $7.33$, at $t=4$ $54.6$ against $51.8$, at $t=7$ $1{,}097$ against $523$. By the time you see the bend, you're already in it. So "it's always gone up so far" is an argument, not a proof.

**Reliability over time.** If a system can do tasks of length $h$ with 50% and this length doubles every 7 months, it grows in 3 years by

$$
2^{36/7}=35
$$

From one hour it becomes 35, nearly a working week. If it doubles every 3.6 months, as the research group METR [measured](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) by November 2026, it grows by $2^{36/3.6}=1{,}024$. So a small change in the assumption decides everything. The measurement itself is shaky: for the best public models it was about 40 hours, with a range from 13 to over 2,000.

If you demand 99% rather than 50%, the length is much shorter. Both figures describe the *same* system, and people quote whichever suits them.

**Combining opinions.** If forecasts are 5, 10, 20, 50 and 200 years, the mean is 57 and the median 20. Always ask which one has been reported.
# wrong
> Either AGI is nearly here, or it's impossible.

Most researchers are somewhere in between and openly say how unsure they are. Certainty in either direction is usually a sign that somebody wants to sell something.
