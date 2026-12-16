# plain
You have written a letter. You can hand it to three different editors, or read it through yourself three times. The second needs only one person.

An ordinary Transformer has the three editors, or rather thirty or eighty of them: layers, each with its own weights, each used once. A **looped** model sends the text through the *same* layers again and again.

That has two attractions. The model is smaller, because the weights are shared. And it can think for longer when a question is hard, simply by going round more often. The thinking happens in its inner numbers, not in words.

Does it really help? That is being argued about right now. Some papers report clear gains. Others say the loop itself adds nothing and that only the additional calculation counts. This page describes a field in motion.
# how
### The family
| Model | Idea |
|---|---|
| **Universal Transformer** (2018) | One block repeated, with a learned rule for when to stop[^1807.03819] |
| **[ALBERT](model:albert)** (2019) | Shared layers to save storage |
| **Deep equilibrium models** (2019) | Loop until nothing changes any more |
| **Recurrent depth** (2025) | 3.5 billion parameters that "think" in the hidden state[^2502.05171] |
| **[Tiny recursive model](model:trm)** (2025) | A very small network that corrects its own answer, strong on puzzles[^2510.04871] |
| **Ouro** (2025) | Openly available models with 1.4 and 2.6 billion parameters, pretrained as a loop[^2510.25741] |
| **[GLM-5.4](model:glm-5.4)** (November 2026) | Z.ai's first large model of this kind: 28 of its layers run twice |
| **Mixture of loops** (2026) | Attention can look back at what earlier rounds and layers have stored[^2611.34923] |

### A typical design
```steps
Enter: A few ordinary layers turn the text into an inner form.
Loop: The core block runs again and again, always with the original input in view.
Decide: Stop after a fixed number, or when the answer is stable.
Leave: A few ordinary layers turn the result into words.
```

### Techniques
- **Feed the input in again** each time, or the loop forgets the question.
- **Vary the number of loops in training**, so that the model copes with any number.
- **Trace the error back only through the last few loops** to save memory.
- **Adaptive halting:** a learned signal, or stop when the prediction hardly changes.

- **Keep the loop stable:** limit how strongly the input is fed in, or the numbers grow out of control during training[^2604.12946].

### What a loop costs
It saves weights, not work. With two rounds, the looped part calculates twice as much per word. And each round normally needs its own [cache](topic:kv-cache), so memory for long conversations grows with the rounds too. Researchers let several rounds share one cache[^2611.19446]. GLM-5.4 does something similar: its second round keeps only a short window of its own.

### From research to a product
Z.ai [says](https://docs.z.ai/guides/llm/glm-5.4) that GLM-5.4 took an existing base model and runs a block of 28 layers twice, so that it reasons more deeply without more parameters. Its makers write openly that loops trained from scratch still lag behind ordinary models at the same amount of computing. That's why they converted a finished one. They claim the level of models with 2 to 3 trillion parameters. That's their own statement, and the weights aren't public, so nobody outside can check how much is due to the loop.

### The dispute in late 2026
One study compares fairly, with the same amount of computing, and finds that repeating the parameters adds almost nothing by itself. Most of the gain came from the shape of the network, the rest from a setting that acts like a smaller learning rate[^2611.34821]. Others do report advantages at the same amount of computing, for example when a loop over the layers is joined with one from word to word[^2612.03907]. A very small model that reasons in loops solved puzzles at a remarkably low cost[^2608.09888]. The results aren't directly comparable: the tasks, sizes and budgets differ.

**A fair test asks:** is it better than a model with separate layers, trained with the same number of *operations*? The same number of parameters isn't a fair comparison, because the loop then calculates more.

### What is at stake for safety
A model that thinks in words can be read, at least partly. One that thinks in hidden numbers can't. See [reasoning models](topic:reasoning-models) and [AI safety](topic:ai-safety).
# maths
**The loop.** With input $e$ and core block $f_\theta$:

$$
h_{k}=f_\theta(h_{k-1},\,e),\qquad k=1,\dots,K
$$

The number of parameters doesn't depend on $K$. The work grows in proportion to $K$.

**Does it settle?** If $f$ brings any two states closer together, $\lVert f(a)-f(b)\rVert\le\rho\lVert a-b\rVert$ with $\rho<1$, there is exactly one fixed point $h^*$, and

$$
\lVert h_K-h^*\rVert\le\rho^K\,\lVert h_0-h^*\rVert
$$

With $\rho=0.7$, 13 loops reduce the distance to $0.7^{13}=1\%$. After that, more loops change hardly anything. This explains why gains level off, and also the conflict: a loop that converges safely has a limited effect, and one that doesn't can become unstable.

**Training through a fixed point.** There $h^*=f_\theta(h^*,e)$, and the gradient needs no stored intermediate steps:

$$
\frac{\partial h^*}{\partial\theta}=\Big(I-\frac{\partial f}{\partial h}\Big)^{-1}\frac{\partial f}{\partial\theta}
$$

In practice the inverse is approximated, often by the first term $I$ alone.

**An example count.** Four entry layers, four exit layers and a core of 4 layers run 8 times: 12 layers to store, $4+4+32=40$ to calculate.
# wrong
> More loops always give a better answer.

The gain flattens out, and some tasks gain nothing. Beyond the number practised in training, results can even get worse.
