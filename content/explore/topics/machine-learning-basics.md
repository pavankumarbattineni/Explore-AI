# plain
Think of studying for an exam. You could memorise last year's answers. That gives full marks on last year's paper and fails on this year's. Or you could learn the ideas, which works on both.

**Machine learning** is the search for the second kind of student. You show a program many examples, it adjusts itself until its answers are close, and then comes the part that counts: how does it do on examples it has never seen?

That last step is the whole game. Getting the training examples right is easy, because a big enough program can simply remember them. Working on new ones is called **generalising**.

So people always hide some examples from the machine. They are the exam. If you let the exam questions leak into the lessons, the result looks wonderful and means nothing.
# how
```steps
Collect: Gather inputs, called features, and often the right answers, called labels.
Choose: Pick a family of models, from a straight line to a neural network.
Measure: Define a loss, a number that says how wrong the model is.
Fit: Adjust the model to make the loss smaller.
Judge: Test it on data it has never seen.
Watch: Keep measuring after launch, because the world changes.
```

### Three piles of data
| Pile | Used for | Rule |
|---|---|---|
| **Training** | Fitting the model | Use as often as you like |
| **Validation** | Choosing between models and settings | Every choice you make uses it up a little |
| **Test** | The final verdict | Once, at the end |

With little data, use **cross-validation**: split it into five or ten parts, train on all but one, test on the one left out, and rotate. For data over time, always train on the past and test on the future.

### Kinds of learning
[Supervised](topic:supervised-learning) learning has answers. [Unsupervised and self-supervised](topic:unsupervised-learning) learning finds structure without them. **Semi-supervised** learning uses a few labels and many unlabelled examples. **Online** learning updates with every new example, in place of training once. [Reinforcement learning](topic:reinforcement-learning) has rewards. **Transfer learning** starts from a model trained on something else, which is how nearly all language work is done now.

### Two ways to fail
**Overfitting** is doing well in training and badly on new data. **Underfitting** is doing badly on both.

| Sign | Try |
|---|---|
| Training good, validation bad | More data, a simpler model, [regularisation](topic:regularization), stopping earlier |
| Both bad | A richer model, better features, longer training |
| Both good, real use bad | The data doesn't match reality, or answers leaked in |

[scikit-learn](tool:scikit-learn) covers the whole cycle for classic methods, and [Kaggle](tool:kaggle) is a good place to practise.
# maths
**The goal.** Find parameters $\theta$ that minimise average loss on the data:

$$
\min_\theta\ \frac1n\sum_{i=1}^{n}L\big(f_\theta(x_i),y_i\big)
$$

What you really want is low loss on *new* pairs from the same source. The difference between the two is the **generalisation gap**.

**Bias and variance.** Suppose the truth is $y=f(x)+\varepsilon$ with noise of variance $\sigma^2$. Train on many different samples and look at one point $x$. The expected squared error is

$$
\mathbb E\big[(y-\hat f(x))^2\big]=\underbrace{\big(f(x)-\mathbb E\hat f(x)\big)^2}_{\text{bias}^2}+\underbrace{\mathbb E\big[(\hat f(x)-\mathbb E\hat f(x))^2\big]}_{\text{variance}}+\sigma^2
$$

Bias is what a too-simple model can never get right. Variance is how much the answer depends on the sample you happened to draw. The noise is there whatever you do.

**How sure is a test score?** With accuracy $p$ on $n$ test cases, the standard error is about $\sqrt{p(1-p)/n}$. For $p=0.9$ and $n=100$ that is $0.03$, so a true accuracy anywhere from 84% to 96% would be unsurprising. Differences of one point need thousands of cases.
# wrong
> A more complex model always overfits.

It was the textbook view, and it holds for medium-sized models. Very large networks often generalise *better* than mid-sized ones, an effect called double descent[^1912.02292]. Size alone doesn't tell you. The held-out data does.
