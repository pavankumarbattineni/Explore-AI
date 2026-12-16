# plain
If you want to train a neural network, you could write everything yourself: every multiplication, every derivative, every movement of data to the graphics card. Nobody does.

A **framework** takes over the tedious part. You describe the calculation *forwards*: multiply this, add that, then this function. The framework remembers every step and works out by itself how to go *backwards*, that is, how each number has to change so that the result gets better. And it makes sure that it all runs on the right chip.

There are only a handful of them that matter. One dominates today, a second is popular with very large models, a third still runs in many products. In the end they can all do the same thing. They differ in how it feels to work with them, and in who can help you.
# how
### The important ones
| Framework | Character | Typical for |
|---|---|---|
| **[PyTorch](tool:pytorch)** | Runs line by line like ordinary Python, so easy to examine[^1912.01703] | Research and most new models |
| **[JAX](tool:jax)** | Pure functions that can be differentiated, compiled and distributed | Very large models, TPUs, science |
| **[TensorFlow](tool:tensorflow)** | Builds a plan first, then runs it[^1605.08695] | Existing products, phones |
| **[Keras](tool:keras)** | A simple layer on top of the three above | Learning, quick results |
| **[MLX](tool:mlx)** | Similar, for Apple chips | Working on a Mac |
| **[PaddlePaddle](tool:paddlepaddle)** | Widespread in China | |
| **[tinygrad](tool:tinygrad)** | Tiny, so you can read it | Understanding |

### On top of them
| Helper | Saves |
|---|---|
| **[Transformers](tool:transformers)** | Finished models to load in three lines[^1910.03771] |
| **[PyTorch Lightning](tool:pytorch-lightning)** | The training loop |
| **[fastai](tool:fastai)** | Good default settings |
| **[Accelerate](tool:accelerate)** | Moving to several GPUs |
| **[Diffusers](tool:diffusers)** | Image and video models |
| **[TorchTitan](tool:torchtitan), [Megatron-LM](tool:megatron-lm), [DeepSpeed](tool:deepspeed), [MaxText](tool:maxtext)** | Training very large models on many machines, see [distributed training](topic:distributed-training) |

### What a framework does
```steps
Tensor: Holds tables of numbers of any dimension on the chip.
Record: Notes every calculation in a graph.
Derive: Walks backwards through the graph and calculates all gradients.
Step: An optimiser changes the weights.
Compile: Fuses steps and makes them fast.
Distribute: Spreads the work over many machines.
```

### The same in code
```python
import torch

w = torch.tensor(2.0, requires_grad=True)
loss = (w * 3 - 9) ** 2   # forwards: 9.0
loss.backward()           # backwards
print(w.grad)             # tensor(-18.)
```

The minus sign says: make $w$ larger. In fact $w=3$ would be perfect.

### Immediately or with a plan?
**Immediately** (eager) runs every line at once. You can look at any intermediate value. **Compiled** looks at the whole thing first and then fuses steps, see [compilers](topic:ai-compilers). Today you write immediately and compile at the end: `torch.compile(model)` or `jax.jit(f)`.

### Which one should you learn?
PyTorch, unless you have a reason against it. Most examples, courses and published models use it. The concepts carry over.

### Common trouble
Version chaos between driver, CUDA and library: use containers. Data on the processor and model on the card. Forgetting to clear gradients. Forgetting `model.eval()` when testing. And tables with the wrong shape that match by accident. Free practice machines are available at [Colab](tool:colab) and [Kaggle](tool:kaggle).
# maths
**Backwards by the chain rule.** For the code above, with $u=3w-9$ and $L=u^2$:

$$
\frac{dL}{dw}=\frac{dL}{du}\cdot\frac{du}{dw}=2u\cdot3=2\cdot(-3)\cdot3=-18
$$

Each elementary operation only knows its own small derivative. The framework multiplies them from back to front. See [backpropagation](topic:backpropagation).

**Why backwards and not forwards?** For $n$ weights and *one* error, the backward way needs a single pass that costs about 2 to 3 times the forward one. The forward way would need one pass per weight. With $n=10^9$ that's a billion passes. That's why this direction is at the heart of every framework.

**What it costs is memory.** All intermediate results have to be kept until the way back. With 32 layers, a batch of 8, 2,048 tokens, width 4,096 and 2 bytes, *one* stored value per layer already makes

$$
32\cdot8\cdot2048\cdot4096\cdot2=4.3\text{ GB}
$$

In reality it's several per layer.

**Vectorising** replaces loops. In JAX, $\text{vmap}(f)$ turns a function for one example into one for a whole batch:

$$
f:\mathbb R^d\to\mathbb R\quad\Rightarrow\quad\text{vmap}(f):\mathbb R^{B\times d}\to\mathbb R^B
$$
# wrong
> The framework decides how good the model becomes.

Data and method do that. The same network gives practically the same result in any of them. Choose what your team knows and what the examples you want to use are written in.
