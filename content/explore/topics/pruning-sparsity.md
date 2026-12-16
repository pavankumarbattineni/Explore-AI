# plain
A rose that's pruned in the spring blooms better. Neural networks, too, have many shoots they don't need.

**Pruning** means removing parts of a trained network. You can take single connections, the ones that hardly matter. Or whole branches: an entire layer, a whole head.

Astonishingly, half of the connections can often go without the model getting noticeably worse. That says something about how these networks come into being: they're generously oversized for learning, and afterwards the scaffolding stays up.

There's a catch, though. If you delete single connections here and there, you get a network full of holes. To a computer a hole isn't automatically less work, because it still goes to look. Only where whole branches fall does it really get faster.
# how
### What can be removed?
| Kind | What goes | Faster on ordinary hardware? |
|---|---|---|
| **Unstructured** | Single weights, anywhere | Hardly. Saves storage |
| **In a pattern** | For example 2 of every 4 numbers | Yes, on chips that support the pattern |
| **Structured** | Heads, units, channels | Yes |
| **Layers** | Entire floors | Yes, the most |
| **Experts** | Rarely used parts of a [mixture of experts](topic:mixture-of-experts) | Saves mainly memory, since few run at a time anyway |
| **Dynamic** | Decided for every input: early exit, [experts](topic:mixture-of-experts) | Yes |

### How to find what's superfluous
| Method | Criterion |
|---|---|
| **Magnitude** | Small weights go. Simple and surprisingly good |
| **Wanda** | Weight times the strength of its input. No retraining[^2306.11695] |
| **SparseGPT** | Removes and makes up for the error in the remaining weights. 50% in one go[^2301.00774] |
| **Gradual** | A little more each time during training |
| **REAP** | Experts that the router seldom chooses and that contribute little[^2510.13999] |
| **By similarity** | Layers that change almost nothing |
| **Learned** | Small switches that are trained along |

### A typical sequence
```steps
Measure: Which parts contribute how much, on typical texts?
Cut: Remove the least important ones.
Heal: Continue training, often with the original as teacher.
Check: Quality, and real speed on the target hardware.
Combine: Finally quantise.
```

The combination *prune, then [distil](topic:distillation)* has produced many small models from large ones. NVIDIA made models with 8 and 4 billion parameters from one with 15 billion. It needed up to 40 times fewer training tokens than starting afresh, by its own account[^2407.14679].

### Removing experts
With today's large expert models this is the most useful kind of pruning. The authors of REAP removed half of the experts from models with up to a trillion parameters and report almost no loss in programming. Check your own field first: an expert that looks idle on code may matter for another language.

### The lottery ticket
In 2018 a study showed that a large network contains small subnetworks which, trained alone from the same start, become just as good[^1803.03635]. They won the lottery with their starting values. The difficulty is that you find them only after training the large one.

### What should you use?
Try [quantisation](topic:quantization) first. It's less trouble and usually saves more. Structured pruning pays off if you need a permanently smaller model. [LLM Compressor](tool:llm-compressor), [ModelOpt](tool:nvidia-modelopt) and [torchao](tool:torchao) offer both, and LLM Compressor includes REAP.
# maths
**Which weight can go?** Near a trained optimum the gradient is almost zero, so the loss when changing by $\delta$ is

$$
\Delta L\approx\tfrac12\,\delta^\top H\,\delta
$$

Deleting weight $i$ means $\delta_i=-w_i$. If the other weights may adjust (*Optimal Brain Surgeon*), the damage is

$$
\frac{w_i^2}{2\,[H^{-1}]_{ii}}
$$

SparseGPT calculates this approximately, row by row.

**Wanda** is simpler:

$$
\text{score}_{ij}=|W_{ij}|\cdot\lVert X_j\rVert_2
$$

**Example.** Weight $0.1$ with input strength $50$ has score $5$. Weight $0.8$ with input strength $2$ has $1.6$. By size alone, the first would go, although it matters three times as much.

**What zeros save in storage.** With sparsity $s$, $b$ bits per number and one bit per place for "empty or not":

$$
(1-s)\,b+1
$$

For $s=50\%$ and $b=16$ that's 9 bits where there were 16, a factor of 1.8 and not 2. For $b=4$ only 3 in place of 4 are left. After quantising, pruning hardly helps any more.

**What cutting layers brings in time.** Remove 8 of 32 equal layers, and the time falls to $24/32=75\%$, on any hardware.
# wrong
> Half the weights means twice as fast.

Only if the hardware can skip the zeros. Ordinary chips multiply by zero just as patiently as by any other number.
