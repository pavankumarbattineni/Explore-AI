# plain
Read this: "The cup fell because it slipped." What slipped? You knew without effort that "it" means the cup. A model has to work that out, and **attention** is how.

Each word looks at the others and asks which of them help to understand it. It gives each one a share of its attention, and the shares add up to 100%. Then it takes in a blend of what those words have to say, in proportion to the shares.

Imagine a room full of people, each holding up a card that says what they know about. You have a question. You glance at all the cards, spend most of your time with the two people whose cards fit, and leave with an answer mixed from theirs.

Before attention, models read one word after another and tried to keep everything in a memory of fixed size. Long sentences overflowed it. With attention, every word can reach every earlier word directly, however far back it is.

Nearly every model you have heard of runs on this idea: [ChatGPT](tool:chatgpt), [Claude](tool:claude-app), [Gemini](tool:gemini-app), [DeepSeek](tool:deepseek-chat).
# how
Each token makes three vectors from its current state, using three learned matrices:

| Vector | Question it answers |
|---|---|
| **Query** (Q) | What am I looking for? |
| **Key** (K) | What do I contain, so that others can find me? |
| **Value** (V) | What will I pass on if someone attends to me? |

Then, for every token:

1. Compare its query with the key of each visible token. A large dot product means a good match.
2. Divide by $\sqrt{d_k}$ to keep the numbers in a useful range.
3. Hide tokens that come later. A model that writes left to right may not peek. This is the **causal mask**.
4. Apply softmax, so that the scores become shares that add up to 1.
5. Add up the values, weighted by those shares.

```lab
attention
```

### Several heads
One set of Q, K and V can follow one kind of relation. Real models run many **heads** side by side, each with its own matrices, and join the results. Heads are not told what to look for. Some turn out to follow grammar, some copy earlier patterns, and many have no tidy description.

### The kinds of attention
| Kind | Who looks at whom? | Where |
|---|---|---|
| **Self-attention** | A text at itself | Everywhere |
| **Causal** | Only backwards | [Chat models](topic:gpt-lineage) |
| **Bidirectional** | In both directions | [Encoders](topic:encoder-models) |
| **Cross-attention** | One sequence at another, such as a picture at its description | [Translation](topic:encoder-decoder-models), [image generation](topic:image-generation) |
| **[Multi-head, grouped, latent](topic:multi-head-attention)** (MHA, MQA, GQA, MLA) | The same, with shared or compressed keys and values | Nearly all large models |
| **Sliding window** | Only at neighbours | Long texts |
| **Sparse** | At selected tokens | [DeepSeek-V3.2](model:deepseek-v3.2), [MiniMax M3](model:minimax-m3), [Qwen4](model:qwen4-35b), see [long context](topic:long-context) |
| **Compressed** | At short summaries, each standing for several neighbouring tokens | [DeepSeek-V4](model:deepseek-v4-pro) |
| **Linear** | Through a fixed-size summary | [State-space models and hybrids](topic:state-space-models) |
| **Gated** | As before, but a gate can turn the result down[^2505.06708] | Qwen4, [Kimi K3](model:kimi-k3) |

[FlashAttention](topic:efficient-attention-kernels) isn't a kind of its own: it calculates the same result with less traffic between memory and chip.

### Strengths and limits
Attention connects distant words in one step, and all positions can be computed at once, which suits graphics cards. The price is that $n$ tokens need $n^2$ comparisons, so twice the text means four times the work. Much of the research on long context goes into avoiding part of that bill.

### In code
```python
import torch, math

def attention(x, W_q, W_k, W_v):            # x: (tokens, width)
    Q, K, V = x @ W_q, x @ W_k, x @ W_v     # each (tokens, d_k)
    scores = Q @ K.T / math.sqrt(K.shape[-1])
    n = len(x)
    later = torch.triu(torch.ones(n, n, dtype=torch.bool), 1)
    scores = scores.masked_fill(later, float("-inf"))
    return scores.softmax(-1) @ V           # (tokens, d_k)
```
# maths
For $n$ tokens with states $X\in\mathbb{R}^{n\times d}$, let $Q=XW_Q$, $K=XW_K$, $V=XW_V$. Then[^1706.03762]

$$
\text{Attention}(Q,K,V)=\text{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}+M\right)V
$$

with $M_{ij}=0$ for $j\le i$ and $-\infty$ otherwise. The shapes are $QK^\top\in\mathbb{R}^{n\times n}$ and the output in $\mathbb{R}^{n\times d_k}$.

**Why divide by $\sqrt{d_k}$?** Suppose the entries of $q$ and $k$ are independent with mean 0 and variance 1. Each product $q_ik_i$ has mean 0 and variance 1, and a sum of $d_k$ independent terms has the sum of their variances:

$$
\text{Var}(q\cdot k)=\sum_{i=1}^{d_k}\text{Var}(q_ik_i)=d_k
$$

With $d_k=64$, typical scores are therefore around $\pm8$. Softmax of such numbers is almost all on one token, and its gradient there is close to 0, so learning stalls. Dividing by $\sqrt{d_k}$ brings the variance back to 1.

**The gradient, to see the stalling.** For shares $a=\text{softmax}(s)$,

$$
\frac{\partial a_i}{\partial s_j}=a_i(\delta_{ij}-a_j)
$$

If one share is near 1 and the rest are near 0, every entry is near 0.

**Cost.** Scores take $O(n^2d_k)$ operations per head, and $O(n^2)$ memory if they are stored.
# wrong
> The attention weights show why the model gave its answer.

They show where information moved in one head of one layer. A large model has many heads and dozens of layers, and what was moved matters as much as from where.
