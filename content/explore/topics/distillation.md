# plain
A master doesn't only tell the apprentice "this is oak". They say: "This is oak. At first glance you could take it for chestnut. Never for pine." That says far more than the bare answer.

In **distillation** a small model learns from a large one in just this way. It doesn't only copy the right answer. It also copies how sure the large one was and which alternatives it considered.

The result is often astonishing. A model a tenth of the size keeps most of the abilities, runs faster and fits on a phone. Many of the small models you use are pupils of a big one.

It also works across company borders, and that's the cause of a dispute. Anyone who asks a rival's model a million questions and trains on the answers gets a cheap copy.
# how
### What the pupil learns from
| Kind | Material | Example |
|---|---|---|
| **Soft targets** | The teacher's complete list of probabilities[^1503.02531] | [DistilBERT](model:distilbert) |
| **Texts** | Answers the teacher has written | Most small chat models |
| **Explanations** | Detailed step-by-step explanations[^2306.02707] | Orca |
| **Solutions** | Long, checked chains of thought | The small [DeepSeek-R1](model:deepseek-r1) models |
| **Intermediate values** | Hidden layers and attention patterns | TinyBERT |
| **Own attempts** | The teacher comments on what the *pupil* wrote | [On-policy distillation](topic:on-policy-distillation) |
| **Many steps in one** | A slow method becomes a fast one | [Image generators](topic:diffusion) |

Probabilities need access to the model. Texts need only its interface.

### A typical recipe
```steps
Choose questions: As similar as possible to the pupil's later work.
Ask the teacher: Several answers per question.
Check: Keep only what's demonstrably right or judged good.
Train: Fine-tune the pupil, with a mixture of real data.
Measure: Against the teacher, and against the pupil without distillation.
```

### Distillation, pruning or quantisation?
| | Changes | Effort |
|---|---|---|
| **[Quantisation](topic:quantization)** | Fewer bits per number | Minutes |
| **[Pruning](topic:pruning-sparsity)** | Removes parts | Hours, plus retraining |
| **Distillation** | Trains a new, smaller model | Days |

They are often combined: prune first, then distil, and finally quantise.

### As an attack
Providers usually forbid using their output for competing models, and look for suspicious query patterns. Many therefore show only summaries of the thoughts. In August 2026 researchers showed that hidden reasoning could be extracted word for word even so, at three large providers[^2608.09867].

This became politics in 2026. Anthropic [accused](https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks) DeepSeek, Moonshot and MiniMax in February of questioning its models through about 24,000 false accounts, and [more companies](https://techcrunch.com/2026/09/10/anthropic-details-distillation-campaigns-from-alibaba-moonshot-ai-and-deepseek/), among them Alibaba, in September. Three US security agencies followed with [a joint warning](https://www.cisa.gov/news-events/cybersecurity-advisories/aa26-251a) that names six Chinese companies. China's embassy in Washington calls such accusations [entirely unfounded](https://www.implicator.ai/moonshot-denies-distilling-fable-and-credits-k3-gains-to-its-own-architecture/), and Moonshot denies having built its Kimi K3 this way. Little of the evidence is public, and we found no court ruling.

The accusers too call the method itself legitimate. Nearly every maker distils its own models. What's disputed is doing it secretly and against a provider's terms. See [Chinese labs](topic:chinese-labs).

### What else is passed on
A pupil can take on traits that nobody sees in the material. In an experiment a teacher that had been given a liking for owls wrote nothing but rows of numbers. The pupil trained on them liked owls too[^2507.14805]. This happened only when both came from the same base model. So filtering the texts isn't always enough.
# maths
**Softening with temperature.** Teacher scores $z=(5,3,-2)$ for husky, wolf, teapot:

| $T$ | Husky | Wolf | Teapot |
|---|---|---|---|
| 1 | 0.880 | 0.119 | 0.001 |
| 4 | 0.562 | 0.341 | 0.098 |

With $T=4$ it becomes clear that a wolf is much closer to a husky than a teapot is. That knowledge isn't in the label "husky".

**The loss** combines the truth with the teacher's view:

$$
L=\alpha\,\text{CE}(y,p_S)+(1-\alpha)\,T^2\,D_{KL}\big(p_T^{(T)}\,\Vert\,p_S^{(T)}\big)
$$

**Why $T^2$?** The gradient of the soft part for pupil score $v_i$ is, without the factor,

$$
\frac1T\big(p_{S,i}^{(T)}-p_{T,i}^{(T)}\big)\approx\frac1{T}\cdot\frac{v_i-z_i}{K\,T}
$$

for large $T$, with $K$ classes and centred scores. It shrinks like $1/T^2$. The factor restores the balance, whatever temperature you choose.

**Which direction of the KL?** $D_{KL}(p_T\Vert p_S)$ forces the pupil to cover *everything* the teacher considers possible, so it spreads itself thin. $D_{KL}(p_S\Vert p_T)$ allows it to pick one good answer and be good at that. For small pupils writing text the second is often better.
# wrong
> The pupil now understands as much as the teacher.

It imitates the teacher on questions like those in training. On unfamiliar ones the gap opens again, and a small model simply has less room for facts.
