# plain
You can use AI without any maths. To understand why it works, four small toolkits cover almost everything, and none of them needs genius.

**Vectors** describe things as lists of numbers. A song could be its tempo, its loudness and its mood. Similar songs have similar lists.

**Slopes** tell you which way to nudge. If turning a dial a little to the right makes the error smaller, turn it right.

**Probability** deals with not being sure. A model never says "the next word is *table*". It says 42%.

**Information** measures surprise. "The sun rose" tells you nothing. "It snowed in the desert" tells you a lot.

Put together: describe things as vectors, predict with probabilities, measure the surprise, follow the slope to make it smaller. That is the training of a language model.
# how
| Toolkit | What to know | Where you meet it |
|---|---|---|
| **Linear algebra** | Vectors, matrices, dot products, matrix multiplication, rank, eigenvectors, SVD | [Embeddings](topic:embeddings), [attention](topic:attention), [LoRA](topic:lora) |
| **Calculus** | Derivatives, partial derivatives, gradients, chain rule | [Backpropagation](topic:backpropagation), [optimisers](topic:optimizers) |
| **Probability** | Distributions, conditional probability, expectation, Bayes, maximum likelihood | [Sampling](topic:decoding), [diffusion](topic:diffusion) |
| **Information theory** | Entropy, cross-entropy, KL divergence, mutual information | Every [training loss](topic:next-token-prediction), [DPO](topic:dpo) |
| **Statistics** | Mean, variance, confidence intervals, tests | [Judging results](topic:llm-evaluation) |
| **Optimisation** | Convexity, constraints, Lagrange multipliers | Derivations, [PPO](topic:ppo) |
| **Numbers in computers** | Floating point, rounding, overflow | [Precision](topic:low-precision-training), [quantization](topic:quantization) |

### How much for which goal?
- **Using AI tools:** none of it.
- **Building products:** averages, percentages, and how to tell luck from improvement.
- **Reading papers:** the first three rows[^1802.01528].
- **Training models:** all of it, at a working level.

### Reading a formula without fear
1. Find the output on the left.
2. Give every symbol its **shape**: number, vector or matrix.
3. Read sums as loops. $\sum_i$ means "for each $i$, add up".
4. Put in tiny numbers and work it out by hand.
5. Write it in [NumPy](tool:numpy) and check that the shapes agree.

Shapes catch most mistakes. A $2\times3$ matrix times a $3\times4$ matrix gives $2\times4$, and any other order is an error. [Dive into Deep Learning](tool:d2l) explains each idea beside code that runs.
# maths
**Similarity.** The dot product

$$
a\cdot b=\sum_ia_ib_i=\lVert a\rVert\,\lVert b\rVert\cos\theta
$$

For $a=(1,2)$ and $b=(3,1)$: $a\cdot b=5$ and $\cos\theta=5/(\sqrt5\sqrt{10})=0.71$, an angle of 45°.

**Change.** The chain rule is all of backpropagation:

$$
\frac{dz}{dx}=\frac{dz}{dy}\cdot\frac{dy}{dx}
$$

**Belief.** Bayes' rule turns evidence into an updated belief:

$$
P(h|d)=\frac{P(d|h)\,P(h)}{P(d)}
$$

An illness affects 1 person in 100. A test finds 90% of cases and wrongly alarms for 5% of the healthy. After a positive test, the chance of being ill is $\frac{0.9\cdot0.01}{0.9\cdot0.01+0.05\cdot0.99}=0.154$. Only 15%, because the healthy are so many.

**Surprise.** An event of probability $p$ carries $-\log_2p$ bits. The average over a distribution is its **entropy**: a fair coin has 1 bit, a coin that lands heads 90% of the time has $0.47$.

**Cross-entropy** is the average surprise if you believed $q$ while the truth is $p$:

$$
H(p,q)=-\sum_xp(x)\log q(x)=H(p)+D_{KL}(p\,\Vert\,q)
$$

$H(p)$ is fixed by the world. Training can only make the second part smaller, and it is zero exactly when $q=p$.
# wrong
> You need advanced mathematics before you can start.

School algebra and patience are enough for the ideas on this site. Learn each piece when you need it, with a concrete example in front of you.
