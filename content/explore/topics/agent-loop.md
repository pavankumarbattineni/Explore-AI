# plain
You're looking for your keys. You think: jacket. You reach in: not there. You think again: kitchen. And at some point you say: that's enough, I'm calling the locksmith.

An AI agent works in just the same way. Think, act, look, think again. This circle is called the **agent loop**, and it's surprisingly short. You can write it in fifty lines of code.

The skill lies in two things you do without noticing. First, the *looking*: after reaching into the jacket you know for certain whether the key is there. An agent has to be made to check, otherwise it claims to have found it. Second, the *stopping*: you know when to give up. An agent without a limit searches for ever, and every round costs money.
# how
```lab
agent-loop
```

```steps
Prepare: Put together the goal, rules, tools and what has happened so far.
Think: The model decides: use a tool, or finished?
Check: Is this step allowed? Must a person agree?
Act: The program carries out the step.
Observe: Result or error goes into the history.
Verify: Test, look again, compare with the goal.
Decide: Go on, change the plan, or stop with a reason.
```

### The basic patterns
| Pattern | Idea |
|---|---|
| **ReAct** | Alternate between thought and action[^2210.03629]. The basis of nearly all agents |
| **Plan, then act** | See [planning](topic:planning-reasoning-agents) |
| **Reflexion** | After failure, write down what was learned and start again[^2303.11366] |
| **Outer loop** | Start the agent afresh with an empty window and a notes file, again and again, until a test passes |
| **Outside judge** | You state a condition. After every turn a second model decides whether it's met, as with `/goal` in [Claude Code](https://code.claude.com/docs/en/goal) |
| **Code as action** | The agent writes a small program in place of single calls |
| **Background** | Long commands keep running while the agent does something else |
| **Interruptible** | The person can step in at any time |

### Reasons for stopping
Every run should end with one of these, clearly recorded:

| Reason | Then |
|---|---|
| **Done and verified** | Hand over the result with evidence |
| **Budget used up** | Save the state, report how far it got |
| **Stuck** | The same step three times, or no progress |
| **Blocked** | Access or information is missing |
| **Needs a person** | [Ask](topic:human-in-the-loop) |

### Keeping the loop healthy
- **Set limits** for steps, time, tokens and money.
- **Errors as hints:** return clear messages to the model.
- **Notice repetition:** compare the last few calls.
- **Tidy up:** shorten old results before the window is full. See [context engineering](topic:context-engineering).
- **Save the state** after every step, so it can be continued after a crash.

How much can the loop itself bring? In a paper from 2026 the same model was led through clear states with checks. On a benchmark of command-line tasks it rose from 83% to 92%, by the authors' own measurement[^2608.15089].
# maths
**The loop as a formula.** History $h_t$, action $a_t$, observation $o_t$:

$$
a_t\sim\pi_\theta(\cdot\,|\,h_t),\qquad o_t=\text{environment}(a_t),\qquad h_{t+1}=h_t\oplus(a_t,o_t)
$$

**What checking brings.** An attempt succeeds with $p=0.6$. A check accepts every right result but also $10\%$ of the wrong ones. Whatever is rejected gets a new attempt:

$$
P(\text{accepted and right})=\frac{0.6}{0.6+0.4\cdot0.1}=93.75\%
$$

On average that takes $1/0.64=1.56$ attempts. Without a check it would stay at 60%. A good check is worth more than a better model here.

**What long runs cost.** If each step adds $a$ tokens and the entire history is read each time:

$$
\sum_{t=1}^{n}a\,t=\frac{a\,n(n+1)}2
$$

For $a=1{,}500$ and $n=40$ that's 1.23 million tokens read, for a history of only 60,000. [Caching](topic:cache-engineering) and tidying up therefore matter.

**When should it stop?** If one more step brings a solution with probability $q_t$ of value $V$ and costs $c$, go on as long as $q_tV>c$. As $q_t$ falls with every failed attempt, the limit comes by itself.
# wrong
> The more steps it may take, the better the result.

After a while the window fills up with its own wrong turns, and it gets worse. A fresh start with a short note often beats the hundredth step.
