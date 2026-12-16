# plain
A recipe says: "Make the sauce." A kitchen team needs it more exactly: who fetches what, which hob, what happens at the same time? A good head chef also rearranges: the butter is needed twice, so fetch it once.

People describe AI models like recipes, in a few lines of Python. A chip needs exact instructions, down to every movement of numbers. In between sits a **compiler**.

It does more than translate. It merges steps, so that intermediate results don't have to go to the storeroom and back. It decides in which order things are in memory. And it does this anew for each kind of chip.

That isn't only a technical matter. Those with the best translators for their chips sell more chips. Much of NVIDIA's strength lies in this software.
# how
```steps
Record: The framework writes down the model as a graph of operations.
Simplify: Remove duplicates and calculate constants in advance.
Fuse: Combine neighbouring operations into one.
Lay out: Choose how the numbers are arranged and when memory is free again.
Generate: Write kernels for the target chip.
Run: Keep the result, so that the next call starts immediately.
```

### The levels
| Level | What it is | Examples |
|---|---|---|
| **Framework** | How people write | [PyTorch, JAX](topic:deep-learning-frameworks) |
| **Graph compiler** | Optimises the whole model | `torch.compile`, [XLA](tool:openxla), [TVM](tool:apache-tvm)[^1802.04799] |
| **Exchange format** | Takes a model from one world to another | [ONNX](tool:onnx) |
| **Intermediate language** | Toolbox for building compilers | MLIR[^2002.11054] |
| **Kernel language** | For writing single operations | [CUDA](tool:cuda), [ROCm](tool:rocm), [Triton](tool:triton), [Mojo](tool:mojo) |
| **Runtime** | Runs the finished result | [ONNX Runtime](tool:onnx-runtime), [OpenVINO](tool:openvino), [MLC LLM](tool:mlc-llm) |

[tinygrad](tool:tinygrad) is a framework small enough to read in order to understand the entire path.

### CUDA in brief
CUDA is NVIDIA's platform: a language for programs on the graphics chip, plus libraries for matrices, networks and communication. **Triton**, which came from research[^10.1145/3315508.3329973] and is developed by OpenAI, makes kernels possible in a language like Python. It handles much of the memory management for you, and also runs on other makers' chips. In the same spirit NVIDIA now offers [CUDA Tile](https://developer.nvidia.com/cuda/tile): you describe work on tiles in Python, and the compiler does the rest.

### Who owns the translators?
The layer between model and chip has become a prize. Qualcomm [bought Modular](https://www.qualcomm.com/news/releases/2026/07/qualcomm-completes-acquisition-of-modular), the maker of [Mojo](tool:mojo), in July 2026. Soon after, Mojo [became open source](https://www.modular.com/blog/mojo-open-source). Both moves aim at code that runs on chips from many makers.

### The techniques
Fusing, loop tiling, unrolling, vectorising, reordering axes, constant folding, reusing buffers, and automatically trying out variants.

### In everyday use
- `torch.compile(model)` is often the best first step. Expect a slow first run.
- **Changing shapes** lead to recompiling. Pad to a few fixed lengths.
- **Branches in Python** that depend on data break the graph apart.
- For important kernels such as [attention](topic:efficient-attention-kernels) hand-tuned code still wins. [Coding agents](topic:coding-agents) now help to write it.
# maths
**What fusing saves.** Calculate $y=\text{relu}(a\cdot b+c)$ for long vectors. Step by step, each operation reads from slow memory and writes back:

| Operation | Read | Write |
|---|---|---|
| $t=a\cdot b$ | 2 | 1 |
| $u=t+c$ | 2 | 1 |
| $y=\text{relu}(u)$ | 1 | 1 |

Together 8 trips. Fused, the kernel reads $a$, $b$, $c$ once and writes $y$: 4 trips. The arithmetic is the same, and as [memory is the limit](topic:ai-hardware), it runs twice as fast.

**Why tiles help.** A matrix multiplication with $n=4096$ in 32 bits touches three matrices of 67 MB each. If the fast memory holds only 1 MB, nearly every number is fetched over and over. Divide it into blocks of $b\times b$ with

$$
3\,b^2\cdot4\text{ bytes}\le2^{20}\;\Rightarrow\;b\le295
$$

and each block is fetched once and then used $b$ times. The number of slow accesses falls from about $n^3$ to $n^3/b$.

**When does compiling pay off?** If it takes $T_c=60$ s, and saves $30$ of $100$ ms per step, it's recovered after $60/0.03=2{,}000$ steps. For training with a million steps that's nothing. For three trial calls it isn't worth it.
# wrong
> CUDA is a chip.

It's NVIDIA's software platform. Nearly two decades of libraries and experience with it are a main reason why other makers' chips are hard to switch to, even good ones.
