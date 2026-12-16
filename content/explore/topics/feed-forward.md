# plain
After a meeting, everyone goes back to their own desk and thinks. Nobody talks. Each person works with what they have just heard.

A Transformer alternates between exactly these two things. In [attention](topic:attention) the words exchange information. In the **feed-forward** part each word is processed alone, with no look at its neighbours.

It sounds like the dull half. But this is where most of the model's weights sit, usually about two thirds. Much of what the model knows seems to be stored here, such as which city belongs to which country.

Picture a huge card index. Every card says: *if the word looks like this, add that*. For each word thousands of cards are consulted, a few fit, and their notes are added to what the word means.
# how
```steps
Widen: Turn each vector into a longer one, often four times as long.
Bend: Apply a non-linear function, so that only some units fire.
Narrow: Turn the result back to the original length.
Add: Add it to the word's running description.
```

### The activations
| Function | What it does | Where |
|---|---|---|
| **ReLU** | Negative becomes zero | First Transformer |
| **GELU** | A smooth ReLU | BERT, GPT-2, GPT-3 |
| **SiLU / Swish** | Similar, $x\cdot\sigma(x)$ | Inside SwiGLU |
| **SwiGLU** | One branch computes, another decides how much passes[^2002.05202] | Most recent models |
| **GeGLU** | The same with GELU | Gemma |
| **Squared ReLU** | ReLU, then squared. Many units are exactly zero | [Nemotron 3](model:nemotron-3-ultra) |
| **SwiGLU with a ceiling** | Very large values are cut off or flattened, so training stays calm | gpt-oss, [DeepSeek-V4](model:deepseek-v4-pro), [Kimi K3](model:kimi-k3) |

SwiGLU has three matrices in place of two. To keep the size equal, the width shrinks from $4d$ to about $\frac83d$.

### The index-card view
The first matrix holds *keys*: patterns to look for. The second holds *values*: what to add if the pattern is found[^2012.14913]. Early layers react to surface patterns such as a certain ending, later ones to meaning. This view is the basis of [editing single facts](topic:model-editing-steering).

### Making it cheaper
All of it runs for every word, although only a little is needed.
- **[Mixture of experts](topic:mixture-of-experts)** splits it into many parts and runs a few.
- **[Pruning](topic:pruning-sparsity)** removes units that hardly ever fire.
- **[Lookup memory](topic:conditional-memory)** takes over plain facts.

### Why not attention alone?
Attention only *mixes*: its output is a weighted average of things that are already there. Without the bending step, a deep stack could hardly compute anything new, and the representations of all words would drift towards each other. That can be proved for networks of pure attention, without feed-forward layers and residual connections[^2103.03404].
# maths
**The classic form and SwiGLU:**

$$
\text{FFN}(x)=W_2\,\phi(W_1x),\qquad \text{SwiGLU}(x)=W_2\big(\text{Swish}(W_1x)\odot W_3x\big)
$$

**Where the weights are.** With four-fold widening:

| Part of a block | Weights |
|---|---|
| Attention: $W^Q,W^K,W^V,W^O$ | $4d^2$ |
| Feed-forward: $W_1,W_2$ | $8d^2$ |

Two thirds of $12d^2$ sit in the feed-forward part. For $d=4096$ that is 134 million per layer.

In today's models the share is larger, because [shared keys and values](topic:multi-head-attention) make attention smaller. Llama 3 8B has $d=4096$, a feed-forward width of 14,336 and a quarter of the key and value weights:

$$
\frac{3\cdot4096\cdot14{,}336}{3\cdot4096\cdot14{,}336+2.5\cdot4096^2}=81\%
$$

**The width of SwiGLU.** Three matrices of width $w$ hold $3dw$ weights. Setting $3dw=8d^2$ gives $w=\frac83d$. For $d=4096$ that is 10,923; Llama 2 7B rounds to 11,008, a multiple of 256.

**As a memory.** Write $k_i$ for row $i$ of $W_1$ and $v_i$ for column $i$ of $W_2$:

$$
\text{FFN}(x)=\sum_i\phi(k_i^\top x)\,v_i
$$

Each unit compares the input with its key, and the better the match, the more of its value is added. It looks just like attention over a fixed, learned list, without a softmax.
# wrong
> Each fact is stored in one neuron.

Usually a fact is spread over many units, and one unit takes part in many unrelated facts. Changing a fact therefore tends to disturb others. See [interpretability](topic:interpretability).
