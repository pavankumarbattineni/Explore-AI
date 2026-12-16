# plain
A motorway has lane markings, crash barriers and speed limits. They don't replace a good driver. But if somebody nods off, they keep a mistake from becoming a catastrophe.

**Guardrails** for AI are such barriers. They stand *around* the model. One checks what comes in: is it an attack, is there a credit card number in it? One checks what goes out: does it contain something private, something harmful, something made up? And one checks what the model wants to *do*: may it really delete this file?

They have to be placed with care. Too far apart, and they don't help. Too close together, and nobody can drive any more. A bank's chatbot that blocks the word "attack" because of terrorism also annoys the customer with a heart attack.
# how
### Where do they stand?
| Place | Checks | If something is found |
|---|---|---|
| **Input** | Off topic, attacks, personal data | Refuse, mask, forward |
| **Sources** | Foreign instructions in documents | Remove, mark as data |
| **Output** | Harmful content, secrets, missing evidence, wrong format | Rewrite, try again, block |
| **Actions** | Allowed tool? Amount? Recipient? | Ask a person, refuse |

The fourth place is the most important for [agents](topic:agent-loop): words do less harm than actions.

### What with?
| Technique | Speed | Good for | Example |
|---|---|---|---|
| **Rules and patterns** | Immediately | Card numbers, forbidden commands, formats | Regular expressions, [Presidio](tool:presidio) |
| **[Schema](topic:structured-outputs)** | Immediately | Valid shape | Structured output |
| **Small classifier** | 10 to 100 ms | Harmful content, attacks | [Llama Guard](tool:llama-guard)[^2312.06674], [Lakera](tool:lakera) |
| **Comparison of meaning** | 10 ms | On topic or off topic | Embeddings |
| **Second model** | 0.5 to 3 s | Company rules, checking evidence | [Model as judge](topic:llm-as-judge), or an open model that reads your own rules, such as [gpt-oss-safeguard](https://openai.com/index/introducing-gpt-oss-safeguard/) |
| **Dialogue rules** | Varies | Fixed sequences | [NeMo Guardrails](tool:nemo-guardrails)[^2310.10501] |
| **In the model itself** | None | Ranking: the operator's instructions above the user's, the user's above foreign text[^2404.13208] | Training |

Constitutional Classifiers are trained with a written list of what's allowed and what isn't, and check the output while it's being written[^2501.18837]. The next generation works in two stages: a light check for everything, the thorough one only for what looks suspicious. Its makers say that this takes a fortieth of the computing of one thorough check for everything[^2601.04603].

Finished packages: [Guardrails AI](tool:guardrails-ai), [Bedrock Guardrails](tool:bedrock-guardrails), [Azure AI Content Safety](tool:azure-content-safety). As part of a [gateway](topic:model-gateways): [Portkey](tool:portkey), [Plano](tool:plano).

### In what order?
```steps
Fast: Rules and patterns first. They cost nothing.
Medium: Small classifier, at the same time as the model.
Answer: Start the model and check the output in sections.
Slow: The second model only for what's important or unclear.
Act: Before every risky step, rights and approval.
Record: Note every hit, look through a sample each week.
```

### Six rules of design
1. For each barrier, write down *which* harm it prevents.
2. Say honestly and kindly that something isn't possible, and what is.
3. If the check itself fails: block for dangerous things, let through for harmless ones.
4. Measure false alarms as carefully as hits.
5. Test in all the languages your users speak.
6. Test with attackers who know the barrier. Old lists of attacks make it look [better than it is](topic:red-teaming-jailbreaks).
# maths
**The base rate catches everyone.** 1 in 1,000 messages is harmful. A filter detects 99% and raises a false alarm in 1%:

$$
\frac{0.001\cdot0.99}{0.001\cdot0.99+0.999\cdot0.01}=9\%
$$

In 91 of 100 alarms somebody has been blocked for nothing. With 0.1% false alarms it's already 50%.

**Two stages.** The quick filter reports 1.1% of the messages. Only these go to a second model, which detects 95% of the real ones and clears 90% of the false alarms:

$$
\text{Hits}=0.99\cdot0.95=94\%,\qquad\text{false alarms}=0.1\%
$$

The expensive check runs for only one message in 90. That's why you put cheap before expensive.

**Where to set the threshold?** With the cost $c_M$ of a miss and $c_F$ of a false alarm, block from the probability

$$
t=\frac{c_F}{c_F+c_M}
$$

If a miss is 20 times as bad, $t=4.8\%$. If both are equally bad, 50%. So *one* threshold for all categories is almost always wrong.

**Delay.** Three checks of 80 ms one after the other: 240 ms. At the same time: 80 ms. If the input check runs *alongside* the model and the model needs 400 ms for its first word, the user doesn't notice it at all.
# wrong
> With guardrails the system is safe.

They're one layer. What protects more is giving the model only those rights it needs. What it isn't able to do, nobody can talk it into.
