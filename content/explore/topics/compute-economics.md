# plain
A newspaper is expensive before the first copy is sold. Journalists, printing press, everything. After that each copy costs only paper. So the question is always: how many do you sell?

With AI it's the same. The **training** is the printing press: paid once, up to hundreds of millions of dollars. Each **answer** afterwards costs fractions of a cent.

Yet these fractions add up. A widely used model spends more on answering than its training ever cost.

Two developments run against each other. The same quality gets cheaper very quickly: by one careful estimate, thirteen times cheaper each year. And we use so much more of it that the bill, and the power consumption, still rise.
# how
### What does training cost?
A study of 45 large models found that the cost of the biggest training runs grew by a factor of 2.4 per year from 2016 on[^2405.21015]. Language models alone grew faster: [about 3.5 times per year](https://epoch.ai/trends) since 2020, by the same research group. Of the whole development, roughly half goes on the chips, a third or more on the staff, and only a few per cent on energy.

Careful with single numbers: "6 million dollars" usually means *only* the last run at rental prices. Failed attempts, data, staff and the purchase of the chips are missing.

### What determines the price of an answer?
| Lever | Effect |
|---|---|
| **Size of the model** | With [mixture of experts](topic:mixture-of-experts), only the active part counts |
| **Input or output?** | Output costs about 3 to 6 times as much, since it's written [word by word](topic:kv-cache) |
| **Thinking** | [Reasoning](topic:reasoning-models) multiplies the output |
| **[Cache](topic:cache-engineering)** | Repeated input often costs a tenth or less |
| **Utilisation** | [Batching](topic:serving-systems): a full chip divides its cost among many |
| **[Quantization](topic:quantization)** | Less memory, faster |
| **Time** | Overnight processing usually costs half |

### How fast does it get cheaper?
There are two prices, and they get mixed up:

| Price | What happens to it |
|---|---|
| **The same ability** | Falls by about [47% per quarter](https://epoch.ai/publications/the-plunging-price-of-thought), or 13 times per year, measured from 2023 to 2026. What only the best model could do last year, a small one can often do today |
| **The newest model** | Doesn't fall in the same way. Some flagships of 2026 cost more per token than the ones before them, and they think for longer |

So waiting makes a task cheaper. Always using the best model doesn't.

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
| **An ordinary text answer** | A fraction of a watt-hour. Google [measured](https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference) 0.24 Wh for a typical Gemini answer in 2025, and OpenAI named a similar figure |
| **Long thinking, agents** | Often 10 to 100 times as much, in extreme cases thousands |
| **A picture** | Often a few watt-hours or less |
| **A video of a few seconds** | Often 20 to over 100 Wh, strongly dependent on length, sharpness and model |
| **All data centres worldwide** | [485 TWh](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary) in 2025, 17% more than the year before. The part built for AI grew by 50%. The International Energy Agency expects about 950 TWh in 2030, around 3% of the world's electricity |

For comparison: boiling a litre of water takes around 100 Wh. So a single question hardly matters, but hundreds of billions do, and above all *locally*, where a data centre burdens the grid and the water supply.

**Water** evaporates when data centres are cooled, and also in many power stations. Google names 0.26 millilitres for a typical answer, about five drops, but that covers only its data centres and not the power stations.

An early study drew attention to the energy consumption of language research in 2019[^1906.02243]. Its best-known figure applied to an unusually elaborate search, not to a normal training.

### Who invests, and who earns?
Amazon, Alphabet, Microsoft and Meta plan to spend around [720 to 740 billion dollars](https://www.thedeepfeed.ai/posts/2026-10-29-hyperscaler-capex-hits-supply/) in 2026, mostly on data centres and chips. A data centre with one gigawatt of computing costs [about 38 billion](https://epoch.ai/trends) to build.

Chip makers, clouds, model providers and applications share the money very unevenly. Chip makers earn well today. Many model providers still spend more than they take in, though their income is growing fast. It's open whether the enormous investments will pay off: chips are outdated after a few years, so the money has to come back quickly.
# maths
**Cost per token** from the rent of a chip:

$$
\frac{\text{price per hour}}{\text{tokens per second}\cdot3600}
$$

A common chip, the H100, rents for around \$3 per hour in December 2026. At 2,000 tokens per second (all users together) that makes \$0.42 per million. With only 10% utilisation \$4.17. Utilisation counts as much as the chip.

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
