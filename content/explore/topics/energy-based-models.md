# plain
Let a marble go on a bumpy surface and it rolls into the nearest hollow. Now imagine that each hollow is a memory. Put the marble down near one, with a vague, half-forgotten hint, and it rolls to the complete memory.

That is the idea of an **energy-based model**. It gives every possible situation a number, its **energy**. Likely or sensible situations lie low, nonsense lies high. Learning means digging hollows where the data is. Remembering, or creating something new, means rolling down.

These networks come from physics, and they helped to bring neural networks back to life in 2006. Two of the people behind them, John Hopfield and Geoffrey Hinton, received the Nobel Prize in Physics in 2024.

Few are in use today in their first form. The idea of rolling downhill towards something sensible, however, is how many image generators work.
# how
| Model | Year | What it added |
|---|---|---|
| **Hopfield network** | 1982 | Memories as low points[^10.1073/pnas.79.8.2554] |
| **Boltzmann machine** | 1985 | Randomness and hidden units, so it can learn a distribution[^10.1207/s15516709cog0901_7] |
| **Restricted Boltzmann machine** | 1986 on | No links inside a layer, so it is trainable in practice |
| **Deep belief network** | 2006 | Several stacked, trained one layer at a time[^10.1162/neco.2006.18.7.1527] |
| **Modern Hopfield network** | 2020 | Far greater memory, and an update that equals attention[^2008.02217] |

### How a Hopfield network remembers
Each unit is on or off. Units that were on together in a stored pattern support each other. Start with a damaged pattern, let each unit follow the vote of the others, and the pattern repairs itself. Store too many, and they blur into false memories.

### How these models are trained
The aim is low energy on real data and high energy elsewhere. "Elsewhere" is the difficulty, because it is everything else.
- **Contrastive divergence** starts from real data, takes a few random steps, and raises the energy of where it ends up.
- **Score matching** learns only the *slope* of the energy, which needs no total.
- **Noise-contrastive estimation** learns to tell data from noise.

### How you get a sample
**Gibbs sampling** updates one unit after another. **Langevin dynamics** rolls downhill with a little random shaking, which keeps it from getting stuck in the first hollow.

### Where the idea lives today
- [Diffusion models](topic:diffusion) learn the slope of a log-probability at many noise levels and follow it to more likely places. That means uphill in probability, downhill in energy.
- [Attention](topic:attention) is one step of a modern Hopfield network: the query is the hint, the keys are the memories.
- **JEPA** models in [world modelling](topic:world-models) score how well two views fit together, without rebuilding every pixel.
- **Equilibrium matching** (2025) makes pictures by rolling down *one* fixed landscape, without the noise levels of diffusion[^2510.02300].
- **Energy-based Transformers** (2025) score how well a possible answer fits the question, and improve the answer step by step until the score is good. They did well in their authors' tests, on small models[^2507.02092]. [Reasoning](topic:reasoning-models) by verifying is the hope behind them.
# maths
**Hopfield energy.** For units $s_i=\pm1$ with symmetric weights $w_{ij}$ and $w_{ii}=0$:

$$
E(s)=-\tfrac12\sum_{i,j}w_{ij}\,s_is_j
$$

Setting one unit to $s_i=\text{sign}\big(\sum_jw_{ij}s_j\big)$ never raises $E$. There are finitely many states, so it must come to rest.

**Storing.** For patterns $\xi^1,\dots,\xi^P$ over $N$ units:

$$
w_{ij}=\frac1N\sum_{\mu}\xi_i^\mu\xi_j^\mu
$$

"Units that fire together, wire together." It works up to about $0.14N$ random patterns: 140 for 1,000 units.

**Small example.** Store $\xi=(1,1,-1)$ and drop the factor $\frac1N$: $w_{12}=1$, $w_{13}=w_{23}=-1$. Start with the damaged $(1,-1,-1)$. Unit 2 hears $w_{12}s_1+w_{23}s_3=1+1=2>0$ and flips to $+1$. Memory restored, and the energy fell from $1$ to $-3$.

**From energy to probability:**

$$
P(s)=\frac{e^{-E(s)}}{Z},\qquad Z=\sum_{s'}e^{-E(s')}
$$

$Z$ runs over all $2^N$ states and can't be computed. But the **score**, the slope of the log-probability, doesn't contain it:

$$
\nabla_x\log P(x)=-\nabla_xE(x)
$$

That one line is the bridge to diffusion models.
# wrong
> These models are only history.

The original networks mostly are. The central idea isn't: learn a landscape and roll towards what is likely. Diffusion models do exactly that, and attention can be read as a single step of remembering.
