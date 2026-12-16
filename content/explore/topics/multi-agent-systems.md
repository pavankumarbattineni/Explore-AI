# plain
Ten people can read ten books at once and tell each other in the evening what was in them. A brilliant idea. The same ten people writing one paragraph together? A disaster.

It's the same with AI agents. Several at once are wonderful when the work can be divided, and harmful when everybody would have to know what the others are just deciding.

There's another, less obvious advantage. Every agent has limited attention. Send one off to look through a hundred files, and it comes back with three sentences. Your main agent keeps a clear head.

In demonstrations they like to show small companies made of agents, with a boss, a programmer and a tester. It looks clever. But in practice most of them fail at the same things real teams do: unclear roles, lost information and nobody checking the result.
# how
### The ways of working together
| Form | How it works | Good for |
|---|---|---|
| **Supervisor** | One distributes and combines | Research, many similar parts |
| **Handoff** | The conversation moves to the specialist | Support |
| **Parallel workers** | Independent parts at the same time | Speed |
| **Writer and reviewer** | One makes, one checks with fresh eyes | Quality. Very worthwhile |
| **Debate** | Several argue, one decides | Difficult judgements |
| **Mixture of agents** | Several models answer, one forms the best from them[^2406.04692] | Quality at a higher price |
| **Role play** | Characters with jobs talk to each other[^2303.17760][^2308.00352] | Simulation |
| **Group chat** | All in one room, a moderator picks the speaker[^2308.08155] | Experiments |
| **Blackboard** | Everybody reads and writes in the same place | Loosely coupled work |

### When one agent is better
- The parts depend on one another, for example design and implementation of one function.
- Everybody needs the same extensive background.
- The task is short.
- Nobody can say how the results are to be put together.

How much this matters was measured across 260 set-ups[^2512.08296]. On a financial analysis that divides well, a team with a lead did 81% better than a single agent. On planning, where each step builds on the last, the teams did up to 70% worse. Two more findings: the better the single agent already is, the less a team adds. And mistakes spread more easily when nobody checks centrally.

### Why they fail
A study read 150 runs closely and later labelled more than 1,600. The causes fall into three groups: unclear tasks and roles, agents that talk past each other, and missing or superficial checks[^2503.13657]. Stronger models solve only part of that.

### How to make it work
```steps
Try one: First a single agent with good tools. Only go on if that isn't enough.
Cut: Divide so that the parts need nothing from each other.
Order precisely: Goal, boundaries, form of the result, what has already been decided.
Report briefly: Results with evidence, not the entire course of events.
Combine: One agent has the overall view and resolves contradictions.
Check: The whole, not only the parts.
```

Only one should *write* to the same place at the same time. Reading can be shared freely.

### Tools
[CrewAI](tool:crewai) with roles, [LangGraph](tool:langgraph) with a graph, [OpenAI Agents SDK](tool:openai-agents-sdk) with handoffs, [Google ADK](tool:google-adk), [Microsoft Agent Framework](tool:microsoft-agent-framework), [AG2](tool:ag2), [AgentScope](tool:agentscope), [CAMEL](tool:camel) and [MetaGPT](tool:metagpt). Between different makers there's [A2A](topic:agent-protocols).
# maths
**Time with helpers.** If a share $f$ of the work can be divided among $n$ agents, and coordination costs $c$ per agent:

$$
T(n)=(1-f)+\frac fn+c\,n
$$

With $f=0.8$ and $c=0.02$: $T(1)=1.02$, $T(4)=0.48$, $T(6)=0.45$, $T(10)=0.48$, $T(20)=0.64$. The best is at $n=\sqrt{f/c}\approx6$. Beyond that, more helpers make it *slower*.

**Talking.** If everybody talks to everybody there are $\frac{n(n-1)}2$ connections: for 10 agents 45. With a supervisor there are 9.

**Tokens.** Each of 5 workers reads the same background of $8{,}000$ tokens and does $20{,}000$ tokens of its own work, and the lead reads 5 reports of 1,000:

$$
5\cdot28{,}000+5{,}000+\text{lead}\approx150{,}000
$$

A single agent would have needed the background once. The payoff: its window would have filled with 100,000 tokens of details, the lead's only with 5,000.

**Passing on information.** If a summary keeps a decisive detail with $90\%$, then after a chain of four handoffs it's still there with $0.9^4=66\%$. Short ways, and originals to look things up in, help.
# wrong
> More agents are cleverer.

They're faster with divisible work, and a second look finds mistakes. But a badly organised team of brilliant agents is worse than a single one with good tools.
