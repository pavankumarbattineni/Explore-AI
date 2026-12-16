# plain
Every model has settings that nobody can calculate beforehand. How deep should the trees be? How fast should it learn? It's like an oven with ten dials, and each test bake takes an hour.

You could turn the dials by hand, taste, and turn again. **AutoML** gives that job to software. You say which dials exist and how far each may turn. It tries settings, learns which areas look promising, and abandons a cake that is clearly going wrong after ten minutes.

It can go further and choose the kind of model, prepare the columns, and combine several models into one.

What it can't do is decide what to bake. If the question is wrong or the data is poor, it will find the best possible answer to the wrong question.
# how
Settings chosen before training are **hyperparameters**, as opposed to the weights, which are learned.

### Searching for settings
| Method | Idea | When |
|---|---|---|
| **By hand** | Change one thing, look, think | Always first; it teaches you the problem |
| **Grid** | Every combination | One or two settings |
| **Random** | Random combinations | A strong, simple default |
| **Bayesian optimisation** | Model the results so far, try what looks promising or unknown | Each trial is expensive |
| **Successive halving, Hyperband** | Start many, keep the best half, give them more time | Early results say something |
| **Population-based training** | Copy good runs and alter them while they train | Large trainings, RL |
| **Evolutionary search** | [Mutate and select](topic:evolutionary-computation) | Odd, mixed spaces |

Bayesian optimisation and early stopping work well together, as in BOHB. [Optuna](tool:optuna) offers most of these in a few lines[^1907.10902].

### Searching for more than settings
- **Pipeline search** picks the cleaning steps, the features and the model together, as [TPOT](tool:tpot) and [H2O](tool:h2o) do.
- **Ensembling** trains several good model families and stacks them, with little search. [AutoGluon](tool:autogluon) showed how strong this is[^2003.06505].
- **Pretrained tabular models** need hardly any tuning. They [predict from your table at once](topic:tabular-time-series).
- **Neural architecture search** designs the network itself. The first versions trained thousands of networks[^1611.01578]. Later ones share weights between candidates (one-shot, DARTS) and cost far less.
- **Agents** now write and run the experiments themselves.

### Can a language model tune better?
For plain settings, not on its own. A study of 2026 gave classical methods and agents the same computing budget for tuning a small language model. The classical ones won, even against the best models of the time. Agents lost track of what they had already tried. Best of all was a mixture: the classical method keeps the books, and a language model suggests some of the trials[^2603.24647].

Agents are stronger where the search has no fixed dials. In a test of December 2026 with 48 open research questions, they found methods that beat the best published ones on nearly every task. Experts who read the results saw a few new ideas, but mostly a broad use of known ones, without asking why the older methods fell short[^2612.03329]. The rules below apply to agents too, and the danger of fooling yourself is greater.

### Doing it sensibly
1. Search on a **log scale** for rates and penalties: 0.0001, 0.001, 0.01.
2. Fix a budget, in trials or hours.
3. Set a final test set aside and never show it to the search.
4. Repeat the best setting with other random seeds. If the lead disappears, it was luck.
5. Keep every trial's settings and result. [Tracking tools](topic:mlops) do it for you.
# maths
**Why random beats grid.** Often only one or two settings matter. A grid of $9$ trials over two settings tries just $3$ different values of the one that counts. Nine random trials try $9$.

**How many random trials?** If a region covers a share $q$ of the space, then $n$ trials hit it at least once with probability

$$
1-(1-q)^n
$$

For the best 5%, 60 trials give $1-0.95^{60}=0.954$. That holds whatever the number of settings. It promises a *good* setting, not the very best.

**Where to look next.** Bayesian optimisation fits a model to past trials that predicts, for each setting $x$, an average $\mu(x)$ and an uncertainty $\sigma(x)$. With the best result so far $f^*$ (lower is better), the **expected improvement** is

$$
\text{EI}(x)=(f^*-\mu)\,\Phi(z)+\sigma\,\varphi(z),\qquad z=\frac{f^*-\mu}{\sigma}
$$

$\Phi$ and $\varphi$ are the normal distribution and its density. The first part rewards places that look good, the second places we know little about.

**The price of looking often.** Compare 100 settings that are all equally good, each measured with a random error of spread $\sigma$. The best of them will look about $2.5\,\sigma$ better than it is. The more you search, the more the winner's score flatters.
# wrong
> AutoML replaces data scientists.

It replaces one tedious part of the work. Asking the right question, getting honest data, choosing what counts as success and noticing when a result is too good are still yours.
