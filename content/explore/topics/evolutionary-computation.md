# plain
Nature designed the eye without a plan. Many creatures, small differences, the better ones have more children, repeat.

**Evolutionary computation** borrows the recipe. Start with a crowd of random solutions. Test each one. Keep the best, mix them, change them a little, and test again. After a few hundred rounds the solutions can be surprisingly good, and sometimes strange: nobody would have thought of them.

The method asks for very little. You don't need to know why a solution works, or in which direction to improve it. You only need to be able to give it a score.

That makes it slow compared with following a slope. But where there is no slope, such as a shape, a schedule or a piece of computer code, it is often the best thing to try. Lately language models have taken over the job of making the changes, and the results are remarkable.
# how
```steps
Start: Create a population of random solutions.
Score: Test each one with a fitness function.
Select: Give better ones more chances to continue.
Vary: Combine two, or change one at random.
Replace: The new generation takes over, and the best survive unchanged.
```

### The family
| Method | What evolves |
|---|---|
| **Genetic algorithms** | Strings of choices: routes, schedules |
| **Genetic programming** | Programs, as trees of operations |
| **Evolution strategies, CMA-ES** | Lists of numbers, with a step size that adapts |
| **Differential evolution** | Numbers, changed by differences between members |
| **Neuroevolution** | The weights or the wiring of networks |
| **Swarm methods** | Particles or ants that share what they find |
| **Quality diversity (MAP-Elites)** | Many good *and different* solutions |
| **Multi-objective (NSGA-II)** | The best compromises between several goals |

**NEAT** grew networks from small to large, weights and structure together[^10.1162/106365602320169811]. Later, plain evolution strategies[^1703.03864] and genetic algorithms[^1712.06567] trained networks for games about as well as reinforcement learning, because the work spreads so easily over thousands of machines.

### Language models as the source of change
Random changes to a program nearly always break it. A language model proposes changes that make sense. **AlphaEvolve** keeps a database of programs, asks a model to improve them, runs the results, and keeps what scores higher. It found better algorithms for several known problems[^2506.13131]. On a list of 67 problems in mathematics it mostly found the best known answer again, and improved on it in several cases[^2511.02864]. [OpenEvolve](tool:openevolve) is an open program of the same kind.

How much of this is due to evolution? Perhaps less than it seems. A study of 2026 set two very simple methods against the well-known systems, with the same language models. They did as well or better in every area tested. What mattered more was how the problem was posed: which programs are allowed, and what the prompt already knows[^2602.16805].

The same loop can improve prompts. See [self-improving agents](topic:self-improving-agents).

### Keeping it healthy
- If everyone becomes alike, progress stops. Keep several separate islands, or reward being different.
- **Elitism** keeps the best so far unchanged.
- The score must be fast and honest. Evolution is superb at finding loopholes in it.
# maths
**Evolution strategies as a gradient without a gradient.** Shake the parameters with noise $\epsilon_i\sim\mathcal N(0,I)$ of size $\sigma$, score each version, and move towards the better ones:

$$
\nabla_\theta\,\mathbb E\big[F(\theta+\sigma\epsilon)\big]\approx\frac1{n\sigma}\sum_{i=1}^{n}F(\theta+\sigma\epsilon_i)\,\epsilon_i
$$

$F$ can be anything: a game, a simulator, a program. Nothing has to be differentiated.

**Why it needs so many tries.** Each score says something about a single direction. In $d$ dimensions you need on the order of $d$ of them to learn what one backward pass reveals at once. So for training a large model from scratch, the slope wins by far.

Fine-tuning a finished model is a surprise. In 2025 researchers adjusted *all* the weights of language models with billions of them this way, with only 30 versions per round, and reported better results than reinforcement learning[^2509.24372]. Two later comparisons found the two about equal. But evolution changed the models far more, and in one of them they forgot more of what they knew[^2601.20861][^2604.01499]. Why so few tries are enough isn't settled. Perhaps a trained model has only few directions that matter.

**Why combining works.** Say a solution has 100 yes-or-no parts that each add one point. Two parents with 70 points each, right in different places, have a child that takes each part from either at random. On average it scores 70 too, but it varies, with a spread of about $\tfrac12\sqrt{m}$ where $m$ is the number of places in which the parents differ. With $m=42$ that is about 3 points. Selection then keeps the 75s and discards the 65s.

**Selection pressure.** In a tournament of size $k$ the best of $k$ random members wins. After one round, a solution from the top 10% is chosen with probability $1-0.9^k$: 19% for $k=2$, 52% for $k=7$. High pressure is fast, and loses variety just as fast.
# wrong
> Evolution finds the best solution.

It finds what your score rewards. Creatures evolved in simulators to move fast have grown tall and simply fallen over, because falling was quick. Check the winner by eye.
