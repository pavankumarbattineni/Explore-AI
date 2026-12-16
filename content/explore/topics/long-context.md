# plain
A bigger desk lets you spread out more papers. It doesn't mean that you read them all with care.

The first chat models could keep a few pages in view. Today's can take in several thick books at once. That is useful: hand over a whole contract, a whole program or a year of reports and ask questions about it.

Making the desk bigger was difficult for three reasons. Comparing every word with every other gets out of hand quickly: ten times the text means a hundred times the comparisons. The notes the model keeps for each word fill up its memory. And it has to *practise* with long texts, of which there are few.

Even then, the model's attention isn't even. It tends to use the beginning and the end well and to miss things in the middle. More room is an opportunity, not a guarantee.
# how
### Three problems, three families of remedies
| Problem | Remedies |
|---|---|
| **Too many comparisons** | Look at less: windows, sparse attention, linear attention |
| **Too much memory** | [Share or compress the notes](topic:multi-head-attention), store them elsewhere, drop old ones |
| **Too little practice** | [Rescale the positions](topic:positional-encoding), then train on long texts |

### Ways to look at less
| Technique | Idea |
|---|---|
| **Sliding window** | Each word sees the last few thousand. Deeper layers reach further |
| **Global and local layers** | Most layers local, every sixth or so sees everything |
| **Attention sinks** | Always keep the first few words, or the model becomes unstable[^2309.17453] |
| **Learned sparse attention** | Cheaply find the blocks that matter, then look only there. NSA[^2502.11089], DSA in [DeepSeek-V3.2](model:deepseek-v3.2)[^2512.02556], MSA in [MiniMax M3](model:minimax-m3)[^2606.13392] |
| **Compression** | Join several neighbouring tokens into one entry. [DeepSeek-V4](model:deepseek-v4-pro) uses groups of 4 and of 128 in alternate layers |
| **Linear attention, state-space** | Keep a running summary. See [that topic](topic:state-space-models) |
| **Ring attention** | Doesn't save work, but passes it around a ring of machines[^2310.01889] |

[Gemini 1.5](model:gemini-1.5) made one million tokens widely known in 2024[^2403.05530]. It is now offered by many models.

### A model from 2026 in numbers
[DeepSeek-V4.1-Flash](model:deepseek-v4.1-flash) combines several of these ideas[^2609.19969]. Each token sees its last 128 neighbours in full. From everything earlier, a small search picks 512 entries. Layers share their notes, and these are stored with 4 bits. By its makers' own account, a step with a million tokens in view takes only a quarter more arithmetic than one with 4,000.

### Testing it honestly
- **Needle in a haystack:** hide one sentence, ask for it. Easy, and nearly solved.
- **Several needles**, or facts that must be combined: much harder.
- **Counting and tracking**, such as "who has the key now?"
- **The same question with more filler.** Researchers kept the task equal and only lengthened the text. Five models got worse even when they found every relevant passage[^2510.05381]. A [study of 18 models](https://research.trychroma.com/context-rot) from 2025 saw the same on simple tasks.
- **Real work** on a whole code base or file.

A model may pass the first at a million tokens and fail the last at fifty thousand.

### Using it well
Put the question *after* the long text, or both before and after. Ask for quotations first and the answer second. Leave out what isn't needed. For repeated questions about the same text, use [caching](topic:cache-engineering).
# maths
**Comparisons.** Full attention over $n$ tokens computes about $n^2/2$ scores per head and layer, with a mask. With a window of $w$ it is $nw$:

$$
n=10^6:\quad \tfrac12n^2=5\times10^{11}\qquad\text{against}\qquad nw=4\times10^9\ \text{ for }w=4096
$$

That is 122 times less.

**How far a window reaches.** After $L$ layers with window $w$, information can travel about $L\cdot w$ tokens. With 32 layers and $w=4096$ that is 131,072. It passes through many hands, however, and each retelling loses detail.

**Memory.** With GQA, 8 key-value heads of size 128, 80 layers and 16 bits, a token needs

$$
2\cdot8\cdot128\cdot80\cdot2=327{,}680\ \text{bytes}
$$

One million tokens therefore take 328 GB, more than nearly any single GPU holds. That, and not the arithmetic, is usually the limit. DeepSeek reports 890 bytes per token for the part of its notes that covers the whole text. A million tokens then need only 0.89 GB.

**What reading costs in time.** Suppose a server reads 10,000 tokens per second for you. A million tokens then take 100 seconds before the first word of the answer appears, unless they are already in the cache.
# wrong
> With a million tokens, we no longer need search.

You need it less for small collections. But paying to read everything for every question is slow and expensive, the middle gets less attention, and access rights, freshness and sources are easier to handle with [retrieval](topic:rag). Good systems fetch first and then use the long window generously.
