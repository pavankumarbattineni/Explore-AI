# plain
You look at a photo of a panda. Someone changes every pixel by such a tiny amount that you see *no* difference. And the computer says with great certainty: "That's a gibbon."

This experiment shocked researchers. The program had looked as though it recognised pandas. In truth it had learned patterns that work on normal pictures but have little to do with what we call a panda.

The change isn't random. Random noise hardly bothers the model. Somebody has calculated exactly *which* tiny push does the most harm.

That's more than a laboratory trick. Stickers on road signs, patterned glasses in front of cameras and sounds in music have fooled systems in experiments.
# how
### The kinds of attack
| Kind | When | Idea |
|---|---|---|
| **Evasion** | In use | Change the input minimally so that the result flips[^1312.6199] |
| **Poisoning** | In training | Smuggle bad examples into the data |
| **Back door** | In training | Normal behaviour, until a secret sign appears |
| **Extraction** | In use | Copy a model through many questions |
| **Spying out** | In use | Was this person in the training data? See [privacy](topic:privacy-preserving-ml) |
| **In the real world** | In use | Stickers, patterns, sounds that also work through a camera |

**Poisoning takes less than you'd think.** In an experiment of 2025, 250 prepared documents were enough to build a back door into a language model[^2510.07192]. It made no difference whether the model had 600 million or 13 billion parameters, although the larger one had read over 20 times as much clean text. It was a laboratory test, but it shows why the [origin of the data](topic:training-data) matters.

### What does the attacker know?
- **Everything** (white box): they can calculate the [gradient](topic:backpropagation) and go directly to the weak point.
- **Only answers** (black box): they try things out systematically. Or they build a copy, attack it and hope that the attack *transfers*, which works astonishingly often.

### With language models
Automatically found strings of characters that look like nonsense can persuade a model, and they often work on others too[^2307.15043]. See [red teaming](topic:red-teaming-jailbreaks).

### Defence
```steps
Attack: Calculate the strongest harmful example for each training picture.
Train: Teach the model to recognise that one correctly too.
Repeat: In every step, as the model changes.
Check: Attack with other, stronger methods than in training.
```

| Technique | Effect |
|---|---|
| **Adversarial training**[^1706.06083] | The most dependable method. Costs 3 to 10 times as much computing and some accuracy |
| **Randomised smoothing** | Average over many noisy copies. Gives a *provable* guarantee for small changes |
| **Clean up the input** | Helps against weak attacks, mostly not against ones that know about it |
| **Check the data** | Sources, signatures, unusual examples |
| **Several sensors** | Camera *and* laser are harder to fool at the same time |
| **Limit requests** | Makes trying things out expensive |

The history teaches modesty: most proposed defences were broken within months, since they'd only been tested against attacks that didn't know them. Good tests assume that the attacker *knows* the defence. In 2025 the same thing happened again with language models: adapted attacks got past 12 published defences[^2510.09023].

The [Adversarial Robustness Toolbox](tool:adversarial-robustness-toolbox) contains attacks and defences for testing your own models.
# maths
**The fast gradient method**[^1412.6572]. Change each pixel by the same small amount in the direction that increases the error:

$$
x'=x+\epsilon\cdot\text{sign}\big(\nabla_xL(x,y)\big)
$$

**Why so little is enough.** Take a simple model $w^\top x$. The change shifts the result by

$$
w^\top(\epsilon\,\text{sign}(w))=\epsilon\sum_i|w_i|=\epsilon\,n\,\overline{|w|}
$$

It grows with the number of inputs $n$. A picture with $224\times224\times3=150{,}528$ values, $\epsilon=\frac1{255}$ (one brightness step) and an average weight of $0.01$:

$$
\frac{150{,}528\cdot0.01}{255}=5.9
$$

Each pixel changes invisibly, but all pull in the same direction. Random noise of the same size would cancel itself out and only bring about $\frac{0.01\sqrt{150{,}528}}{255}=0.015$. That's a factor of nearly 400.

**Stronger in many small steps** (PGD), each time pushed back into the permitted range:

$$
x_{t+1}=\Pi_{\epsilon}\big(x_t+\alpha\,\text{sign}(\nabla_xL)\big)
$$

**Training against it** is a game of two:

$$
\min_\theta\;\mathbb E\Big[\max_{\lVert\delta\rVert\le\epsilon}L(f_\theta(x+\delta),y)\Big]
$$

The inner part looks for the worst disturbance, the outer one learns to cope with it.

**A guarantee by averaging.** If a smoothed model with noise $\sigma=0.5$ chooses the right class with $p=0.9$, its answer is guaranteed not to change within a radius of $\sigma\,\Phi^{-1}(0.9)=0.5\cdot1.28=0.64$.
# wrong
> That only happens in the laboratory.

Attacks with printed stickers, glasses and played sounds have worked in physical trials. They're more laborious than on the screen but not impossible.
