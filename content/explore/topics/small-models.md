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
[Gemma](model:gemma-4) from Google, from phones up to workstations[^2607.02770]. **Phi** from Microsoft[^2404.14219]. The small [Qwen](model:qwen4-35b) models. Small versions of Llama, Mistral, OLMo and SmolLM.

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
