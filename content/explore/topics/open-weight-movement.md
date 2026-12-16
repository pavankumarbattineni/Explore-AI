# plain
You can buy a cake, you can be given the recipe, or you can be told that you may bake it and sell slices. Those are three different things. "Open" AI models differ in exactly this way.

Most well-known assistants are closed. You send your text to a company and an answer comes back. With an **open-weight** model you download the finished network itself, a very large file of numbers, and run it on your own computer. Nobody sees your data, nobody can switch it off, and you may adapt it.

This became a movement in early 2023, when Meta gave a strong model to researchers and the file was soon all over the internet. Within weeks people were running it on laptops and teaching it new skills.

Since then, open models have stayed within reach of the best closed ones, usually a few months behind, and a large part of the world's AI is built on them.
# how
### How open is "open"?
| What is public | What it lets you do | Example |
|---|---|---|
| **Access only (API)** | Use it | GPT, Claude, Gemini |
| **Weights, with conditions** | Run and adapt it, within limits | [Llama 3](model:llama-3), [Kimi K3](model:kimi-k3), [Muse Spark Open](model:muse-spark-open) |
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
- In 2026, several open-weight models passed a trillion parameters, among them [Mistral Large 4](model:mistral-large-4) from France and [Ergo](model:amazon-ergo) from Amazon.
- **Meta came back** in October 2026 with [Muse Spark Open](model:muse-spark-open), after its newest models had been closed. Thinking Machines ([Inkling](model:inkling)) and Reflection ([Beam](model:beam-1.0)) are new American labs that publish under Apache 2.0.

### Who uses what?
Hugging Face, where most of these files are kept, counts downloads. In the year to [spring 2026](https://huggingface.co/blog/huggingface/state-of-os-hf-spring-2026), 41% went to models from China, more than to those from any other country. Alibaba's Qwen family is the one most often built on, with over 113,000 derived models, more than Google and Meta together.

Downloads need care, though. They're mostly programs fetching the same file again and again, and the most fetched files are small, old helpers for [search](topic:retrieval). The famous giants are admired a lot and downloaded much less.

### How far behind are they?
| Measurement | Gap to the best closed model |
|---|---|
| [Epoch AI](https://epoch.ai/data-insights/open-weights-vs-closed-weights-models), many tests together, 2025 | About 3 months on average |
| [Artificial Analysis](https://artificialanalysis.ai/articles/recent-open-weights-model-launches), spring 2026 | 6 points out of 60 |
| [The same firm](https://www.implicator.ai/artificial-analysis-index-v5-open-model-gap/), October 2026, with more secret questions | 12 points out of 58 for Kimi K3.1 Pro, 26 for the best one that could be downloaded on that day |

The last two can't be compared directly, because the tests changed. But they show something: the gap looks larger when nobody can have seen the questions before. See [evaluating models](topic:llm-evaluation).

### Is the movement slowing down?
The newest and largest models increasingly appear first, or only, as a service. Several [Chinese labs](topic:chinese-labs) publish later than before, and Mistral showed Large 4 at the start of October and published its weights later that month. Testing for dangerous abilities is one reason, money is another. "Open weights" in an announcement may mean a promise. Look for the file.

### What people do with them
Run them [locally](topic:running-models-locally), [fine-tune](topic:lora) them, [quantize](topic:quantization) them, [distil](topic:distillation) and [merge](topic:model-merging) them, look [inside](topic:interpretability) them, and serve them cheaply through many competing hosts.

### Reading a licence
Check five things: commercial use, a limit on users or revenue, forbidden uses, whether outputs may train other models, and whether the name must be kept. **MIT** and **Apache 2.0** are the simple ones. Custom licences need a proper read. A pattern of 2026: free for nearly everyone, but large companies that sell the model as a service need an agreement.

### The argument about safety
For: anyone can examine them, small teams and whole countries stay independent, and prices fall. Against: weights can't be called back, and protective training can be removed with modest effort. Reasonable people weigh these differently. In July 2026 more than 130 organisations signed a letter asking US politicians not to restrict open models too early, while others call for tests before the strongest ones are published. The EU spares free models most paperwork, but not the very largest. See [AI policy](topic:ai-policy).
# wrong
> Open-weight means open source.

Usually only the weights are shared. The data, and often the training code, stay secret, and some licences limit use. Without the data you can't rebuild the model or fully check it.
