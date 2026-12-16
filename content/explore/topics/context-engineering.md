# plain
A model knows two things: what it learned in training, and what is in front of it right now. The second is called the **context**, and it is the only part you control.

Imagine an expert who forgets everything between visits. Each time, you hand over a folder. Put in too little and they guess. Put in three hundred pages and the one that matters is buried. **Context engineering** is deciding what goes into the folder, every time.

It grew out of prompt writing, but the question is wider. Not "how do I phrase this?" but "what does the model need to see at this step, and what is in the way?" For an agent that works for hours, the folder fills with old results, and someone has to keep it tidy.
# how
The **context window** is a budget measured in tokens. Instructions, tool descriptions, conversation, documents and results all draw on it, and the answer needs room as well.

```figure
context
```

### Four moves
| Move | Meaning | Example |
|---|---|---|
| **Write** | Store it outside the window | Notes in a file, a memory such as [Mem0](tool:mem0) or [Letta](tool:letta) |
| **Select** | Bring in only what fits this step | Search, loading a skill on demand |
| **Compress** | Say it shorter | Summarise old turns, keep only the error from a long log |
| **Isolate** | Give side work its own window | A sub-agent reads 40 files and returns 10 lines |

### The techniques in full
| Technique | What you do | Watch out for |
|---|---|---|
| **Pruning** (trimming) | Drop what's finished: old tool results, dead ends, duplicates | Leave a short note of what was removed |
| **Summarisation** | Replace old turns by a short account | Exact numbers get lost |
| **Compression** | Keep the important sentences or words, by rule or with a small model | Check that the meaning survives |
| **Retrieval** | Fetch passages only when needed, see [RAG](topic:rag) | Too many hits are noise too |
| **Just-in-time loading** | Keep names and links, open the file when its turn comes | Costs an extra step |
| **Exploring with code** | A huge text stays outside. The model searches it with small programs and calls itself on the pieces[^2512.24601] | Many calls, hard to predict the cost |
| **[Skills](topic:agent-skills)** | Load instructions only for the task that needs them | The short description has to be good |
| **Tool selection** | Show 10 fitting tools, not 200 | Changing the list loses the cache, unless the provider lets you [add tools later](topic:cache-engineering) |
| **Notes and plans** | Keep a list of goals and read it again | Has to stay up to date |
| **[Memory](topic:agent-memory)** | Keep facts between conversations | Forget what's outdated |
| **Isolation** | Sub-agents with a window of their own | They only know what you tell them |
| **Ordering** | Stable first, important at the edges | See [cache engineering](topic:cache-engineering) |
| **Structure** | Headings or tags separate rules, data and question | Mark foreign text as data |

### Managing it over a long task
```steps
Measure: Count the tokens of each part, every turn.
Set limits: A share for documents, tools, history and the answer.
Prune: Remove old tool results first. It's cheap and loses little.
Summarise: Only when pruning isn't enough, at about 70 to 80% full.
Check: Does it still know the goal, the rules and the open points?
```

### How context goes wrong
**Poisoning:** a mistake gets in and is repeated. **Distraction:** so much history that it copies old steps. **Confusion:** irrelevant material influences the answer. **Clash:** two parts contradict each other. The cure is usually to remove something, not to add it.

### Why not fill the window?
Because attention is spread thin. Experiments found that models use information at the beginning and end of a long text better than in the middle[^2307.03172]. Newer models have improved, but length still costs money and time, and stale or contradictory material misleads.

### Order matters twice
Put stable text first and changing text last. It helps the reader, and it lets the [KV cache](topic:kv-cache) be reused. Editing an early line throws away everything stored after it.

### Compaction, carefully
When the window is nearly full, the history is summarised and work goes on. The danger is losing one detail that matters later: an exact number, a rule the person gave. Keep the original outside, and keep decisions, open questions and file names in the summary. [LangGraph](tool:langgraph), [Deep Agents](tool:deep-agents) and [Claude Code](tool:claude-code) each have their own way of doing this. Some providers also do it on their side: [Claude](https://platform.claude.com/docs/en/build-with-claude/compaction) and [OpenAI](https://developers.openai.com/api/docs/guides/compaction) can replace old turns by a summary when you ask for it.
# maths
**The budget.** With window $W$ and room $O$ reserved for the answer, everything else has to fit:

$$
\sum_i s_i\le W-O
$$

Choosing which items to include, with size $s_i$ and usefulness $u_i$, is the knapsack problem:

$$
\max_{z\in\{0,1\}^n}\sum_i z_iu_i\quad\text{subject to}\quad\sum_i z_is_i\le W-O
$$

In practice $u_i$ is only estimated, often by a search score, and usefulness is not additive: the second copy of a fact adds nothing.

**Why history gets expensive.** If each turn adds $k$ tokens and the whole history is sent each time, $n$ turns send

$$
k(1+2+\dots+n)=\frac{k\,n(n+1)}{2}
$$

For $k=500$ and $n=20$ that is 105,000 tokens, though the conversation itself holds 10,000.

**What caching saves.** Let a cached token cost a fraction $c$ of a fresh one. A prefix of $P$ tokens over $n$ calls costs about $P(1+(n-1)c)$ in place of $Pn$. With $n=30$ and $c=0.1$: $3.9P$ against $30P$. Some services add a fee for writing the cache, which this leaves out.
# wrong
> The window holds a million tokens, so put everything in.

What fits isn't the same as what helps. Extra text costs money on every call, slows the answer and competes for attention with the part that matters.
