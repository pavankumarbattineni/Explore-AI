# plain
Since late 2024, many of the strongest models that anyone may download have come from China. The best known are DeepSeek, Qwen, Kimi, GLM and MiniMax.

Part of the explanation is a shortage. Access to the newest chips was restricted, so these teams had to get more out of less. They found ways to shrink memory, to wake only a small part of a huge network at a time, and to train with smaller numbers. Then they published how they did it, in unusual detail.

In January 2025 DeepSeek released R1, a model that reasons step by step, together with a description of how it was taught. It surprised markets and researchers alike. Labs everywhere now use ideas that first appeared in these reports.

The influence runs in both directions. Their models began with a design published by Meta, and Western models now contain parts that were invented in Hangzhou and Beijing.
# how
| Lab | Models | Known for |
|---|---|---|
| **DeepSeek** | [V3](model:deepseek-v3), [R1](model:deepseek-r1), [V4 Pro](model:deepseek-v4-pro), [V4.1-Flash](model:deepseek-v4.1-flash) | Low-cost training, open reasoning recipe |
| **Alibaba** | [Qwen3](model:qwen3), [Qwen4](model:qwen4-35b) | The widest range of sizes and types |
| **Moonshot** | [Kimi K2](model:kimi-k2), [K3](model:kimi-k3) | Very large agent models, Muon at scale |
| **Z.ai** | [GLM-5](model:glm-5) | Coding and agent work |
| **MiniMax** | [M3](model:minimax-m3) | Long context, sparse attention, speech and video |
| **ByteDance, Tencent** | [Seedance](model:seedance-2), Hunyuan | Video, images, 3D |
| **StepFun, Xiaomi, Baidu** | Step, MiMo, ERNIE | Multimodal and on-device models |

### Ideas that spread
- **[Multi-head latent attention](topic:multi-head-attention)** shrinks the memory of a conversation.
- **Fine-grained [mixture of experts](topic:mixture-of-experts)**: DeepSeek-V3 holds 671 billion parameters and uses 37 billion per token[^2412.19437].
- **Multi-token prediction** learns to guess several words ahead.
- **[8-bit training](topic:low-precision-training)** at full scale.
- **[GRPO](topic:grpo)** and reasoning learned from checkable rewards.
- **Muon** made stable for trillion-parameter models, first in Kimi K2[^2507.20534].
- **Hybrid attention** in flagships: Kimi K3 mixes linear and full attention[^2607.24653], and Qwen4 combines linear with sparse attention.
- **Switchable thinking**, introduced broadly by Qwen3[^2505.09388].

### How big are they?
```bars
title: Parameters that work on each token, in billions
Qwen4-35B: 3
MiniMax M3: 22
Kimi K2: 32
DeepSeek-V3: 37
GLM-5: 40
DeepSeek-V4 Pro: 49
Kimi K3: 104
```

The totals are 10 to 30 times larger, up to 2.8 trillion for Kimi K3. A large total needs a lot of memory. The active part decides the speed.

### Before you use one
- **Hosted service or own computer?** A service in China falls under Chinese law on data and content. Weights on your own machine send nothing anywhere.
- **Licence:** DeepSeek's recent models use MIT and many Qwen models Apache 2.0, while Kimi K3 and MiniMax M3 have their own terms.
- **Content:** some topics are answered evasively. Test what matters to you.
- **Rules:** some governments and companies restrict their use.

[ModelScope](tool:modelscope) and [Hugging Face](tool:hugging-face) host the files.
# wrong
> They only copied Western models.

They built on published work, as everyone does, and gave much back. Latent attention, low-cost expert models and the open recipe for reasoning came from these labs and are now used around the world.
