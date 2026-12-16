# plain
Imagine a document passing across a hundred desks. If every editor had to rewrite it from scratch, the original would be lost after a few desks. Now let each editor only add comments in the margin. If someone has nothing to add, the document passes on unharmed.

That second office is a network with **residual connections**. Each layer doesn't replace its input. It computes a small change and adds it.

Before this idea, networks got *worse* when you made them too deep, even on their own training data. Extra layers should at least have been able to do nothing, but doing nothing turned out to be hard to learn. With a shortcut, doing nothing is free.

It is one of the simplest ideas in deep learning, a single plus sign, and nearly every large model depends on it.
# how
A block takes $x$ and returns $x+F(x)$. The layers inside $F$ only learn the *difference*.

In 2015 this let [ResNet](model:resnet-152) reach 152 layers and win the main image recognition contest[^1512.03385].

### Why it works
- **Gradients have a motorway.** The plus sign passes them back unchanged, however deep the network.
- **Starting is easy.** At first $F$ is small and the whole network is close to "do nothing".
- **Many paths.** The network behaves like a crowd of shallower networks that share layers.

The reasons are still discussed. The inventors themselves thought that fading gradients were *not* the main problem, because their deep networks without shortcuts had healthy gradients too. They suspected that such networks simply learn extremely slowly[^1512.03385].

### Variants
| Variant | Idea |
|---|---|
| **Pre-activation, pre-norm** | Keep the main path perfectly clean; normalise inside the branch |
| **Bottleneck block** | Squeeze, work, expand again. Saves computing |
| **Highway networks** | A learned gate decides how much passes. Came just before ResNet |
| **Dense connections** | Each layer sees the output of *all* earlier ones |
| **U-Net skips** | Join early and late layers so that detail survives |
| **Layer scale, ReZero** | Multiply the branch by a small learned number |

### In a Transformer: the residual stream
Every attention and feed-forward block reads from one running sum and writes back to it. Think of a shared whiteboard. [Interpretability](topic:interpretability) research relies on this picture, because you can ask what each layer wrote.

### Newer designs
The whiteboard has a fixed size and every layer gets the same copy. Recent work loosens that:
- **Hyper-connections** keep several streams and learn how to mix them. A constrained version, mHC, keeps the mixing stable at large scale[^2512.24880]. [DeepSeek V4](model:deepseek-v4-pro) uses it, and later work studies how to balance it[^2611.27193].
- **Attention residuals** let a layer *look back* and choose which earlier layers to read, in place of taking the sum[^2603.15031].
# maths
**The gradient.** For $y=x+F(x)$:

$$
\frac{\partial y}{\partial x}=I+\frac{\partial F}{\partial x}
$$

Through $L$ blocks the gradient contains the product

$$
\prod_{l=1}^{L}\left(I+\frac{\partial F_l}{\partial x_l}\right)=I+\sum_l\frac{\partial F_l}{\partial x_l}+\dots
$$

Written out, it starts with $I$. Part of the signal reaches the first layer without passing through a single weight.

**Compare without the shortcut.** If each layer multiplies the gradient by $0.8$, then after 50 layers $0.8^{50}\approx1.4\times10^{-5}$ is left. The direct path keeps $1$.

**The stream adds up.** After $L$ layers,

$$
x_L=x_0+\sum_{l=1}^{L}F_l(x_{l-1})
$$

If the $L$ contributions were independent with equal variance, the variance of $x_L$ would grow in proportion to $L$ and its size like $\sqrt L$. That is why many models start the last weights of each branch smaller, by about $1/\sqrt{2L}$ in a Transformer with two branches per layer, and why they normalise at the end.
# wrong
> The shortcut gives the network extra information.

It adds nothing new. It *preserves* what is there. The benefit is that very deep networks become trainable.
