# plain
Someone looks for something in the library and finds nothing on the first shelf. A beginner says: "There's nothing." An experienced researcher tries another word, looks at the table of contents, follows a footnote or asks: "What exactly do you want to know?"

Simple [RAG](topic:rag) is the beginner. It searches once, takes what comes and writes. For many questions that's enough.

This page collects what experienced researchers do. Rephrase the question. Judge the hits and search again if they're no use. Read the summary first, then the chapter. Look at pages as a picture because the table only makes sense that way.

Every one of these tricks costs time and can itself go wrong. So don't install them all. Find out what your system fails at, and then take the matching one.
# how
### Which problem, which technique?
| Problem | Technique |
|---|---|
| Question and text use different words | **Rewriting**, **several wordings** (RAG-Fusion), **HyDE**: have an imagined answer written and search with it[^2212.10496] |
| Question has several parts | **Split** and answer separately |
| Very specific question | **Step back**: search for the general principle first |
| A piece makes no sense alone ("It rose by 3%") | **Contextual retrieval**: add a line of background to each piece before indexing |
| Small pieces found, context missing | **Parent and child**: search small, hand over large. **Window**: add the neighbouring sentences |
| Wrong hits | **Corrective RAG**: judge the hits, if necessary search again or on the web[^2401.15884] |
| Not every question needs a search | **Self-RAG**: the model decides when to look up and criticises itself[^2310.11511]. **Routing**: to the right source |
| Questions about the whole | **RAPTOR**: summaries of summaries, like a tree[^2401.18059]. **[GraphRAG](topic:knowledge-graphs)**: groups and reports[^2404.16130] |
| Facts spread over several documents | **Several rounds**, **graphs**, [agentic RAG](topic:agentic-rag) |
| Tables, diagrams, forms | **ColPali**: search page *images* without text recognition[^2407.01449] |
| Long, structured documents | **Along the structure**: the model reads the table of contents and leafs through, as with [PageIndex](tool:pageindex) |
| The answer may be wrong | **Check afterwards**: is every statement supported? |

How much can one such technique bring? Anthropic [reports](https://www.anthropic.com/engineering/contextual-retrieval) for contextual retrieval, in its own tests: searches that missed the right passage fell from 5.7% to 2.9%, and with a reranker on top to 1.9%. That's a gain in *finding*, not yet in the answers.

### A sensible order for extending
```steps
Measure: 50 real questions, and for each the passage that answers it.
Basics: Clean parsing, hybrid search, reranker.
Read errors: Sort 20 wrong answers by cause.
Choose: One technique against the most frequent cause.
Measure again: Keep it only if it helps noticeably.
```

### Combined patterns
**Modular RAG** builds from exchangeable parts. **Adaptive RAG** chooses by the difficulty of the question: no search, one, or several. **Cache-augmented** puts small collections completely into the [cache](topic:cache-engineering) and does without any search.

### Tools
[RAG Techniques](tool:rag-techniques) shows many of these methods as finished notebooks. [LightRAG](tool:lightrag), [KAG](tool:kag) and [GraphRAG](tool:graphrag) work with graphs (Microsoft now only [maintains](https://github.com/microsoft/graphrag) GraphRAG and no longer develops it), [RAG-Anything](tool:rag-anything) with mixed content, and [ColPali](tool:colpali-engine) with page images.
# maths
**Several wordings.** If a single search finds the right passage with probability $r$, and the searches were independent:

$$
1-(1-r)^m
$$

With $r=0.6$ and $m=3$ it would be $94\%$. In truth similar wordings fail at similar places. If half of the failures are shared (nobody finds it), the limit is $1-0.2=80\%$. It helps, but less than the formula promises.

**HyDE** searches not with the question but with the mean of imagined answers $\hat d_i$:

$$
v=\frac1n\sum_{i=1}^{n}E(\hat d_i),\qquad\hat d_i\sim P(\cdot\,|\,q)
$$

An answer, even a wrong one, resembles other *answers* more than a question does.

**Corrective RAG as a rule.** With a judged score $s$ of the best hit and two thresholds:

$$
\text{action}=\begin{cases}\text{answer}&s>\tau_1\\\text{both}&\tau_2\le s\le\tau_1\\\text{search elsewhere}&s<\tau_2\end{cases}
$$

**What the additional steps cost.** Simple: search 50 ms, reranking 100 ms, writing 2 s. With rewriting (0.6 s), judging (0.6 s) and a second search in 30% of cases (0.75 s), the average grows by

$$
0.6+0.6+0.3\cdot0.75=1.43\text{ s}
$$

Two thirds more waiting. That must be worth it for the answers.
# wrong
> Newer architectures beat simple ones.

Clean parsing, hybrid search and a reranker beat many an elaborate system. Extend only when your own test shows what's missing.
