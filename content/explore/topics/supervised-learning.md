# plain
A child is shown pictures with names: cat, dog, cat. After enough of them, the child names a new animal correctly. Nobody explained what makes a cat.

**Supervised learning** works the same way. Every example comes with the right answer, and the machine adjusts until its answers match. The "supervisor" is simply the set of answers.

It comes in two kinds. Sometimes the answer is a category: spam or not, which of ten digits, which disease. Sometimes it is a number: a price, a temperature, the minutes until a delivery.

This is still the quiet workhorse of the field. Most of the AI that companies depend on every day, in fraud checks, forecasts and medical screening, learned from labelled examples.
# how
**Classification** predicts a category and **regression** predicts a number. The methods differ in the shape of the rule they can learn.

| Method | Idea | Reach for it when |
|---|---|---|
| **Linear regression** | A weighted sum of the inputs | You need a number and an explanation |
| **Logistic regression** | The same sum, squashed into a probability | A first classifier for anything |
| **k-nearest neighbours** | Copy the answer of the most similar examples | Little data, a good notion of distance |
| **Naive Bayes** | Multiply simple probabilities | Fast text baselines |
| **Support vector machine** | Find the widest gap between classes[^10.1007/BF00994018] | Few examples, many features |
| **Decision tree** | A series of yes-or-no questions | People must be able to read it |
| **[Forests and boosting](topic:tree-ensembles)** | Many trees together | Tables. Usually the best choice |
| **[Neural networks](topic:neural-networks)** | Layers that build their own features | Images, sound, text |

### Loss functions
The loss says what "wrong" means, so it is a real decision.
- **Squared error** punishes large misses heavily. **Absolute error** is calmer about outliers. **Huber** loss sits between them.
- **Quantile loss** predicts a range, such as the value exceeded one time in ten.
- **Cross-entropy** punishes confident mistakes in classification.
- **Focal loss** and **class weights** give rare classes more say.

### Getting labels
Labels cost money and carry the habits of whoever made them. Ways to need fewer:
- **Active learning** asks a person only about the examples the model is least sure of.
- **Weak supervision** combines several rough rules into usable labels.
- **Pseudo-labelling** trains on the model's own confident answers.
- **Transfer learning** starts from a pretrained model and needs far fewer.

### Can you trust the probability?
A score of 0.9 should be right nine times out of ten. If it is, the model is **calibrated**. Often it isn't, and Platt scaling, isotonic regression or temperature scaling corrects it afterwards. **Conformal prediction** goes a different way and returns a *set* of answers that contains the right one with a chosen frequency. See [measuring a model](topic:model-evaluation-metrics).
# maths
**Logistic regression, from start to finish.** Turn a weighted sum into a probability:

$$
p=\sigma(w^\top x+b),\qquad \sigma(z)=\frac1{1+e^{-z}}
$$

Choose weights that make the observed labels likely. The negative log-likelihood of one example with $y\in\{0,1\}$ is the cross-entropy:

$$
L=-\big[y\log p+(1-y)\log(1-p)\big]
$$

With $\sigma'(z)=\sigma(z)(1-\sigma(z))$, nearly everything cancels:

$$
\frac{\partial L}{\partial w}=(p-y)\,x
$$

The update is the error times the input. The same form returns in the last layer of every language model.

**Example.** The model says $p=0.9$ and the answer is $y=1$: loss $-\ln0.9=0.105$. If the answer is $y=0$: loss $-\ln0.1=2.303$, about 22 times as much. Being confidently wrong is expensive.

**Support vectors.** For labels $y_i=\pm1$, the widest margin solves

$$
\min_{w,b}\ \tfrac12\lVert w\rVert^2+C\sum_i\max\big(0,\,1-y_i(w^\top x_i+b)\big)
$$

Only points on the edge of the margin, inside it or on the wrong side shape the solution. They are the *support vectors*, and the rest could be deleted without changing the answer. Because the solution uses only dot products, a **kernel** can replace them and bend the boundary.
# wrong
> The model says 90%, so it is right nine times out of ten.

Only if it is calibrated, and many aren't. A well-known study of 2017 found the neural networks of its day too sure of themselves[^1706.04599]. A later one found newer image models among the best calibrated[^2106.07998]. So don't assume either way: compare the stated probabilities with what really happened.
