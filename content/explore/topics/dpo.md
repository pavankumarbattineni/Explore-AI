# plain
Suppose you want a model to prefer good answers. You show people two answers to the same question and ask which is better. Now you have thousands of such choices. How do you teach them?

The older way takes two steps. Train a second model to act as a judge that imitates those people. Then let the assistant write answers and reward it when the judge is pleased. It works, but it needs several models in memory and careful tuning.

**Direct preference optimization**, or DPO, drops the judge. It takes each pair and tells the model directly: make this one a little more likely and that one a little less likely. A copy of the original model serves as an anchor, so that it does not drift too far.

The surprise is that this shortcut isn't a rough approximation of the older goal. Under the same assumptions, the mathematics leads to the same best model. Training became simple enough for small teams, and many open models have used it since.
# how
You need two things: a model that already follows instructions, and a set of triples with a prompt, a chosen answer and a rejected answer.

For each triple, compute how much more likely each answer has become *compared with the frozen reference model*. The loss is small when the chosen answer has gained more than the rejected one.

```lab
preference
```

### DPO or a reward loop?
| | Reward model and PPO | DPO |
|---|---|---|
| Models in memory | Up to four | Two |
| Writes new answers while training | Yes | No |
| Can find better answers than those in the data | Yes | No |
| Difficulty | High | Low |

### The family
- **IPO** limits how far it trusts clear-cut data[^2310.12036].
- **KTO** needs only a thumbs up or down, not pairs[^2402.01306].
- **ORPO** joins fine-tuning and preferences in one stage and needs no reference model[^2403.07691].
- **SimPO** also drops the reference and corrects for length[^2405.14734].

- **CPO** pushes away from translations and answers that are good but not perfect.
- **Step-DPO** compares single steps of a calculation, not whole answers.
- **Online and iterative DPO** let the current model write new pairs, so that it can explore after all.
- **Self-rewarding** models judge their own pairs.
- **RRHF and listwise methods** learn from a ranking of several answers at once.

### Where do the pairs come from?
| Source | Strong at | Weak at |
|---|---|---|
| **People** | Real taste | Slow, expensive |
| **A stronger model as judge** | Large quantities | Passes on its [preferences](topic:llm-as-judge) |
| **Checked results** | Maths and code | Only where something can be checked |
| **Edits** | The draft is rejected, the corrected version chosen | Needs people who edit |

### What to watch
- Both answers can become *less* likely while the gap grows. Log both, not only the loss.
- If chosen answers are usually longer, the model learns to be long.
- Use pairs close to the model's own style. Pairs from a very different model teach less.

[TRL](tool:trl) has a ready trainer, and [LLaMA-Factory](tool:llama-factory) and [Axolotl](tool:axolotl) wrap it in a configuration file.
# maths
**Goal.** Maximise reward while staying near a reference[^2305.18290]:

$$
\max_\pi\ \mathbb{E}_{y\sim\pi}[r(x,y)]-\beta\,D_{KL}(\pi\,\Vert\,\pi_{ref})
$$

**Step 1: the best policy.** For one prompt $x$, set the derivative with respect to each $\pi(y|x)$ to zero, under the condition that probabilities sum to 1:

$$
r(x,y)-\beta\left(\log\frac{\pi(y|x)}{\pi_{ref}(y|x)}+1\right)-\lambda=0
\ \Rightarrow\
\pi^*(y|x)=\frac{\pi_{ref}(y|x)\,e^{r(x,y)/\beta}}{Z(x)}
$$

$Z(x)$ sums over every possible answer, so it cannot be computed.

**Step 2: solve for the reward.**

$$
r(x,y)=\beta\log\frac{\pi^*(y|x)}{\pi_{ref}(y|x)}+\beta\log Z(x)
$$

**Step 3: use the preference model.** Bradley and Terry say the winner is chosen with probability $\sigma(r_w-r_l)$. In the difference, $Z(x)$ cancels, because it depends only on the prompt. What remains can be computed:

$$
L=-\log\sigma\!\left(\beta\log\frac{\pi_\theta(y_w|x)}{\pi_{ref}(y_w|x)}-\beta\log\frac{\pi_\theta(y_l|x)}{\pi_{ref}(y_l|x)}\right)
$$

**Check.** At the start $\pi_\theta=\pi_{ref}$, both ratios are 1, and $L=-\log\sigma(0)=\ln2=0.693$. A first loss far from this value points to a mistake.

**Gradient.** With $u$ the argument of $\sigma$, $\partial L/\partial u=-(1-\sigma(u))$. Pairs the model already gets right hardly push, and confident mistakes push hardest.
# wrong
> DPO is the same as RLHF, only cheaper.

The target is the same on paper. In practice DPO learns from fixed pairs and cannot explore, so it may miss better answers that a model training on its own samples would find.
