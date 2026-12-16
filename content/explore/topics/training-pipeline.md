# plain
Making an assistant takes several stages, and each leaves a different mark.

First comes **reading**. The model works through trillions of words and learns to predict what comes next. This gives it most of its knowledge, and for a long time it took nearly all the money. What comes out is not an assistant. Ask it a question and it may reply with more questions.

Then comes **school**. People write model conversations: a question, a good answer. The model learns the form of a helpful reply.

Then comes **feedback**. It writes several answers, and people or other models say which is better. It learns judgement: how long, how careful, when to decline.

Last comes **practice with a score**. For maths, code and tool use, an answer can be checked automatically. The model tries again and again and keeps what works. Today's reasoning models get much of their skill here, and a growing share of the computing goes into it.
# how
```figure
pipeline
```

| Stage | Data | What it changes |
|---|---|---|
| **Data work** | Web, books, code, filtered and deduplicated | Sets the ceiling for everything after |
| **Pretraining** | Trillions of tokens | Knowledge, language, basic reasoning |
| **Supervised fine-tuning** | Thousands to millions of example conversations | Format, following instructions |
| **Preference training** | Pairs of answers with a choice | Tone, helpfulness, refusals |
| **Reinforcement learning** | Tasks with a checker | Reasoning, code, using tools |
| **Distillation** | Answers of a stronger model | Passes skill to a smaller one |

### The techniques in each stage
| Stage | Techniques |
|---|---|
| **[Data](topic:training-data)** | Filtering, deduplication, mixing, [synthetic data](topic:synthetic-data) |
| **[Pretraining](topic:pretraining)** | [Next token](topic:next-token-prediction), [several machines](topic:distributed-training), [low precision](topic:low-precision-training) |
| **Midway** | [Continued pretraining](topic:continued-pretraining) for a field, a language or longer texts |
| **[Examples](topic:supervised-fine-tuning)** | All the weights, or [LoRA](topic:lora) and its relatives |
| **Preferences** | [RLHF](topic:rlhf) with [PPO](topic:ppo), [DPO](topic:dpo), [AI feedback](topic:rlaif-constitutional-ai) |
| **Checkable rewards** | [GRPO](topic:grpo) in [practice worlds](topic:rl-environments) |
| **Passing on** | [Distillation](topic:distillation), also [on-policy](topic:on-policy-distillation), [merging](topic:model-merging) |
| **Making smaller** | [Quantization](topic:quantization), [pruning](topic:pruning-sparsity) |

### It isn't a straight line
Labs mix and repeat stages. A pattern of 2026: train several specialists by practice, for example for coding, knowledge work and different amounts of thinking. Then one model learns from all of them by [on-policy distillation](topic:on-policy-distillation). [Kimi K3](model:kimi-k3) was made this way[^2607.24653]. Rounding to 4 bits can be part of the last stages too, see [quantization](topic:quantization). [Tülu 3](paper:2411.15124) describes one complete open recipe, and the [Llama 3](model:llama-3) report covers one at very large scale. [InstructGPT](model:instructgpt) is the classic three-stage version that came before ChatGPT.

### Which stage do you need?
Rarely the first. Most teams begin with a finished open model and change little or nothing:

1. Try a better prompt and examples.
2. Add search if the model lacks *facts*.
3. Fine-tune if it lacks a *habit*: a format, a tone, a narrow task. [TRL](tool:trl), [Unsloth](tool:unsloth) and [Axolotl](tool:axolotl) do this on modest hardware.
4. Continue pretraining only for a whole new language or field.

### The risk in late stages
Each stage can damage what came before. Heavy safety training can cause needless refusals, and hard practice on maths can spoil writing. That is why teams test the full range of skills after every stage, not only the one they trained.

### Four recipes side by side
```lab
training-recipes
```

# maths
Each stage minimises or maximises something different.

**Pretraining** minimises the [next-token loss](topic:next-token-prediction) over all text:

$$
\min_\theta\ -\mathbb{E}_{x\sim\text{corpus}}\ \sum_t\log P_\theta(x_t\mid x_{<t})
$$

**Supervised fine-tuning** uses the same loss, but counts only the tokens of the reply $y$ to a prompt $x$:

$$
\min_\theta\ -\mathbb{E}_{(x,y)}\ \sum_{t}\log P_\theta(y_t\mid x,y_{<t})
$$

**Preference training** maximises a reward while staying near a reference model:

$$
\max_\theta\ \mathbb{E}_{y\sim\pi_\theta}[\,r(x,y)\,]-\beta\,D_{KL}\!\left(\pi_\theta\,\Vert\,\pi_{ref}\right)
$$

The second term stops the model from chasing the reward into nonsense. [DPO](topic:dpo) reaches the same target without a separate reward model.

**Cost of the first stage.** A common estimate is $C\approx6ND$ operations for $N$ weights and $D$ tokens. For 70 billion weights and 1.4 trillion tokens:

$$
6\cdot(7\times10^{10})\cdot(1.4\times10^{12})=5.9\times10^{23}
$$

The factor 6 comes from about 2 operations per weight and token going forward and 4 going back.
# wrong
> Fine-tune the model on our documents, and it will know them.

Fine-tuning mainly teaches behaviour. A few thousand documents are a drop beside trillions of tokens, and the model may learn to *sound* informed. For facts that must be right, give it the documents when it answers.
