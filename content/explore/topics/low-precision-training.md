# plain
You don't need centimetres to plan a road trip. "About 300 kilometres" is enough.

Computers usually store numbers with great exactness, and that costs memory and time. Training a model involves unimaginable quantities of numbers, and nearly all of them would do with fewer digits. So people round. Half as many digits means half the memory, half the data traffic and often more than twice the speed.

The danger lies in adding up. Round 300.4 to 300 once and nothing happens. Round a million tiny steps down to zero and you haven't moved at all.

So the skill is to know *where* rounding is harmless. The big multiplications can be coarse. The account in which the small steps are added up must be kept exactly. That's how the most modern models are trained with 8 bits or even 4.
# how
### The formats
| Format | Bits | Sign, exponent, fraction | Character |
|---|---|---|---|
| **FP32** | 32 | 1, 8, 23 | Exact, the old standard |
| **FP16** | 16 | 1, 5, 10 | Fine steps, small range |
| **bfloat16** | 16 | 1, 8, 7 | Coarse steps, range of FP32. Still the usual choice |
| **FP8** | 8 | 1, 4, 3 or 1, 5, 2 | Used for much of [DeepSeek-V3](model:deepseek-v3) |
| **NVFP4** | 4, plus scales | 1, 2, 1 | Shared scale for every 16 numbers. Used for the two larger [Nemotron 3](model:nemotron-3-ultra) models[^2512.20856] |
| **MXFP4** | 4, plus scales | 1, 2, 1 | Open standard, one scale for every 32 numbers. Common for [finished models](topic:quantization) |

The **exponent** decides how large or small a number can be, the **fraction** how finely it is graded.

### The techniques
- **Mixed precision:** compute in few bits, and keep an exact copy of the weights for adding up the steps[^1710.03740].
- **Loss scaling:** with FP16, small gradients become zero. Multiply the loss by 1,024, and divide again at the end.
- **Block scales:** a group of numbers shares one scale, so that 4 bits cover the range they really need.
- **Stochastic rounding:** round 2.3 up in 30% of cases. On average it's right.
- **Random rotation:** mix the numbers of a block before rounding, so that single large values spread out.
- **Leave sensitive parts alone:** norms, the softmax, the first and last layer and the optimiser state keep more bits.

### 4 bits in practice
NVIDIA trained Nemotron 3 Super and Ultra with 4 bits for weights, activations and gradients. In its own tests with smaller models, the error differed by less than 1% from training in 16 bits, and the gap shrank as the model grew. But not everything had 4 bits. The last 15% of the network, the attention and some sensitive Mamba layers kept 8 or 16.

There are [scaling laws](topic:scaling-laws) for this too. One study of 2026 concludes that the more computing power you have, the more bits are worthwhile[^2610.17637].

### What breaks
| Symptom | Probable cause |
|---|---|
| Loss suddenly "NaN" | A number too large for the format |
| Learning stops late | Steps smaller than the spacing between numbers |
| Small difference that grows | Sums in too low precision |
| Fine on one GPU, not on many | Rounding in the communication |

Compare with a short run in higher precision before starting the long one.

This page is about *training*. Making a finished model smaller is [quantisation](topic:quantization).
# maths
**A floating-point number** with exponent $e$ and fraction $m$ of $p$ bits:

$$
x=(-1)^s\cdot2^{\,e-\text{bias}}\cdot\Big(1+\frac{m}{2^p}\Big)
$$

Between 1 and 2 the spacing is $2^{-p}$. For bfloat16 ($p=7$) that is $0.0078$, for FP16 ($p=10$) $0.00098$.

**Why an exact copy is needed.** Let the weight be $1$ and the step $0.003$. In bfloat16 the next number after 1 is $1.0078$. So $1+0.003$ is rounded to $1$, and the step is lost. Even after 1,000 such steps the weight is still 1, although it should be 4. In FP32, with spacing $1.2\times10^{-7}$, nothing is lost.

**Loss scaling.** The smallest positive number in FP16 is $2^{-24}=6\times10^{-8}$. A gradient of $10^{-8}$ becomes zero. With the scale $S=1024$:

$$
\nabla(S\cdot L)=S\cdot\nabla L=1.02\times10^{-5}
$$

That fits. Before the step, divide by $S$ in FP32.

**Memory for NVFP4.** For every 16 numbers of 4 bits there is a scale of 8 bits (and one more for the whole matrix, which hardly counts):

$$
4+\frac{8}{16}=4.5\text{ bits per number}
$$

**Stochastic rounding** up with probability equal to the remainder: $\mathbb E[\text{round}(2.3)]=0.7\cdot2+0.3\cdot3=2.3$. No systematic error remains.
# wrong
> Fewer bits always mean a worse model.

If the sensitive parts stay exact, the difference is often too small to measure. And the memory and time saved can be spent on a larger model, which helps more than the last digits.
