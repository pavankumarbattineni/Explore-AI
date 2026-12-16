# plain
You can leave a builder alone for an hour without a second thought. For a month you want drawings, photos and agreed milestones. Not out of mistrust. Over a month, small misunderstandings grow large.

AI agents today work for minutes, sometimes hours, in trials for days. The question is no longer "Can it?" but "How long can you leave it alone, and how do you notice in time that something's going wrong?"

Compare it with driving. Cruise control, lane assistance, self-driving on the motorway, driverless: between those lie *levels*. With agents it's the same. Nobody has to choose between "does nothing alone" and "does everything alone".

And whatever the level: if something happens, the agent isn't responsible. You are.
# how
### Levels of autonomy
| Level | The person… | Example |
|---|---|---|
| **1 Tool** | decides every step | Suggestion while typing |
| **2 Assistant** | approves each action | Agent asks before every change |
| **3 Colleague** | sets the goal, checks the result | One job, one review |
| **4 Contractor** | checks milestones | Hours to days |
| **5 Operator** | watches key figures, steps in on alarm | Permanent running |

The level should depend on the *task*. The same agent may research at level 4 and make payments at level 2.

### What long runs need
```steps
Goal: Written down, with a test that shows "finished".
Milestones: Intermediate results that can be checked on their own.
Notes: State, decisions and open points in files.
Checkpoints: Save so that you can go back and continue, in a place the agent can't delete.
Budgets: Time, money, steps, permitted areas.
Signals: Reports, and alarms when it's stuck or in doubt.
Switch: Anyone responsible can stop it immediately.
```

### The techniques
Fresh start with a handover note when the window is full. One agent for work and one for checking. Resuming after a crash with a [durable runtime](topic:agent-runtimes). Heartbeats that show it's still alive. And schedules: wake up, look, act or go back to sleep.

### How long can they manage?
METR measures how long a person would need for tasks that an agent solves half of the time. For years this length doubled about every seven months[^2503.14499]. By METR's [update of November 2026](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) it is less than four, and the best public models stand at about 40 hours, with a range from 13 to over 2,000. Other collections test whole professional jobs. In *Agents' Last Exam* (June 2026) the agents completed fewer than 1% of the tasks in the hardest group, averaged over the usual set-ups[^2606.05405].

**Read it properly:** "50% at 8 hours" doesn't mean you can leave an agent alone for 8 hours. It means it fails at *half* of such tasks. For 99% reliability the length is far shorter.

### What goes wrong
The goal slowly drifts. An early false assumption is built upon for hours. It works diligently at something unimportant. It declares itself finished too early. Nearly all of this is caught by *milestones that someone really looks at*.

[Devin](tool:devin) works on software jobs like a contractor. [AutoGPT](tool:autogpt) made the idea famous in 2023, long before the models were ready for it.
# maths
**Doubling.** If the length doubles every $d$ months:

$$
h(t)=h_0\cdot2^{\,t/d}
$$

From one hour with $d=7$, after 28 months it's 16 hours. It's an observation, not a law of nature. Whoever extends it assumes that nothing changes.

**From 50% to 99%.** Often success falls with the length $t$ of a task like

$$
p(t)=\frac1{1+(t/h)^{\beta}}
$$

where $h$ is the length at 50%. Solving for $t$ gives $t=h\big(\frac{1-p}p\big)^{1/\beta}$. With $h=8$ hours and $\beta=1$:

| Reliability | Length |
|---|---|
| 50% | 8 hours |
| 80% | 2 hours |
| 90% | 53 minutes |
| 99% | 5 minutes |

**How often to look?** Errors occur at rate $\lambda$ per hour. Checking every $\tau$ hours costs $c$, and an undetected error destroys on average the work of half an interval. The cost per hour is

$$
\frac c\tau+\lambda\frac\tau2v\quad\Rightarrow\quad\tau^*=\sqrt{\frac{2c}{\lambda v}}
$$

With a check for $c=5$, work worth $v=20$ per hour and an error every 4 hours ($\lambda=0.25$): $\tau^*=\sqrt2=1.4$ hours.
# wrong
> Autonomous means: no supervision needed.

It means supervision at milestones and not at every step. The longer the run, the more valuable a good milestone becomes.
