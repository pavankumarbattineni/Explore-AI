# plain
A teacher changes the numbers in every exercise, so that pupils learn the method and not the answers. It makes homework harder. It makes the exam go better.

**Regularisation** does this to a model. Left alone, a large network may simply memorise its examples. So we make that harder on purpose: hide parts of the network, alter the pictures, stop early, or charge a price for large weights.

The result looks worse during training and works better on new data, which is the only thing that counts.

**Normalisation** is a neighbour with a different purpose. It keeps the numbers inside a network at a healthy size, so that training is stable. The two are often mentioned together because some normalisers do a little of both.
# how
### Against memorising
| Technique | What it does |
|---|---|
| **Weight decay (L2)** | Pulls all weights towards zero |
| **L1** | Pushes many weights to exactly zero |
| **Dropout** | Switches off random units at each step[^srivastava2014-dropout] |
| **Stochastic depth** | Skips whole layers at random |
| **Data augmentation** | Flips, crops, recolours, adds noise |
| **Mixup, CutMix** | Blends two examples and their labels |
| **Label smoothing** | Asks for 90% certainty, not 100% |
| **Early stopping** | Stops when validation error rises |
| **More data** | The strongest of all |

### Keeping numbers healthy
| Normaliser | Averages over | Typical use |
|---|---|---|
| **Batch norm** | The batch, per channel[^1502.03167] | Convolutional networks |
| **Layer norm** | The features of one example[^1607.06450] | Transformers |
| **RMSNorm** | The same, without subtracting the mean | Most recent language models |
| **Group norm** | Groups of channels | Vision with tiny batches |
| **Weight norm** | The weights, not the activations | Some generative models |

Batch norm behaves differently in training and in use: while training it uses the current batch, afterwards stored averages. Forgetting to switch modes is a classic bug. Layer norm has no such difference, which is one reason Transformers prefer it.

**Where it sits matters.** *Pre-norm* normalises before each block and trains deep stacks reliably. *Post-norm* does it after, and needs careful warm-up.

**Do you need it?** A study of 2025 replaced the normalisers in Transformers by a simple squashing function with a learned scale, and did as well or better in its own tests[^2503.10622]. Normalisation is still the rule in practice.

### What large language models do
They see most of their text only once or a few times, so there is little to memorise by repetition. They use weight decay, little or no dropout, and careful [removal of duplicates](topic:training-data). When fine-tuning on a small set, dropout and early stopping become useful again.

### Grokking
In small experiments a network first memorised, and long after its training score was perfect it suddenly began to generalise[^2201.02177]. Weight decay made this happen sooner. It shows that a perfect training score doesn't mean that learning has ended.
# maths
**Weight decay.** Add a price for large weights:

$$
L'(\theta)=L(\theta)+\frac\lambda2\lVert\theta\rVert^2
$$

The gradient gains $\lambda\theta$, so with plain SGD every step first multiplies the weights by $(1-\eta\lambda)$. Seen as probability, it is the same as assuming beforehand that weights follow a bell curve around zero.

**Dropout keeps the average.** Keep each activation $a$ with probability $p$ and divide it by $p$:

$$
\mathbb E\Big[\frac mp\,a\Big]=\frac{p\cdot a+(1-p)\cdot0}{p}=a
$$

In use, nothing is dropped and no correction is needed.

**Normalising.** For features $x_1,\dots,x_d$ of one example:

$$
\text{LayerNorm}(x)=\gamma\odot\frac{x-\mu}{\sqrt{\sigma^2+\epsilon}}+\beta,\qquad
\text{RMSNorm}(x)=\gamma\odot\frac{x}{\sqrt{\frac1d\sum_ix_i^2+\epsilon}}
$$

The learned $\gamma$ and $\beta$ let the network undo it where that helps.

**Example.** For $x=(1,2,3)$: $\mu=2$ and $\sigma^2=\frac23$, so layer norm gives $(-1.22,\,0,\,1.22)$. The root mean square is $\sqrt{14/3}=2.16$, so RMSNorm gives $(0.46,\,0.93,\,1.39)$.
# wrong
> Regularisation helps the model fit the training data.

It does the opposite. It makes the training score worse on purpose so that the score on new data gets better. If both are already poor, the model is too simple, and more regularisation makes it worse.
