# plain
A pocket dictionary doesn't contain an encyclopaedia. But it is in your pocket, it opens at once, and it needs no electricity.

**Small language models** are the pocket dictionaries of AI. The largest models need a cabinet of expensive hardware. These run on a laptop or a phone, without a connection, and nothing you type leaves the device.

They used to be toys. Two things changed that. First, better lessons: a small model that studies clear, well-chosen text learns far more than one that reads the whole messy internet. Second, a good teacher: a large model writes the exercises and corrects the homework.

They know fewer facts, and you shouldn't ask them for the dates of every king. But sorting mail, filling in a form from a letter, or suggesting a reply doesn't need an encyclopaedia.
# how
There is no fixed limit. Today "small" usually means 0.5 to 15 billion parameters, or a [mixture of experts](topic:mixture-of-experts) with only a few billion active.

### What makes them good
| Lever | How |
|---|---|
| **Better data** | Phi-1 learned to program from textbook-like text, much of it written by a larger model[^2306.11644] |
| **More reading than usual** | Trained far beyond what is cheapest, because it will be used so often |
| **[Distillation](topic:distillation)** | Learn from a large model's answers or probabilities |
| **[Pruning](topic:pruning-sparsity)** | Cut a large model down, then repair it by distilling |
| **[Quantization](topic:quantization)** | Store 4 bits per weight in place of 16 |
| **Shared layers and embeddings** | Less to store |
| **[Task tuning](topic:lora)** | A few thousand examples of the real job |

### Families to know
As of December 2026:

| Family | Sizes | Good to know |
|---|---|---|
| **[Gemma 4](model:gemma-4)**, Google | Effective 2 and 4 billion for phones, 12, 26 and 31 billion above | Also pictures; the small ones also sound[^2607.02770] |
| **Qwen**, Alibaba | [0.8](model:qwen3.5-0.8b) to [9 billion](model:qwen3.5-9b), and [35 billion with 3 active](model:qwen4-35b) | The widest choice of sizes |
| **[Phi-4-mini](model:phi-4-mini)**, Microsoft | 3.8 billion | Trained on well-chosen text[^2404.14219] |
| **[LFM3](model:lfm3-1.7b)**, Liquid AI | 1.7 billion | [About 1 GB](https://www.liquid.ai/blog/lfm3) at 4 bits; not a plain Transformer |
| **[SmolLM3](model:smollm3-3b)**, Hugging Face | 3 billion | Data and recipe are public |
| **[Olmicro](model:olmicro-2.7b)**, Ai2 | 0.275 to 2.7 billion | [Fully open](topic:fully-open-models), made for study |

### Already on your device
You may be using one without having installed it. Apple builds [a model with 3 billion parameters](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models) into its systems, and a larger one that wakes only 1 to 4 billion of its 20 billion at a time. Chrome offers websites [Gemini Nano](https://developer.chrome.com/docs/ai/built-in). Apps can use these without a download and without a bill.

### Where they fit
- **Good:** classification, extraction, rewriting, short summaries, autocomplete, routing, speech commands, anything private or offline.
- **Weak:** rare facts, long chains of reasoning, long lists of instructions, unusual languages.

### Three ways to combine
1. **Router.** A small model answers the easy questions and passes on the hard ones.
2. **With search.** It looks facts up, so it needn't remember them. See [RAG](topic:rag).
3. **As a helper.** It guesses the next words and a large one checks them. See [speculative decoding](topic:speculative-decoding).

To try one, [Ollama](tool:ollama) or [LM Studio](tool:lm-studio) is enough. See [running models locally](topic:running-models-locally).
# maths
**Will it fit?** Memory for the weights is parameters times bits, divided by 8:

$$
\text{GB}=\frac{P\cdot b}{8\cdot10^9}
$$

```bars
title: A model with 8 billion parameters, in GB
16 bits: 16
8 bits: 8
4 bits: 4
```

Add the [conversation memory](topic:kv-cache) and one or two gigabytes for everything else.

**How fast will it be?** Each new token reads all active weights once. So the limit is memory bandwidth $B$ over model size $S$:

$$
\text{tokens per second}\le\frac BS
$$

A laptop with 100 GB/s and a 4 GB model manages at most 25 tokens per second, whatever its processor can calculate. With only 3 billion active parameters at 4 bits (1.5 GB) it is about 66. This is why small expert models feel so quick.

**When does a small model pay?** Let it cost $c$ and answer a share $a$ of questions well enough, with the rest passed on to a large one at cost $C$. The average is

$$
c+(1-a)\,C
$$

With $c=1$, $C=20$ and $a=0.8$ that is $5$, a quarter of the price of always asking the large one. The difficult part is knowing *which* 20% to pass on.
# wrong
> A small model is just a worse version of a big one.

For general knowledge, yes. On a narrow job for which it has been tuned, it can match a large model at a tiny part of the cost, with faster answers and without sending your data anywhere.
