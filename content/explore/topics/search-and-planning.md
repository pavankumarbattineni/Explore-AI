# plain
A satnav doesn't know the best route. It looks for it, by trying roads on a map until it is sure. A chess program does the same with the future: if I move here, you move there, then I move here.

The trouble is how fast the possibilities grow. After a few moves in chess there are more positions than anyone could check. So the art isn't searching. It is *not* searching: finding good reasons to ignore almost everything.

There are two great tricks. One is a rough guess about what lies ahead, such as the straight-line distance to the destination. The other is noticing that a path can't possibly win, and dropping it at once.

**Planning** is the same idea applied to actions. Given where you are and where you want to be, find the steps between.
# how
Every search problem has the same four parts: a **state**, the **actions** possible in it, the **result** of each, and a **goal** or a score.

### The methods
| Method | Idea | Good for |
|---|---|---|
| **Breadth-first** | Try everything one step away, then two | Fewest steps, small spaces |
| **Depth-first** | Follow one path to its end, then back up | Little memory |
| **Iterative deepening** | Depth-first to depth 1, then 2, then 3 | Fewest steps *and* little memory |
| **Dijkstra** | Always extend the cheapest path so far | Roads with different costs |
| **A\*** | Cheapest so far *plus* an estimate of the rest | Maps, games, robots |
| **Beam search** | Keep only the best few at each step | Translation, speech |
| **Local search, simulated annealing** | Improve one solution by small changes, sometimes accept a worse one | Timetables, layouts |
| **Minimax** | Assume the opponent plays their best | Two-player games |
| **Alpha-beta** | Minimax, skipping branches that can't matter | Chess engines |
| **Monte Carlo tree search** | Play many games out, spend effort where it goes well | Go, very wide choices |

Chess fell to large-scale search: Deep Blue examined many millions of positions per second in 1997[^10.1016/S0004-3702(01)00129-1]. Go has far too many moves for that. [AlphaGo](model:alphago) joined Monte Carlo tree search to neural networks that suggest moves and judge positions, so it searched less and chose better.

### Planning
- **Classical planning** describes each action by what must be true before it and what becomes true after. A planner chains them from start to goal. The usual language for such descriptions is called PDDL.
- **Hierarchical planning** breaks "make dinner" into smaller tasks, then plans those.
- **Replanning** accepts that the world changes. Plan, act, look, plan again. Robots and [AI agents](topic:planning-reasoning-agents) work this way.

### Search inside language models
Generating several answers and choosing the best is a search. So is exploring branches of reasoning, as in [tree of thoughts](topic:chain-of-thought) and [test-time compute](topic:reasoning-models). The old question returns: how do you judge a half-finished path?
# maths
**A\*.** Extend the state with the lowest

$$
f(n)=g(n)+h(n)
$$

where $g$ is the cost so far and $h$ an estimate of what remains. If $h$ never overestimates, the first path to reach the goal is optimal: any other path still waiting has $f$ at least as large, and its true cost can't be lower than its $f$.

With $h=0$, A\* becomes Dijkstra. With a perfect $h$, it walks straight to the goal.

**Games.** With $b$ moves per position and depth $d$, minimax visits about $b^d$ positions. Alpha-beta with the best move always tried first visits about

$$
b^{d/2}
$$

For chess, $b\approx35$. Looking 6 moves ahead costs $35^6\approx1.8\times10^9$ positions, and only $35^3\approx43{,}000$ at best with pruning. The same work therefore reaches twice as deep.

**Which branch to try next?** Monte Carlo tree search often uses

$$
\frac{w_i}{n_i}+c\sqrt{\frac{\ln N}{n_i}}
$$

Here $w_i/n_i$ is the success rate of move $i$, $n_i$ how often it was tried and $N$ the total. The first part exploits what works, the second explores what has been neglected.
# wrong
> Deep learning replaced search.

The strongest game programs use both, and so do many reasoning systems. A network gives good guesses. Search checks them, and gets better with more time.

A network alone can go far: one Transformer played online blitz chess at grandmaster level without looking ahead. But it had learned from the verdicts of Stockfish, a program that searches, and it didn't fully match its teacher[^2402.04494].
