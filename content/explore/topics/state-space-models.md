# plain
There are two ways to follow a long diary. You can reread all of it each evening before you write the next line. Or you can keep a one-page summary and update it each night.

Transformers do the first. They look back at everything, which is exact and gets slower with every page. The models on this page do the second. They carry a summary of fixed size, so the thousandth page costs no more than the first.

The old [recurrent networks](topic:rnn) did that too, but they forgot quickly and trained slowly. The new ones repaired both. The trick is to keep the updating rule so simple that a long text can be worked through in parallel during training, and to let the model itself decide what is worth noting.

A summary loses details, of course. So the best recent models do both: mostly summary, and now and then a real look back.
# how
All of these update a fixed-size **state** and read the answer from it. They differ in how they forget and how they write.

| Family | Idea |
|---|---|
| **S4** | A carefully chosen linear rule with a very long memory[^2111.00396] |
| **[Mamba](model:mamba)** | The rule depends on the input, so it can keep or ignore a word[^2312.00752] |
| **Mamba-2** | Shows the link to attention and runs faster on GPUs[^2405.21060] |
| **[RWKV](model:rwkv-4)** | A recurrent network with fading, trained like a Transformer[^2305.13048] |
| **RetNet** | Attention with a fixed fade over distance[^2307.08621] |
| **Linear attention** | Attention without softmax, so it can be summed up in one matrix |
| **Mamba-3** (2026) | A more exact rule with a richer state, built for fast writing[^2603.15569] |
| **Gated DeltaNet** | Overwrites an old entry in place of adding on top[^2412.06464]. Used in [Qwen4](model:qwen4-35b) |
| **Kimi Delta Attention** | The same with finer control, in very large models[^2510.26692] |

### Attention or summary?
| | Full attention | Linear state |
|---|---|---|
| Work for a text twice as long | Four times | Twice |
| Memory while writing | Grows with every word | Constant |
| Exact copying, looking up a phone number | Strong | Weak |
| Endless streams, sound, sensors | Expensive | Natural |

### Hybrids are winning
Mix the two, for example three or more linear layers for each full attention layer. [Jamba](model:jamba) did it early[^2403.19887]. Three large examples from 2026:

| Model | Summary layers | Layers that look back |
|---|---|---|
| [Nemotron 3 Ultra](model:nemotron-3-ultra) | 48 Mamba-2 | 12 full attention |
| [Kimi K3](model:kimi-k3) | 69 Kimi Delta Attention | 24 full attention, compressed notes |
| [Qwen4-35B](model:qwen4-35b) | 30 Gated DeltaNet | 10 [sparse attention](topic:long-context) |

Most of the saving remains, and the few other layers provide exact recall. There is a second route to the same goal. [DeepSeek-V4.1-Flash](model:deepseek-v4.1-flash) has no such summary at all and relies on sparse attention alone.

### Open questions
- The state can grow out of control when training on long texts. A study of 2026 traced this to the way old entries are erased, and shows a rule that limits the growth[^2611.34051].
- [Prefix caching](topic:cache-engineering) is harder: a state can't be cut off in the middle, so systems store snapshots.
- Tools and hardware have been tuned for attention for years.

Speech is a natural home, because sound never stops coming. [Cartesia](tool:cartesia) builds its voices on such models.
# maths
**The state-space model.** A linear rule with state $h$, input $x$ and output $y$:

$$
h_t=A\,h_{t-1}+B\,x_t,\qquad y_t=C\,h_t
$$

Unrolled it is a weighted sum over the past, $y_t=\sum_{k\le t}CA^{t-k}B\,x_k$. Nothing non-linear stands between the steps, so it can be computed in parallel for all $t$, as a convolution or a prefix sum. In Mamba $A$, $B$ and $C$ depend on $x_t$. The prefix sum still works.

**From attention to linear attention.** Leave out softmax and scale with a function $\phi$:

$$
y_t=\sum_{k\le t}\big(\phi(q_t)^\top\phi(k_k)\big)\,v_k=\Big(\underbrace{\sum_{k\le t}v_k\,\phi(k_k)^\top}_{S_t}\Big)\,\phi(q_t)
$$

Only the order of the brackets changed. $S_t$ is a matrix of fixed size, updated by $S_t=S_{t-1}+v_t\,\phi(k_t)^\top$. No list of old words is needed.

**Why plain addition isn't enough.** Store key $k$ with value $v_1$ and later with $v_2$: the sum returns $v_1+v_2$. **DeltaNet** first removes what is there:

$$
S_t=S_{t-1}\big(I-\beta_t\,k_tk_t^\top\big)+\beta_t\,v_tk_t^\top
$$

With $\beta=1$ and a key of length 1, asking for $k$ returns exactly $v_2$.

**How much fits in?** A state of size $d\times d$ can keep at most $d$ independent keys apart. With $d=64$, the 65th must collide with the others. That is the mathematical reason for the weak exact recall.
# wrong
> These models will replace Transformers.

So far they are moving in with them. Pure versions lag behind at exact recall. Mixed with a few attention layers they keep the quality at much lower cost, and that mixture is what large new models use.
