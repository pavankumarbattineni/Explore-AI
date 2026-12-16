# plain
Someone reads you a long sentence in French, once, and then asks for it in English. Short sentences are fine. After forty words you have forgotten how it began.

The first neural translators worked like that. One network read the sentence and squeezed all of it into a single list of numbers. A second network wrote the translation from that list alone. Short sentences came out well, long ones fell apart.

The remedy is what any human translator does: look back at the original. For each word you write, glance at the words that matter just now, and ignore the rest.

That permission to look back is called **attention**. It was a small addition to a translation program in 2014. Three years later researchers threw away everything else and kept only the attention. The result was the Transformer.
# how
```steps
Read: An encoder goes through the source and keeps a note for every word.
Ask: Before writing a word, the decoder compares its state with every note.
Weigh: The scores become shares that add up to 100%.
Blend: The notes are mixed in those shares.
Write: The next word is chosen from the blend and the decoder's state.
```

**Sequence to sequence** came first[^1409.3215]: an LSTM reads, an LSTM writes, and one vector passes between them. Another group proposed the same pair in the same year, with a lighter network, the [GRU](topic:lstm-gru). A curious trick helped: reading the source *backwards*, so that its first words were fresh in memory. Attention made that unnecessary[^1409.0473].

### Kinds of attention
| Kind | How it scores | Note |
|---|---|---|
| **Additive** (Bahdanau) | A tiny network | The original |
| **Multiplicative** (Luong) | A dot product[^1508.04025] | Cheaper, the ancestor of today's |
| **Global** | Looks at all source words | Standard |
| **Local** | Looks at a window around one place | For long inputs |
| **Hard** | Picks one word | Needs [reinforcement learning](topic:reinforcement-learning) to train |
| **Copying (pointer networks)** | Uses the weights to copy a source word | Names, numbers, summaries |

### A bonus: you can watch it
The weights show which source word was used for which translated one. In French and English they run along a diagonal and cross over where the word order differs.

### The rest of the toolbox
- **[Teacher forcing](topic:rnn)** in training, and the mismatch it creates when the model must live with its own mistakes.
- **[Beam search](topic:decoding)** keeps several partial translations and picks the best at the end, with a correction for length.
- **Coverage** keeps track of which source words have been used, against leaving some out or translating them twice.
- **BLEU** compares the result with human translations. It is crude but quick.

The same pair of networks soon described pictures, recognised speech and summarised articles. [Encoder-decoder Transformers](topic:encoder-decoder-models) still work this way.
# maths
**Bahdanau's attention.** With decoder state $s_{t-1}$ and encoder notes $h_1,\dots,h_n$:

$$
e_{tj}=v^\top\tanh(Ws_{t-1}+Uh_j),\qquad \alpha_{tj}=\frac{e^{e_{tj}}}{\sum_ke^{e_{tk}}},\qquad c_t=\sum_j\alpha_{tj}h_j
$$

$e_{tj}$ is a raw score, $\alpha_{tj}$ the share of attention and $c_t$ the blend used to write word $t$.

**Example.** Scores $(2,0,0)$ give $e^2=7.39$ against $1$ and $1$: shares $(0.79,\,0.11,\,0.11)$. The first note dominates, but the others still count. Because nothing is switched off completely, the whole thing can be trained with ordinary gradients.

**Why it helps gradients.** Without attention, the error at the last written word reaches the first read word only through every step in between. With it, there is a direct path through $\alpha_{tj}h_j$ of length one.

**The step to the Transformer.** Replace the small network with a dot product, $e_{tj}=s^\top h_j$, split each vector into a query, a key and a value, and let the source attend to *itself*. That is [self-attention](topic:attention).
# wrong
> Attention was invented with the Transformer.

It was invented in 2014 as an aid for recurrent translators. The Transformer's news in 2017 was in its title: attention is *all* you need. The recurrence could go.
