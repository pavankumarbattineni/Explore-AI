# plain
A typist writes from left to right, letter by letter, and never goes back. A sculptor begins with a rough block and improves every part again and again.

Nearly all language models are typists. The models on this page are sculptors. They begin with a page full of blanks. In the first round they fill in the words they are most sure of. With those in view others become clearer, and after some rounds the text is complete.

The attraction is speed. A typist needs a thousand steps for a thousand words. A sculptor might need thirty, whatever the length, because each step works on many places at once.

There is another charm: such a model can fill a gap in the middle as easily as it continues at the end. In quality, the best typists are still ahead on difficult tasks. It is one of the most interesting open races in the field.
# how
```steps
Blank: Start with a block in which every token is hidden.
Guess: Predict all hidden tokens at once, looking in both directions.
Keep: Fix the guesses with the highest confidence.
Repeat: Guess the rest again, with more to go on.
Continue: When the block is full, begin the next one.
```

**Training** hides a random share of the tokens, anything from a few to nearly all, and asks the model to fill them in. [BERT](topic:encoder-models) always hid 15%. Covering every share is what makes it possible to *write* from nothing.

### The variants
| Kind | Idea | Example |
|---|---|---|
| **Masked diffusion** | Hide and fill | [LLaDA](model:llada)[^2502.09992] |
| **Uniform** | Replace tokens by random ones and repair | Research |
| **Continuous** | Add noise to the word vectors | Earlier work |
| **Block diffusion** | Blocks one after the other, diffusion inside each | [DiffusionGemma](model:diffusiongemma) and others |
| **Commercial, for speed** | Tuned for code | [Mercury](model:mercury)[^2506.17298] |

Block diffusion solved two practical problems. The text can be of any length, and finished blocks can be stored in a [cache](topic:kv-cache) like ordinary text.

### Choices while writing
- **How many steps?** Fewer are faster and make more mistakes.
- **What to fix first?** The most certain guesses, a fixed number per step, or everything above a threshold.
- **May it change its mind?** Some methods hide doubtful words again.
- **Helping the typist:** use diffusion to propose words and an ordinary model to check them. This is fast and loses nothing[^2609.04010].

### Compared
| | Left to right | Diffusion |
|---|---|---|
| Steps for $n$ tokens | $n$ | Fixed by you, often far fewer |
| Filling gaps | Needs tricks | Natural |
| Quality on hard tasks | Best | Behind, but closer |
| Tools and experience | Very mature | Young |

Related work predicts larger *concepts* spanning several tokens in place of single ones[^2609.10715].
# maths
**The exercise.** Draw a share $t$ uniformly from $(0,1)$, hide each token with probability $t$, and predict the hidden ones:

$$
L=-\,\mathbb E_{t,\,x_t}\left[\frac1t\cdot\frac1n\sum_{i\,\text{hidden}}\log p_\theta(x_i|x_t)\right]
$$

The factor $\frac1t$ balances texts with few and many gaps. With it, $L$ is an upper bound on the true negative log-likelihood, so it can be compared with ordinary language models.

**Why filling all at once goes wrong.** Suppose only "New York" and "Los Angeles" are possible, half and half. For each of two blanks the model says correctly 50:50. Filled *independently*, "New Angeles" and "Los York" appear half the time. Fix one word first, and the second is certain. Every extra step buys back some of this dependence.

**Speed.** Ordinary writing needs $n$ passes over one token each. Diffusion needs $T$ passes over a block of $B$ tokens. On a GPU a pass over 64 tokens takes hardly longer than one over a single token, because the time goes into loading the weights. With $B=64$ and $T=16$, the gain is at most

$$
\frac BT=4
$$

**In total work** it loses: $T\cdot B=1{,}024$ token passes for 64 tokens. So it helps most when few people use the machine at once. Under full load, the processor itself becomes the limit and the advantage shrinks.
# wrong
> It is image diffusion applied to letters.

The spirit is the same, the mechanics differ. A picture can be slightly noisy. A word can't be slightly "cat". So most of these models hide words and uncover them, and there is no gradual noise.
