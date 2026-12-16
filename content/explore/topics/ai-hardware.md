# plain
A cook who can chop a thousand onions a minute is no use if the onions come up the stairs one at a time.

Modern AI chips are like this cook. They calculate unbelievably fast. What slows them down is the delivery of numbers from memory. So the most expensive part of such a chip today is often not the arithmetic unit. It's the memory stacked right next to it, and the motorway in between.

A single chip isn't enough in any case. For large models, thousands of them are joined by cables into one giant machine, fed by a power station's worth of electricity and cooled by water.

That's why AI has become a question of concrete and cables: who gets chips, who gets electricity, who gets a building permit?
# how
### The kinds of chip
| Kind | Strength | Examples |
|---|---|---|
| **CPU** | Everything, one thing after the other | In every computer |
| **GPU** | Thousands of calculations at once, flexible | NVIDIA with [CUDA](tool:cuda), AMD with [ROCm](tool:rocm) |
| **TPU and other AI chips** | Large matrix units, less flexible, economical | [Google TPU](tool:google-tpu), [Amazon Trainium](https://aws.amazon.com/ai/machine-learning/trainium/) |
| **On-chip memory** | Weights right next to the arithmetic, very fast writing | [Groq](tool:groq), [Cerebras](tool:cerebras) with a chip the size of a plate |
| **NPU** | Very economical, in phones and laptops | See [on-device AI](topic:on-device-ai) |
| **[Neuromorphic and quantum](topic:neuromorphic-quantum)** | Research | |

### The four figures that count
1. **Memory size:** does the model fit at all?
2. **Memory bandwidth:** decides the speed of *writing*.
3. **Computing power:** decides *training* and reading prompts. Always ask "at how many bits?"
4. **Link to the neighbours:** decides how many chips work well together.

### Chips of 2026 in comparison
Figures from the makers, for one chip, as of December 2026:

| Chip | Memory | Memory bandwidth |
|---|---|---|
| NVIDIA [H100](https://www.nvidia.com/en-us/data-center/h100/) (2022, for comparison) | 80 GB | 3.35 TB/s |
| NVIDIA [Rubin](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/) | 288 GB | 19.2 TB/s |
| AMD [MI455X](https://www.amd.com/en/products/accelerators/instinct/mi400/mi455x.html) | 432 GB | 23.3 TB/s |
| Google [TPU 8i](https://cloud.google.com/blog/products/compute/tpu-8t-and-tpu-8i-technical-deep-dive) | 288 GB | 8.6 TB/s |
| Amazon [Trainium3](https://aws.amazon.com/ai/machine-learning/trainium/) | 144 GB | 4.9 TB/s |
| NVIDIA [Groq 3 LPU](https://www.nvidia.com/en-us/data-center/lpx/) | 0.5 GB on the chip | 150 TB/s |

Such tables don't name a winner. Price, electricity, software and the links between the chips count just as much.

### Two kinds of chip for one answer
Reading a prompt needs computing power, writing needs bandwidth. So in 2026 makers began to pair two kinds. NVIDIA licensed the technology of the start-up Groq and puts racks of these fast, tiny-memory chips beside its GPUs, where both work on every word together. Amazon and Cerebras [are building](https://www.cerebras.ai/blog/cerebras-is-coming-to-aws) a system in which Trainium reads and the giant Cerebras chip writes. For the same reason Google now makes separate TPUs for training (8t) and for answering (8i).

### What a job needs
| Job | Limit |
|---|---|
| Training | Computing power and links |
| Reading long prompts | Computing power |
| Writing for few people | Memory bandwidth |
| Many simultaneous users | Memory size, for the [caches](topic:kv-cache) |

### The building around it
Accelerators sit in servers, servers in racks, racks in halls. Inside a rack very fast links such as NVLink connect the chips. Between racks it's InfiniBand or fast Ethernet. Large racks are cooled with liquid.

### Electricity and water
Operators report **PUE**, the ratio of total consumption to that of the computers. Good halls achieve about 1.1 to 1.2. Water use depends on the climate and the cooling method. Figures "per question" vary widely because they count different things: ask whether cooling, idle reserves and training are included. See [compute economics](topic:compute-economics).

### Renting or buying?
[RunPod](tool:runpod), [Lambda](tool:lambda), [CoreWeave](tool:coreweave) and [Nebius](tool:nebius) rent out GPUs, as do all large clouds. Buying pays off only with steady use.
# maths
**The roofline.** A chip with computing power $P$ and bandwidth $W$ achieves, for a job with $I$ operations per byte read,

$$
\text{speed}=\min(P,\;I\cdot W)
$$

The bend lies at $I^*=P/W$. An NVIDIA H100 has about $P=990\times10^{12}$ operations per second at 16 bits and $W=3.35\times10^{12}$ bytes per second:

$$
I^*=\frac{990}{3.35}\approx296\text{ operations per byte}
$$

**Writing for one user** needs 2 operations (multiply and add) per weight of 2 bytes, so $I=1$. Then at most $1/296$, a third of one percent, of the computing power is used. With a [batch](topic:serving-systems) of 64, $I=64$, and it's 22%.

**Energy per answer, as a calculation example.** A GPU draws 700 watts, the hall has a PUE of 1.2, and the machine writes 2,500 tokens per second for all users together. An answer of 500 tokens takes a share of

$$
\frac{500}{2500}\cdot700\cdot1.2=168\text{ joules}=0.047\text{ Wh}
$$

That leaves out servers, network, idle time and training. With poor utilisation it's many times more. Every such figure depends on the assumptions.

**Multiple chips.** If a step computes for 80 ms and then communicates for 20 ms, efficiency is 80%, however good the chips are.
# wrong
> More FLOPS means faster.

Only if arithmetic is the limit. When writing text it's nearly always the memory. A chip with half the computing power and twice the bandwidth wins there.
