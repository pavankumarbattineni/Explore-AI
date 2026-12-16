# plain
"It will rain" is less useful than "there is a 70% chance of rain". With the second you can decide whether to carry an umbrella.

**Probabilistic models** always answer like that. They start with a story of how the data came about: there are two kinds of customer, each behaves in its own way, and we see only the purchases. Then they work backwards. Given what we saw, which story is likely, and how sure can we be?

The **Bayesian** version adds something natural. You begin with a belief, see evidence, and update. A few observations move you a little. Many move you a lot.

This is slower than the methods that only return an answer. It is worth it when data is scarce, when mistakes are expensive, and when "I don't know" is a valuable reply.
# how
### Models worth knowing
| Model | The story it tells | Used for |
|---|---|---|
| **Naive Bayes** | Given the class, every feature is independent | Fast text filters |
| **Gaussian mixture** | The data is several overlapping bells | Soft clustering |
| **Hidden Markov model** | Hidden states follow each other and produce what we see[^10.1109/5.18626] | Speech, DNA, regimes in markets |
| **Kalman filter** | The same with smooth states and bell-shaped noise | GPS, tracking, robots |
| **Bayesian network** | Causes and effects as a graph | Diagnosis, risk |
| **Gaussian process** | A probability over whole functions | Few, expensive measurements |
| **Normalising flow** | A simple bell, bent step by step into the shape of the data | Exact probabilities, physics |
| **Hierarchical model** | Groups are different but related | Schools, shops, clinical trials |

### Finding the answer
Exact answers exist only for simple cases. Otherwise:
- **Maximum likelihood** picks the parameters that make the data most likely.
- **Maximum a posteriori** adds a prior belief.
- **Expectation-maximisation** alternates between guessing the hidden part and updating the model[^10.1111/j.2517-6161.1977.tb01600.x].
- **Markov chain Monte Carlo** wanders through possible answers and stays longer where they fit. Hamiltonian Monte Carlo does it with momentum.
- **Variational inference** fits a simple distribution to the complicated one. Faster, less exact.

### Two kinds of not knowing
**Aleatoric** uncertainty is in the world: the next throw of a die. More data doesn't remove it. **Epistemic** uncertainty is in you, and more data does. Ensembles of models and Bayesian *neural* networks try to tell them apart: where the members disagree, knowledge is missing. [Conformal prediction](topic:tabular-time-series) doesn't separate the two. It gives a range that covers both.

### Cause and effect
Correlation is not enough to decide what to *do*. **Causal** models draw which variable influences which, so that you can ask what would happen if you intervened. Randomised experiments remain the cleanest way to find out.

[PyMC](tool:pymc) lets you write the story in Python and samples the answer. [statsmodels](tool:statsmodels) covers the classic ones.
# maths
**Bayes' rule for parameters:**

$$
P(\theta|D)\propto P(D|\theta)\,P(\theta)
$$

Posterior equals likelihood times prior, up to a constant.

**A coin, worked out.** Believe beforehand $\theta\sim\text{Beta}(a,b)$. After $h$ heads and $t$ tails the posterior is $\text{Beta}(a+h,\,b+t)$, with mean

$$
\frac{a+h}{a+b+h+t}
$$

With $a=b=2$ and three heads in three throws, the estimate is $5/7=0.71$. Maximum likelihood says $1.0$: this coin can never show tails. After 300 heads in 300 throws both agree.

**Naive Bayes** for class $c$ and words $w_i$:

$$
P(c|w)\propto P(c)\prod_iP(w_i|c)
$$

A word never seen in a class would make the product zero, so add 1 to every count. Work with sums of logarithms, because the product of hundreds of small numbers underflows.

**A hidden Markov model** factorises as

$$
P(x,z)=P(z_1)\prod_{t>1}P(z_t|z_{t-1})\prod_tP(x_t|z_t)
$$

With $K$ states and $T$ steps there are $K^T$ possible paths. The forward and Viterbi algorithms need only about $K^2T$ operations, because the future depends on the past only through the current state. For $K=10$ and $T=100$: ten thousand, in place of $10^{100}$.
# wrong
> Bayesian methods are subjective, so they aren't scientific.

The prior is written down where everyone can see and question it. Other methods make assumptions too, only less visibly. With enough data, reasonable priors lead to the same conclusion.
