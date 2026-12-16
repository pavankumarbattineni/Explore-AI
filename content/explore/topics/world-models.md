# plain
Push a glass towards the edge of the table, in your thoughts only. You can already see it fall, you hear it break, and you leave it alone.

This little film in your head is a **world model**. It tells you what would happen *if* you did something. It lets you learn without breaking a thousand glasses.

Machines without such a film have to try everything out. For a chess program that's no trouble. For a robot or a car it's a catastrophe.

So researchers teach networks how the world goes on. Some predict real pictures, like a film you can walk through. Others predict only what matters: not every drop of spilt water, but "the glass will be broken".

Many researchers believe that language alone isn't enough to understand the world. World models are their attempt to fill that gap.
# how
### Three kinds
| Kind | What's predicted | Examples |
|---|---|---|
| **In the hidden space** | A compact inner state, no pictures | [DreamerV3](model:dreamerv3)[^2301.04104], [V-JEPA 2](model:v-jepa-2)[^2506.09985] |
| **As video** | Realistic pictures of possible futures | [Cosmos 3](model:cosmos-3)[^2606.02800] |
| **Interactive** | A world that answers every key press | [Genie 4](model:genie-4), whose first version came in 2024[^2402.15391] |

Recently language models too have been trained to predict the reaction of computers and web pages, as a practice world for [agents](topic:agents)[^2606.24597].

### How Dreamer learns by dreaming
```steps
Experience: Collect a little real experience.
Compress: Turn each picture into a small inner state.
Predict: Learn how the state and the reward change after an action.
Dream: Play through thousands of sequences inside the model.
Learn: Improve the behaviour on these dreams.
Return: Try it out in the real world and collect new experience.
```

The idea goes back to a paper from 2018 in which an agent learned in its own dream[^1803.10122]. DreamerV3 was the first to find diamonds in Minecraft without human examples. Its successor, Dreamer 4, did it the other way round: it learned from recordings alone, never touched the real game, and practised only in its dream[^2509.24527].

### Two schools
| | **Predict pixels** | **Predict meaning** (JEPA) |
|---|---|---|
| Advantage | You can look at it, and use it as a simulator | Ignores what can't be predicted, such as leaves in the wind |
| Disadvantage | Very costly, wastes effort on details | Hard to examine |

### Where it stands
As of December 2026 you can talk to such a world while it runs. [Genie 4](https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/) adds sound and dialogue, but only trusted testers have it so far, and Google itself says that things still shift and drift in longer sessions. Alibaba offers developers [HappyOyster](https://www.alibabacloud.com/help/en/model-studio/happyoyster-overview), where you explore a world, direct it or play a part. Tencent's [Hy-Nomas](model:hy-nomas) has open weights and runs on a single strong graphics card.

### What for?
[Robots](topic:robotics-vla) that plan before they reach out. [Cars](topic:autonomous-driving) that practise rare dangers. Games that arise while being played. Training for agents without any risk. And science, where experiments are expensive.

Simulators with programmed physics such as [Genesis](tool:genesis) and [Omniverse](tool:nvidia-omniverse) are the older sister: exact, but somebody has to build every world.

### How to test one
Not "Does it look good?" but: Do different actions lead to different, *correct* consequences? Does the room stay the same when you turn round and look again? Does it hold for a minute? Does an agent trained in it work outside? A survey sorts such abilities into levels[^2604.22748].
# maths
**The model** consists of a transition and a reward:

$$
s_{t+1}\sim p_\theta(s_{t+1}\,|\,s_t,a_t),\qquad \hat r_t=r_\theta(s_t,a_t)
$$

**Planning** means finding the sequence of actions with the highest predicted reward:

$$
\max_{a_0,\dots,a_{H-1}}\;\mathbb E\Big[\sum_{t=0}^{H-1}\gamma^t\,\hat r_t\Big]
$$

In practice: draw 500 random sequences, calculate them in the model, keep the best 50, draw new ones around them, repeat. Then carry out only the *first* action and plan anew.

**Why you can't dream for long.** If each step enlarges the error by the factor $1+\varepsilon$ and adds $\delta$:

$$
e_H=\delta\,\frac{(1+\varepsilon)^H-1}{\varepsilon}
$$

With $\varepsilon=0.1$ and $\delta=1$: after 5 steps $6.1$, after 15 $31.8$, after 50 $1{,}164$. That's why Dreamer dreams only about 15 steps and estimates the rest with a value function.

**JEPA** predicts in the space of meaning. With encoder $E$, predictor $P$ and a slowly following copy $\bar E$:

$$
L=\big\lVert P(E(x),a)-\text{sg}[\bar E(y)]\big\rVert
$$

Without precautions the simplest solution would be to map *everything* to the same point: error zero, knowledge zero. The stopped gradient (sg) and the slow copy prevent that. LeWorldModel (2026) does without both. It adds one term that keeps the points spread out like a bell curve, so they can't all collapse into one[^2603.19312].
# wrong
> Beautiful video means a good world model.

The test isn't beauty but whether it predicts the *consequences of actions* correctly. A film in which the glass flies up can look marvellous.
