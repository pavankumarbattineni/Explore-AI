# plain
With ordinary [RAG](topic:rag) you bring three pages from the library to the researcher and say: "Answer from these." If they're the wrong ones, that's bad luck.

With **agentic RAG** you give the researcher a library card. They go in themselves, look in the catalogue, read something, notice "ah, this refers to the 2024 report", fetch that as well, and stop when they know enough.

That's how people really work. Good questions can seldom be answered with one trip to the shelf.

The price is time. One trip takes a second, five take half a minute. And someone who may search on their own can also get lost. So a library card comes with rules: how many trips, and a note of where each claim was found.
# how
```steps
Understand: What is really being asked, and which parts does it have?
Choose: Which source and which kind of search fits?
Search: Formulate a query and look at the hits.
Read: Open only the promising ones.
Judge: Is it enough? Does something contradict? What's missing?
Again: Search with what has just been learned.
Answer: With a source for every claim, and open questions stated.
```

### What turns search into a good tool
| Tool | Purpose |
|---|---|
| **Keyword search** | Names, codes, exact terms |
| **Meaning search** | "Something about…" |
| **Open a document** | Read the entire section, not only the hit |
| **Table of contents** | Get an overview |
| **Filters** | Date, department, type |
| **Database query** | Figures, see [text to SQL](topic:text-to-sql) |
| **Web search** | Current matters |

In a folder of files with good names, simple text search plus reading is often enough. [Coding agents](topic:coding-agents) mostly work like this: they search like a programmer.

That changes with size. In a controlled study from 2026 this way led on small collections. From about 10 million tokens on, a ranked keyword index ([BM25](topic:retrieval)) was better, by almost 20 points on the largest, and each question cost far less[^2607.26497]. The rule of thumb: let an index find the candidates, and let the agent read them. How the hits are shown to the model matters too. The same search gave quite different results in different programs[^2605.15184].

### The techniques
| Technique | Idea |
|---|---|
| **Splitting** | One question becomes several |
| **Routing** | To the right source |
| **Iterating** | Each hit leads to the next query |
| **Self-criticism** | "Does this passage answer the question?"[^2310.11511] If not, search elsewhere[^2401.15884] |
| **Several searchers** | Each with its own topic and window |
| **Trained searchers** | Models that practised searching by [reinforcement learning](topic:grpo), such as Search-R1[^2503.09516] |

WebGPT showed the principle in 2021 in a text browser[^2112.09332], and a survey describes the many forms since then[^2501.09136]. If a whole report is the goal, see [deep research](topic:deep-research-agents).

### Simple or agentic?
| | [Simple RAG](topic:rag) | Agentic |
|---|---|---|
| Duration | 1 to 3 s | 10 s to minutes |
| Cost | Low, constant | Several times higher, varying |
| "What is the notice period?" | Ideal | Excessive |
| "How has the notice period changed since 2020, and why?" | Fails | Ideal |

A good compromise: simple first, and an agent only if the first result isn't enough.

### Keeping it in check
At most so many searches, the same query not twice, sources stored with every note, and the right to say "I didn't find it". Permissions apply on *every* search, with the rights of the person asking.
# maths
**More trips, more hits.** If each search finds the needed passage with $r=0.6$ and a new query has an independent chance:

$$
1-(1-r)^n:\quad n=1:60\%,\quad n=2:84\%,\quad n=3:94\%
$$

In reality attempts are similar, so it rises more slowly. The model has to learn from a miss and not just reword.

**Questions across several steps.** "Who is the successor of the person who founded company X?" needs two facts *one after the other*. A single search would need a text containing both. With two searches and $r=0.8$ each, the result is $0.64$, and with one retry each $0.96^2=0.92$.

**When to stop?** After $n$ searches, let the last one have brought $g_n$ new useful passages, at cost $c$. Stop when the value $v\,g_n<c$. A practical version: stop when two searches in a row return only what is already known.

**Cost in tokens.** Simple: 2,500 tokens of passages, read once. Agentic with 5 rounds of 2,500 each, where the history is read every time:

$$
2{,}500\cdot(1+2+3+4+5)=37{,}500
$$

Fifteen times as much. With [caching](topic:cache-engineering) at a tenth of the price it's $12{,}500+0.1\cdot25{,}000=15{,}000$, six times.
# wrong
> An agent makes all the index work unnecessary.

It's only as good as the search it's given. If the documents were parsed badly or have meaningless names, even the cleverest searcher wanders through a dark cellar.
