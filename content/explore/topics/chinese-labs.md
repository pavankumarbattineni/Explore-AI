# plain
Since late 2024, many of the strongest models that anyone may download have come from China. The best known are DeepSeek, Qwen, Kimi, GLM and MiniMax.

Part of the explanation is a shortage. Access to the newest chips was restricted, so these teams had to get more out of less. They found ways to shrink memory, to wake only a small part of a huge network at a time, and to train with smaller numbers. Then they published how they did it, in unusual detail.

In January 2025 DeepSeek released R1, a model that reasons step by step, together with a description of how it was taught. It surprised markets and researchers alike. Labs everywhere now use ideas that first appeared in these reports.

The influence runs in both directions. Their models began with a design published by Meta, and Western models now contain parts that were invented in Hangzhou and Beijing.
# how
| Lab | Newest large model | Can you download it? | Known for |
|---|---|---|---|
| **DeepSeek** | [V4.1 Flash 1214](model:deepseek-v4.1-flash-1214), [V4 Pro](model:deepseek-v4-pro) | Yes, MIT licence | Low-cost training, the open recipe for reasoning ([R1](model:deepseek-r1)) |
| **Alibaba** | [Qwen4-Max](model:qwen4-max), [Qwen4-35B](model:qwen4-35b) | Max no, 35B yes (Apache 2.0) | The widest range of sizes and types |
| **Moonshot** | [Kimi K3.1 Pro](model:kimi-k3.1-pro), [K3](model:kimi-k3) | Yes, own licence | Very large agent models, Muon at scale |
| **Z.ai** | [GLM-5.4](model:glm-5.4), [GLM-5.3](model:glm-5.3) | 5.4 no, 5.3 yes (own licence) | Coding and agent work |
| **MiniMax** | [M4](model:minimax-m4), [M3](model:minimax-m3) | M4 promised, M3 yes (own licence) | Long context, sparse attention, speech and video |
| **Tencent** | [Hy4 preview](model:tencent-hy4-preview) | Yes, Apache 2.0 | Language, images, 3D |
| **Xiaomi** | [MiMo V2.6 Pro](model:mimo-v2.6-pro) | Yes, MIT | Agents, phones and cars |
| **StepFun** | [Step 5 Preview](model:step-5-preview) | Yes, own licence | Models that see and hear |
| **Meituan, Ant Group** | [LongCat 2.0](model:longcat-2.0), [Ring 2.6](model:ring-2.6-1t) | Yes, MIT | Trillion-parameter models from a delivery service and a payment company |
| **ByteDance, Baidu** | [Seed 2.1 Pro](model:doubao-seed-2.1-pro), [ERNIE 5.1](model:ernie-5.1) | No | Products with very many users, video ([Seedance](model:seedance-2)) |

As of 16 December 2026. The [comparison of the newest models](topic:frontier-models-2026) puts them beside the Western ones.

### The doors are closing a little
In 2025 nearly every one of these labs published the weights of its best model on the first day. In late 2026 that's no longer the rule:

- **Later.** Kimi K3.1 Pro could be downloaded about ten days after its launch, GLM-5.3 after about the same time. M4 is still waiting for its safety checks.
- **Not at all, so far.** Qwen4-Max and GLM-5.4 are only offered as a service.
- **With conditions.** Where MIT and Apache 2.0 were usual, the largest models now have their own licences. They mostly concern big companies that resell the model.

DeepSeek is the exception and still publishes at once. Several reasons are given: the models are expensive and have to earn money, the strongest ones can be misused for attacks on computers, and according to news reports the government has talked with the labs about limits. Smaller models remain open almost everywhere.

### Ideas that spread
- **[Multi-head latent attention](topic:multi-head-attention)** shrinks the memory of a conversation.
- **Fine-grained [mixture of experts](topic:mixture-of-experts)**: DeepSeek-V3 holds 671 billion parameters and uses 37 billion per token[^2412.19437].
- **Multi-token prediction** learns to guess several words ahead.
- **[8-bit training](topic:low-precision-training)** at full scale.
- **[GRPO](topic:grpo)** and reasoning learned from checkable rewards.
- **Muon** made stable for trillion-parameter models, first in Kimi K2[^2507.20534].
- **Hybrid attention** in flagships: Kimi K3 mixes linear and full attention[^2607.24653], and Qwen4 combines linear with sparse attention.
- **Switchable thinking**, introduced broadly by Qwen3[^2505.09388].
- **Layers used twice**: GLM-5.4 runs 28 of its layers two times, see [looped Transformers](topic:looped-transformers).

### How big are they?
```bars
title: Parameters that work on each token, in billions
Qwen4-35B: 3
MiniMax M3: 22
Kimi K2: 32
DeepSeek-V3: 37
GLM-5.3: 40
DeepSeek-V4 Pro: 49
MiniMax M4: 66
Qwen4-Max: 71
Kimi K3: 104
```

The totals are 10 to 40 times larger, up to 2.8 trillion for Kimi K3. A large total needs a lot of memory, the active part decides the speed. [Stored with 4 bits](topic:quantization) per number, Qwen4-35B needs about 18 GB and fits a good laptop. Kimi K3 needs about 1,400 GB, which means a whole cabinet of computers.

### Which chips?
Because of export limits, the newest American chips reach China only in part. Labs use what they have, rent abroad, and turn more and more to Huawei's Ascend chips. In December 2026 DeepSeek [said](https://api-docs.deepseek.com/updates) for the first time that a model, V4.1 Flash, was trained on NVIDIA *and* Ascend chips together. It didn't say how the work was split. See [hardware](topic:ai-hardware).

### A dispute: whose answers did they learn from?
In 2026 Anthropic and OpenAI [accused](https://www.cnbc.com/2026/02/24/anthropic-openai-china-firms-distillation-deepseek.html) several of these labs, among them DeepSeek, Moonshot and MiniMax, of collecting millions of answers from their models through masses of accounts in order to train their own. In September Anthropic [named more](https://techcrunch.com/2026/09/10/anthropic-details-distillation-campaigns-from-alibaba-moonshot-ai-and-deepseek/), among them Alibaba, and three US security agencies published [a joint warning](https://www.cisa.gov/news-events/cybersecurity-advisories/aa26-251a). Moonshot and the Chinese government reject the accusations. Little of the evidence is public, and we found no court ruling. Learning from another model's answers is called [distillation](topic:distillation). The method is common everywhere. What's disputed is doing it against the provider's terms.

### Before you use one
- **Hosted service or own computer?** A service in China falls under Chinese law on data and content. Weights on your own machine send nothing anywhere.
- **Licence:** read the one for the exact model. Three examples: [MiniMax M3](https://huggingface.co/MiniMaxAI/MiniMax-M3/blob/main/LICENSE) wants a notice for commercial use and a permit above 20 million dollars of yearly revenue. The large Qwen3.8 asks sellers of AI services above 50 million for a separate licence. DeepSeek's MIT licence asks for next to nothing.
- **Content:** some political topics are answered evasively, also when you run the model yourself. Test what matters to you.
- **Safety:** independent testers found weaker protection against dangerous requests in some of these models. If you run one for others, add your own [guardrails](topic:guardrails).
- **Rules:** some governments and companies forbid them on their own devices. In the USA there are several proposals for limits, but we found no general ban.

[ModelScope](tool:modelscope) and [Hugging Face](tool:hugging-face) host the files.
# wrong
> They only copied Western models.

They built on published work, as everyone does, and gave much back. Latent attention, low-cost expert models and the open recipe for reasoning came from these labs and are now used around the world.
