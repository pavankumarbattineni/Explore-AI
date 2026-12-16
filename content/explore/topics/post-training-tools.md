# plain
To hang up a picture you take a screwdriver. To build a cupboard you need a workshop. For a thousand cupboards, a factory.

It's the same with adapting AI models. Someone who wants to teach a small model their company's style needs a graphics card and an afternoon. Someone who wants to train a large model to reason needs hundreds of them and a team.

For every size there are finished tools, and the most common mistake is to grab the wrong one. People set up a factory to hang a picture.

And one question should come before any tool: do you need this at all? Very often a better instruction or a good search achieves the same, without training and without a model of your own that you then have to look after.
# how
### Before you begin
Try in this order: a better [prompt](topic:prompt-engineering), [examples](topic:in-context-learning), [retrieval](topic:rag), a larger model, and only then [fine-tuning](topic:supervised-fine-tuning). And have a test ready that shows whether it helped.

### Which tool for which job?
| Job | Tools |
|---|---|
| **One graphics card, start quickly** | [Unsloth](tool:unsloth). Fast and sparing with memory |
| **On a Mac** | [MLX-LM](tool:mlx-lm) |
| **Through a settings file** | [Axolotl](tool:axolotl), [LLaMA-Factory](tool:llama-factory)[^2403.13372] (with an interface to click), [ms-swift](tool:ms-swift), [Oumi](tool:oumi) |
| **Own Python code** | [TRL](tool:trl) with [PEFT](tool:peft). SFT, DPO, GRPO and more |
| **Large reinforcement learning** | [verl](tool:verl)[^2409.19256], [OpenRLHF](tool:openrlhf)[^2405.11143], [slime](tool:slime), [AReaL](tool:areal), [NeMo RL](https://github.com/NVIDIA-NeMo/RL) |
| **Training agents** | [Agent Lightning](tool:agent-lightning), [ART](tool:art), [rLLM](tool:rllm) |
| **Others run the machines** | [Tinker](tool:tinker), also [Together](tool:together-ai), [Fireworks](tool:fireworks-ai) and the big clouds. OpenAI takes no new jobs, see [who still lets you train](topic:supervised-fine-tuning) |
| **Merging models** | [mergekit](tool:mergekit) |

[torchtune](tool:torchtune) still appears in many guides but is no longer actively developed.

### Which method for which data?
| You have… | Method |
|---|---|
| Good examples | [SFT](topic:supervised-fine-tuning), usually with [LoRA](topic:lora) |
| Pairs "better / worse" | [DPO](topic:dpo) |
| Only thumbs up or down | KTO, see [DPO and relatives](topic:dpo) |
| An automatic check | [GRPO](topic:grpo) |
| A strong model as teacher | [Distillation](topic:distillation), or [on-policy distillation](topic:on-policy-distillation), where the student writes and the teacher marks every word |
| Masses of text from one field | [Continued pretraining](topic:continued-pretraining) |

### A first run
```steps
Baseline: Measure the unchanged model on your test.
Prepare: 200 to 1,000 clean examples in the right chat template.
Overfit: Train on 10 examples until it knows them by heart. If that fails, something is broken.
Train: LoRA, rank 16, one to three passes.
Compare: Your test, plus a general one to see what was forgotten.
Read: Look at 30 answers yourself.
```

### What goes wrong most often
The wrong [chat template](topic:supervised-fine-tuning). A missing stop sign, so that the model won't stop talking. Test examples in the training data. A learning rate that's too high. And adapters used with a different version of the base model.

### What comes afterwards
The model needs a place to [run](topic:inference-engines), monitoring, and a decision on what happens when a better base model appears. That happens every few months. So keep the *data* well: it's the lasting value, not the weights.
# maths
**Will it fit?** A rough estimate for a model with $N$ billion parameters:

| Way | GB per billion parameters | 8 B | 32 B |
|---|---|---|---|
| Full training, 16 bits with Adam | 16 | 128 | 512 |
| LoRA on 16 bits | about 2.5 | 20 | 80 |
| QLoRA on 4 bits | about 1 | 8 | 32 |

Activations are added, and they depend on batch and text length. With checkpointing they become smaller.

**How long does it take?** 1,000 examples of 800 tokens, 3 passes, at 3,000 tokens per second:

$$
\frac{1{,}000\cdot800\cdot3}{3{,}000}=800\text{ s}\approx13\text{ minutes}
$$

So fine-tuning itself is cheap. Preparing the data takes days.

**Simulating a larger batch.** If only $b=2$ examples fit, accumulate over $k=8$ steps. The gradient is

$$
g=\frac1k\sum_{j=1}^{k}g_j
$$

and corresponds exactly to a batch of 16, at no extra memory.

**Does it pay?** Training and test 500 dollars once. A tuned small model costs 0.2 in place of 2 dollars per thousand requests. Recovered after $\frac{500}{1.8}\cdot1{,}000\approx278{,}000$ requests, not counting looking after it.
# wrong
> Fine-tuning is the first step towards an AI of your own.

It's usually the fourth. Prompt, examples and search achieve more, faster, and you can change them tomorrow.
