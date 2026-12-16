# plain
Some lifts wait until everyone inside has arrived at their floor before letting new people in. That would be absurd. A sensible lift lets people on and off at every stop.

AI servers worked like the absurd lift for a long time. They gathered eight questions, answered them together and only took the next eight when the longest answer was finished. Whoever asked something short waited along for the novel next door.

Today the crew changes at every single word. Those who are finished get off, and new ones get on immediately. This idea alone brought many times the throughput on the same machine.

It stands for an entire craft. Behind every chatbot there's software that decides at lightning speed who goes where, what stays in memory and who has to wait. Good software here replaces whole halls of hardware.
# how
### The techniques
| Technique | What it does |
|---|---|
| **Continuous batching** | Admit and release requests at every token |
| **Paged memory** | Hand out the [cache](topic:kv-cache) in small blocks, without gaps |
| **Prefix sharing** | Store common beginnings only once[^2312.07104] |
| **Chunked prefill** | Read long prompts in pieces, so that others don't stall |
| **Separate reading and writing** | Prefill and decode on different machines, because they need different things[^2401.09670]. Since 2026 even on [different kinds of chip](topic:ai-hardware) |
| **Cache storage** | Keep caches in main memory or on disk and fetch them when needed[^2407.00079] |
| **Cache-aware routing** | Send a request to where its beginning is already stored |
| **[Speculative decoding](topic:speculative-decoding)** | Several tokens per pass |
| **Spreading the experts** | For large [expert models](topic:mixture-of-experts): divide the experts over many cards, and keep copies of the popular ones |
| **Priorities** | Chat before overnight jobs |
| **Autoscaling** | More machines in the afternoon, fewer at night |

### A request's journey
```steps
Gateway: Check the key and limits, see model gateways.
Router: Choose a machine with a fitting cache and free capacity.
Prefill: Read the prompt, as far as it isn't in the cache.
Hand over: Pass the cache to a decode machine.
Decode: Write together with many others.
Stream: Send token by token.
```

### The tools by level
| Level | Tools |
|---|---|
| **Engine** on one machine | [vLLM](tool:vllm), [SGLang](tool:sglang), see [inference engines](topic:inference-engines) |
| **Cache** | [LMCache](tool:lmcache), [Mooncake](tool:mooncake) |
| **Coordinating many** | [NVIDIA Dynamo](tool:nvidia-dynamo), [llm-d](tool:llm-d), [Ray](tool:ray) |
| **Deploying** | [KServe](tool:kserve), [BentoML](tool:bentoml), [Triton Inference Server](tool:triton-server), [GPUStack](tool:gpustack) |

### What makes it difficult
- **Cold start:** loading a large model takes minutes. Keep a reserve.
- **Conflicting aims:** the fullest cache, the shortest queue and fairness can't all be reached at once.
- **Very different requests:** 50 or 500,000 tokens.
- **Failures:** with hundreds of cards one is always breaking. Requests must be able to move on without starting again.
- **Overload:** politely turning some away is better than being slow for everyone.
# maths
**Static against continuous.** Four answers with 10, 20, 30 and 100 tokens. In a rigid group all seats are occupied for 100 steps:

$$
\text{utilisation}=\frac{10+20+30+100}{4\cdot100}=40\%
$$

With continuous batching, freed seats are filled at once and utilisation approaches 100%: $2.5$ times as much work on the same machine.

**Why it suddenly becomes slow.** In a simple queue with utilisation $\rho$ and service time $S$, the mean time spent is

$$
W=\frac{S}{1-\rho}
$$

| Utilisation | 50% | 80% | 90% | 95% |
|---|---|---|---|---|
| Time, in multiples of $S$ | 2 | 5 | 10 | 20 |

From 90 to 95% is a small step for the bill and a doubling of waiting time. Plan for a reserve.

**What a shared beginning is worth.** 1,000 requests with the same 3,000 tokens of instructions and 200 of their own:

$$
\frac{1000\cdot3200}{3000+1000\cdot200}=\frac{3{,}200{,}000}{203{,}000}=15.8
$$

times less reading.

**When does separating pay off?** The cache must be sent. A cache of 1 GB over a 400 Gbit/s link takes $8/400=0.02$ s. That's less than one prefill of a long prompt and therefore worth it. With short prompts it isn't.
# wrong
> If it's slow, we need more GPUs.

Often a better scheduler, a shared prompt beginning or a shorter answer helps more. Measure first where the time goes.
