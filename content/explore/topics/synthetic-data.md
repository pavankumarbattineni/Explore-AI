# plain
A teacher writes practice questions for a class. If they are good, the pupils learn from them. Now imagine the pupils write the questions for the next class, that class writes for the one after, and nobody checks. After a few rounds there is a lot of nonsense in the exercise book.

Both happen in AI. **Synthetic data** is training material made by models. Used with care it is extremely useful: worked solutions to a million maths problems, simple stories for a small model, rare situations for a self-driving car.

Used without care, each copy loses a little. Unusual words disappear, mistakes are passed on, everything starts to sound the same.

The difference is in two habits. Check what was generated before you use it, and always keep some of the real world in the mix.
# how
### What it's used for
| Use | Example |
|---|---|
| **Instructions** | Self-Instruct: a model invents tasks and answers from a few examples |
| **Making tasks harder** | Evol-Instruct: rewrite a question with more conditions |
| **Rephrasing** | Turn messy web pages into clear text or question and answer. In one study this made pretraining about three times as fast[^2401.16380] |
| **Textbook style** | [Phi-1](model:phi-1) learned programming largely from generated lessons[^2306.11644] |
| **Simple worlds** | TinyStories: very small models learn to tell fluent children's stories[^2305.07759] |
| **Worked solutions** | Many attempts per problem, keep only those that check out |
| **Conversations** | Two models play user and assistant, with varied personas |
| **Simulation** | Images with perfect labels for [robots](topic:robotics-vla) and [driving](topic:autonomous-driving) |
| **Privacy** | Artificial records in place of real patients |

### A good pipeline
```steps
Seed: Start from real examples, topics or documents, so there is variety.
Generate: Make far more than you need, with different prompts and personas.
Verify: Run the tests, recompute the sum, or have a second model judge.
Filter: Throw out copies, near copies and weak ones.
Mix: Combine with real data, and compare against training without the synthetic part.
```

[Distilabel](tool:distilabel) and [Easy Dataset](tool:easy-dataset) help to build such pipelines.

### Model collapse
If each generation is trained *only* on the output of the last, quality goes down step by step. First the rare cases vanish, then variety, in the end sense[^10.1038/s41586-024-07566-y][^2305.17493]. Two things largely prevent it: real data stays in the mix, and generated data is *added to* the old data and doesn't replace it.

The web itself is filling with generated text, so collecting from it is becoming harder. That is one reason why [provenance marks](topic:provenance-watermarks) matter.

### Before you start
- Some providers' terms forbid using their output to build competing models.
- Synthetic records can still reveal real people if the generator memorised them.
- The generator's opinions and errors are passed on to the student.
- Even hidden traits can pass over. In an experiment a model with a fondness for owls wrote nothing but rows of numbers. A student trained on them came to like owls too, though no owl was ever mentioned[^2507.14805]. It worked only when both had the same base model. So filtering the text isn't a full protection.
# maths
**Why variety shrinks.** Generation $g$ estimates a normal distribution from $n$ samples drawn from generation $g-1$. The usual (maximum-likelihood) estimate of the variance has the expected value

$$
\mathbb E[\sigma_g^2]=\Big(1-\frac1n\Big)\sigma_{g-1}^2\quad\Rightarrow\quad\mathbb E[\sigma_g^2]=\Big(1-\frac1n\Big)^g\sigma_0^2
$$

With $n=100$, the variance after 50 rounds is $0.99^{50}=61\%$ of the original, and after 300 rounds $4.9\%$. Nobody made a mistake. Sampling alone does it.

**Rare cases vanish first.** An event of probability $p$ is missing from $n$ samples with probability $(1-p)^n$. For $p=0.1\%$ and $n=1{,}000$ that is $37\%$. And what is missing once never returns, because the next generation can't know of it.

**What real data does.** Mix in a share $\lambda$ of real data each round:

$$
\sigma_g^2=\lambda\sigma_0^2+(1-\lambda)\Big(1-\frac1n\Big)\sigma_{g-1}^2
$$

This has a stable end point. For $\lambda=0.1$ and $n=100$ it is $\frac{0.1}{1-0.9\cdot0.99}\sigma_0^2=0.92\,\sigma_0^2$. Ten percent of reality is enough to hold on to 92%.

**What checking is worth.** If 60% of generated solutions are right, and a check passes every right one but also 5% of the wrong ones, the share of right ones afterwards is $\frac{0.6}{0.6+0.4\cdot0.05}=96.8\%$.
# wrong
> Synthetic data ruins models.

Uncontrolled recycling does. Checked synthetic data is part of nearly every recent model, especially for mathematics and programming, where you can verify whether a solution is right.
