# plain
A dog learns to sit because treats follow. Nobody explains the muscles. It tries things, some of them pay off, and it does those more often.

**Reinforcement learning** is that process for machines. There is no list of right answers. The machine acts, the world responds, and now and then there is a reward. From that alone it must work out what was worth doing.

Two things make it hard. The reward may come long after the move that earned it: which of fifty chess moves won the game? And there is always a choice between doing what has worked and trying something new that might work better.

The same idea that taught machines to play Go now helps language models to reason and to be helpful.
# how
```steps
State: The agent sees the situation.
Action: Its policy picks something to do.
Reward: The world answers with a new state and perhaps a reward.
Update: Make actions that led to more reward more likely.
```

A **policy** chooses actions. A **value function** predicts how much reward is still to come. Methods differ in which of the two they learn.

| Family | Learns | Examples |
|---|---|---|
| **Value-based** | How good each action is | Q-learning[^10.1007/BF00992698], [DQN](model:dqn)[^10.1038/nature14236] |
| **Policy gradient** | The policy directly | REINFORCE[^10.1007/BF00992696] |
| **Actor-critic** | Both: one acts, one judges | A2C, [PPO](topic:ppo), SAC[^1801.01290] |
| **Model-based** | How the world responds, then plans in it | Dyna, [MuZero](model:muzero), [DreamerV3](model:dreamerv3), [world models](topic:world-models) |
| **Offline** | From a fixed log, without acting | Conservative Q-learning, Decision Transformer[^2106.01345] |
| **Bandits** | One choice at a time, no lasting effects | Adverts, A/B tests |

### Exploring
- **Epsilon-greedy:** act at random a small share of the time.
- **Upper confidence bound:** prefer what you know little about.
- **Thompson sampling:** act on one plausible belief, drawn at random.
- **Entropy bonus:** reward the policy for keeping its options open.
- **Curiosity:** reward surprise itself.

### Making it work
- **Experience replay** reuses old steps in random order.
- A **target network** changes slowly, so the goal doesn't run away.
- **Reward shaping** gives hints along the way, and can teach the wrong habit.
- **Self-play** supplies an opponent that is always at your level. [AlphaGo](model:alphago) improved this way.
- **Imitation learning** starts from human examples.
- **Simulation** gives millions of cheap attempts.
- **Several agents** learning at once, each part of the others' world, is a field of its own.

### Rules found by machine
People wrote all of these learning rules. In 2025 Google DeepMind reported one that was itself [found by machine](https://doi.org/10.1038/s41586-025-09761-x), from the experience of many agents in many worlds. By its authors' own account it beat the hand-made rules on Atari games.

### For language models
The answer is the action. The reward comes from [human preferences](topic:rlhf) or from [checks a program can run](topic:grpo), such as tests that pass.

To try it, [Gymnasium](tool:gymnasium) has standard worlds, and [Stable-Baselines3](tool:stable-baselines3) and [CleanRL](tool:cleanrl) have reliable implementations.
# maths
**The goal** is the greatest expected sum of rewards, with a discount $0\le\gamma<1$ for the future:

$$
G_t=\sum_{k\ge0}\gamma^k r_{t+k+1}
$$

With $\gamma=0.99$, a reward 100 steps away counts $0.99^{100}=0.37$ of one now.

**Bellman's equation** links one step to the next. The best value of an action is the reward plus the best value afterwards:

$$
Q^*(s,a)=\mathbb E\big[r+\gamma\max_{a'}Q^*(s',a')\big]
$$

**Q-learning** moves its estimate towards that after every step:

$$
Q(s,a)\leftarrow Q(s,a)+\alpha\big[r+\gamma\max_{a'}Q(s',a')-Q(s,a)\big]
$$

The bracket is the **temporal-difference error**: how surprised you were.

**The policy gradient.** For a policy $\pi_\theta$,

$$
\nabla_\theta J=\mathbb E\big[\nabla_\theta\log\pi_\theta(a|s)\,(G_t-b(s))\big]
$$

Raise the probability of actions that did better than the baseline $b(s)$, lower the others. Subtracting $b$ doesn't change the average, because $\sum_a\nabla\pi(a|s)=\nabla 1=0$, but it removes a great deal of noise. With $b(s)=V(s)$, the factor is the **advantage**.
# wrong
> The reward tells the machine what we want.

It tells the machine what we *measured*. A boat-racing agent found that circling to collect bonus points paid better than finishing. The gap between the two is called [reward hacking](topic:reward-models).
