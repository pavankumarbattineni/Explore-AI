# plain
Imagine a row of a hundred musicians, each playing along with the one before, always a touch louder. By the end it is deafening. If each plays a touch more quietly, the last one can't be heard at all.

Deep networks have this problem. Numbers pass through dozens of layers, and a small drift multiplies. **Normalisation** puts someone at the volume control. Before each layer, the numbers are brought back to a standard size.

It is a tiny calculation and hardly anyone talks about it. Yet without it, or something that does the same job, large language models hardly train at all. Even *where* you put it, before or after a layer, decided for years whether a deep model could be trained calmly or exploded after a few hundred steps.
# how
For each word separately, take its list of numbers, bring it to a standard size, and then apply a learned scale[^1607.06450].

### The variants
| Variant | What it does | Note |
|---|---|---|
| **LayerNorm** | Subtract the mean, divide by the spread, scale and shift | The original |
| **RMSNorm** | Divide by the root mean square only[^1910.07467] | Cheaper, works as well. The usual choice now |
| **[Batch norm](topic:regularization)** | Uses statistics over the batch | For images, unsuited to text of varying length |
| **QK-norm** | Normalises queries and keys | Keeps attention scores in check. Gemma 4, Olmo 3, [MiniMax M3](model:minimax-m3) |
| **Adaptive LayerNorm** | Scale and shift come from a condition, such as the time step | [Diffusion](topic:diffusion) Transformers |
| **DyT** | A learned squashing function in place of normalising[^2503.10622] | Research. By its authors' own account as good as normalising |

### Where to put it
| Placement | Order | Effect |
|---|---|---|
| **Post-norm** | Layer, add, *then* normalise | The 2017 design. Needs a careful warm-up |
| **Pre-norm** | Normalise, layer, add | The main path stays clean. Trains reliably[^2002.04745] |
| **Sandwich** | Before *and* after the layer | Gemma 2 to 4, [LFM3](model:lfm3-1.7b) |
| **Reordered post-norm** | Normalise the layer's output, then add | OLMo 2, [Olmo 3](model:olmo-3) |

With pre-norm one more normalisation is needed at the very end, before the words are scored.

### Why it helps
Attention scores stay in the range in which softmax still reacts. Learning rates can be higher. And layers become independent of how loud their predecessors happen to be.

### Practical detail
The small number $\epsilon$ in the division matters in [16-bit training](topic:low-precision-training). In FP16 everything below about $6\times10^{-8}$ becomes zero, and then the division can blow up. With bfloat16, the usual format today, very small values are no problem.
# maths
For one word with features $x_1,\dots,x_d$:

$$
\mu=\frac1d\sum_ix_i,\qquad \sigma^2=\frac1d\sum_i(x_i-\mu)^2,\qquad \text{LN}(x)=\gamma\odot\frac{x-\mu}{\sqrt{\sigma^2+\epsilon}}+\beta
$$

$$
\text{RMSNorm}(x)=\gamma\odot\frac x{\sqrt{\frac1d\sum_ix_i^2+\epsilon}}
$$

**It ignores volume.** For any $c>0$, $\text{RMSNorm}(cx)=\text{RMSNorm}(x)$ when $\epsilon$ is negligible. A layer before it can double all its outputs and nothing changes. This also affects [weight decay](topic:optimizers): shrinking such weights doesn't change the function, but it does raise their *effective* learning rate.

**Why placement matters.** Pre-norm gives $x_{l+1}=x_l+F(\text{LN}(x_l))$, with slope

$$
\frac{\partial x_{l+1}}{\partial x_l}=I+\frac{\partial F}{\partial x_l}
$$

Post-norm gives $x_{l+1}=\text{LN}(x_l+F(x_l))$, so every step also multiplies the gradient by the slope of the normalisation. Suppose that factor is $0.9$. After 48 of them, $0.9^{48}=0.006$ remains of the direct path, against 1 for pre-norm.

**The cost of the clean path.** With pre-norm nothing limits the running sum, and its size grows roughly like $\sqrt l$ with depth. Later layers then change less and less of it in proportion.
# wrong
> Layer norm is the same as batch norm.

Batch norm compares an example with the others in its batch, so the result depends on who else is there. Layer norm uses only the word's own numbers. It behaves the same in training and in use, with any batch size.
