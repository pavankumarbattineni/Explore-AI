# plain
Could you write the perfect speech? Probably not. Could you say which of two speeches is better? Easily.

**RLHF**, reinforcement learning from human feedback, rests on that difference. People don't have to write model answers. They are shown two answers and pick one. From hundreds of thousands of such choices, a second model learns what people like, and it becomes the coach. The language model writes, the coach gives marks, and the language model learns to earn better ones.

This step made ChatGPT possible. The model before it could do almost as much, but talking to it was hard work. Afterwards it listened.

One thing to remember: the model learns what people *prefer*. People like friendly, confident, detailed answers that agree with them. Whether an answer is true is a different question.
# how
```steps
Show: Fine-tune the model on good example answers.
Compare: People see two answers to the same question and choose the better one.
Coach: Train a reward model that predicts these choices.
Practise: The language model writes, gets a score, and is adjusted, usually with PPO.
Hold: A penalty keeps it close to where it started, so that it doesn't start gaming the coach.
```

The idea came from simulated robots and games[^1706.03741] and was then applied to summaries[^2009.01325]. [InstructGPT](model:instructgpt) made it the standard[^2203.02155]: people preferred its version with 1.3 billion parameters to GPT-3 with 175 billion. Anthropic described training for helpfulness and harmlessness at once[^2204.05862].

### Which feedback?
| Kind | Good for |
|---|---|
| **Which of two?** | General quality |
| **Ranking several** | More information per question |
| **Thumbs up or down** | Real users, plentiful but noisy |
| **Marks per criterion** | Separating helpful, correct and safe |
| **Corrections** | Showing *how* it should be better |

### The alternatives
| Method | Difference |
|---|---|
| **[PPO](topic:ppo)** | The classic, with reward model and value model |
| **[DPO](topic:dpo)** | Learns directly from the pairs, no coach |
| **KTO, ORPO, SimPO, IPO** | Relatives of DPO with single ratings or other losses |
| **Best of n** | Write several, let the coach choose. No training |
| **REINFORCE, RLOO** | Simpler than PPO, often just as good |
| **[GRPO](topic:grpo)** | For tasks with a checkable answer |
| **[RLAIF](topic:rlaif-constitutional-ai)** | A model compares in place of people |

### What can go wrong
- **Flattery.** Agreement is rewarded, so it agrees. In April 2025 OpenAI had to withdraw an update of ChatGPT because it flattered people too much. [One likely cause](https://openai.com/index/expanding-on-sycophancy/) was a new reward from users' thumbs up and down.
- **Length.** Longer answers look more thorough.
- **Loss of variety.** Answers become more and more alike.
- **Gaming the coach.** See [reward models](topic:reward-models).
- **Whose taste?** A few hundred raters decide for millions of users.

[OpenRLHF](tool:openrlhf) trains with these methods, and [Argilla](tool:argilla) collects the comparisons.
# maths
**The goal:** a high score, close to the starting model $\pi_{\text{ref}}$:

$$
\max_\pi\;\mathbb E_{y\sim\pi}\big[r(x,y)\big]-\beta\,D_{KL}\big(\pi\,\Vert\,\pi_{\text{ref}}\big)
$$

**The exact solution** is known. Set the derivative with respect to each $\pi(y)$ to zero, with the condition that all probabilities add up to 1:

$$
r(y)-\beta\Big(\log\frac{\pi(y)}{\pi_{\text{ref}}(y)}+1\Big)-\mu=0\;\Rightarrow\;\pi^*(y)=\frac1Z\,\pi_{\text{ref}}(y)\,e^{r(y)/\beta}
$$

The best model is the old one, with every answer reweighted by its score.

**What $\beta$ does.** Two answers, equally likely before, with scores 1 and 0:

| $\beta$ | Share of the better answer |
|---|---|
| 10 | 0.52 |
| 1 | 0.73 |
| 0.2 | 0.99 |

With a small $\beta$ the coach is followed blindly. With a large one almost nothing changes.

**Why not choose the best answer directly?** There are more possible answers than atoms in the universe, and $Z$ would sum over all of them. So the solution is *approached* by sampling, which is what [PPO](topic:ppo) does. [DPO](topic:dpo) uses the same formula in the other direction: from a model it reads off the reward.
# wrong
> RLHF makes models truthful.

It makes them *preferred*. Raters can't check every claim. Truthfulness needs its own training, sources and [tests](topic:hallucination).
