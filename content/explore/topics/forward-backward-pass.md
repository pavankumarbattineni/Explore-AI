# plain
Guess. See how wrong you were. Work out who was responsible. Adjust a little. Then do it again, hundreds of thousands of times.

That is the whole training of a language model, and this page goes through it once, slowly. A single round begins with a piece of text and ends with every weight in the network changed by a hair's breadth.

It is worth following once with real numbers. The scale is hard to imagine, trillions of words and thousands of chips. But each step is simple arithmetic that fits on a sheet of paper. There is no moment at which something mysterious happens.

The surprise is only that this simple step, repeated long enough, leads to something that can explain a joke.
# how
```lab
transformer-xray
```

```steps
Batch: Take many pieces of text and turn them into token numbers.
Forward: Embeddings, then all the blocks, then a score for every possible next token.
Loss: Compare with the tokens that really came next.
Backward: Trace the error back and find the gradient of every weight.
Gather: Average the gradients over all GPUs and cut extreme ones.
Update: The optimiser moves each weight a little.
Clear: Reset the gradients and take the next batch.
```

### What each step costs
| Step | Computing | Memory |
|---|---|---|
| Forward | 1 part | Keeps the results of every layer |
| Backward | About 2 parts | Uses them up again |
| Update | Very little | Two extra numbers per weight with Adam, one with [Muon](topic:optimizers) |

The stored results usually fill the memory first.

### Techniques that make it fit
- **Gradient checkpointing:** keep only some results and recompute the rest. About a third more work, far less memory.
- **Gradient accumulation:** several small batches, one update.
- **[Mixed precision](topic:low-precision-training):** calculate in 16 or 8 bits.
- **[Splitting the work](topic:distributed-training)** over many chips.

### Every word is a lesson
The model predicts *all* next words of a text at once, not only the last. A piece of 2,048 tokens gives 2,048 small lessons in one pass. The [mask](topic:attention) makes sure that no position can peek ahead.

### What to watch
The loss at the start should be close to $\ln V$ for a vocabulary of size $V$, which is blind guessing. Watch the length of the gradient too: sudden spikes announce trouble. Test on text the model never sees.
# maths
**A complete step in miniature.** Three possible tokens, and the model's scores are $z=(2,1,0)$.

**Forward.** Softmax turns them into probabilities:

$$
p=\frac{(e^2,\,e^1,\,e^0)}{e^2+e^1+e^0}=(0.665,\;0.245,\;0.090)
$$

**Loss.** The right token was the second, so $y=(0,1,0)$ and

$$
L=-\ln0.245=1.408
$$

**Backward.** For softmax with cross-entropy the gradient is simply $p-y$:

$$
\frac{\partial L}{\partial z}=(0.665,\;-0.755,\;0.090)
$$

Push the first score down, the second up, the third slightly down. The three add to zero.

**Update** the scores directly with a learning rate of $1$:

$$
z'=(1.335,\;1.755,\;-0.090),\qquad p'=(0.362,\;0.551,\;0.087)
$$

The loss falls from $1.408$ to $-\ln0.551=0.596$.

In a real network the step doesn't end at the scores. With last-layer weights $W$ and input $h$, $z=Wh$, so $\frac{\partial L}{\partial W}=(p-y)\,h^\top$ and $\frac{\partial L}{\partial h}=W^\top(p-y)$ goes on to the layer below. See [backpropagation](topic:backpropagation).

**The bill.** Forward and backward together cost about $6$ operations per weight and token. For 7 billion weights and 2 trillion tokens:

$$
6\cdot7\times10^9\cdot2\times10^{12}=8.4\times10^{22}
$$

A GPU that really delivers $5\times10^{14}$ per second needs $1.7\times10^8$ seconds, over five years. A thousand of them need two days.
# wrong
> The model keeps learning while I chat with it.

The weights don't change when you use it. What it "remembers" is in the text of the conversation or in a separate [memory](topic:agent-memory). A provider may later train on collected chats, but that is a new round of training.
