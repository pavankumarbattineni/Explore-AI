# plain
A large hospital employs hundreds of specialists. You see two of them. The building is enormous, but your visit is short.

Ordinary networks work like a hospital where every doctor examines every patient. In a **mixture of experts**, a receptionist looks at each word and sends it to the two or eight specialists who suit it best. The others don't even notice.

So a model can own a trillion weights and use only thirty billion for each word. It knows as much as a giant and works almost as fast as a small one.

There is a catch. All the specialists have to be in the building, whether they are working or not. The model needs a huge memory. And the receptionist must be fair, otherwise everyone lands with the same two doctors while the rest learn nothing.

Most of the largest models whose design is public are built this way today.
# how
```lab
moe-router
```

The [feed-forward](topic:feed-forward) part of each layer is replaced by many smaller ones, the **experts**, and a **router** that scores them. Attention stays as it was.

| Model | Total | Active per token |
|---|---|---|
| [Mixtral](model:mixtral) 8x7B (2023) | 47 billion | 13 billion |
| [DeepSeek-V3](model:deepseek-v3) (2024) | 671 billion | 37 billion |
| [DeepSeek-V4-Pro](model:deepseek-v4-pro) (2026) | 1.6 trillion | 49 billion |
| [Kimi K3](model:kimi-k3) (2026) | 2.8 trillion | 104 billion |

### How the design evolved
- **1991.** Several networks and a gate that mixes them[^10.1162/neco.1991.3.1.79].
- **2017.** Thousands of experts, only a few active[^1701.06538].
- **[GShard](model:gshard)** and **[Switch](model:switch)** brought it into Transformers, Switch with a single expert per token[^2006.16668][^2101.03961].
- **Mixtral** used 2 of 8 and was the first widely used open one[^2401.04088].
- **Fine-grained experts plus shared ones:** many small experts, and one that always runs. This is DeepSeek's design, now common.
- **Experts in a narrower space** (LatentMoE, 2025): shorten the vector before it goes to the experts and lengthen it afterwards. Less has to travel between machines, so there can be more experts for the same cost. [Nemotron 3 Ultra](model:nemotron-3-ultra) picks 22 of 512[^2512.20856], Kimi K3 16 of 896[^2607.24653].

### Keeping the work balanced
| Technique | Idea |
|---|---|
| **Balancing loss** | A penalty when a few experts get everything |
| **Capacity limit** | Each expert takes so many tokens; the rest are skipped or moved on |
| **Noise in the router** | Tries out other experts |
| **Bias adjustment** | Nudge busy experts down and idle ones up, with no extra loss |
| **Quantile balancing** | Calculate from the scores of a whole batch the nudge that gives each expert its fair share. Used in Kimi K3 |
| **Expert choice** | Experts pick tokens, not the other way round |

### What to know when running one
- *Total* parameters decide the memory, *active* ones the speed.
- Experts are spread over GPUs, so tokens travel between machines. With small batches the experts are poorly used.
- On a single computer, rarely used experts can stay in ordinary memory. [KTransformers](tool:ktransformers) and [llama.cpp](tool:llama-cpp) do this.
- [Fine-tuning](topic:lora) is trickier: the router can lose its balance.
# maths
**The layer.** The router gives a share for each expert, and only the best $k$ run:

$$
g=\text{softmax}(W_rx),\qquad y=\sum_{i\in\text{top-}k(g)}g_i\,E_i(x)
$$

Often the chosen $g_i$ are rescaled so that they add to 1. Several newer models use a sigmoid in place of the softmax, so that the experts don't compete for a fixed total. Which experts are chosen isn't differentiable. The router learns through the factors $g_i$ of those that ran.

**Balancing loss (Switch).** With $N$ experts, $f_i$ the share of tokens expert $i$ received and $P_i$ its average probability in the batch:

$$
L_{\text{bal}}=\alpha\,N\sum_{i=1}^{N}f_iP_i
$$

If all are used equally, $f_i=P_i=\frac1N$ and the sum equals $\alpha$. If one gets everything, it is $\alpha N$.

**Why idle experts hurt.** Say 8 experts sit on 8 GPUs and one receives 40% of the tokens in place of 12.5%. The layer finishes when the last one finishes, so it takes $0.40/0.125=3.2$ times as long.

**Memory and work, DeepSeek-V3.** At 8 bits the weights take about 671 GB. Yet each token needs roughly the arithmetic of a dense model with 37 billion weights: $37/671=5.5\%$ of them. For Kimi K3 it is $104/2{,}800=3.7\%$.
# wrong
> The experts are specialists for medicine, law or poetry.

Hardly ever. Nobody assigns subjects. Experts tend to settle on patterns in the tokens, such as punctuation, verbs or pieces of code, and one subject passes through nearly all of them.
