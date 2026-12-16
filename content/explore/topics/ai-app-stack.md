# plain
In a restaurant, guests see tables and waiters. Behind them are the kitchen, the storeroom, the suppliers and, far away, a field. If the soup doesn't taste good, you have to know *where* the problem is. The waiter can't help it if the field is flooded.

AI applications are built in layers too. At the top is what you see: a chat window, a button. At the very bottom are chips in a hall somewhere. In between are half a dozen layers with strange names and a thousand products that all want to be indispensable.

This page is the map. It helps in two ways. When something goes wrong, you know where to look. And when someone wants to sell you something, you can ask: which layer is that, and do I even have a problem there?
# how
### The layers from top to bottom
| Layer | Task | Pages about it |
|---|---|---|
| **Application** | What people see and do | [Interfaces](topic:chat-interfaces), [coding agents](topic:coding-agents) |
| **Sequence** | Steps, agents, approvals | [Frameworks](topic:agent-frameworks), [runtimes](topic:agent-runtimes), [sandboxes](topic:agent-sandboxes), [MCP](topic:mcp), [skills](topic:agent-skills) |
| **Knowledge** | Reading, searching, remembering | [Parsing](topic:document-processing), [RAG](topic:rag), [memory](topic:agent-memory), [vector databases](topic:vector-databases) |
| **Operation** | Watching, testing, protecting | [Traces](topic:llm-observability), [tests](topic:llm-evaluation), [guardrails](topic:guardrails), [gateways](topic:model-gateways) |
| **Model** | Understanding and writing | [Interfaces](topic:using-an-llm-api), [engines](topic:inference-engines), [choosing](topic:choosing-a-model) |
| **Training** | Making or adapting models | [Frameworks](topic:deep-learning-frameworks), [fine-tuning](topic:post-training-tools) |
| **Hardware** | Calculating | [Chips](topic:ai-hardware), [compilers](topic:ai-compilers) |

The [tools directory](/explore/tools) on this site is arranged in the same way.

### A request travels through
```steps
Interface: Someone asks: "Can I return the shoes?"
Protection: Is the request permitted, does it contain anything sensitive?
Sequence: The program decides: first look up, then answer.
Knowledge: The search finds the returns policy and the order.
Gateway: The request goes to the right model.
Model: It writes the answer from the passages.
Check: Is the answer supported? Then it's shown, with the source.
Trace: Everything is recorded for tomorrow's improvement.
```

### Three starter kits
| Stage | Enough to begin with |
|---|---|
| **Trying out** | A chat program with your documents, or a [visual builder](topic:visual-agent-builders) |
| **First product** | A model API, Postgres with [pgvector](tool:pgvector), a web framework, a tracing tool, 50 test cases |
| **Growing** | Plus a gateway, a runtime, a reranker, automatic tests before every release |

### How to find the faulty layer
Look at *one* bad answer and go from bottom to top. Did the model see the right passage? No: knowledge layer. Yes, but misread it: model or prompt. Right answer, but too slow: gateway or engine. Everything right, but nobody uses it: application.

### Buy or build?
Build what sets you apart. Buy what everybody needs. And for everything bought, ask: can I get my data out again? Several services closed in 2026, among them the hosted service of neptune.ai, GitHub Models and OpenAI's Agent Builder. Others were bought: [Langfuse](tool:langfuse) by ClickHouse, for example.
# maths
**Availability multiplies.** If a request needs five services in a row, each available $99.5\%$ of the time:

$$
0.995^5=97.5\%
$$

That's 18 hours of failure per month in place of 3.6. Every further layer makes it worse, unless there's an alternative. With two independent providers for one layer, that one rises to $1-0.005^2=99.9975\%$.

**Waiting times add up:**

| Step | Time in ms |
|---|---|
| Protection | 60 |
| Search | 80 |
| Reranking | 120 |
| Gateway | 10 |
| First token | 500 |
| **Until the first word** | **770** |

The model takes 65%. Optimising the search from 80 to 40 ms brings 5%. Look at the largest item first.

**Amdahl for money.** If the model makes up 70% of the cost and you halve it:

$$
1-0.7+\frac{0.7}2=0.65
$$

35% saved. Halving a layer with 5% brings 2.5%.
# wrong
> A serious product needs the entire stack.

Many good applications consist of a model API, a database and careful code. Add a layer when you can name the problem it solves.
