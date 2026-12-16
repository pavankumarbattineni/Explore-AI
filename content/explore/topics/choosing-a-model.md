# plain
Nobody buys a lorry to fetch bread rolls. And nobody moves house with a bicycle. First you think about the *journey*, then about the vehicle.

With AI many do it the other way round. They ask "Which is the best model?", take the most expensive one and wonder about the bill. Or they choose by a ranking that measures something quite different from what they need.

The good news: for most tasks there are several models that are good enough today. You don't have to find the best one. You have to find one that does *your* task reliably, quickly enough and at a price you can live with.

You find that out in an afternoon.
# how
### The method
```steps
Task: Write down 30 to 50 real examples and what a good answer looks like.
Limits: Data protection, speed, languages, licence, inputs. This eliminates most.
Upwards: Try a strong model first. Can it be solved at all?
Downwards: Try smaller ones until the quality drops.
Calculate: Cost per success, with mistakes and rework.
Second: Choose a replacement in case the first fails or is withdrawn.
Repeat: Every three to six months with the same examples.
```

### First: do you need a language model at all?
| Task | Often better |
|---|---|
| Predict numbers from a table | [Tree ensembles](topic:tree-ensembles) |
| Fixed rules | Ordinary program |
| Find something | [Search](topic:retrieval) |
| Sort millions of texts into 5 groups | Small classifier |
| Arithmetic | Calculator as a [tool](topic:tool-calling) |

### What suits what?
| Need | Look for |
|---|---|
| **Simple and in large quantities** (sort, extract) | Small, fast model |
| **Everyday work** (write, summarise) | Medium size |
| **Programming, long tasks** | Strong model with good tool use |
| **Mathematics, planning** | [Reasoning model](topic:reasoning-models) |
| **Conversation by voice** | Low delay, see [voice agents](topic:realtime-voice) |
| **Confidential data** | [Local](topic:running-models-locally) or contractually protected cloud |
| **Very long documents** | Long context *and* a test of whether it uses it, see [long context](topic:long-context) |
| **Special field or tone** | [Fine-tuning](topic:lora) a small model |

### Open or closed?
| | **Open weights** | **Closed, by API** |
|---|---|---|
| Control | Full, never vanishes | Provider can change or withdraw it |
| Data | Stay with you, if self-hosted | Depends on the contract |
| Effort | Servers, maintenance, knowledge | None |
| Top performance | Close behind | Mostly ahead |
| Price | Cheap with high utilisation | Cheap with little use |

Expect closed models to be switched off one day, sometimes with three months' notice. OpenAI, for example, publishes [a list of dates](https://developers.openai.com/api/docs/deprecations).

More under [open models](topic:open-weight-movement). Read the licence: "open" doesn't always mean "commercial use permitted".

### Combine instead of choosing
**Same model, different effort:** many models let you set how long they think. Low is often enough, see [reasoning models](topic:reasoning-models). **Routing:** easy questions to the small one. **Cascade:** the small one starts, and if it's unsure the large one takes over. **Division of labour:** the large one plans, small ones carry out. See [model gateways](topic:model-gateways).

### Sources for a shortlist
[Artificial Analysis](tool:artificial-analysis) compares quality, price and speed. The [model catalogue](/explore/models) on this site shows dates, sizes and licences. Be careful with well-known tests: some have leaked or contain mistakes, see [evaluating models](topic:llm-evaluation). All of this makes a shortlist. The decision is made by your examples.
# maths
**Cost per success.** With cost $c$ per attempt, success rate $p$ and cost $r$ for a failure (somebody has to repair it):

$$
K=\frac{c+(1-p)\,r}{p}\quad\text{or, if a person finishes it,}\quad K=c+(1-p)\,r
$$

| Model | $c$ | $p$ | $r$ | $K=c+(1-p)r$ |
|---|---|---|---|---|
| Small | \$0.002 | 85% | \$2 | \$0.302 |
| Large | \$0.05 | 97% | \$2 | \$0.11 |
| Small, errors don't matter | \$0.002 | 85% | \$0 | \$0.002 |

With expensive mistakes, the model that's 25 times as dear is the cheaper one. With harmless ones it's the other way round.

**Cascade.** The small one solves 70% by itself and *recognises* the rest. Then the cost is $0.002+0.3\cdot0.05=\$0.017$, a third of the large one. But if it doesn't notice a tenth of its errors, they slip through.

**Weighing up with points.** Score each criterion from 0 to 10 and calculate $\sum_iw_is_i$. Do that only *after* the hard limits. A model that's not permitted doesn't become permitted through a good price.

**Is the difference real?** On 50 examples, 44 right against 41 right is 88% against 82%. The uncertainty is around ±9 to 11 points. So don't decide by that, but by price, speed, and by *which* mistakes they make.
# wrong
> The newest model is automatically the best choice.

It may be dearer, slower or differently behaved, and your tried and tested instructions may suddenly work worse. Change when your own examples say so.
