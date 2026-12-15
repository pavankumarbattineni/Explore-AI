# plain
You can buy a cake, you can be given the recipe, or you can be told that you may bake it and sell slices. Those are three different things. "Open" AI models differ in exactly this way.

Most well-known assistants are closed. You send your text to a company and an answer comes back. With an **open-weight** model you download the finished network itself, a very large file of numbers, and run it on your own computer. Nobody sees your data, nobody can switch it off, and you may adapt it.

This became a movement in early 2023, when Meta gave a strong model to researchers and the file was soon all over the internet. Within weeks people were running it on laptops and teaching it new skills.

Since then, open models have stayed within reach of the best closed ones, and a large part of the world's AI is built on them.
# how
### How open is "open"?
| What is public | What it lets you do | Example |
|---|---|---|
| **Access only (API)** | Use it | GPT, Claude, Gemini |
| **Weights, with conditions** | Run and adapt it, within limits | [Llama 3](model:llama-3), [Kimi K3](model:kimi-k3) |
| **Weights, free licence** | Almost anything, commercially too | [gpt-oss](model:gpt-oss), [Gemma 4](model:gemma-4), many Qwen models |
| **Everything: data, code, logs** | Repeat and study the training | [OLMo](topic:fully-open-models), Pythia |

### The key releases
- **OPT** and **BLOOM** (2022) were early open answers to GPT-3[^2205.01068].
- **[LLaMA](model:llama-1)** (February 2023) showed that a smaller model with more text competes with much larger ones[^2302.13971]. Its recipe, RMSNorm, SwiGLU and rotary positions, became the template.
- **[Llama 2](model:llama-2)** allowed most commercial use and described its training with human feedback[^2307.09288].
- **Falcon** and **[Mistral 7B](model:mistral-7b)** followed the same year[^2311.16867][^2310.06825].
- **[Llama 3](model:llama-3)** reached the level of the best closed models of its day, with 405 billion parameters and a long report[^2407.21783].
- **[DeepSeek](topic:chinese-labs)** and other Chinese labs have set the pace since late 2024.
- **gpt-oss** (2025) was OpenAI's first open-weight language model since GPT-2[^2508.10925].
- In 2026, several open-weight models passed a trillion parameters, among them [Mistral Large 4](model:mistral-large-4).

### What people do with them
Run them [locally](topic:running-models-locally), [fine-tune](topic:lora) them, [quantize](topic:quantization) them, [distil](topic:distillation) and [merge](topic:model-merging) them, look [inside](topic:interpretability) them, and serve them cheaply through many competing hosts.

### Reading a licence
Check five things: commercial use, a limit on users or revenue, forbidden uses, whether outputs may train other models, and whether the name must be kept. **MIT** and **Apache 2.0** are the simple ones. Custom licences need a proper read.

### The argument about safety
For: anyone can examine them, small teams and whole countries stay independent, and prices fall. Against: weights can't be called back, and protective training can be removed with modest effort. Reasonable people weigh these differently. See [AI policy](topic:ai-policy).
# wrong
> Open-weight means open source.

Usually only the weights are shared. The data, and often the training code, stay secret, and some licences limit use. Without the data you can't rebuild the model or fully check it.
