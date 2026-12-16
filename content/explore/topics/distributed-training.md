# plain
Imagine a mural too large for one painter. You can organise the work in different ways. Ten painters each paint the whole picture on their own patch of practice wall and compare notes. Or each takes one section. Or one does the sky, hands over, and the next does the houses.

A large AI model is such a mural. One GPU would need hundreds of years, and the model wouldn't even fit into its memory. So the work is spread over thousands of them.

The painting itself is the easy part. The hard part is talking to each other. Painters who always have to wait for one another don't get faster, however many there are. That is why AI data centres spend so much on the cables between the machines.

And with ten thousand machines, one is always broken. The plan must expect it.
# how
```lab
parallelism
```

### The ways to divide
| Technique | What is divided | When |
|---|---|---|
| **Data parallel** | The examples. Everyone has the whole model and they average the [gradients](topic:backpropagation) | The model fits on one GPU |
| **ZeRO / FSDP** | Also the weights, gradients and optimiser state: each holds only a part and fetches the rest when needed[^1910.02054][^2304.11277] | It doesn't fit |
| **Tensor parallel** | Every single matrix[^1909.08053] | Within one machine with very fast links |
| **Pipeline parallel** | The layers, like an assembly line[^1811.06965] | Between machines |
| **Sequence parallel** | Long texts | Millions of tokens |
| **Expert parallel** | The experts of a [mixture](topic:mixture-of-experts). Busy experts get copies on other machines, so that nobody waits | Large expert models |

Large runs combine several of them: tensor within a machine, pipeline between neighbours, data across everything.

### Saving memory
- **[Mixed precision](topic:low-precision-training):** fewer bits per number.
- **Activation checkpointing:** forget intermediate results and compute them again when needed. About a third more work for much less memory.
- **Gradient accumulation:** add up several small batches before taking a step.
- **Offloading:** park rarely used parts in main memory.

### When machines fail
Save the state often and in the background, keep spare machines, detect slow ones, and restart automatically. Silent calculation errors are the nastiest: a faulty chip that returns a wrong number without any message.

### Across distant places
**DiLoCo** and similar methods let groups work on their own for hundreds of steps and only then compare. So data centres far apart, or even volunteers, can train together[^2311.08105]. In 2026 Google [trained](https://deepmind.google/blog/decoupled-diloco/) a model with 12 billion parameters across four regions of the United States, over links of 2 to 5 gigabits per second. The groups no longer wait for each other: if one fails, the rest carry on[^2604.21428]. The largest models are still trained in one place or a few closely linked ones, as far as is known.

### Tools
[DeepSpeed](tool:deepspeed), [Megatron-LM](tool:megatron-lm), [TorchTitan](tool:torchtitan), [MaxText](tool:maxtext) and [Colossal-AI](tool:colossalai) divide the model. [Accelerate](tool:accelerate) makes the beginning easy. [Slurm](tool:slurm), [Ray](tool:ray) and [SkyPilot](tool:skypilot) distribute jobs.
# maths
**How much memory?** With Adam in mixed precision, each parameter needs

$$
\underbrace{2}_{\text{weight}}+\underbrace{2}_{\text{gradient}}+\underbrace{4}_{\text{exact copy}}+\underbrace{4+4}_{\text{two averages}}=16\text{ bytes}
$$

For 70 billion parameters that is $1.12$ TB, so at least 14 GPUs with 80 GB, before storing a single activation.

**Why averaging is exact.** With $K$ machines and equal shares $B_k$ of the batch $B$:

$$
\nabla L=\frac1{|B|}\sum_{i\in B}\nabla\ell_i=\frac1K\sum_{k=1}^{K}\Big(\frac1{|B_k|}\sum_{i\in B_k}\nabla\ell_i\Big)
$$

Data parallel computes the same step as one enormous GPU.

**The limit (Amdahl).** If a share $s$ of the time can't be divided, the speed-up is

$$
S(K)=\frac1{s+(1-s)/K}
$$

With $s=1\%$, 100 GPUs give a factor of 50, and 1,000 GPUs 91. It can never exceed 100.

**How often to save?** Suppose a GPU fails on average once every 5 years. Among 16,384 of them, something fails every $43{,}800/16{,}384=2.7$ hours. If saving takes $\delta$ and failures come every $M$, the best interval is about

$$
\tau=\sqrt{2\delta M}
$$

For $\delta=2$ minutes and $M=160$ minutes that is 25 minutes. Even then about 16% of the time is lost to saving and repeating.
# wrong
> Twice as many GPUs take half the time.

Only as long as communication hardly matters. With more machines a growing share of the time goes into waiting. Good systems reach 80 to 90% of the ideal, and it takes much work to get there.
