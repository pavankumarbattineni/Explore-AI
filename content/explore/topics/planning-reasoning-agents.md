# plain
Before a long journey you book the hotel before the museum. You think ahead, because some things depend on others. But if the train is cancelled, you don't insist on your plan. You make a new one.

Agents face the same question: plan first, or just begin?

Beginning at once is fast and works for small things. For big ones the agent gets bogged down, repairs the roof before the walls stand, or forgets half of the task along the way.

A plan helps. It can be written down and ticked off, and a person can look at it *before* something happens. But plans made without having looked are daydreams. So good agents do three things in turn: look briefly, plan roughly, and adjust as soon as reality says otherwise.
# how
### The approaches
| Approach | Idea | Good for |
|---|---|---|
| **No plan (ReAct)** | Decide anew at every step | Short tasks |
| **Plan, then carry out** | First a list, then point by point | Long tasks, approval by a person |
| **With replanning** | Adjust the list after surprises | The usual way |
| **In a hierarchy** | Rough goals, each with a plan of its own | Projects |
| **As a graph** | Which steps depend on which, and what can run at once? | Saving time |
| **[Tree of thoughts](topic:chain-of-thought)** | Try several branches and evaluate them[^2305.10601] | Puzzles, design |
| **Tree search (MCTS)** | Try systematically, with feedback from tests | If states can be copied and judged |
| **Classical planner** | The model translates the task, a [planning program](topic:search-and-planning) solves it exactly | Logistics, strict rules |
| **[World model](topic:world-models)** | Predict what an action would cause before doing it | Robots, expensive actions |
| **Library of skills** | Store what succeeded as code and reuse it, as Voyager did in Minecraft[^2305.16291] | Long learning |

### A sequence that works
```steps
Look: Read the relevant files or pages first, change nothing.
Clarify: Ask about what's truly open.
Plan: 3 to 10 steps, each with a sign by which you recognise success.
Show: Have the plan approved if much is at stake.
Carry out: One step at a time, tick it off, note what's new.
Revise: If something doesn't fit, adapt the rest of the plan.
```

### Why in a file?
A plan in a file survives when the [context](topic:context-engineering) is shortened. It brings the goal back into view at every step. And you can see how far the agent has got.

### With reasoning models
[Reasoning models](topic:reasoning-models) plan on their own in their thoughts. A *visible* plan still pays off when the task is long, when several share the work, or when someone must agree first.

### Typical mistakes
Plans that are too detailed and out of date after step 2. Steps without a criterion ("improve the code"). Ticked off, but not checked. And planning as a way of putting off the first attempt.
# maths
**Why you can't try everything.** With $b$ options per step and $d$ steps there are $b^d$ ways. For $b=5$, $d=6$ that's $15{,}625$. If you keep only the best 3 after each step (beam search), you evaluate

$$
3\cdot5\cdot6=90
$$

at most. The price: a way that looks bad at first and turns out brilliant is lost.

**Choosing in tree search.** MCTS balances *looks good* against *hardly tried*:

$$
\text{UCT}(a)=\bar Q(a)+c\,\sqrt{\frac{\ln N}{n_a}}
$$

Example with $c=1.4$ and $N=10$: $a$ with value $0.6$ after 8 tries gets $0.6+0.75=1.35$, $b$ with $0.4$ after 2 tries gets $0.4+1.50=1.90$. So $b$ is tried next.

**The critical path.** Steps A (3 min), B (4), C (2), D (1), where B and C need A, and D needs both. In sequence: 10 minutes. Where possible at once:

$$
3+\max(4,2)+1=8
$$

No number of helpers makes it faster than the longest chain.

**How often to replan?** If the surroundings change with probability $q$ per step, a plan of $k$ steps remains valid with $(1-q)^k$. With $q=10\%$, after 7 steps it's more likely wrong than right ($0.48$). So plan the near future precisely and the rest roughly.
# wrong
> An agent should always plan first.

For a change in one line, doing it and testing is quicker than any plan. Planning pays off when mistakes are expensive or steps depend on each other.
