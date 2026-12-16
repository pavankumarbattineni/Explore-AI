# plain
You read a sentence one word at a time, and your idea of what it means changes as you go. You don't remember every letter. You keep a sense of the story so far.

A **recurrent network** does the same. It reads one item, updates a fixed-size note to itself, reads the next item, and updates the note again. The same small network is used at every step, so it can read a sequence of any length.

The weakness is in the note. It never gets bigger, however long the text. What was read at the beginning is overwritten little by little, and after fifty words there may be nothing left of the first.

For twenty years this was how machines handled language and speech. The idea faded when Transformers arrived, and is now returning in a new form.
# how
At each step the network mixes the old **hidden state** with the new input, and passes the result on.

```steps
Read: Take the next item, such as a word or a slice of sound.
Mix: Combine it with the hidden state from the step before.
Update: The result is the new hidden state.
Answer: If needed, predict something from it.
Repeat: Use the same weights for the next item.
```

### Shapes of the task
| Shape | Example |
|---|---|
| Many to one | Is this review positive? |
| One to many | Describe this picture |
| Many to many, in step | Label every word |
| Many to many, shifted | Translate: first read, then write |

### Training and its troubles
**Backpropagation through time** unrolls the loop into one very deep network and traces the error back. Elman showed in 1990 that such networks find structure in language by themselves[^10.1207/s15516709cog1402_1]. Soon it was clear that gradients over long distances fade away or explode[^10.1109/72.279181].

| Remedy | What it helps |
|---|---|
| **Gradient clipping** | Explosions |
| **Truncated backpropagation** | Cost: go back only 50 to 200 steps |
| **Gates**, as in [LSTM and GRU](topic:lstm-gru) | Fading memory |
| **Orthogonal starting weights** | Both, at the beginning |
| **Teacher forcing** | Training speed: feed the true previous word, not the guess |

### Extensions
- **Bidirectional** networks read both ways and join the results.
- **Stacked** networks put several on top of each other.
- **Encoder-decoder** pairs read one sequence and write another. Squeezing a whole sentence through one vector was their bottleneck, and [attention](topic:attention) was invented to remove it.

### Why Transformers took over, and what came back
Each step waits for the one before, so a GPU's thousands of workers stand idle. The [Transformer](topic:transformer) reads everything at once. Its cost grows with length, though, while a recurrent network needs the same small memory for ever. [State-space models](topic:state-space-models) and [linear attention](topic:state-space-models) aim for both: trained in parallel, run step by step. Even the old designs can be rebuilt that way. A study of 2024 stripped LSTM and GRU down until they trained in parallel, and found them competitive with recent models on a range of smaller tasks[^2410.01201].
# maths
**One step.**

$$
h_t=\tanh(W_hh_{t-1}+W_xx_t+b),\qquad \hat y_t=W_yh_t
$$

**How far does a gradient reach?** The influence of step $k$ on step $t$ is a product of one factor per step in between:

$$
\frac{\partial h_t}{\partial h_k}=\prod_{i=k+1}^{t}\text{diag}\big(1-h_i^2\big)\,W_h
$$

In one dimension with $|w|$ as the only weight, the size is at most $|w|^{t-k}$. Over 50 steps:

| $\lvert w\rvert$ | $\lvert w\rvert^{50}$ |
|---|---|
| 0.9 | 0.005 |
| 1.0 | 1 |
| 1.1 | 117 |

Only a factor of exactly 1 neither fades nor explodes. The $\tanh$ makes it smaller still, because its slope is at most 1.

**Clipping.** If the gradient $g$ is longer than a limit $c$, use

$$
g\leftarrow c\,\frac{g}{\lVert g\rVert}
$$

The direction stays and the leap is prevented. There is no equally simple cure for fading, since a signal that has vanished can't be scaled up again.
# wrong
> Recurrence is dead.

The old form is rare in large language models. But state-space models and linear attention are recurrent when they run, and several recent models mix such layers with attention to handle long inputs cheaply.
