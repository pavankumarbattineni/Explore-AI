# plain
Every few weeks somebody announces the best AI model in the world. Each announcement comes with a chart, and on that chart the new model is ahead.

All of these charts can be honest at once. Each company picks the tests, the rivals and the settings. It's like a sports day at which every school chooses the events.

"The frontier" means the handful of most capable models at a given moment. At the end of 2026 it includes closed models, which you reach only through their makers, and open-weight models, which you can download. They have become alike in many ways: most can read hundreds of thousands of words at once, see pictures, use tools, and let you choose how long they think.

This page ages quickly. What stays useful is knowing how to read the next announcement.
# how
### Recent flagships, as of 16 December 2026
A list of releases, not a ranking.

| Lab | Model | Released | Size: total / active | Access |
|---|---|---|---|---|
| OpenAI | [GPT-6.3 Astra](model:gpt-6.3-astra) | 11 December | Not disclosed | API |
| Anthropic | [Claude Fable 5.2](model:claude-fable-5.2) | 9 November | Not disclosed | API |
| Google DeepMind | [Gemini 4 Carbon](model:gemini-4-carbon) | 10 November | Not disclosed | API |
| SpaceXSI, formerly xAI | [Grok 4.7](model:grok-4.7) | 21 September | Not disclosed | API |
| Alibaba | [Qwen4-Max](model:qwen4-max) | 16 November | 2.4T / 71B | API; smaller Qwen4 models are open |
| MiniMax | [M4](model:minimax-m4) | 3 December | 2.74T / 66B | API; weights promised, held back for safety checks |
| Z.ai | [GLM-5.4](model:glm-5.4) | 23 November | Not disclosed | API; GLM-5.3 has open weights |
| Moonshot | [Kimi K3.1 Pro](model:kimi-k3.1-pro), after [K3](model:kimi-k3)[^2607.24653] | 24 October | 2.8T / 104B | Open weights, own licence |
| Amazon | [Ergo](model:amazon-ergo) | 1 December | 1.1T / 55B | Open weights, own licence |
| Mistral | [Mistral Large 4](model:mistral-large-4) | 6 October | about 1T / 52B | Open weights, own licence |
| Meta | [Muse Spark Open](model:muse-spark-open) | 15 October | 816B / 42B | Open weights, own licence |
| DeepSeek | [V4.1-Flash](model:deepseek-v4.1-flash)[^2609.19969], [version 1214](model:deepseek-v4.1-flash-1214) | 14 December, first version 10 September | 552B / 16B | Open weights, MIT |

### What they disclose
- **Nearly everyone:** their own test results, the price, the context length and usually a safety report.
- **Labs with open weights:** also the size and the architecture, often in a technical report.
- **Hardly anyone:** the training data, what training cost and which attempts failed.

Closed labs rarely give size or architecture. Google goes a step further: its [Gemini 4 Argon card](https://deepmind.google/models/model-cards/gemini-4-argon/) confirms a sparse mixture of experts, without a size. "Open weights" isn't the same as open source: see [the open-weight movement](topic:open-weight-movement) and, for labs that publish everything, [fully open models](topic:fully-open-models).

### What they have in common
- **[Mixture of experts](topic:mixture-of-experts)**, wherever the design is published.
- **Long context**, up to about a million tokens.
- **Adjustable thinking**, from instant to several minutes.
- **[Tools](topic:tool-calling)** and long independent work as [agents](topic:agents).
- **Images as input** in most of them, and increasingly sound and video.
- **[Cheaper memory](topic:cache-engineering)** through hybrid or sparse attention.
- **Depth without size**, so far rarely: GLM-5.4 runs 28 of its layers twice ([looped Transformers](topic:looped-transformers)).
- **Levels of access.** The same model may exist in a version for vetted cyber or biology experts only. Claude Fable and Mythos are one model with different safeguards, and MiniMax limits M4's codebreaking skills to vetted researchers.

### Reading a launch chart
| Ask | Because |
|---|---|
| Which *version* of the test? | Two versions with the same name aren't comparable |
| Which thinking setting? | Maximum effort can cost many times as much as low |
| Which harness and tools? | The program around the model can decide the result |
| How many attempts? | "Best of 32" isn't what you will get |
| Who ran it? | Independent beats self-reported |
| Cost per finished task? | Price per token misleads when models think at length |
| What is missing? | The omitted tests tell you something too |

### Where to look
Public leaderboards with blind comparison, independent evaluators, and above all your own 50 tasks. See [choosing a model](topic:choosing-a-model) and [evaluating models](topic:llm-evaluation).
# maths
**What a lead in a blind comparison means.** Arena-style rankings use the Elo scale. A difference of $D$ points predicts that the higher one is preferred with probability

$$
P=\frac1{1+10^{-D/400}}
$$

| Lead | Preferred |
|---|---|
| 10 points | 51.4% |
| 50 points | 57.1% |
| 100 points | 64.0% |

A lead of ten points is close to a coin toss.

**Is a difference on a test real?** With $n$ questions and two independent scores near $p$, the standard error of the difference is about

$$
\sqrt{\frac{2p(1-p)}n}
$$

For $n=200$ and $p=0.7$ that is $0.046$. Two models at 70% and 74% can't be told apart by such a test.

**Cost per finished task.** With price $c$ per token, $t$ tokens per attempt and success rate $s$, trying until it works costs on average

$$
\frac{c\,t}{s}
$$

A model at half the price per token that uses three times as many tokens costs 50% *more*, before you look at quality.
# wrong
> The model at the top of the chart is the best one for me.

It is the best at that test, at those settings. Your task, your budget, the speed you need and where your data may go will often point to a different one, frequently a smaller and cheaper one.
