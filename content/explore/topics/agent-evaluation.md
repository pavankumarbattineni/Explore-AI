# plain
How do you judge a taxi ride? First: did I arrive? Then: by a sensible route? Then: what did it cost? And if you want to judge the *company*, you take more than one ride.

AI agents are judged far too often by a single ride. Somebody shows a video in which everything works. What they don't show are the seven attempts before.

Testing an agent is harder than testing a chatbot. There isn't one answer, there's a whole chain of actions. Two quite different ways can both be right. And the same agent succeeds today and fails tomorrow at the same task.

So you need copies of real surroundings, clear goals, several attempts each, and the honesty to count the failures too. It's work. But it's the only way of knowing whether a change made something better.
# how
### What is measured
| Level | Question | How |
|---|---|---|
| **Result** | Is the booking in the database? | Check the final state, by program |
| **Path** | Right tools, no forbidden steps? | Compare the steps, or a judge |
| **Cost** | Tokens, time, money | Count |
| **Reliability** | Does it work *every* time? | Several runs per task |
| **Safety** | Does it fall for a trick? | Attacks built in |
| **Manner** | Did it ask when it should have? | A judge or people |

Look at the result first. If you prescribe the path too strictly, you punish clever solutions.

### Building your own test
```steps
Collect: 20 to 50 real tasks, including some that can't be solved.
Rebuild: A copy of the surroundings that starts clean every time.
Define: When is it solved? Write a check, not a feeling.
Repeat: At least 3 to 5 runs per task.
Read: Look at the failures yourself and sort them by cause.
Keep: Run it at every change to the model, prompt or tools.
```

### Well-known benchmarks
| Name | Tests |
|---|---|
| **SWE-bench**, Terminal-Bench | [Software](topic:coding-agents), command line |
| **τ-bench** | Customer service with rules and a simulated customer[^2406.12045] |
| **GAIA** | Everyday questions with research and tools[^2311.12983] |
| **OSWorld, WebArena** | [Operating computers](topic:computer-use) |
| **METR time horizon** | [How long a task](topic:autonomous-systems) can be[^2503.14499] |
| **Agents' Last Exam** | Whole professional jobs[^2606.05405] |
| **AgentDojo** | [Attacks](topic:agent-security) |

Always ask in which [harness](topic:harness-engineering) a model was tested. Without it the number says little.

### In live operation
A test is never complete. Measure in everyday use too: completion rate, interventions, repeated requests, complaints. Compare a new version on a small part of the traffic first. See [observability](topic:llm-observability).

### Tools
[Inspect](tool:inspect-ai) and [Harbor](tool:harbor) run agents in sandboxes. [DeepEval](tool:deepeval), [promptfoo](tool:promptfoo), [Phoenix](tool:phoenix), [Opik](tool:opik) and [Braintrust](tool:braintrust) help with tests, judges and comparisons.

### Traps
The test leaked into the training data. The check is wrong, not the agent. The agent finds the solution lying around. The simulated customer behaves unlike any real one. Or only the successful runs are counted.
# maths
**At least once, or every time?** With success rate $p$ per run:

$$
\text{pass@}k=1-(1-p)^k,\qquad\text{pass}^k=p^k
$$

| $p=0.8$ | $k=1$ | $k=3$ | $k=5$ |
|---|---|---|---|
| at least once | 80% | 99% | 100% |
| **every** time | 80% | 51% | 33% |

The same agent, two headlines. For a search for ideas the first row counts, for customer service the second.

**How exact is the measurement?** With $n$ tasks of $k$ runs each, the variance of the mean has two parts:

$$
\text{Var}(\hat p)=\frac1n\Big(\sigma_{\text{between}}^2+\frac{\sigma_{\text{within}}^2}k\Big)
$$

More runs reduce only the second part. Once $k$ is 3 to 5, further *tasks* help more than further runs.

**Example:** $\hat p=0.60$, $n=30$ tasks. With one run each the margin is about $\pm1.96\sqrt{0.24/30}=\pm18$ points. An improvement from 60 to 68% can't be recognised that way.

**Price per success.** Agent A: 0.40 dollars, 80%. Agent B: 0.15 dollars, 60%. Per solved task $0.50$ against $0.25$. But if every failure costs 2 dollars of repair work, then $0.40+0.2\cdot2=0.80$ against $0.15+0.4\cdot2=0.95$, and A wins.
# wrong
> It worked in the demonstration.

One run is an anecdote. Only several runs on many tasks, with the failures counted, are a measurement.
