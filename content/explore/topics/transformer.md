# plain
In 2017, eight researchers at [Google](model:transformer) published a new design for translating text. They called it the **Transformer**. It now sits inside nearly every language model, and in many systems for images, sound and proteins.

Picture a meeting held in rounds. In each round, everyone first *listens* to the people who matter for their question. Then each person *thinks alone* about what they heard. After dozens of rounds, every person has a view shaped by the whole room.

The listening is called [attention](topic:attention). The thinking is done by a small network that works on each word separately. One round is a **block**, and a model is a tall stack of identical blocks.

One detail makes the tall stack possible. People do not replace their view after each round, they *add* to it. In the same way each block adds a correction to what came in. Early knowledge survives, and learning signals can travel all the way back.
# how
```figure
transformer
```

A decoder-only Transformer, the kind behind chat models, does this:

1. **Look up** a vector for each token ([embeddings](topic:embeddings)).
2. **Run the blocks.** Each one normalises, applies attention and adds the result. Then it normalises, applies the feed-forward network and adds that.
3. **Score** every possible next token from the last vector.

Order has to be supplied separately, because attention alone treats the text as a bag of words. Most current models rotate queries and keys by an angle that depends on position.

### The parts, and what can be used for each
| Part | Job | Choices |
|---|---|---|
| **[Attention](topic:multi-head-attention)** | Exchange between words | MHA, GQA, MLA, sparse, compressed, linear |
| **[Feed-forward](topic:feed-forward)** | Work on each word | ReLU, GELU, SwiGLU, [mixture of experts](topic:mixture-of-experts) |
| **[Position](topic:positional-encoding)** | Order | Fixed, learned, relative, ALiBi, RoPE, none |
| **[Normalisation](topic:layer-norm)** | Keep the numbers in range | LayerNorm, RMSNorm, before or after the step |
| **[Residual connections](topic:residual-connections)** | Keep what was there | Simple addition, newer variants with several paths |
| **[Embeddings](topic:embeddings)** | Into the model and out again | Shared or separate tables |

### Three shapes
| Shape | Sees | Example | Good for |
|---|---|---|---|
| Encoder | Both directions | [BERT](model:bert) | Search, classification |
| Encoder-decoder | Input in both directions, output left to right | [T5](model:t5), [Whisper](model:whisper) | Translation, speech |
| Decoder | Left to right only | [GPT-3](model:gpt-3), [LLaMA](model:llama-1) | Chat, code, agents |

### What changed since 2017
The outline is the same; most parts have been swapped. Normalisation moved in front of each step. Rotary positions replaced fixed ones. SwiGLU replaced ReLU. Heads share keys and values, so the [cache](topic:kv-cache) is smaller. Many large models replace the feed-forward network with a mixture of experts, where only a few parts work on each token.

The newest step concerns attention itself. In 2026 several large open models use full attention in only part of their layers. [Kimi K3](model:kimi-k3) follows three layers of [linear attention](topic:state-space-models) with one of full attention[^2607.24653]. [Nemotron 3 Ultra](model:nemotron-3-ultra) has 12 attention layers beside 48 [Mamba](model:mamba) layers. [DeepSeek-V4.1-Flash](model:deepseek-v4.1-flash) lets each token look at a [small selection](topic:long-context) of the text[^2609.19969]. The frame of blocks and additions is still the one from 2017.

To read a real one, open the model code in [Hugging Face Transformers](tool:transformers), or the short teaching version in [nanoGPT](tool:nanogpt).
# maths
One block, with normalisation first:

$$
\begin{aligned}
x &\leftarrow x+\text{Attn}(\text{Norm}(x))\\
x &\leftarrow x+\text{FFN}(\text{Norm}(x))
\end{aligned}
$$

**Counting weights.** With width $d$, attention has four $d\times d$ matrices (query, key, value, output): $4d^2$. A classic feed-forward network widens to $4d$ and back: $8d^2$. So a block holds about $12d^2$ weights, and a model with $L$ blocks

$$
N\approx 12\,L\,d^2+V d
$$

Check with [GPT-3](model:gpt-3): $L=96$, $d=12{,}288$, $V=50{,}257$ gives $12\cdot96\cdot12{,}288^2\approx173.9$ billion, plus $0.6$ billion for the vocabulary: 174.6 billion. The published figure is 175 billion.

**Why adding helps.** Write a layer as $x_{l+1}=x_l+F_l(x_l)$. Then

$$
\frac{\partial x_L}{\partial x_0}=\prod_{l}\left(I+\frac{\partial F_l}{\partial x_l}\right)
$$

Multiplied out, the product contains the term $I$: a path on which the gradient arrives unchanged. Without the added input, only the product of the $\partial F_l$ remains, and it tends to vanish or explode as the depth grows.
# wrong
> "Attention is all you need."

It is a title, not a finding about the parts. Without feed-forward layers and residual connections the network performs badly, and the feed-forward layers hold about two thirds of the classic block's weights.
