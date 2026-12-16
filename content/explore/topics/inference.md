# plain
Training is going to school. **Inference** is everything afterwards: the working life. Each time you ask a chatbot something, the finished model is put to work.

You may have noticed that nothing happens for a moment, and then the words arrive one after another. Those are two different activities. First the model reads your question, all of it at once, like a glance over a page. Then it writes, and that goes word by word, because each word depends on the one before.

Writing is the slow part. For every single word the machine has to walk through the entire model, through billions of numbers. It hardly calculates on the way. Most of the time it's *fetching*.

That explains much of the AI business. If fetching is the expensive part, it pays to answer a hundred people on the same walk.
# how
```steps
Queue: The request arrives and is cut into tokens.
Prefill: The whole prompt is read in one go. Limited by computing power.
Decode: One token after another is written. Limited by memory speed.
Stream: Each token is sent to the reader immediately.
Finish: At the stop sign or the length limit, the memory is released.
```

### What is measured
| Measure | Meaning | Feels like |
|---|---|---|
| **Time to first token** | Queue and prefill | "Is it working?" |
| **Time per token** | Pace of writing | Smooth or sluggish |
| **Latency** | Until the last token | Waiting for the whole answer |
| **Throughput** | Tokens per second for everyone together | The bill |
| **Goodput** | Only requests that were answered *in time* | What counts |

Always look at the slowest 5%, not at the average.

### How it's made faster
| Technique | Saves |
|---|---|
| **[KV cache](topic:kv-cache)** | Recalculating earlier words |
| **[Batching](topic:serving-systems)** | Fetching the weights separately for each user |
| **[Separate machines](topic:serving-systems) for reading and writing** | Letting the two get in each other's way |
| **[Quantisation](topic:quantization)** | Bytes per weight |
| **[Speculative decoding](topic:speculative-decoding)** | Passes through the large model |
| **[Prompt caching](topic:cache-engineering)** | Reading the same beginning twice |
| **[Mixture of experts](topic:mixture-of-experts)** | Calculating parts that aren't needed |
| **[Fast kernels](topic:efficient-attention-kernels)** | Trips to the slow memory |
| **Shorter answers** | Everything. The most underrated of all |

### Why output costs more than input
Reading uses the chip fully, writing lets most of it idle. That's why providers usually charge several times more for output tokens, and why [thinking tokens](topic:reasoning-models) make a noticeable difference.

### Where does it run?
With a provider, on rented GPUs with [vLLM or SGLang](topic:inference-engines), or [on your own device](topic:on-device-ai).
# maths
**Upper limit for one user.** For each token, all active weights must be read once:

$$
\text{tokens per second}\le\frac{\text{memory bandwidth}}{\text{bytes of active weights}}
$$

A model with 8 billion parameters in 4 bits has 4 GB. At 100 GB/s, typical of a laptop, that's at most 25 tokens per second, however fast the processor can calculate.

**What a batch does.** $B$ users share one read of the weights. If $t_m$ is the time for reading and $t_c$ the calculation per user:

$$
t_{\text{step}}=\max(t_m,\;B\,t_c),\qquad\text{throughput}=\frac{B}{t_{\text{step}}}
$$

With $t_m=20$ ms and $t_c=0.2$ ms, throughput rises evenly up to $B=100$ and nobody notices a delay. Beyond that, each person has to wait longer.

**What a token costs.** A GPU for $2.50$ dollars an hour that writes $2{,}500$ tokens per second produces 9 million an hour:

$$
\frac{2.50}{9}\approx0.28\text{ dollars per million}
$$

For a single user with 50 tokens per second it would be 50 times as much.

**How many at once? (Little's law)** $L=\lambda W$: 20 requests per second, each lasting 8 seconds, mean 160 at the same time. Their caches must all fit into memory.
# wrong
> Training is the expensive part.

Training is expensive *once*. A popular model is used billions of times, and over its lifetime use can cost more than training did.
