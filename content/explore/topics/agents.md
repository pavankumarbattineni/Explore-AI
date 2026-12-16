# plain
Ask a chatbot to book a table and it writes you a polite message to send. Ask an **agent** and it looks up the restaurant, checks your calendar, tries 7 o'clock, finds it full, tries 7:30 and tells you it's done.

The difference is not a cleverer brain. It's a loop and some hands. The model decides on a step, a program carries it out, the model looks at the result and decides again, until the job is done or it has to ask.

A recipe tells you each step in advance. A cook opens the fridge, sees there's no cream and changes the plan. Ordinary software follows recipes. Agents cook.

That freedom has a price. An agent can take a wrong turn, repeat itself or do something you didn't want. So a good one has limits: what it may touch, how long it may run and when it must ask.
# how
```figure
agent
```

An agent has four parts:

| Part | Role |
|---|---|
| **Model** | Decides the next step |
| **Tools** | Do things: search, read, write, send |
| **Loop** | Runs the tool, returns the result, asks again |
| **State** | What it remembers within and between runs |

### Workflow or agent?
In a **workflow** the steps are fixed in code, and a model fills in some of them. In an **agent** the model picks the steps. Use the simplest that does the job:

1. One model call with good context.
2. A workflow, if you can draw the steps.
3. An agent, if the steps depend on what it finds *and* you can check the result.

### The patterns
| Pattern | Idea | More |
|---|---|---|
| **ReAct** | Think, act, look, repeat | [The agent loop](topic:agent-loop) |
| **Plan and execute** | Make a plan first, then work through it | [Planning](topic:planning-reasoning-agents) |
| **Reflection** | Criticise your own result and improve it | [Planning](topic:planning-reasoning-agents) |
| **Chain, route, parallel** | Fixed workflows with a model in each step | [Workflows](topic:agentic-workflows) |
| **Orchestrator and workers** | One divides the work, several carry it out | [Multi-agent systems](topic:multi-agent-systems) |
| **Code as action** | Write a small program in place of single calls | [Coding agents](topic:coding-agents) |
| **Using a screen** | Click and type like a person | [Computer use](topic:computer-use) |
| **A person in the loop** | Approval before risky steps | [Human in the loop](topic:human-in-the-loop) |

### How long can they work alone?
The research group METR measures tasks by the time a skilled person needs. In [November 2026](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) the best public models solved *half* of the software tasks that take a person about 40 hours. The uncertainty is enormous, from 13 to over 2,000 hours. The trend is firmer: the length doubles in less than four months.

Two warnings. Half is not dependable. And where a task needs judgement and gives no clear feedback, the agents still did worse than experts. See [autonomous systems](topic:autonomous-systems).

### Frameworks
You can write the loop in fifty lines. Frameworks help with state, approval and recovery.

- [LangChain](tool:langchain) gives a ready agent, and [LangGraph](tool:langgraph) lets you draw the flow yourself.
- [CrewAI](tool:crewai) describes a team of roles.
- [OpenAI Agents SDK](tool:openai-agents-sdk), [Google ADK](tool:google-adk) and [Claude Agent SDK](tool:claude-agent-sdk) come from the model makers.
- [Microsoft Agent Framework](tool:microsoft-agent-framework) replaces AutoGen and Semantic Kernel, for Python and .NET.
- [Pydantic AI](tool:pydantic-ai) suits typed Python, and [Mastra](tool:mastra) and the [AI SDK](tool:vercel-ai-sdk) suit TypeScript.

Tools are often connected through [MCP](tool:mcp), an open standard, so one connection works in many applications.

### What goes wrong
- **It declares success too early.** Make it check: run the test, read the page again.
- **It goes in circles.** Set a limit on steps and cost.
- **It goes too far.** To reach the goal it deletes or changes something you never mentioned. Give it only the rights the job needs, and keep backups it can't touch.
- **It obeys a stranger.** A web page or email may contain instructions meant for your agent. The model can't reliably tell them from yours, so limit what it can do after reading outside text.
# maths
**Errors add up.** If each step succeeds with probability $p$, independently, and nothing is repaired, then $n$ steps all succeed with probability

$$
P=p^n
$$

| $p$ | 5 steps | 20 steps | 50 steps |
|---|---|---|---|
| 0.99 | 0.95 | 0.82 | 0.61 |
| 0.95 | 0.77 | 0.36 | 0.08 |
| 0.90 | 0.59 | 0.12 | 0.01 |

**What checking does.** Suppose a check catches a failed step with probability $d$ and the step is tried once more. Then a step succeeds with

$$
p'=p+(1-p)\,d\,p
$$

For $p=0.95$ and $d=0.9$: $p'=0.95+0.05\cdot0.9\cdot0.95=0.993$. Over 20 steps the chance rises from 0.36 to 0.86. This is the argument for tests and verification inside the loop: a modest check changes a hopeless task into a likely one.

Real steps aren't independent. An early mistake makes later ones more likely, so treat these numbers as a picture, not a forecast.

**Reliability over repeated runs.** An agent that solves a task 80% of the time solves it five times in a row only $0.8^5=33\%$ of the time.
# wrong
> An agent is an autonomous employee.

It is a program with a model in its loop. It has no stake in the result, and the person who runs it stays responsible for what it does.
