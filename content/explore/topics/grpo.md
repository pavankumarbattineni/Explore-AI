# plain
A class gets a difficult problem, and everybody hands in eight attempts. Nobody asks what a *typical* result would have been. You simply compare the eight: those better than the average are encouraged, the others are not.

That is **GRPO**. Earlier methods needed an additional network that estimates how hard a task is. GRPO replaces it by the group itself.

It works especially well where you can check the result: is the number right? Do the program's tests pass? Then no person and no judge model is needed, just a check. It's called reinforcement learning with **verifiable rewards**, RLVR.

In January 2025 this combination made headlines. DeepSeek-R1 had learned with it to think before answering, to doubt and to start again, without anyone showing it how. Since then nearly all reasoning models have been trained in this way.
# how
```lab
grpo
```

```steps
Ask: Take one task whose result can be checked.
Try: Let the model write a group of attempts, say 8 or 16.
Check: Right or wrong, by comparison, tests or a proof checker.
Compare: Subtract the group's average and divide by its spread.
Learn: Make the better ones more likely, with a brake as in PPO.
```

Introduced for mathematics[^2402.03300], made famous by [DeepSeek-R1](model:deepseek-r1)[^2501.12948].

### What can be checked?
| Field | Check |
|---|---|
| Mathematics | Final result, or a formal proof in [Lean](topic:ai-for-maths) |
| [Programs](topic:code-generation) | Tests pass |
| SQL | Same result table |
| Format | Valid JSON, all fields present |
| Puzzles and games | The rules |
| Open questions | No check, but a [rubric](topic:reward-models) as a substitute |

### The descendants
| Method | Improvement |
|---|---|
| **DAPO** | Doesn't cap rare tokens too strictly, drops groups without information, corrects for length[^2503.14476] |
| **GSPO** | Judges whole answers and not single tokens. Steadier for [expert models](topic:mixture-of-experts)[^2507.18071] |
| **SAPO** | Weakens outliers gently where GRPO and GSPO cut them off hard[^2511.20347] |
| **Dr. GRPO** | Removes a bias towards longer wrong answers[^2503.20783] |
| **RLOO, REINFORCE++** | Simple relatives with a similar effect |

### What to watch
- **Difficulty.** If all attempts are right or all wrong, nothing is learned. Choose tasks the model solves *sometimes*.
- **Cheating.** Guessing the result, or changing the tests. See [RL environments](topic:rl-environments).
- **Language.** R1-Zero mixed languages in its thoughts until examples were added.
- **Time.** Most of it goes into *writing* the attempts. Fast [inference](topic:inference) decides.

### Does it create new abilities?
That is disputed. One much-noticed study finds that it mostly makes a base model's existing abilities dependable: given enough attempts, the untrained model solved even more[^2504.13837]. Another sees new solutions after long training, also where the base model failed at every attempt[^2505.24864].

A large series of experiments with over 400,000 GPU hours adds that many of these details mainly change how *fast* a model learns, and less how good it becomes in the end[^2510.13786].

### Tools
[TRL](tool:trl) for getting started, [verl](tool:verl), [slime](tool:slime) and [AReaL](tool:areal) for large runs, [ART](tool:art) for agents.
# maths
**The advantage in a group** of $n$ attempts with rewards $r_i$:

$$
\hat A_i=\frac{r_i-\bar r}{\sigma_r+\varepsilon}
$$

**Worked example.** Two of eight are right, $r=(1,1,0,0,0,0,0,0)$. Mean $\bar r=0.25$ and spread $\sigma_r=\sqrt{0.25\cdot0.75}=0.433$. The right ones get $+1.73$, the wrong ones $-0.58$. The sum is zero: $2\cdot1.73-6\cdot0.58\approx0$.

If seven of eight are right, the single wrong one gets $-2.65$ and each right one $+0.38$. Whatever is *unusual* in the group pulls hardest.

**The loss** with $\rho_{i,t}$ as in [PPO](topic:ppo), averaged over the answer's tokens:

$$
L=-\frac1n\sum_{i=1}^n\frac1{T_i}\sum_{t=1}^{T_i}\min\big(\rho_{i,t}\hat A_i,\;\text{clip}(\rho_{i,t},1\pm\epsilon)\hat A_i\big)+\beta\,D_{KL}
$$

The division by $T_i$ weakens the pull per token in long answers. So a long *wrong* answer is punished less per token than a short one. That is the length bias Dr. GRPO removes.

**Which tasks teach something?** If a single attempt succeeds with probability $p$, the group is mixed with probability

$$
1-p^n-(1-p)^n
$$

For $n=8$: 99% at $p=0.5$, but only 8% at $p=0.01$. Too hard tasks waste 92% of the computing time.
# wrong
> Reinforcement learning creates reasoning out of nothing.

The base model must already find a right answer now and then, or there is nothing to encourage. The method strengthens what works. How much genuinely new ability arises is under investigation.
