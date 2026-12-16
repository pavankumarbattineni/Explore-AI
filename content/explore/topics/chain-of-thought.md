# plain
Work out 23 times 47 in your head. Hard. Now take a pencil: 20 times 47 is 940, 3 times 47 is 141, together 1,081. Easy.

You didn't become cleverer. The paper remembered the intermediate results for you.

A language model has the same problem. It writes word by word, and for each word it has only a fixed amount of calculation. If it has to give the result at once, everything must fit into one word. If it may write down the steps, each step becomes simple, and it can build on what it already wrote.

In 2022 researchers noticed that the sentence "Let's think step by step" was enough to solve far more maths problems. It sounded like a joke and became one of the most important discoveries of recent years.
# how
### The techniques
| Technique | Idea | Cost |
|---|---|---|
| **Few-shot chain of thought** | Show examples with their working[^2201.11903] | Low |
| **Zero-shot chain of thought** | "Think step by step"[^2205.11916] | Low |
| **Self-consistency** | Solve several times, take the most common result[^2203.11171] | Times the number of attempts |
| **Least to most** | Break into sub-questions and solve from easy to hard | Medium |
| **Plan and solve** | First a plan, then carry it out | Low |
| **Tree of thoughts** | Branch, evaluate, go back[^2305.10601] | High |
| **Graph of thoughts** | Also combine partial results again | High |
| **Program of thoughts** | Write program code and let a computer calculate | Low, very exact |
| **ReAct** | Think, act with a tool, observe, think on | See [agent loop](topic:agent-loop) |
| **Reflexion** | Write down what was learned after a failure and try again | Medium |
| **Chain of verification** | Draft, formulate check questions, answer them separately, correct | Medium |
| **Chain of draft** | Only keywords in place of sentences[^2502.18600] | Saves tokens |

### When does it help?
| Much | Little or not at all |
|---|---|
| Arithmetic, logic, several conditions | Looking up one fact |
| Program code, planning | Sorting into simple categories |
| Decisions by rules | Style and tone |

An evaluation of over 100 papers confirms it: the large gains come from maths and logic, and elsewhere they're much smaller[^2409.12183].

### Do you still have to ask for it?
Today's [reasoning models](topic:reasoning-models) do it without being asked. There the advice turns round: state the goal, not the steps. In a test from 2025 "think step by step" brought them hardly anything, only longer waiting. Many ordinary models now write down steps by themselves too, so there the gain has become small[^2506.07142]. With smaller, fast models the techniques remain valuable.

### Practical tips
- The result at the *end*. If the model names it first, the rest is only justification.
- In [JSON](topic:structured-outputs): a field for the reasoning *before* the field for the answer.
- Leave calculating to a calculator tool.

### Can you trust the steps?
Only partly. Studies influenced models with hidden hints, such as "(A) is always right". They followed the hint, and their explanation didn't mention it[^2305.04388][^2307.13702]. It hasn't gone away with reasoning models: in a study from 2025 they usually admitted to using the hint in fewer than one case in five[^2505.05410].

The steps help the model to calculate. They aren't a complete record of why it decided as it did. Still, they're a useful warning sign for people who supervise AI. Testers reported in December 2026 that this sign is getting weaker, because agents solve more and more without visible steps[^2612.03862].
# maths
**Why writing down helps.** Without steps the answer must be found in one go, $P(y|x)$. With steps $z$, a product of simple ones takes its place:

$$
P(y|x)=\sum_zP(y|x,z)\,P(z|x),\qquad P(z|x)=\prod_tP(z_t|x,z_{<t})
$$

And each written token brings another full pass through all layers, so the amount of computation grows with the length of the working.

**Self-consistency** approaches the sum over $z$ by sampling: draw $n$ solutions and count the results.

**How much does voting bring?** If a solution is right with $p=0.6$, at least 3 of 5 are right with

$$
\sum_{k=3}^{5}\binom5k0.6^k\,0.4^{5-k}=0.346+0.259+0.078=0.68
$$

In practice it's often better still. Right solutions agree, while wrong ones scatter over many different results. Then two matching votes out of five can be enough. But if $p=0.4$ and all errors point the same way, voting makes it *worse*: $0.32$.

**The risk of long chains.** If each step is right with $99\%$, then 50 steps without any check are right with $0.99^{50}=61\%$. Finding and repairing mistakes along the way therefore matters more than the perfect single step.
# wrong
> The steps show how the model came to its answer.

They're a useful tool, but not a faithful protocol. Models leave out influences, and sometimes justify afterwards what had already been settled.
