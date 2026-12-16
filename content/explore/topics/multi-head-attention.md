# plain
Read a contract with several colleagues. One watches the dates, another the names, a third the money. Each reads the same pages and notices something different. Then you put the notes together.

A Transformer does this with **heads**. Instead of looking over the text once, it looks many times in parallel, and each head can follow its own thread: which word is the subject, what "it" refers to, where a bracket was opened.

This brings a practical problem. While a model writes, it must remember notes for every word so far, for every head. In a long conversation these notes can take up more memory than you would believe, and memory is expensive.

So the last years have seen a hunt for a smaller notebook. Can several heads share one set of notes? Can the notes be kept in shorthand? They can, and that is why long conversations have become affordable.
# how
The word vector is split into $h$ smaller parts. Each head has its own queries, keys and values, does its own [attention](topic:attention), and the results are joined and mixed.

### Four ways to share notes
| | Keys and values | Memory | Used in |
|---|---|---|---|
| **MHA**, multi-head | Each head has its own | 1× | The first Transformers |
| **MQA**, multi-query | One set for *all* heads[^1911.02150] | 1/h | Falcon, PaLM |
| **GQA**, grouped-query | One set per group of heads[^2305.13245] | Often a quarter or an eighth | Llama, Qwen3, gpt-oss, [MiniMax M3](model:minimax-m3) |
| **MLA**, latent | One compressed note, expanded when needed[^2405.04434] | Often less than GQA | [DeepSeek-V2](model:deepseek-v2) to V3.2, Kimi, [GLM-5](model:glm-5) |

```bars
title: Numbers stored per token and layer (dimensions as in DeepSeek-V2: 128 heads of size 128)
MHA: 32768
GQA with 8 groups: 2048
MLA: 576
MQA: 256
```

MQA is the smallest but can cost quality. GQA is the simple compromise. MLA keeps quality close to MHA at a size near MQA, and is more complicated.

### Other ideas in the same place
- **Sharing across layers:** several layers use the same notes. In the smallest [Gemma 4](model:gemma-4), 20 of 35 layers keep none of their own.
- **Sharing across tokens:** one note for several neighbouring tokens. [DeepSeek-V4](model:deepseek-v4-pro) gave up MLA for this. Its successor combines it with sharing across layers and 4-bit notes, and needs [890 bytes](topic:kv-cache) per token for the whole text[^2609.19969].
- **Sliding-window layers:** most layers see only the last few thousand words. See [long context](topic:long-context).
- **QK-norm:** normalise queries and keys, so that scores can't explode.
- **Gated attention:** let a head say "nothing here"[^2505.06708].
- **Linear attention:** replace the notes by a running summary. See [state-space models](topic:state-space-models).

### What do heads do?
Some have a clear job: look at the previous word, copy a repeated pattern ([induction heads](topic:in-context-learning)), find the verb's subject. Many overlap, and quite a few can be removed with little harm.
# maths
**Multi-head attention:**

$$
\text{head}_i=\text{Attention}(XW_i^Q,\,XW_i^K,\,XW_i^V),\qquad \text{out}=[\text{head}_1;\dots;\text{head}_h]\,W^O
$$

With $d_k=d/h$, the total work is about that of a single head of full width. You get variety almost for free.

**What has to be stored.** Per layer and token, with $h_{kv}$ key-value heads:

$$
2\cdot h_{kv}\cdot d_k\ \text{numbers}
$$

The 2 is for keys and values. Thirty-two heads sharing eight sets need exactly a quarter.

**MLA.** Store only a short vector

$$
c=W^{\downarrow}x,\qquad K=c\,W_K^{\uparrow},\quad V=c\,W_V^{\uparrow}
$$

DeepSeek-V2 uses 512 numbers for $c$. Rotary positions can't be applied to a compressed note, so it keeps 64 more for a separate key that carries the position: $576$ in all. Compared with $2\cdot128\cdot128=32{,}768$ that is 57 times less.

**No expansion needed in use.** The score is $q^\top k=q^\top W_K^{\uparrow\top}c$. Multiply $q$ by $W_K^{\uparrow\top}$ once, and compare directly with the short notes.
# wrong
> Every head has its own clear job.

A few do, and those make nice pictures. Most heads overlap, change their role with the text, or can be cut without much loss. The network divides the work, but not along lines that we would draw.
