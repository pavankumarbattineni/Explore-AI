# plain
A newspaper is expensive before the first copy is sold. Journalists, printing press, everything. After that each copy costs only paper. So the question is always: how many do you sell?

With AI it's the same. The **training** is the printing press: paid once, up to hundreds of millions of dollars. Each **answer** afterwards costs fractions of a cent.

Yet these fractions add up. A widely used model spends more on answering than its training ever cost.

Two developments run against each other. The same quality gets cheaper by a multiple each year. And we use so much more of it that the bill, and the power consumption, still rise.
# how
### What does training cost?
Studies estimate that the cost of the largest training runs has grown by a factor of 2.4 per year since 2016[^2405.21015]. Roughly half is the chips, a third or more the staff, and energy only a few per cent.

Careful with single numbers: "6 million dollars" usually means *only* the last run at rental prices. Failed attempts, data, staff and the purchase of the chips are missing.

### What determines the price of an answer?
| Lever | Effect |
|---|---|
| **Size of the model** | With [mixture of experts](topic:mixture-of-experts), only the active part counts |
| **Input or output?** | Output costs about 3 to 6 times as much, since it's written [word by word](topic:kv-cache) |
| **Thinking** | [Reasoning](topic:reasoning-models) multiplies the output |
| **[Cache](topic:cache-engineering)** | Repeated input costs about a tenth |
| **Utilisation** | [Batching](topic:serving-systems): a full chip divides its cost among many |
| **[Quantization](topic:quantization)** | Less memory, faster |
| **Time** | Overnight processing usually costs half |

### Saving money as a user
```steps
Measure: Which requests cause the cost? Usually a few kinds.
Shorten: Leave out unnecessary context, limit the length of the answer.
Arrange: Put the part that stays the same at the beginning, for the cache.
Route: Easy things to a small model, hard ones to a large one.
Check: Calculate the cost per success, not per token.
```

See [model gateways](topic:model-gateways) and [choosing a model](topic:choosing-a-model).

### Energy and water
| What | Order of magnitude |
|---|---|
| **An ordinary text answer** | A fraction of a watt-hour, according to several providers in 2025 around 0.2 to 0.3 Wh |
| **Long thinking, agents** | 10 to 100 times as much |
| **A picture** | Often a few watt-hours or less |
| **A video** | Much more, strongly dependent on length |
| **All data centres worldwide** | Around 1.5% of electricity in 2024, rising quickly. AI is a growing part of it |

For comparison: boiling a litre of water takes around 100 Wh. So a single question hardly matters, but hundreds of billions do, and above all *locally*, where a data centre burdens the grid and the water supply.

An early study drew attention to the energy consumption of language research in 2019[^1906.02243]. Its best-known figure applied to an unusually elaborate search, not to a normal training.

### Who earns?
Chip makers, clouds, model providers and applications share the money very unevenly, and many model providers still spend more than they take in. It's open whether the enormous investments will pay off.
# maths
**Cost per token** from the rent of a chip:

$$
\frac{\text{price per hour}}{\text{tokens per second}\cdot3600}
$$

At \$3 per hour and 2,000 tokens per second (all users together): \$0.42 per million. With only 10% utilisation \$4.17. Utilisation counts as much as the chip.

**Energy per answer:**

$$
E=\frac{P\cdot t}{\text{answers in parallel}}\cdot\text{overhead}
$$

A chip with 700 W, 10 seconds, 50 at once: 140 joules. With the server and cooling (factor 1.8) it's 252 J $=0.07$ Wh. An answer with 20 times as many tokens: 1.4 Wh.

**When does training pay for itself?** With a fixed cost $F$, price $v$ and cost $c$ per million tokens:

$$
n=\frac F{v-c}
$$

\$100 million, price \$3, cost \$1: 50 trillion tokens. With 1 billion requests a day of 1,000 tokens each, after 50 days. If the price falls by a factor of 3 in that time, it looks very different.

**Why consumption rises in spite of falling prices** (the Jevons effect). With a price elasticity of $-1.5$, demand multiplies by $10^{1.5}=31.6$ when the price falls to a tenth. Spending goes up to 3.2 times.
# wrong
> Every question to the AI uses up a bottle of water.

Such figures depend on the model, the place, the season, and on whether the power station's water is counted. For normal answers newer measurements are far below that. Ask what's included before you pass it on.
