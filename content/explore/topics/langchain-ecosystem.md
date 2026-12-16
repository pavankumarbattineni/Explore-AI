# plain
Four names that sound almost the same and are constantly mixed up: LangChain, LangGraph, Deep Agents, LangSmith. A picture from building a house brings order.

**LangChain** is the toolbox. Screws, drills, adapters for every brand of model. With one call you get a small working agent.

**LangGraph** is the wiring plan. Here you draw exactly which step follows which, where it may loop, where it waits for a person, and what's saved.

**Deep Agents** is the furnished house. Planning, files, helpers, all already in it. You only say what it's for.

**LangSmith** is the inspection office. It looks over everything, records every step and checks quality. It works even if your house was built by somebody else.

The first three are open source, the fourth is a commercial service.
# how
### How they fit together
| Level | Product | You determine |
|---|---|---|
| **High** | [Deep Agents](tool:deep-agents) | Instructions, tools, skills |
| **Middle** | [LangChain](tool:langchain) | The agent and what happens around each step |
| **Low** | [LangGraph](tool:langgraph) | Every single step |
| **Alongside** | [LangSmith](tool:langsmith) | Nothing. It watches, tests and hosts |

Each level is built on the one below. An agent from LangChain *is* a LangGraph graph inside, so you can go down when you need more control. The finished harness can also be rented: under the name [Managed Agents](https://docs.langchain.com/langsmith/python/managed-agents-overview), LangSmith runs Deep Agents for you, with sandboxes and timetables.

### An agent in a few lines
```python
from langchain.agents import create_agent

def weather(city: str) -> str:
    """Current weather in a city."""
    return f"Sunny in {city}"

agent = create_agent("provider:model-name", tools=[weather])
agent.invoke({"messages": [("user", "Do I need an umbrella in Pune?")]})
```

The description under the function isn't decoration. The model reads it to decide when to use the tool.

### The important ideas
| Idea | In | Meaning |
|---|---|---|
| **Middleware** | LangChain | Something around every step: summarise, limit, ask, retry |
| **State** | LangGraph | A shared record that each step reads and adds to |
| **Nodes and edges** | LangGraph | Steps and transitions, with conditions too |
| **Checkpointer** | LangGraph | Saves after every step, per conversation. Pause, resume, go back |
| **Store** | LangGraph | Facts beyond single conversations. With [LangMem](tool:langmem) |
| **Interrupt** | LangGraph | Stop and [ask a person](topic:human-in-the-loop) |
| **Sub-agents, files, plan** | Deep Agents | Ready-made [harness](topic:harness-engineering) |
| **Runs and traces** | LangSmith | See [observability](topic:llm-observability) |

### Which when?
```steps
One model call: Use none of them. The provider's own library is enough.
Standard agent with tools: LangChain.
Long, open tasks with files and helpers: Deep Agents.
Precise sequence, approvals, special branches: LangGraph.
Anything people rely on: Tracing, whether with LangSmith or an alternative.
```

### What people criticise
Names and packages have changed often. Many tutorials show old versions, recognisable by long chains joined with "|". Look at the date. Abstractions can hide what goes to the model, so look at the trace. The free [LangChain Academy](tool:langchain-academy) teaches the current state. Alternatives are on the page about [agent frameworks](topic:agent-frameworks).
# maths
**A graph as a calculation.** State $s$, a step (node) $f_i$ returns a change, and a **reducer** $\oplus$ combines both:

$$
s_{t+1}=s_t\oplus f_i(s_t)
$$

For a list of messages, $\oplus$ means "append", for a number "replace". If two steps run *at the same time*, the result must not depend on which finishes first. For that the reducer has to be

$$
\text{associative: }(a\oplus b)\oplus c=a\oplus(b\oplus c),\quad\text{commutative: }a\oplus b=b\oplus a
$$

"Replace" isn't commutative. This is why LangGraph reports an error if two parallel steps write to a field without a suitable reducer. Adding and taking the maximum are fine. Appending is accepted in a fixed order.

**Which step comes next?** A condition is a function of the state, $\text{next}=c(s_t)$. An agent is the smallest interesting graph: two nodes, model and tools, with

$$
c(s)=\begin{cases}\text{tools}&\text{last message contains a call}\\\text{end}&\text{otherwise}\end{cases}
$$

**What saving costs.** With 40 steps and a state that grows by 4 KB each time, complete copies need $4\cdot\frac{40\cdot41}2=3{,}280$ KB. If only changes are saved, it's 160 KB. LangGraph can do this since version 1.2 with a [special kind of field](https://docs.langchain.com/oss/python/langgraph/pregel#deltachannel), still marked as beta in December 2026.
# wrong
> LangChain is only for chains.

That's where the name comes from. The current version is built around agents that run on LangGraph. Anyone who learned it in 2023 should look again.
