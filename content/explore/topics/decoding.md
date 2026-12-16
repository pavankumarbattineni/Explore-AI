# plain
A language model does not produce a word. It produces a menu with odds: "table" 48%, "shelf" 24%, "counter" 13%, and so on through the whole vocabulary. Something has to choose, and that step is called **decoding**.

Always take the favourite and the text is safe but dull, and in long passages it can start to repeat itself. Roll fair dice by the odds and the text is varied, but now and then a one-in-a-thousand word slips in and spoils the sentence.

Most systems do something between. They remove the unlikely end of the menu, then roll the dice among what is left. **Temperature** decides how strongly the favourite is favoured: low makes it almost certain, high gives outsiders a chance.

That is why the same question can give two different answers.
# how
```lab
decoding
```

| Method | What it does | Typical use |
|---|---|---|
| **Greedy** | Always the top token | Extraction, short factual answers |
| **Beam search** | Keeps the few best drafts and extends them all | Translation, speech recognition |
| **Temperature** | Sharpens or flattens all the odds | Nearly everywhere |
| **Top-k** | Keeps the $k$ best | Simple cut, the same size in every situation |
| **Top-p** (nucleus) | Keeps the smallest set that reaches probability $p$ | Common default |
| **Min-p** | Drops tokens far below the best one | Higher temperatures, local models |
| **Typical, eta** | Cut by how surprising a token is, measured against the whole distribution | Long free text |
| **Mirostat** | Adjusts the cut while writing so that the surprise stays constant | Local models |
| **Contrastive** | Compares a strong with a weak model, or late with early layers | Fewer empty phrases, more facts |

### Against repetition
A **repetition penalty** lowers every token already used. A **frequency penalty** grows with each use, a **presence penalty** applies once. **DRY** punishes only repeated *sequences*, so that ordinary words stay free. Set too high, they all harm code and names, which have to repeat.

### Beyond the single token
| Technique | Idea |
|---|---|
| **Constrained decoding** | Forbid every token that breaks a [schema or grammar](topic:structured-outputs) |
| **Logit bias** | Raise or ban particular tokens by hand |
| **Best of n** | Write several answers, let a judge or a test choose |
| **[Self-consistency](topic:chain-of-thought)** | Take the most frequent result |
| **[Speculative decoding](topic:speculative-decoding)** | Same text, faster |
| **Stop sequences** | End at an agreed sign or length |

### Why top-p came after top-k
Sometimes one token is certain ("New York **City**") and sometimes fifty are reasonable. A fixed $k$ is too generous in the first case and too strict in the second. Top-p adapts: a confident prediction keeps few tokens, an open one keeps many[^1904.09751]. Min-p adapts too, by comparing each token with the best one[^2407.01082]. Its authors reported better and more varied texts. A re-examination of their data found no advantage over the older methods when all are tuned with equal care[^2506.13681].

### In practice
- Change temperature *or* top-p, not both at once, or you will not know which one helped.
- For output that a program reads, constrain the format instead of lowering the temperature.
- Start with the settings the maker recommends. They differ by model and mode: for [Qwen4](model:qwen4-35b), [its page](https://huggingface.co/Qwen/Qwen4-35B-A3B) gives temperature 1.0 and top-p 0.95 with thinking, 0.7 and 0.80 without.
- Many reasoning models ignore or fix these settings. Check the documentation of [OpenAI](tool:openai-platform), [Anthropic](tool:claude-platform) or whichever service you use.
- Temperature 0 does not promise identical answers. The main reason is the other users: the server calculates your request together with a changing number of others, and that alters the last digits. [Thinking Machines](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/) showed this in 2025 and how to prevent it.
# maths
Given logits $z$ and temperature $T>0$:

$$
p_i=\frac{e^{z_i/T}}{\sum_j e^{z_j/T}}
$$

**What $T$ does.** The ratio of two probabilities is $p_i/p_j=e^{(z_i-z_j)/T}$, so halving $T$ squares every ratio. As $T\to0$ all probability goes to the largest logit. As $T\to\infty$ all tokens become equally likely.

For $z=(2,1,0)$:

| $T$ | $p$ |
|---|---|
| 0.5 | (0.87, 0.12, 0.02) |
| 1 | (0.67, 0.24, 0.09) |
| 2 | (0.51, 0.31, 0.19) |

**Top-p.** Sort so that $p_{(1)}\ge p_{(2)}\ge\dots$ and keep the first $m$ tokens, where

$$
m=\min\Big\{k:\sum_{i=1}^{k}p_{(i)}\ge p\Big\}
$$

then divide by their sum. **Min-p** keeps token $i$ if $p_i\ge m_p\cdot p_{(1)}$.

**Order matters.** If temperature is applied before the cut, it changes which tokens survive. Libraries differ, so the same settings can behave differently in two of them.
# wrong
> Temperature is creativity.

It is randomness. Raising it gives unlikely tokens more chances, which helps only if the model's odds already contained good unusual ideas.
