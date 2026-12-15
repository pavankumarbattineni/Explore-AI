# plain
Post, telephone and traffic lights are all about people coming to an understanding. Yet nobody would ask which of them is the best. They solve different problems.

There's a similar heap of abbreviations around AI agents: MCP, A2A, AG-UI, ACP, AP2. It's easy to lose heart. A simple question helps: *who* is talking to *whom*?

An agent to a tool? An agent to another company's agent? An agent to your screen? To a programmer's editor? To a shop's till? For each there's a standard, sometimes two.

You won't need them all. Most projects get by with one, perhaps two. But it's good to have the map in your head, so you don't reinvent something that already exists.
# how
### The map
| Who with whom? | Standard | In short |
|---|---|---|
| Application ↔ tool | [MCP](topic:mcp) | The plug for tools and data. By far the most widespread |
| Agent ↔ agent | [A2A](tool:a2a) | An "agent card" says what it can do. Tasks have a status and may take a long time |
| Agent ↔ interface | [AG-UI](tool:ag-ui) | A stream of events: text, tool running, approval needed |
| Agent → interface elements | [A2UI](tool:a2ui) | The agent describes forms and cards, the app draws them |
| Tool → interface | [MCP Apps](tool:mcp-apps) | A tool returns an interactive view |
| Editor ↔ coding agent | [ACP](tool:acp) | Any agent in any editor |
| Project → agent | [AGENTS.md](tool:agents-md) | A file with the rules of the project |
| Know-how → agent | [Agent Skills](topic:agent-skills) | A folder with instructions |
| Agent ↔ payment | [AP2, x402, ACP](topic:agent-payments) | Buying with proof |
| Agent → monitoring | [OpenTelemetry](tool:opentelemetry-genai) | Uniform traces, see [observability](topic:llm-observability) |

Watch out for **ACP**. It stands for *Agent Client Protocol* (editors), for *Agentic Commerce Protocol* (buying), and earlier also for an agent communication protocol that was merged into A2A.

### How A2A works
```steps
Discover: Fetch the agent card: abilities, address, login.
Commission: Send a task.
Follow: Status: submitted, working, needs input, completed, failed.
Answer: Give missing information if asked.
Receive: The result comes as one or more artefacts.
```

The other agent stays a black box. It reveals neither its model nor its tools. That's exactly what companies want when they work together.

### MCP or A2A?
A *tool* does what it's told, immediately. An *agent* takes over a goal, asks back, and perhaps is ready tomorrow. Within your own application an ordinary function call is usually enough for both.

### Who looks after them?
Most now belong to neutral foundations under the Linux Foundation, MCP among them at the Agentic AI Foundation. [Agentgateway](tool:agentgateway) and similar gateways check and log the traffic of several protocols in one place.

### How to choose
1. What do the partners and programs you *want* to connect support?
2. Is there a stable version and more than one implementation?
3. Can you replace it later, behind an interface of your own?
# maths
**Why people agree on a standard.** The benefit of a network grows with the number of pairs that can talk to each other:

$$
\frac{n(n-1)}2
$$

With two equally large rival standards of $n/2$ members each, only $2\cdot\frac{(n/2)(n/2-1)}2\approx\frac{n^2}4$ pairs remain, half. For $n=100$: 4,950 against 2,450. This is why there's pressure towards one, and why early adopters wait and see.

**A task as a machine with states.** A2A describes a task as a state with permitted transitions:

$$
\text{submitted}\to\text{working}\to\{\text{completed},\text{failed},\text{cancelled}\}
$$

with a loop $\text{working}\leftrightarrow\text{input required}$. The last three are final. From this you can check mechanically whether an implementation behaves correctly.

**Asking or being told?** A task takes $T=10$ minutes. If you ask every 5 seconds, that's 120 requests, and on average you learn of the end 2.5 seconds late. If the agent reports by itself (push), it's one message. Asking with growing intervals 5, 10, 20, 40… seconds needs only about 7 requests, but may notice the end minutes late.
# wrong
> A serious project needs all of these.

Most need MCP and perhaps one more. Adopt a standard when a real partner demands it, not for the sake of completeness.
