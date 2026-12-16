# plain
A team loses a match. Working backwards from the final score, you ask: which mistake led to that goal? Who made the pass before it? Who left the gap? Step by step you find out how much each player contributed.

**Backpropagation** does this for a neural network. The network makes a guess, the guess is compared with the right answer, and the error is traced back through every layer. At the end, each weight knows two things: whether it should go up or down, and how strongly it matters.

The clever part is that this costs hardly more than making the guess. You might expect to test a billion weights one at a time. Instead, a single backward sweep answers for all of them.

Without that, deep learning would not exist.
# how
```lab
backprop-graph
```

```steps
Forward: Run the input through and keep the result of every step.
Compare: Compute the loss, one number that says how wrong it was.
Backward: Go back step by step, multiplying local slopes by the chain rule.
Collect: Every weight now has its gradient.
Step: The optimiser moves each weight a little against its gradient.
```

A network is a graph of small operations. Each only needs to know its own slope: "if my input grows a little, how much does my output grow?" Chain those slopes together and you have the slope of the whole.

### Automatic differentiation
You never write this by hand. Frameworks such as [PyTorch](tool:pytorch) and [JAX](tool:jax) record the operations and replay them backwards. This is **reverse-mode** differentiation: one sweep gives the slope of *one output* with respect to *every input*, which is exactly what training needs. **Forward mode** does the opposite and suits few inputs with many outputs.

### When gradients misbehave
| Problem | Cause | Remedies |
|---|---|---|
| **Vanishing** | Many slopes below 1 multiplied | ReLU, [residual connections](topic:residual-connections), normalisation, gates |
| **Exploding** | Many slopes above 1 multiplied | Gradient clipping, careful starting weights |
| **Dead units** | ReLU stuck at zero | Leaky ReLU, lower learning rate |
| **Not differentiable** | Rounding, choosing one option | Straight-through estimator, policy gradients |

### Saving memory
Keeping every intermediate result is what makes training need so much more memory than use.
- **Gradient checkpointing** keeps only some and recomputes the rest.
- **Gradient accumulation** adds up several small batches before one step.
- **[Mixed precision](topic:low-precision-training)** stores most numbers in 16 bits or fewer.

### Where it comes from
The method of sweeping backwards was described in 1970 by Seppo Linnainmaa, [without mentioning neural networks](https://arxiv.org/abs/1404.7828). A paper of 1986 by Rumelhart, Hinton and Williams showed that networks trained this way build useful features of their own[^10.1038/323533a0].

People keep looking for a way without the backward sweep, partly because brains don't seem to have one. Geoffrey Hinton's **forward-forward** method uses two forward passes, and worked on small problems[^2212.13345]. [Evolution strategies](topic:evolutionary-computation) need only a score. Neither has replaced backpropagation for training large models from scratch.

### Checking by hand
Nudge one weight by a tiny amount, see how the loss changes, and compare with the computed gradient. It is slow and reliable, and a good test for any new operation.
# maths
**One layer.** For $z=Wx+b$ and $a=\phi(z)$, let $\delta$ be the gradient that arrives at $z$:

$$
\delta=\frac{\partial L}{\partial z}=\frac{\partial L}{\partial a}\odot\phi'(z)
$$

Then

$$
\frac{\partial L}{\partial W}=\delta\,x^\top,\qquad \frac{\partial L}{\partial b}=\delta,\qquad \frac{\partial L}{\partial x}=W^\top\delta
$$

The last one becomes the incoming gradient of the layer before. That is the whole algorithm.

**A worked example.** Let $f=(x+y)\,z$ with $x=-2$, $y=5$, $z=-4$.

Forward: $q=x+y=3$, then $f=q\,z=-12$.

Backward: $\frac{\partial f}{\partial q}=z=-4$ and $\frac{\partial f}{\partial z}=q=3$. Since $\frac{\partial q}{\partial x}=\frac{\partial q}{\partial y}=1$, also $\frac{\partial f}{\partial x}=\frac{\partial f}{\partial y}=-4$.

Check: raise $x$ by $0.01$ and $f=(3.01)(-4)=-12.04$. It fell by $0.04=4\cdot0.01$, as predicted.

**Why gradients vanish.** The slope of the sigmoid is at most $\frac14$. Through 20 layers of it, the factor is at most $0.25^{20}\approx9\times10^{-13}$. ReLU has slope 1 wherever it is active, which is much of why it made deep networks trainable.

**The cost.** One backward pass takes only a small constant times the work of the forward pass, however many weights there are. Testing each weight separately would take one forward pass *per weight*.
# wrong
> Backpropagation is how the network learns.

It only computes the gradient, the direction of steepest increase. The learning is done by the [optimiser](topic:optimizers) that uses it. You could use the same gradients with a different learning rule, and people do.
