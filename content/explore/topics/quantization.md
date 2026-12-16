# plain
Save a photo at somewhat lower quality, and the file shrinks to a quarter. You'd have to look very closely to see the difference.

**Quantisation** does the same to AI models. A model is a huge pile of numbers. Usually each is stored with 16 bits, enough for 65,536 different values. Use only 4 bits and there are 16 values left. That's a brutal simplification, and yet the model hardly notices.

Why does that work? No single number matters much. Billions of them contribute a little, and the rounding errors, sometimes up, sometimes down, largely cancel out.

The benefit is enormous. A model that needed four graphics cards runs on one. A smaller one fits on your laptop. It even gets faster, because there's less to fetch from memory.
# how
```lab
quantizer
```

### How small does it get?
```bars
title: Model with 70 billion parameters, in GB
16 bits: 140
8 bits: 70
4 bits: 35
2 bits: 17.5
```

| Bits | Quality |
|---|---|
| 8 | Practically no loss |
| 5 to 6 | Hard to notice |
| 4 | Usually good. The popular compromise |
| 3 | Noticeable: errors in reasoning and rare knowledge |
| 1 to 2 | Only if the model was trained for it, like [BitNet](model:bitnet)[^2402.17764] |

### The methods
| Method | Idea |
|---|---|
| **Simply round** | With a scale per group of, say, 32 or 128 numbers |
| **GPTQ** | Round one after another and make up for the error in the remaining numbers[^2210.17323] |
| **AWQ** | Protect weights that meet large activations[^2306.00978] |
| **SmoothQuant** | Shift outliers from activations into the weights, so that both fit into 8 bits[^2211.10438] |
| **Rotation** (QuaRot, SpinQuant) | Turn the space so that outliers spread out |
| **Codebooks** (AQLM, QuIP#) | Replace small groups of numbers by the nearest entry in a list. Strong at 2 to 3 bits, slower to make |
| **Online, for cache and vectors** (TurboQuant) | Rotate at random, then round. Needs no sample data, so it works while the model runs[^2504.19874] |
| **GGUF levels** | Mixed precision by layer: Q4_K_M, Q5_K_M… |
| **Quantisation-aware training** | The model practises with rounding. Best at 4 bits and below |

### Delivered in 4 bits
Many large open models are no longer shrunk afterwards. They practise with rounding in the last stage of training and are published with 4-bit weights where most of the numbers sit, in the [experts](topic:mixture-of-experts). Examples are [gpt-oss](model:gpt-oss), [DeepSeek-V4](model:deepseek-v4-pro) and [Kimi K3](model:kimi-k3)[^2607.24653]. Sensitive parts such as the router keep more bits. Quantising these models again gains little.

The usual 4-bit formats on servers are **MXFP4**, an open standard, and **NVFP4** from NVIDIA. Both are tiny floating-point numbers with a shared scale for every 32 or 16 values. See [low precision](topic:low-precision-training).
**Weights** almost always. **Activations** too, for fast 8-bit arithmetic. The **[KV cache](topic:kv-cache)**, to fit more users into memory. Embeddings in [search](topic:vector-databases). Critical layers, such as the first and the last, usually keep more bits.

### Choosing
| Where does it run? | Format |
|---|---|
| Laptop, Mac, CPU | [GGUF](tool:gguf) with [llama.cpp](tool:llama-cpp) |
| NVIDIA server | FP8, NVFP4 on newer chips, or 4 bits with AWQ or GPTQ, made by [LLM Compressor](tool:llm-compressor) or [ModelOpt](tool:nvidia-modelopt) |
| For fine-tuning | NF4 with [bitsandbytes](tool:bitsandbytes), see [LoRA](topic:lora) |
| PyTorch generally | [torchao](tool:torchao) |

Test on your *own* tasks. Average scores hide that long calculations or smaller languages suffer more.
# maths
**Rounding to a grid.** With $b$ bits, scale $s$ and zero point $z$:

$$
s=\frac{x_{\max}-x_{\min}}{2^b-1},\qquad q=\text{round}\Big(\frac xs\Big)+z,\qquad\hat x=s\,(q-z)
$$

**Worked example.** Values from $-1$ to $2$ with 4 bits: $s=3/15=0.2$ and $z=5$. For $x=0.73$: $q=\text{round}(3.65)+5=9$, and back, $\hat x=0.2\cdot4=0.8$. The error is $0.07$. It can never exceed $s/2=0.1$.

**One more bit halves the error.** If the errors are spread evenly over $[-s/2,s/2]$, their variance is

$$
\frac{s^2}{12}
$$

Half of $s$ means a quarter of the variance.

**The trouble with outliers.** If one value in the group is $20$ and all others lie between $-1$ and $1$, then $s=21/15=1.4$, and the others are rounded almost all to 0 or ±1.4. Small groups confine the damage, and this is why every method above is about outliers in one way or another.

**Why errors cancel out.** In the sum $y=\sum_{i=1}^nw_ix_i$ the independent rounding errors add up to a spread proportional to $\sqrt n$. If the terms themselves point the same way, the sum grows with $n$. The relative error falls like $1/\sqrt n$.

**The cost of scales.** 4 bits with one 16-bit scale per 32 numbers: $4+\frac{16}{32}=4.5$ bits per weight.
# wrong
> A 4-bit model is four times as fast.

It needs a quarter of the memory traffic, which speeds up writing for a single user. Reading long prompts is limited by arithmetic and gains much less. How much you gain depends on chip and software.
