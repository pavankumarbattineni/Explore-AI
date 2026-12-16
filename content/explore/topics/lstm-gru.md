# plain
Picture a notebook with three rules. One says what to cross out. One says what new to write down. One says what to read aloud right now.

That is an **LSTM**, short for long short-term memory. Earlier recurrent networks rewrote their whole note at every step, so old facts were soon lost. Here the note is mostly left alone. Small **gates**, each between fully closed and fully open, decide what changes.

A fact such as "the subject is plural" can be written once, left untouched for thirty words, and read when the verb arrives.

For about twenty years this was the best way to handle speech, handwriting and translation. Phones used it to understand what you said.
# how
An LSTM carries two things forward: a **cell state**, the long-term note, and a **hidden state**, what it shows to the outside[^10.1162/neco.1997.9.8.1735].

| Gate | Question it answers |
|---|---|
| **Forget** | Which parts of the note do I erase? |
| **Input** | Which new facts do I write? |
| **Output** | What of the note do I reveal now? |

Every gate looks at the current input and the last hidden state and returns numbers between 0 and 1, one for each slot of the memory. The first version of 1997 had no forget gate. It was [added in 2000](https://mlanthology.org/neco/2000/gers2000neco-learning), because a note that is never erased fills up.

### The GRU
The **gated recurrent unit** came in 2014[^1406.1078]. It has only two gates and no separate cell state: an *update* gate decides how much to renew, a *reset* gate how much of the past to use. It has fewer weights, and on many tasks it does about as well.

### The family
| Variant | Change |
|---|---|
| **Peephole LSTM** | Gates may look at the cell state too |
| **Bidirectional LSTM** | Reads forwards and backwards; long the standard for labelling text |
| **ConvLSTM** | Keeps images as memory, for rain forecasts and video |
| **LSTM with attention** | Looks back at all earlier steps. It led to the Transformer |
| **xLSTM** (2024) | Exponential gates and a matrix memory[^2405.04517]. A version with 7 billion weights kept up with language models of its size, by its authors' account[^2503.13427] |

### Practical habits
- Start the forget gate's bias at 1, so that the network remembers by default.
- Clip gradients. Gates cure fading, not explosions.
- Apply dropout between layers, or with the same mask at every step, never freshly on the memory itself.

### When it is still a good choice
Small devices, streams of sensor data, and tasks where each new value must be handled at once in constant memory. With little data, an LSTM may also beat a Transformer. For language at scale, the [Transformer](topic:transformer) won because it trains in parallel.
# maths
**The LSTM.** With $[h_{t-1},x_t]$ for the two vectors joined:

$$
\begin{aligned}
f_t&=\sigma(W_f[h_{t-1},x_t]+b_f)\\
i_t&=\sigma(W_i[h_{t-1},x_t]+b_i)\\
o_t&=\sigma(W_o[h_{t-1},x_t]+b_o)\\
\tilde c_t&=\tanh(W_c[h_{t-1},x_t]+b_c)\\
c_t&=f_t\odot c_{t-1}+i_t\odot\tilde c_t\\
h_t&=o_t\odot\tanh(c_t)
\end{aligned}
$$

**Why memory lasts.** Along the direct path through the cell state,

$$
\frac{\partial c_t}{\partial c_{t-1}}=f_t
$$

No weight matrix, no squashing. With $f=0.99$ over 100 steps, $0.99^{100}=0.37$ of the signal remains. A plain recurrent network with factor $0.9$ keeps $0.9^{100}\approx0.00003$.

**Parameters.** With input size $n$ and hidden size $m$ there are four blocks of the same shape:

$$
4\,\big(m(n+m)+m\big)
$$

For $n=m=256$ that is $4\cdot(256\cdot512+256)=525{,}312$. A GRU has three blocks, so a quarter fewer.
# wrong
> LSTMs solved the problem of long memory.

They moved the limit a long way. But an LSTM trained on language made use of only about 200 words of context, and knew the order of only the last 50[^1805.04623]. The memory has a fixed size, so over thousands of words something has to give.
