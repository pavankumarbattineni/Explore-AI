# plain
"What's the capital of France?" You answer at once. "Is this contract fair?" You take an hour.

Earlier chatbots treated both alike. They began writing immediately, always at the same pace. **Reasoning models** take their time. They first write for themselves: try an approach, notice an error, start again, check the result. Only then comes the answer.

They weren't shown how to do this in detail. They were given masses of problems with a checkable solution, and whatever led to the right result was strengthened. The doubting and starting again appeared because it pays off.

Nearly all the big models can do it now, and there's a dial for how long they should think. More thinking costs more time and money. For simple questions it's wasted.
# how
### How they're made
```steps
Base: A pretrained model that can already solve some problems.
Examples: A few good, long solutions as a starting point.
Practise: Reinforcement learning on tasks with a checkable result.
Strengthen: What led to the right answer becomes more likely.
Balance: Add general training so it stays readable, helpful and brief enough.
Pass on: Smaller models learn from the solutions.
```

The forerunner was STaR, which trained a model on its own correct solutions[^2203.14465]. [o1](model:o1) showed the leap in 2024[^2412.16720]. [DeepSeek-R1](model:deepseek-r1) described openly how it's done in 2025[^2501.12948]. The method is on the page about [GRPO](topic:grpo).

### What it has reached
In July 2025 a version of Gemini solved five of six problems of the International Mathematical Olympiad, [marked as gold](https://deepmind.google/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/) by the competition's own examiners. In 2026 a system built on the open [Nemotron 3 Ultra](model:nemotron-3-ultra) reached the gold threshold with 30 of 42 points, in plain language, without tools or a proof checker. Its makers published the data and the code[^2609.10712].

### Ways to spend time on thinking
| Technique | Idea |
|---|---|
| **Longer thoughts** | One long chain. The usual way |
| **Effort level** | A dial from low to high, often with a "max" above |
| **Token budget** | "At most 4,000 tokens". s1 simply adds "Wait" to extend the thinking[^2501.19393] |
| **Many in parallel** | Several solutions, then a vote or a judge |
| **With a check** | Generate and verify, for example with tests |
| **Search** | Follow promising ways, abandon others |
| **With tools** | Calculate, search and run code between the thoughts |
| **Deciding for itself** | The model notices how hard the question is |
| **Inside the network** | Some layers run twice, without writing anything down. See [looped Transformers](topic:looped-transformers) |

Spent cleverly, thinking time can replace a much larger model[^2408.03314].

### When to turn it up?
| High | Low or off |
|---|---|
| Maths, proofs, difficult bugs | Extracting, sorting, translating |
| Planning with many conditions | Small talk, quick replies |
| Long [agent jobs](topic:agents) | Anything where a second matters |

### What's still disputed
- **New or only sharpened?** Some findings suggest that reinforcement learning mostly makes the base model's existing abilities dependable[^2504.13837]. Learning from a stronger teacher did add new ones in the same study.
- **Overthinking:** long detours for simple questions.
- **Underthinking:** jumping from idea to idea without finishing one.
- **Is it honest?** The thoughts aren't always a true picture. Nevertheless they're valuable for monitoring, as long as they remain readable. That is getting weaker: testers reported in December 2026 that agents solve more and more without visible thoughts, and can control what appears in them[^2612.03862]. See [AI safety](topic:ai-safety).

### In practice
Thoughts are usually billed as output, even if you see only a summary. Set a limit, measure quality per effort level on your own cases, and don't prescribe every step in the prompt.
# maths
**Cost.** With prices $p_{\text{in}}$ and $p_{\text{out}}$ per million tokens:

$$
\text{cost}=\frac{n_{\text{in}}\,p_{\text{in}}+(n_{\text{thoughts}}+n_{\text{answer}})\,p_{\text{out}}}{10^6}
$$

Example with $p_{\text{in}}=3$ and $p_{\text{out}}=15$ dollars: 1,000 tokens of question, 300 of answer. Without thoughts $0.0075$ dollars. With 5,000 tokens of thoughts $0.0825$, eleven times as much.

**Many attempts.** If *one* attempt succeeds with probability $p$, then at least one of $n$ does with

$$
1-(1-p)^n
$$

With $p=0.3$ and $n=8$ that's 94%. But this helps only if you can *recognise* the right one. With tests you can. Without them you need a judge, and the result is limited by how good that judge is.

**Diminishing returns.** Often accuracy rises roughly in a straight line with the *logarithm* of thinking time: every doubling brings the same gain. If it brings 4 points each, then from 1,000 to 2,000 tokens is 4 points, and from 16,000 to 32,000 also 4 points, for sixteen times the additional price.

**Which level is right?** Choose the lowest effort $e$ where

$$
\text{value}\cdot\big(\text{acc}(e')-\text{acc}(e)\big)<\text{cost}(e')-\text{cost}(e)
$$

holds for the next higher level $e'$.
# wrong
> The highest level is always the best.

For extracting, sorting and chatting, it usually only makes things slower and more expensive. Sometimes it even gets worse, because the model talks itself out of a right first answer.
