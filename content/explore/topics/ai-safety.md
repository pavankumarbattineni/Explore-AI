# plain
With bridges we have good habits. They're checked before opening, and afterwards regularly. When something nearly goes wrong, it's written down, so that others learn from it. Nobody calls that hostile to bridges.

AI needs such habits, because it's becoming capable and is being used everywhere.

There are three different worries, and they often get mixed up. People could *misuse* it. It could *fail* where it matters. Or a very capable system could pursue goals that we can no longer correct.

The first two are happening already. The third is disputed: some researchers think it's the most important question of the century, others think it distracts. On this page you'll find which things have been shown and which are projected.
# how
### Three kinds of risk
| Kind | Examples | What's known? |
|---|---|---|
| **Misuse** | Fraud, [deepfakes](topic:deepfakes), cyber attacks, help with weapons | Fraud and fakes happen daily. With cyber attacks, use is documented. With biology, strong models are treated as a precaution |
| **Accidents and failure** | Wrong diagnosis, [biased decisions](topic:bias-fairness), agent deletes data | Documented many times |
| **Loss of control** | System hides its aims or evades correction | Preliminary forms in experiments, not in the world. How likely is disputed |

There are also effects on society as a whole: [work](topic:ai-and-work), concentration of power, dependence, trust in what one sees.

### What experiments have shown
- Models find **loopholes** in rewards. Already named as a basic problem in 2016[^1606.06565].
- A deliberately built-in **hidden behaviour** survived the usual safety training[^2401.05566]. It had been put there on purpose, so it shows that such a thing *can* stay undetected, not that it arises by itself.
- Some models notice that they're being **tested**, which makes tests less meaningful.

Background: [the alignment problem](topic:alignment-problem).

### What's done
```steps
Test: Examine dangerous abilities before release, also by outsiders.
Decide: Thresholds laid down beforehand: from this ability, this protection.
Protect: Training, classifiers, staged access, protection of the weights.
Attack: Red teams look for gaps.
Watch: Monitor misuse in operation, report incidents.
Correct: Improve, restrict or withdraw.
```

| Technique | Purpose | More |
|---|---|---|
| **Evaluations of ability** | What *could* it do? | [Inspect](tool:inspect-ai) |
| **Red teams** | Where does it give way?[^2209.07858] | [Red teaming](topic:red-teaming-jailbreaks) |
| **Guardrails** | Stop it at the edge | [Guardrails](topic:guardrails) |
| **Looking inside** | What's happening in there? | [Interpretability](topic:interpretability) |
| **Control** | Safe even if the model *wanted* to cheat | Limited rights, a second model watches |
| **Safety case** | Written argument why it's acceptable | As in aviation |

### Careful with labels
Many "safety tests" mainly measure how capable a model is. One study calls that *safetywashing*[^2407.21792]. Ask: would the number also rise simply because the model got larger?

### A neutral place to start
The *International AI Safety Report*, written by over 100 experts and supported by more than 30 countries, sums up the state of the evidence each year and says openly where there's disagreement.
# maths
**Layers of protection.** Four measures that each miss 10% let through, *if they're independent*,

$$
0.1^4=0.01\%
$$

But if they share one weakness, with a probability $\rho$ that all fail together, the rest is about $\rho+(1-\rho)\,0.1^4$. With $\rho=1\%$ that's 1%, a hundred times as much. So it's more useful to have *different* layers than more of the same.

**What does a clean test say?** If in $n$ attempts nothing happened, the true rate with 95% certainty is at most $\frac3n$. After 1,000 attempts that's $0.3\%$. With 10 million uses a day there could still be 30,000 cases. Tests before release alone can't prove rarity.

**Risk as a product:**

$$
R=P(\text{it happens})\cdot\text{damage}
$$

A small probability times an enormous damage can weigh more than a common nuisance. That's the argument for precaution. The weak point: if $P$ is hardly known, between $0.01\%$ and $10\%$ say, then $R$ varies by a factor of 1,000. The dispute is mainly about this number, and no formula settles it.
# wrong
> You have to choose: today's harm or tomorrow's risks.

Much of the work serves both: testing before release, independent access, reporting incidents, clear responsibility. Whoever can't control a chatbot won't control anything larger either.
