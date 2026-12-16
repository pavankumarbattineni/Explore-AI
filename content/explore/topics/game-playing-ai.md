# plain
Why does AI research play so much? Because a game is a perfect laboratory. The rules are clear. You immediately know who won. You can play a million games overnight, and nobody gets hurt.

So games became milestones. In the 1950s a computer learned draughts and soon beat its own programmer. In 1997 the world chess champion lost. And in 2016 a program played a move at Go that experts at first took for a mistake. It was brilliant, and no human would have played it.

The most astonishing thing came a year later. A program got nothing but the rules, not a single human game. It played against itself. After a few hours it was better at chess than anything that had ever existed.

But the world isn't a game. The rules aren't written down, and you often have only one attempt.
# how
### The milestones
| Year | Game | How |
|---|---|---|
| 1959 | Draughts | Samuel's program learned from its own games[^10.1147/rd.33.0210] |
| 1992 | Backgammon | TD-Gammon learned by self-play with a neural network |
| 1997 | Chess | Deep Blue: massive search with rules made by experts |
| 2013 | Atari | Straight from the pixels, the beginning of deep reinforcement learning |
| 2016 | Go | [AlphaGo](model:alphago): search plus networks[^10.1038/nature16961] |
| 2017 | Chess, shogi, Go | [AlphaZero](model:alphazero): only self-play[^1712.01815] |
| 2019 | All of them plus Atari | [MuZero](model:muzero): learns even the effect of the rules[^1911.08265] |
| 2019 | Poker, StarCraft II, Dota 2 | Hidden information, long plans, teams |
| 2022 | Diplomacy | Negotiating in words with people |
| since 2023 | Minecraft and many others | Agents with language and pictures. [SIMA 2](model:sima-2) follows instructions in 3D games it has never seen[^2512.04797] |

### How AlphaZero learns
```steps
Play: Against itself. Before each move, look ahead with a search.
Remember: Positions, the moves the search preferred, and who won.
Learn: The network learns to guess the result of the search directly.
Better: With the better network, the search becomes better too.
Again: Millions of times.
```

The trick is the mutual lifting: search improves the network, and the network improves the search.

### Which game needs what?
| Property | Example | Technique |
|---|---|---|
| Everything visible, two players | Chess, Go | Tree search and self-play |
| Hidden cards | Poker | Regret minimisation, bluffing at the right rate |
| Real time, thousands of options | StarCraft | Imitate first, then a league of opponents |
| Team | Dota, football | Learning together |
| Open world without points | Minecraft | Curiosity, language, [world models](topic:world-models) |

### What came of it?
Planning with a learned judgement is in many systems today: in [reasoning models](topic:reasoning-models) that practise on checkable tasks, in the search for better algorithms, in the control of data centres. AlphaGo's descendants help with [protein folding](topic:ai-for-science) and [mathematics](topic:ai-for-maths).

And games remain useful as a test. In the [Game Arena](https://www.kaggle.com/benchmarks/kaggle/game-arena) language models play chess, poker and the bluffing game Werewolf against each other. They don't search through millions of positions as a chess program does. They rely on patterns, a bit like a person.
[ARC-AGI-3](https://arcprize.org/blog/astra) consists of small puzzle games without instructions. In March 2026 the best models solved less than 1% of it, by September nearly all. How much depended on the program around the model: with a simpler one the same model reached only 63%.

### Trying it yourself
[OpenSpiel](tool:open-spiel) contains dozens of games with algorithms, [Gymnasium](tool:gymnasium) the classic training environments, and [Unity ML-Agents](tool:ml-agents) lets figures learn in worlds of your own.
# maths
**Why trying everything doesn't work.** With $b$ possible moves and $d$ moves per game there are about $b^d$ games:

| Game | $b$ | $d$ | Games |
|---|---|---|---|
| Noughts and crosses | about 4 | 9 | at most 362,880 |
| Chess | 35 | 80 | $10^{123}$ |
| Go | 250 | 150 | $10^{360}$ |

The observable universe has around $10^{80}$ atoms.

**AlphaZero's choice in the search:**

$$
a=\arg\max_a\;Q(s,a)+c\,P(s,a)\,\frac{\sqrt{N(s)}}{1+N(s,a)}
$$

$Q$ is the average result so far, $P$ the network's first impression, $N$ the number of visits.

Example with $c=1.5$ and $N(s)=100$: move A with $Q=0.55$, $P=0.4$, visited 60 times, gets $0.55+0.098=0.648$. Move B with $Q=0.50$, $P=0.2$, visited 10 times, gets $0.50+0.273=0.773$. So B is examined next. Promising and hardly explored.

**What's learned:** the network $(p,v)=f_\theta(s)$ follows the search result $\pi$ and the outcome $z\in\{-1,0,1\}$:

$$
L=(z-v)^2-\pi^\top\log p+\lambda\lVert\theta\rVert^2
$$

**Playing strength (Elo).** A lead of $D$ points means an expected result of

$$
\frac1{1+10^{-D/400}}
$$

100 points are 64%, 400 points 91%. The best chess programs are about 800 points ahead of the world champion: 99%.
# wrong
> Whoever beats people at Go is generally intelligent.

The program could play Go and nothing else. What was valuable was the *method*, and that has travelled on into many fields.
