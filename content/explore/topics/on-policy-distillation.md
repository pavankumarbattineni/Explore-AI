# plain
You can study a chess champion's games for years. But the champion never gets into the messy positions *you* end up in. So at the decisive moment you still don't know what to do.

Better: you play yourself, and the champion looks over your shoulder. At every move they say what they would have done there.

That is the idea of **on-policy distillation**. Ordinary [distillation](topic:distillation) lets the small model copy texts of the large one. Here the small model writes itself, mistakes included, and the large one judges every single word. So it learns above all what it needs: to get out of its own mistakes.

In 2026 this became a regular step in making language models. It's cheaper than reinforcement learning, because there's a comment on every word and not just one mark at the end.
# how
```steps
Write: The pupil answers a prompt in its own words.
Comment: The teacher states its probabilities for every position of this text.
Adjust: The pupil moves its probabilities towards the teacher's.
Repeat: With new texts, because the pupil has changed by now.
```

### The three ways to learn compared
| | Whose text? | Feedback | Danger |
|---|---|---|---|
| **[Distillation](topic:distillation)** | The teacher's | Per token | Doesn't know its own mistakes |
| **[Reinforcement learning](topic:grpo)** | The pupil's | One mark at the end | Slow, noisy |
| **On-policy distillation** | The pupil's | Per token | Hardly gets past the teacher |

The method was described for language models in 2023[^2306.13649]. It can mix the teacher's and the pupil's texts, and use different distances between the two.

### Variants
| Variant | The teacher is… |
|---|---|
| **Large to small** | a bigger model |
| **Several specialists to one** | one model each for maths, code and dialogue, combined into one |
| **Self-distillation with a hint** | the same model, but it was shown the solution or an error message[^2601.20802] |
| **Without any supervision** | the same model, shown the solution that most of its own attempts agree on[^2608.06296] |
| **With protected variety** | the same model with sharpened marks, held back where the pupil's answers would all become alike and training would collapse[^2612.09310] |

The second variant is practical in industry. Every team trains its specialist separately, and at the end they are merged into one model. [DeepSeek-V4](model:deepseek-v4-pro) was made like this: the stage took the place of a mixed round of reinforcement learning[^2606.19348].

### What to look out for
- Both usually need the **same tokenizer**, or the positions don't match.
- Teacher and pupil should **think in a similar way**, and the teacher must be able to do something the pupil hasn't seen yet. A higher score alone isn't enough[^2604.13016].
- The teacher has to compute along with every text. It only reads and doesn't write, so this is fast.
- Combine it with reinforcement learning if the pupil is to surpass the teacher.

A survey puts the many variants in order[^2604.00626].
# maths
**The goal** is the reverse KL divergence on the pupil's own texts:

$$
L=\mathbb E_{y\sim\pi_S}\Big[\sum_t\log\pi_S(y_t|y_{<t})-\log\pi_T(y_t|y_{<t})\Big]
$$

**One position by hand.** Pupil $(0.6,\,0.3,\,0.1)$, teacher $(0.7,\,0.25,\,0.05)$:

$$
0.6\ln\tfrac{0.6}{0.7}+0.3\ln\tfrac{0.3}{0.25}+0.1\ln\tfrac{0.1}{0.05}=-0.092+0.055+0.069=0.032
$$

**Like reinforcement learning, but with a mark per word.** Read

$$
r_t=\log\pi_T(y_t|\cdot)-\log\pi_S(y_t|\cdot)
$$

as a reward. A word the teacher finds more likely than the pupil does earns plus points, every other word minus points. An answer of 500 tokens gives 500 pieces of information, where reinforcement learning gives one.

**Why copying alone isn't enough.** Suppose a pupil trained on the teacher's texts errs with probability $\varepsilon$ per step, and after an error finds itself in unknown territory where it keeps erring. Over $T$ steps the expected number of mistakes is up to

$$
\sum_{t=1}^{T}\varepsilon\,(T-t+1)\approx\tfrac12\,\varepsilon\,T^2
$$

Someone who has practised getting back makes about $\varepsilon T$. For $\varepsilon=0.1\%$ and $T=1{,}000$ that is 500 against 1.
# wrong
> It's ordinary distillation with a new name.

The difference lies in *whose text* is being learned from. In ordinary distillation the pupil reads model answers. Here it's corrected on its own.
