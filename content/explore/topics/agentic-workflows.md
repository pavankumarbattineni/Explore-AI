# plain
In a canteen kitchen one person washes, one cuts, one cooks and one tastes. Nobody improvises. At twelve the food is on the table, every day.

A star chef works differently: opens the fridge, has an idea, throws it away, begins again. Fascinating, expensive, and sometimes dinner is late.

With AI many people want the star chef at once. But most tasks are canteen work: incoming mail gets sorted, a report gets summarised, a text gets translated and checked. For that there are **workflows**: fixed sequences in which a model does single steps.

There are just five basic patterns, and you can combine them like building blocks. Anyone who knows them solves most problems without ever letting an agent run free.
# how
### The five patterns
The list goes back to a [guide by Anthropic](https://www.anthropic.com/engineering/building-effective-agents) from December 2024 and has become common.

| Pattern | Sequence | Suitable for |
|---|---|---|
| **Chaining** | Step after step, with checks in between | Draft, check, translate |
| **Routing** | Recognise the kind, then to the right specialist | Support, choosing a model by difficulty |
| **In parallel** | Divide up, or ask several times and vote | Long documents, risky judgements |
| **Orchestrator and workers** | One model divides the task while running and combines the results | Research, changes in many files |
| **Evaluator and optimiser** | One writes, one criticises, repeat | Texts, translations, code |

### An example, put together
```steps
Route: Is this e-mail a complaint, an order or advertising?
Extract: Order number and concern as fixed fields.
Look up: Fetch the order from the database. Ordinary code, no AI.
Draft: Write a reply following the rules.
Criticise: A second model checks tone, facts and promises.
Approve: A person looks at it if it concerns money.
```

Note step 3. What ordinary code can do should be done by ordinary code. It's cheaper, and it does the same thing every time.

### Further building blocks
**Gates** stop the sequence if something isn't right. **Reflection** lets a model improve its own draft[^2303.11366]. **Map and reduce** summarises parts first and then the summaries. **Fallback** switches to another model if one fails. **Simulation** lets many characters act in roles, as in a village of 25 agents[^2304.03442].

### Workflow or agent?
| Question | Workflow | [Agent](topic:agents) |
|---|---|---|
| Are the steps known? | Yes | No |
| Cost and duration | Predictable | Fluctuating |
| Testing | Every step separately | Only the overall result |
| New situations | Fails | Adapts |

A good middle way: a fixed sequence in which *one* step is a small agent.

### Tools
In code with [LangGraph](tool:langgraph) or the [AI SDK](tool:vercel-ai-sdk), clicked together with [n8n](tool:n8n) or [Dify](tool:dify), see [visual builders](topic:visual-agent-builders). For sequences that must survive a crash, see [agent runtimes](topic:agent-runtimes).
# maths
**Chain with gates.** Three steps, each right with $90\%$:

$$
0.9^3=73\%
$$

If after each step a gate detects $80\%$ of the errors and lets the step be repeated once, each step has

$$
0.9+0.1\cdot0.8\cdot0.9=97.2\%,\qquad0.972^3=92\%
$$

**Routing saves money.** 70% of requests are easy and go to a model for $0.001$ dollars, the rest to one for $0.02$:

$$
0.7\cdot0.001+0.3\cdot0.02=0.0067
$$

against $0.02$ if everything goes to the large one, two thirds less. If the router is wrong in 5% of cases and sends hard ones to the small model, quality suffers exactly there. So when in doubt, send upwards.

**In parallel: time and cost.** Summarising 10 chapters at 8 seconds each takes 80 s in sequence, and in parallel 8 s plus 5 s for combining. The cost stays nearly the same.

**Voting for safety.** Three independent checks each find a problem with $80\%$, and *one* alarm is enough:

$$
1-0.2^3=99.2\%
$$

But false alarms add up too: at $5\%$ each, it's $1-0.95^3=14\%$. "At least two of three" gives $89.6\%$ found at only $0.7\%$ false alarms.
# wrong
> Workflows are the old way, agents are the future.

Fixed sequences are cheaper, easier to test and often more accurate. Use an agent where the steps really can't be known beforehand.
