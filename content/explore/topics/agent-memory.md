# plain
You know what was just said. You remember your last holiday. You know that Paris is in France. And you can ride a bicycle without thinking about it. Those are four different kinds of memory.

A language model has none of them by itself. After every conversation everything is gone, like someone who wakes up each morning without yesterday.

**Agent memory** gives it a notebook. While working, it writes down what might matter later: "Is allergic to nuts." "Deployment only works after running the tests." Before the next job, the matching notes are looked up and put in front of it.

It sounds simple, and the hard part is deciding. What is worth writing down? What's out of date? What must be forgotten, because the person wants it so?
# how
### The four kinds
| Kind | Contains | Example | Stored as |
|---|---|---|---|
| **Working memory** | The current task | The [context window](topic:context-engineering) | Text in the prompt |
| **Episodic** | What happened | "On Monday the import failed" | Log with a date |
| **Semantic** | Facts | "Prefers metric units" | List, profile, graph |
| **Procedural** | How something is done | "How to publish a release" | [Skills](topic:agent-skills), rules |

### The life of a memory
```steps
Notice: After a conversation, extract what's worth keeping.
Compare: Is it already known? Does it contradict something?
Store: Add, update or replace, with date and source.
Recall: Search for what fits the current task.
Tidy: Summarise, merge, let fade, delete.
```

### Techniques
| Technique | Idea |
|---|---|
| **Keep everything** | Put the entire conversation in the window, as long as it fits |
| **Sliding summary** | Condense older parts |
| **Extracting facts** | A model writes single facts in the background[^2504.19413] |
| **Like an operating system** | The agent moves things between "main memory" and "disk" itself[^2310.08560] |
| **[Graph](topic:knowledge-graphs) with time** | Records from when until when something was true[^2501.13956] |
| **Files** | The agent keeps notes in folders. Simple and easy to inspect |
| **Tidying in the background** | Between jobs a model goes through the notes, merges duplicates and replaces what's outdated. Anthropic calls it [dreaming](https://platform.claude.com/docs/en/managed-agents/dreams) |
| **Reflection** | Draw a general lesson from many events |
| **Recursive** | Treat an enormous text as a place to explore with code[^2512.24601] |
| **Forgetting** | By age, use and importance |

### Tools
[Mem0](tool:mem0), [Zep](tool:zep) and its [Graphiti](tool:graphiti), [Letta](tool:letta), [Cognee](tool:cognee), [LangMem](tool:langmem), [Supermemory](tool:supermemory) and [Hindsight](tool:hindsight). They differ mainly in storage (vectors, graph or files) and in who decides: the agent itself or a process in the background. For programming there's [claude-mem](tool:claude-mem).

### Testing
LongMemEval asks about details from long histories, about changes ("Where do I live *now*?") and about things never said[^2410.10813]. Its successor LongMemEval-V2 (May 2026) asks whether an agent has learned its way round a workplace, such as a shop's admin pages. Histories kept as plain files and searched by a coding agent did best there, with 72.5% against 48.5% for the best ordinary search. But they were slow[^2605.12493].

A comparison of 12 memory systems found no overall winner. What counts is whether the design fits what the job needs most. Correcting notes one by one was cheaper than rebuilding the whole store[^2606.24775]. So test with your own conversations, and always against the simplest way: keeping everything.

### Dangers
- **Out of date:** two addresses, and the older one is found.
- **Poisoned:** someone plants a false memory, and it keeps working. See [agent security](topic:agent-security).
- **Too much:** irrelevant memories distract.
- **Privacy:** people must be able to see, correct and delete what is stored about them. And never mix users.
# maths
**What to recall?** A common score combines three things for a memory $m$ and the current situation $q$:

$$
s(m)=\alpha\,\text{sim}(q,m)+\beta\,2^{-\Delta t/h}+\gamma\,w_m
$$

Similarity, freshness with half-life $h$, and importance $w_m$ between 0 and 1.

**Example** with $\alpha=0.6$, $\beta=0.2$, $\gamma=0.2$ and $h=30$ days:

| Memory | Similarity | Age | Importance | Score |
|---|---|---|---|---|
| "Allergic to nuts" | 0.70 | 180 days | 1.0 | 0.62 |
| "Had pasta yesterday" | 0.75 | 1 day | 0.1 | 0.67 |

For the question "What should I cook?", the pasta would win. The formula is therefore not enough: allergies belong in a fixed profile that's *always* shown.

**Why notes beat the full history.** 100 conversations of 5,000 tokens are 500,000 tokens. If 10 facts of 20 tokens are noted from each, it's 20,000, of which a search fetches perhaps 500. That's a thousandth.

**The price** is that something is lost. If extraction catches a detail with $90\%$ and the search finds it with $90\%$, then $81\%$ arrives. The full history would have had it.

**Contradictions over time.** Give each fact a validity $[t_{\text{from}},t_{\text{to}})$. When a new one arrives, the old one gets its $t_{\text{to}}$ and isn't deleted. So both "Where do I live?" and "Where did I live in 2024?" can be answered.
# wrong
> With memory, the model learns.

Its weights don't change. Notes are looked up and placed in the prompt. That's useful, but it's a notebook, not practice.
