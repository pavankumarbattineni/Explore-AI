# plain
Streaming a film is convenient. But it needs the internet, the provider sees what you watch, and one day the film is gone. A disc on the shelf is *yours*. It plays in the holiday cottage without a signal too.

You can put AI models on the shelf in the same way. You download a file, start a free program and chat on your own computer. Nothing leaves the house, nothing costs extra, nobody can switch it off.

You don't need a supercomputer. An ordinary laptop with 16 gigabytes of memory runs models that would have amazed the whole world in 2022.

You'll notice the difference from the best paid models with difficult questions. For summarising, rewriting, translating and trying things out it's astonishing how far you get.
# how
```steps
Check memory: How much RAM or graphics memory is there?
Choose a size: The file should take up at most two thirds of it.
Install: LM Studio or Ollama. Both free, done in five minutes.
Load: Choose a model in 4 bits, for example "Q4_K_M".
Chat: In the program, or at a local address for other tools.
```

### What fits where?
| Memory | Size with 4 bits | Good for |
|---|---|---|
| 8 GB | 3 to 4 billion | Summarising, simple questions |
| 16 GB | 7 to 12 billion | Everyday matters, light programming |
| 32 GB | 20 to 32 billion | Good all-rounders |
| 64 to 128 GB (shared) | 70 to 120 billion, or large expert models | Closest to the paid ones |

On Macs and some new PCs, processor and graphics share the memory. That's an advantage here.

**Where to begin, as of December 2026:** [Gemma 4](model:gemma-4) in a size that fits, [Qwen3.5 9B](model:qwen3.5-9b) for 16 GB, or [Qwen4-35B](model:qwen4-35b) with only 3 billion active parameters for larger computers. More under [small models](topic:small-models).

### The programs
| Program | For |
|---|---|
| **[LM Studio](tool:lm-studio)** | Comfortable, with search and settings |
| **[Ollama](tool:ollama)** | One command, popular with developers |
| **[Jan](tool:jan)** | Open, like a chat app |
| **[llama.cpp](tool:llama-cpp)** | Full control, the basis of many others |
| **[llamafile](tool:llamafile)** | Model and program in *one* file |
| **[MLX-LM](tool:mlx-lm)** | Fast on a Mac |
| **[Lemonade](tool:lemonade)** | For AMD computers |
| **[exo](tool:exo)** | Join several computers |
| **[LocalAI](tool:localai)** | Replacement for the usual interfaces |

As an interface: [Open WebUI](tool:open-webui) or [LibreChat](tool:librechat). With your own documents: [AnythingLLM](tool:anythingllm) or [PrivateGPT](tool:privategpt).

### With the command line
```bash
ollama run model-name
```

After that other programs can reach it at `http://localhost:11434`. Look closely at the name, though: Ollama also lists [cloud models](https://docs.ollama.com/cloud). Those run on its servers, not on your computer.

### Understanding the name of a file
`Model-8B-Instruct-Q4_K_M.gguf`: 8 billion parameters, trained to follow instructions, 4 bits in the "K" method, medium. Beginners should always take the **Instruct** version. More under [model files](topic:model-hubs-formats) and [quantisation](topic:quantization).

### If it's too slow
Probably part of it doesn't fit on the graphics card. Take a smaller model or fewer bits, shorten the context, close other programs, or choose an [expert model](topic:mixture-of-experts): those calculate only a small part per word. With such a model, llama.cpp can also leave the experts in main memory and keep the rest on the card. That costs far less speed than splitting an ordinary model.

### Safety
Download only from known publishers. Don't open the port to the internet. In January 2026 researchers reported [175,000 such servers](https://www.sentinelone.com/labs/silent-brothers-ollama-hosts-form-anonymous-ai-network-beyond-platform-guardrails/) in 130 countries, open to anyone. And read the licence if it's for your business.
# maths
**Memory for the weights,** with about 10% extra for scales and buffers:

$$
\text{GB}\approx\frac{\text{billion parameters}\times\text{bits}}{8}\times1.1
$$

| Model | 4 bits | 8 bits |
|---|---|---|
| 8 B | 4.4 | 8.8 |
| 32 B | 17.6 | 35.2 |
| 70 B | 38.5 | 77 |

**Plus the [cache](topic:kv-cache)** for the conversation. For a typical 8 B model with 32 layers, 8 key groups of 128 numbers and 16 bits:

$$
2\cdot32\cdot8\cdot128\cdot2=131{,}072\text{ bytes per token}
$$

8,000 tokens need 1.05 GB, 32,000 4.2 GB, so almost as much as the model itself.

**How fast will it be?** Speed is at most bandwidth divided by file size. With 100 GB/s and 4.4 GB: 23 words or pieces of words per second, which is faster than you read.

**If a part doesn't fit:** 80% on the card at 400 GB/s, 20% in main memory at 50 GB/s. Time per token for 20 GB:

$$
\frac{16}{400}+\frac4{50}=0.04+0.08=0.12\text{ s}
$$

8 per second in place of 20. The small part that doesn't fit takes up two thirds of the time.
# wrong
> You need a data centre for that.

An ordinary laptop runs models with 3 to 8 billion parameters, and they're useful. Try it out: it takes ten minutes.
