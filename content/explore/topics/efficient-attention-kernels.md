# plain
A cook with a brilliant knife is still slow if the ingredients are in the cellar. Up and down the stairs for every onion. A clever cook fetches a full tray once and then chops everything on the counter.

In a graphics chip the arithmetic unit is the knife. The large memory is the cellar. Close to the arithmetic unit there is a tiny, extremely fast memory, the counter.

[Attention](topic:attention) was programmed clumsily for years. An enormous intermediate table was written to the cellar and fetched again. In 2022 **FlashAttention** rearranged the work into small trays. The result is exactly the same, with no approximation, only several times faster.

It's one of those inventions nobody sees and everyone uses. Without it, models that read entire books would have been unaffordable.
# how
### The memory ladder in a GPU
| Level | Size, roughly | Speed |
|---|---|---|
| Registers and shared memory in the chip | Megabytes | Extremely fast |
| L2 cache | Tens of megabytes | Very fast |
| HBM, the graphics memory | Tens to hundreds of gigabytes | 10 to 100 times slower |
| Main memory | Hundreds of gigabytes | Slower again |

### How FlashAttention works
```steps
Divide: Cut queries and keys into tiles that fit into the fast memory.
Calculate: Work out the scores of one tile.
Update: Carry running totals for the softmax along.
Discard: Throw the scores of this tile away. They never reach the large memory.
Next: Fetch the next tile and continue the totals.
```

For training the intermediate results are calculated again on the way back, and even that is faster than storing them[^2205.14135].

### The relatives
| Technique | For |
|---|---|
| **FlashAttention 2 to 4** | Better division of labour, and adaptation to newer chips. Version 4 (2026) is for NVIDIA's Blackwell, where the softmax had become the bottleneck[^2603.05451] |
| **Paged attention** | A [cache](topic:kv-cache) scattered over memory |
| **Sparse or sliding windows** | Only nearby words: this *changes* the model |
| **Kernels for sparse attention** | First find the entries that matter, then calculate only those: also *changes* the model. See [long context](topic:long-context) |
| **Grouped queries (GQA), MLA** | Smaller cache: changes the model |
| **[FlashInfer](tool:flashinfer)** | A collection of fast kernels for running models |
| **Fused operations** | Several steps without an intermediate stop, see [compilers](topic:ai-compilers) |

### How to use it
Usually you already are. PyTorch chooses a suitable version in `scaled_dot_product_attention`, and [vLLM](tool:vllm) and [SGLang](tool:sglang) bring their own. [FlashAttention](tool:flash-attention) itself is available as a library. If your program writes attention out by hand, replacing it is often the easiest speed-up there is. New kinds of attention need new kernels, so the makers of a new model now often publish their kernels with it.

### The wider lesson
Before optimising, measure whether your program waits for *arithmetic* or for *memory*. With AI it's surprisingly often memory.
# maths
**How large the intermediate table is.** For $n$ words there are $n^2$ scores per head. With $n=32{,}000$ and 2 bytes:

$$
32{,}000^2\cdot2=2.05\times10^9\text{ bytes}\approx2\text{ GB}
$$

per head and layer. Cut into tiles, only memory proportional to $n$ is needed.

**Softmax in instalments.** The difficulty: softmax needs the sum over *all* words, but a tile sees only a few. It works if three values are carried along: the maximum $m$ so far, the sum $\ell=\sum_je^{s_j-m}$ and the output $o$. A new tile with maximum $m'$ brings

$$
m_{\text{new}}=\max(m,m'),\quad\ell_{\text{new}}=e^{m-m_{\text{new}}}\ell+\sum_{j\,\text{new}}e^{s_j-m_{\text{new}}}
$$

$$
o_{\text{new}}=\frac{e^{m-m_{\text{new}}}\,\ell\,o+\sum_{j\,\text{new}}e^{s_j-m_{\text{new}}}v_j}{\ell_{\text{new}}}
$$

**Check with three words.** Scores $(1,2,3)$, values $(10,20,30)$. Directly: $\frac{e^1\cdot10+e^2\cdot20+e^3\cdot30}{e^1+e^2+e^3}=25.75$.

In instalments: the first tile holds $(1,2)$, so $m=2$, $\ell=e^{-1}+1=1.368$ and $o=17.31$. The second holds $(3)$: the factor is $e^{-1}=0.368$, $\ell_{\text{new}}=0.503+1=1.503$, and $o_{\text{new}}=\frac{0.503\cdot17.31+30}{1.503}=25.75$. The same number.

**How many trips?** The naive version needs on the order of $nd+n^2$ accesses to slow memory, the tiled one $n^2d^2/M$ with fast memory $M$. As $d^2$ is usually much smaller than $M$, that is many times fewer.
# wrong
> It's an approximation.

Sparse and linear attention change the result. FlashAttention calculates exactly the same thing in a different order. Only the last decimal places can differ through rounding.
