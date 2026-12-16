# plain
A tape measure that stops at 1.90 m seems perfect for years. Until a tall person comes. It wasn't malicious. Nobody had thought of them when it was made.

That's how unfairness usually gets into AI. A face recogniser practised mainly on light faces and makes more mistakes with dark ones. A hiring program learned from past appointments, and there they'd mostly been men. The program did what it was supposed to: find patterns. Including the old injustice.

The average conceals that. "95% right" can mean: 99% for some and 80% for others.

So there's one question you should always ask: *right for whom?*
# how
### Where does it come from?
| Source | Example |
|---|---|
| **Who's missing?** | Few examples for small languages, rare illnesses, older people |
| **What was measured?** | Arrests instead of crimes, costs instead of illness |
| **What was the past like?** | Earlier decisions were themselves unfair |
| **Proxies** | The postcode gives away origin, the hobby gender |
| **One size for all** | A single threshold for different groups |
| **Feedback** | Where you check more, you find more, and check even more |

### With language models
Clichés in stories and pictures ("a nurse" always female, "a boss" always male). Worse quality and a higher price in some languages, as text there becomes [more tokens](topic:tokenization). Different advice depending on the name in the question. A leaning in political questions. [HELM](tool:helm) measures such aspects alongside ability[^2211.09110].

Old findings may no longer fit. In 2026 researchers gave 14 models pairs of CVs that differed only in the name[^2606.28978]. The oldest, from 2023, preferred names that sound white. The newer ones showed no gap, or one in the opposite direction. So test the model you use, and test it again after every change.

### What you can do
```steps
Ask: Who's affected, and what happens to them with an error?
Split: Calculate every metric by group, not only overall.
Find: What's the cause? Data, label, feature or threshold?
Act: Choose a remedy that suits the cause.
Talk: Include those affected, document the trade-offs.
Monitor: Measure again in operation.
```

| When | Technique |
|---|---|
| **Before training** | Collect missing data, correct labels, weight rare groups more heavily |
| **During training** | Add fairness as a condition, or penalise gaps |
| **Afterwards** | Adjust thresholds, recalibrate |
| **Around it** | Human decision, right to object, or *no* AI at all |
| **With language models** | Vary the names in test questions and compare, balanced examples, [preference training](topic:rlhf) |

[Fairlearn](tool:fairlearn) calculates metrics by group and contains remedies.

### Fair in which sense?
There are several reasonable definitions, and they contradict each other:

| Definition | Demands |
|---|---|
| **Equal rates** (demographic parity) | The same share in each group gets a yes |
| **Equal errors** (equalised odds) | The same rate of wrong yeses, and the same rate of wrong noes |
| **Equal opportunity** | Of those *suitable*, the same share gets a yes |
| **Equal meaning** (calibration) | "70%" means 70% for everyone |
| **Individual** | Similar people are treated similarly |

Which is right is a question of values and the law, not of mathematics. In many countries there are rules for hiring, credit and housing. In the EU the strict duties for such systems apply from December 2027, see [AI policy](topic:ai-policy).
# maths
**An example.** Two groups of 100 applicants, a program selects.

| | Suitable | Selected | of these suitable |
|---|---|---|---|
| **A** | 50 | 50 | 40 |
| **B** | 20 | 20 | 12 |

- Rates: A 50%, B 20%. *Not equal.*
- Opportunity for the suitable: A $\frac{40}{50}=80\%$, B $\frac{12}{20}=60\%$. *Not equal.*
- Precision: A 80%, B 60%. *Not equal.*

A rule of thumb from US guidelines on hiring, the **four-fifths rule**: the lower rate should be at least 80% of the higher one. Here it's $\frac{20}{50}=40\%$, a clear warning sign. In December 2026 the responsible US authority [voted to withdraw](https://www.eeoc.gov/newsroom/eeoc-approves-final-rule-rescinding-uniform-guidelines-employee-selection-procedures) the selection standards in these guidelines. The ban on discrimination stays, and the rule remains a handy first check.

**Why you can't have everything.** For each group, with base rate $p$, precision PPV, false-negative rate FNR and false-positive rate FPR:

$$
\text{FPR}=\frac{p}{1-p}\cdot\frac{1-\text{PPV}}{\text{PPV}}\,(1-\text{FNR})
$$

If two groups have a different $p$, and PPV and FNR are the same, then FPR *must* differ. With $p=0.5$ and $p=0.2$, PPV $=0.8$, FNR $=0.2$: 20% against 5%. This isn't a programming mistake but arithmetic. Only with equal base rates or a perfect prediction does the conflict vanish.

**Small groups, large noise.** 80% on 1,000 people has an uncertainty of ±2.5 points. On 20 people ±17.5. So collect enough data on small groups before you say "no difference".
# wrong
> If we leave out gender and origin, the model is fair.

Other features give them away: first name, postcode, gaps in the CV. And without the information you can't even *check* whether it's unfair.
