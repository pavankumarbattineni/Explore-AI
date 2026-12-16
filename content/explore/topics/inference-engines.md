# plain
The same car, a different gearbox. Suddenly it uses half the fuel and carries twice as many passengers.

With AI models the **engine** is the gearbox. It's the program that actually runs the finished model. It decides how many people can ask at once, how quickly the first word comes, and how well the expensive graphics card is used.

Between a simple program and a good engine there's often a factor of ten or more, with the same model and the same chip. So the choice is worth some thought.

The good news is that there are only a few serious candidates, they're free, and they speak the same language. If you change your mind, you usually only have to change an address.
# how
### The choice
| Engine | Strength | Typical for |
|---|---|---|
| **[vLLM](tool:vllm)** | Most models, largest community, invented paged cache[^2309.06180] | The standard on servers |
| **[SGLang](tool:sglang)** | Very good with shared beginnings and structured output[^2312.07104] | Agents, large installations |
| **[TensorRT-LLM](tool:tensorrt-llm)** | Trimmed for NVIDIA | When every percent counts |
| **[llama.cpp](tool:llama-cpp)** | Runs on practically everything, one file | Laptop, processor, small devices |
| **[MLX-LM](tool:mlx-lm)** | For Apple chips | Mac |
| **[KTransformers](tool:ktransformers)** | Huge expert models split between processor and card | One powerful computer |
| **[LMDeploy](tool:lmdeploy)** | Fast, with its own quantisation | |
| **[vLLM Omni](tool:vllm-omni)** | Images, sound and video too | Multimodal models |

Hugging Face archived its own engine TGI in March 2026 and points to vLLM, SGLang and llama.cpp. For embeddings there's [Text Embeddings Inference](tool:text-embeddings-inference).

**A sign of maturity.** [SGLang 1.0](https://www.lmsys.org/blog/2026-12-04-sglang-v1) appeared in December 2026 and promises that settings no longer vanish without warning. Before that, its options were often renamed from one version to the next. With any engine, fix the version you have tested.

### Starting a server
```bash
vllm serve name/of-the-model --max-model-len 16384
```

After that it answers at `http://localhost:8000/v1` in the widespread OpenAI format.

### The most important settings
| Setting | Effect |
|---|---|
| **Maximum text length** | Smaller means more people at once |
| **Share of memory** | How much of the card is reserved for the [cache](topic:kv-cache) |
| **Number at once** | More throughput, slower for the individual |
| **[Quantisation](topic:quantization)** | FP8 or 4 bits |
| **Prefix cache** | Switch on, nearly always useful |
| **[Speculative decoding](topic:speculative-decoding)** | Shorter waiting times under low load |
| **Number of cards** | Split the model with tensor parallelism |
| **Parsers** | Must fit the model. Otherwise thoughts and [tool calls](topic:tool-calling) arrive as ordinary text |

### Measure yourself
```steps
Describe: How long are your prompts and answers, how many requests at once?
Rebuild: Make a test load from real examples.
Raise: Increase the number of simultaneous requests step by step.
Record: Throughput, time to first token, the slowest 5%.
Choose: The highest load at which the waiting time is still acceptable.
```

Published comparisons go out of date within weeks and often come from the projects themselves.

### Run it yourself or buy?
| | Yourself | As a service |
|---|---|---|
| Good with | Steady high use, confidential data, own models | Fluctuating use, quick start |
| Effort | Considerable | Hardly any |
| Examples | vLLM on [rented GPUs](topic:ai-hardware) | [Together](tool:together-ai), [Fireworks](tool:fireworks-ai), [Baseten](tool:baseten), [Modal](tool:modal), [NVIDIA NIM](tool:nvidia-nim) |

For many machines see [serving at scale](topic:serving-systems), for your own computer [running models locally](topic:running-models-locally).
# maths
**Price per million tokens** with price per hour $P$ and throughput $R$ tokens per second:

$$
\frac{P}{3600\,R}\cdot10^6
$$

For $P=2$ dollars and $R=2{,}000$ that's $0.28$ dollars. At full use only. If the card is idle 80% of the time, it's $1.39$.

**From when is your own card worth it?** At 2 dollars an hour a card costs $1{,}440$ a month. If a service takes $0.60$ per million, the break-even point is at

$$
\frac{1{,}440}{0.60}=2{,}400\text{ million tokens a month}
$$

That's 926 tokens per second day and night, without pause.

**How many at once?** The card has 80 GB, the model takes 35 GB, and 5 GB stay in reserve. 40 GB remain for the cache. If one token needs 160 KB of cache, then

$$
\frac{40\cdot10^9}{160\cdot10^3}=250{,}000
$$

tokens fit, so 31 people with 8,000 tokens each, or 125 with 2,000. That's why the limit on text length is so effective.
# wrong
> Hosting it yourself is cheaper.

Only with steady, high use. An idle card costs just as much as a busy one, and somebody has to look after it at three in the morning.
