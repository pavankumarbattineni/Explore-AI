# plain
One person in a hundred has a disease. I sell a test that always says "healthy". It is right 99 times out of 100, and completely useless.

So "how often is it right?" is the wrong question, or at least not the only one. There are two ways to be wrong: raising a false alarm and missing a real case. Which is worse depends on what you are doing. For a smoke detector, better a false alarm. For a spam filter, better a little spam than a lost job offer.

A **metric** is the number you choose to judge by. Choose the wrong one and you will carefully build the wrong thing. So ask first what a mistake costs, and pick the number afterwards.
# how
Everything starts with four counts, the **confusion matrix**:

| | Really yes | Really no |
|---|---|---|
| **Predicted yes** | True positive | False positive, a false alarm |
| **Predicted no** | False negative, a miss | True negative |

### For categories
| Metric | Question | Beware |
|---|---|---|
| **Accuracy** | How often right? | Meaningless when one class is rare |
| **Precision** | Of those flagged, how many are real? | Easy to raise by flagging almost nothing |
| **Recall** | Of the real ones, how many were found? | Easy to raise by flagging everything |
| **F1, F-beta** | A balance of the two | Hides which one is weak |
| **ROC curve, AUC**[^10.1016/j.patrec.2005.10.010] | How well does it rank, at any threshold? | Looks too good for rare events |
| **Precision-recall curve** | How many alarms are real, at any threshold? | Depends on how rare they are |
| **Matthews correlation** | One number that uses all four counts | Less familiar |
| **Log loss, Brier score** | Are the probabilities good? | Harder to explain |

For rare events you often read that the precision-recall curve is simply the better one. That isn't so in general: its area can favour improvements for groups in which the event is more common[^2401.06091]. Show both, and the numbers at the threshold you will use.

With several classes, a **macro** average counts every class equally and a **micro** average every case.

### For numbers
**Mean absolute error** is easy to explain. **Root mean squared error** punishes large misses. **R²** says how much better you are than always guessing the average. For ranking and search, use **recall@k**, **MRR** and **NDCG**, explained in [retrieval evaluation](topic:rag-evaluation).

### The threshold is a decision
A model gives a score. You decide where "yes" begins. If a miss costs ten times a false alarm, the line belongs lower. Choose it on validation data, with the real costs written down.

### Calibration
Of all cases given 70%, about 70% should be true. Draw a **reliability diagram** and compute the **expected calibration error**. Many networks are over-confident, though [not all](topic:supervised-learning), and dividing the scores by one fitted number, **temperature scaling**, repairs much of it[^1706.04599].

### Before you celebrate
- Report a confidence interval. The **bootstrap** gives one for any metric.
- Split the results by group. A good average can hide a group for whom the model fails.
- Compare with a trivial baseline.
- Compare two models on the *same* cases, and count where only one of them is right. That shows small differences far better than two separate scores.

[scikit-learn](tool:scikit-learn) has all of these ready.
# maths
**Definitions.**

$$
\text{precision}=\frac{TP}{TP+FP},\qquad \text{recall}=\frac{TP}{TP+FN},\qquad F_1=\frac{2PR}{P+R}
$$

With 80 real cases found, 20 false alarms and 40 missed: precision $80/100=0.80$, recall $80/120=0.667$, and $F_1=0.727$.

F1 is a *harmonic* mean, so it stays close to the weaker number. With precision 1 and recall 0.01, the ordinary average says 0.505. F1 says 0.02.

**What the area under the ROC curve means.** It is the probability that a random positive case scores higher than a random negative one:

$$
\text{AUC}=P(s^+>s^-)
$$

0.5 is guessing.

**Why it flatters with rare events.** Take 100 positives among 100,000 cases, 90% recall and a false alarm rate of only 1%. That is 90 hits and 999 false alarms. Precision is $90/1089=0.083$, although the point on the ROC curve looks excellent.

**The best threshold.** If a false alarm costs $c_{FP}$, a miss costs $c_{FN}$ and the probability $p$ is calibrated, act when

$$
p>\frac{c_{FP}}{c_{FP}+c_{FN}}
$$

When a miss costs nine times as much, act from 10% on.

**Calibration error.** Sort predictions into bins and compare stated with observed:

$$
\text{ECE}=\sum_b\frac{n_b}{n}\,\big\lvert\text{acc}(b)-\text{conf}(b)\big\rvert
$$
# wrong
> The model with the higher accuracy is the better model.

Only if the classes are balanced and both kinds of mistake cost the same. Otherwise a model with lower accuracy may be the one that catches what you care about.
