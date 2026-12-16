# plain
A racing driver alone doesn't win a race. They need a car, a track, a radio and a crew that changes tyres in two seconds.

With AI agents the model is the driver. Everything else is called the **harness**: the tools it may use, the protected area it works in, the rules, the notebook, the brakes, and the recorder that logs every move.

It's noticeable how much this matters. The same model can do far better in one harness than in another. Not because it got cleverer, but because it can read the error messages, because its tests are quick, or because it finds its notes again.

It's a craft that hardly existed two years ago. And there's a dispute about it: should the car be packed with technology, or be as light as possible?
# how
### What belongs to it
| Part | Task | Typical work |
|---|---|---|
| **Instructions** | Goal, rules, manner | Short, checked, in files such as `AGENTS.md` |
| **[Tools](topic:tool-calling)** | Hands and eyes | Few and clear, with readable errors |
| **[Sandbox](topic:agent-sandboxes)** | A protected place to work | Fresh for every job |
| **Permissions** | What's allowed without asking | Enforced in code, not in the prompt |
| **[Context](topic:context-engineering)** | What the model sees | Shorten, summarise, reload |
| **[Memory](topic:agent-memory)** | Notes that survive a restart | Progress file, decisions |
| **[Sub-agents](topic:multi-agent-systems)** | Side jobs with their own window | Read a lot, report briefly |
| **Checks** | Is it really right? | Tests, linters, screenshots |
| **[Tracing](topic:llm-observability)** | What happened? | Every step with its cost |

### How to improve one
```steps
Watch: Read 20 complete runs, the failures above all.
Name the cause: Missing information, unclear tool, no check, too much in the window?
Change one thing: The smallest change that tackles this cause.
Measure: The same tasks again, several runs each.
Clear out: Remove what no longer helps.
```

### Rules of thumb from practice
- If it makes a mistake twice, change the *surroundings*, not only the prompt.
- Make right behaviour the easiest: one command that runs all the tests.
- Give it maps, not encyclopaedias: a short overview with pointers to details.
- Make the project readable for the agent: clear names, small files, quick tests.

### Thick or thin?
| Thick | Thin |
|---|---|
| Fixed steps, many roles, much guidance | A shell, files, a budget |
| Helped weaker models | Strong models need less |
| Predictable | Profits from every new model |

Research on this is recent:

- *Freehand* (December 2026) gives the model little more than a shell, a memory and a meter for what it uses. With three families of top models it beat the makers' own harnesses in all 11 comparisons, at 45% lower cost. With weaker models the makers' harnesses won[^2612.02442]. These are the authors' own measurements.
- A survey looks at harnesses in which code is the common language for thinking, acting and checking[^2605.18747].
- Harnesses grow until nobody finds their way round. One paper builds a map from each behaviour to the place in the code[^2607.13285].
- Others let the harness improve itself[^2609.24972], see [self-improving agents](topic:self-improving-agents).

### To study and to start from
[mini-SWE-agent](tool:mini-swe-agent) shows in about a hundred lines how little is needed. [Claude Agent SDK](tool:claude-agent-sdk), [Deep Agents](tool:deep-agents) and [DeerFlow](tool:deer-flow) are finished harnesses, [DeepSeek Harness](tool:deepseek-harness) and [Freehand](tool:freehand) are from the current debate.
# maths
**Measuring harness and model separately.** Let $S(m,h)$ be the success of model $m$ in harness $h$. A simple breakdown:

$$
S(m,h)=\mu+\alpha_m+\beta_h+\gamma_{mh}
$$

Invented example:

| | Harness A | Harness B |
|---|---|---|
| Model 1 | 40% | 56% |
| Model 2 | 58% | 62% |

Changing the harness brings model 1 a gain of 16 points, model 2 only 4. The better model needs less help: that's the part $\gamma$, the interaction. And model 1 in harness B almost reaches model 2 in harness A. Those who compare models with different harnesses are comparing nothing at all.

**Is the gain real?** With $n$ tasks and success rates $p_1$, $p_2$ the uncertainty of the difference is about

$$
\sqrt{\frac{p_1(1-p_1)+p_2(1-p_2)}{n}}
$$

For $40\%$ against $56\%$ and $n=100$ that's $0.07$. The 16 points are $2.3$ times as much, so probably real. The 4 points of model 2 (only $0.58$ times the uncertainty) could be pure chance.

**Cost belongs in too.** Compare not success alone but

$$
\frac{\text{cost per run}}{\text{success rate}}
$$

the price per *solved* task. $0.50$ dollars at 56% is $0.89$, $0.30$ dollars at 40% is $0.75$.
# wrong
> With a better model you no longer need any of this.

The work shifts. Less leading by the hand, more permissions, checks and clear goals. Even the best driver needs brakes.
