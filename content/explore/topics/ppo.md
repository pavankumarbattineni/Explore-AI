# plain
You're learning to cook a soup. You change a little, taste, and change a little again. Anyone who swaps seven ingredients at once may ruin the soup and won't even know what it was.

**PPO** is this rule for learning machines. The model tries something out, sees how well it went and makes successful behaviour more likely. But it may only go a small distance per round. Whatever goes beyond that brings no further reward.

This simple brake made reinforcement learning dependable. PPO has steered robot hands, played Dota against world champions and, from 2022, taught language models to be helpful.

For language models there are now simpler methods. But nearly all of them are descendants of PPO, and those who understand it understand them too.
# how
```lab
ppo-clip
```

```steps
Try: Let the current model write answers to many prompts.
Score: A reward model or a test gives points.
Compare: How much better than expected was it? This is called the advantage.
Adjust: Make better-than-expected choices more likely, worse ones less likely.
Brake: As soon as a probability has changed by about 20%, stop rewarding further change.
Repeat: Use the same answers for a few passes, then write new ones.
```

### The road there
| Method | Idea | Problem |
|---|---|---|
| **REINFORCE** | Strengthen what brought reward | Very noisy |
| **with a baseline** | Compare with the expectation | Steps may still be too big |
| **Actor-critic** | A second network learns the expectation | |
| **TRPO** | Fixed limit on change, solved exactly[^1502.05477] | Complicated |
| **PPO** | Simple clipping in place of the limit[^1707.06347] | Many settings |
| **RLOO** | REINFORCE with the other attempts as baseline[^2402.14740] | Simpler for language models |
| **[GRPO](topic:grpo)** | The group as baseline, no critic | Needs several attempts |

### With language models
An "action" is a token, a "game" is an answer. Four models are in memory:

| Model | Job | Is trained? |
|---|---|---|
| **Policy** | Writes | Yes |
| **Value model** | Estimates the expected score | Yes |
| **Reward model** | Gives points | No |
| **Reference** | Starting model, for the KL penalty | No |

### Settings that decide
Clip width 0.1 to 0.2, few passes per batch, normalised advantages, limited gradients, and a KL penalty that adapts. Watch the KL distance, the answer length and the variety of answers, not only the score.

[verl](tool:verl) is widely used for language models, [Stable-Baselines3](tool:stable-baselines3) for games and control.
# maths
**Starting point.** The policy gradient with advantage $\hat A_t$:

$$
\nabla J=\mathbb E\big[\nabla\log\pi_\theta(a_t|s_t)\,\hat A_t\big]
$$

**Reusing old attempts.** They came from $\pi_{\text{old}}$, so they are reweighted by the ratio

$$
\rho_t=\frac{\pi_\theta(a_t|s_t)}{\pi_{\text{old}}(a_t|s_t)}
$$

**Clipping:**

$$
L=\mathbb E\Big[\min\big(\rho_t\hat A_t,\;\text{clip}(\rho_t,1-\epsilon,1+\epsilon)\,\hat A_t\big)\Big]
$$

**Two cases** with $\epsilon=0.2$. The probability rose from $0.2$ to $0.3$, so $\rho=1.5$.

- Good action, $\hat A=2$: $\min(3.0,\;2.4)=2.4$. The value is constant from $\rho=1.2$, so the gradient is zero. No incentive to go further.
- Bad action, $\hat A=-1$: $\min(-1.5,\;-1.2)=-1.5$. Here the clip does *not* apply, and the mistake can still be corrected in full.

**The advantage (GAE).** With the surprise $\delta_t=r_t+\gamma V(s_{t+1})-V(s_t)$:[^1506.02438]

$$
\hat A_t=\sum_{l\ge0}(\gamma\lambda)^l\,\delta_{t+l}
$$

$\lambda=0$ trusts the critic entirely, $\lambda=1$ only the actual result. Example: $\gamma=1$, $\lambda=0.95$, and only the last of three steps is surprising, $\delta=(0,0,1)$. Then the first gets $0.95^2=0.90$, the second $0.95$ and the third $1$. Credit is passed back to the earlier steps.
# wrong
> Clipping keeps the model within the limit.

It only takes away the *incentive* to go further. Over several passes the ratio can still run past 1.2. That is why people watch the KL distance as well and stop a round early.
