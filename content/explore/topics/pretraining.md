# plain
Before anyone teaches it manners, the model reads. For weeks or months, day and night, on thousands of machines.

The exercise never changes: here is the beginning of a text, what comes next? After each attempt, all the model's numbers are adjusted a little. Do that trillions of times, and grammar, facts, languages, programming and a good deal of common sense have settled in the network, because all of these help with guessing.

This is **pretraining**. It swallows most of the money and electricity. What comes out is called a **base model**. It knows a great deal and has no idea that it is supposed to help anyone. Ask it a question and it may reply with five more questions, because that's how question lists go on.

Everything that follows, from politeness to reasoning, builds on this foundation.
# how
```lab
loss-training
```

```steps
Plan: Choose the size, architecture, data mix and compute budget.
Test small: Run the recipe on small models and predict the large one.
Warm up: Raise the learning rate slowly from zero.
Run: Train for weeks, while watching the loss, the gradients and the hardware.
Save: Write checkpoints often, because some machine will fail.
Mid-train: Towards the end, shift the mix to code, maths, long documents and instructions.
Evaluate: Test the checkpoints and pass the best one on.
```

### The exercise
| Objective | How | Used for |
|---|---|---|
| **Next token** | Always guess what follows | Nearly all chat models |
| **Several next tokens** | Guess two or more at once, as in [DeepSeek-V3](model:deepseek-v3)[^2412.19437] | Better training, faster writing |
| **Fill in the middle** | Move a passage to the end and guess it there | [Programming](topic:code-generation) |
| **Hidden words** | Fill in gaps | [Encoders](topic:encoder-models) |
| **Remove noise** | Uncover a masked page | [Diffusion language models](topic:diffusion-language-models) |

### Settings that matter
- **Optimiser:** AdamW was the standard for years. Several large open models of 2026 use Muon for most of their weights, among them [Kimi K3](model:kimi-k3), [DeepSeek-V4.1-Flash](model:deepseek-v4.1-flash) and [Inkling](https://thinkingmachines.ai/news/introducing-inkling/). See [optimisers](topic:optimizers).
- **Schedule:** warm-up, then a slow decline along a cosine or in a straight line.
- **Batch size:** as large as still helps.
- **Text length:** begin with short pieces and lengthen them late, because long ones are expensive.
- **Settings that transfer:** with μP you tune a small model and take the values over to the large one[^2203.03466].

### A real run
DeepSeek has published the settings of V4.1-Flash[^2609.19969]. It read 45 trillion tokens, with about 100 million in each batch. That makes some 447,000 steps. The learning rate rose over the first 2,000 steps, stayed level until 28 trillion tokens, then fell to a tenth. The text pieces had 64,000 tokens at first and up to a million for the last quarter.

### When it goes wrong
**Spikes** in the loss: go back to a checkpoint, skip the bad batch, limit the size of gradients. **Plateaus:** often a problem in the data. **Slow divergence:** usually [precision](topic:low-precision-training) or normalisation. Teams keep a logbook, and some have published theirs.

### How to try it yourself
[nanochat](tool:nanochat), the successor to [nanoGPT](tool:nanogpt), trains a small chat model from start to finish for the price of a short trip. [LitGPT](tool:litgpt), [TorchTitan](tool:torchtitan) and [MaxText](tool:maxtext) go up to large ones.
# maths
**The goal.** The average surprise per token over a text $x_1\dots x_T$:

$$
L(\theta)=-\frac1T\sum_{t=1}^{T}\log P_\theta(x_t\,|\,x_{<t})
$$

An untrained model with a vocabulary of 50,000 begins at $\ln50{,}000=10.8$. A loss of $2.0$ corresponds to a **perplexity** of $e^{2.0}=7.4$: as uncertain as a choice between about 7 equally likely tokens.

**What it costs.** Forward and backward together need about 6 operations per parameter and token:

$$
C\approx6\,N\,D
$$

For $N=70$ billion parameters and $D=1.4$ trillion tokens, $C=5.9\times10^{23}$. A GPU that really achieves $4\times10^{14}$ operations per second needs $1.47\times10^9$ seconds, which is 408,000 hours. With 2,048 GPUs that is 8.3 days. At $2.50 an hour it costs about a million dollars, for this one run and without any of the trials before it.

**The learning rate** with warm-up over $T_w$ steps and cosine decline:

$$
\eta_t=\begin{cases}\eta_{\max}\,t/T_w & t<T_w\\[2pt]\eta_{\min}+\tfrac12(\eta_{\max}-\eta_{\min})\Big(1+\cos\pi\tfrac{t-T_w}{T-T_w}\Big) & t\ge T_w\end{cases}
$$

Halfway through the decline the rate is exactly in the middle between its highest and lowest value.
# wrong
> A base model can chat.

It continues text. Conversation, instructions and caution come afterwards, in [post-training](topic:training-pipeline). Good prompts can coax a chat out of it, by beginning a text that looks like one.
