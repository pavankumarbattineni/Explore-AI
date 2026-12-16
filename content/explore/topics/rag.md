# plain
There are two kinds of exam. In one you may only use your memory. In the other the books lie on the table. In the second you'll write better answers and can also say on which page it's written.

Without help a language model always sits the first kind. It answers from memory, and where that fails it guesses, in the same confident tone.

**RAG**, retrieval-augmented generation, puts the books on the table. First a search looks for suitable passages in *your* documents. These are placed in front of the model along with the question. Then it writes the answer from them and names the sources.

That lets a model talk about things it was never trained on: your contracts, yesterday's price list, the handbook. Change a document, and the next answer is already right.
# how
```steps
Parse: Turn PDFs, web pages and tables into clean text.
Cut: Divide it into meaningful pieces.
Index: Store words and meaning vectors, with source, date and permissions.
Rewrite: Turn the question into a good search, if necessary.
Search: By words and by meaning, only in what this person may see.
Rerank: Let a more precise model sort the hits.
Write: Answer only from the passages, with references.
Admit: If nothing suitable was found, say so.
```

The name comes from a paper in 2020[^2005.11401]. REALM had shown just before that a model can *learn* to look things up[^2002.08909].

### The components in detail
[Document processing](topic:document-processing), [chunking](topic:chunking), [embeddings](topic:embedding-models), [search](topic:retrieval), [databases](topic:vector-databases), [reranking](topic:reranking) and [testing](topic:rag-evaluation) each have their own page. Where the simple chain isn't enough, go to [advanced RAG](topic:advanced-rag).

### Stages of development
| Stage | What it can do |
|---|---|
| **Naive** | Cut, search, answer |
| **Solid** | Both kinds of search, reranking, sources, permissions |
| **Advanced** | Rewrites questions, checks hits, uses structure |
| **[Agentic](topic:agentic-rag)** | The model decides for itself what to look up, and how often |

### Where it breaks
| Symptom | Probable cause |
|---|---|
| "That isn't in there", but it is | The search didn't find it. Most common case |
| Half an answer | The piece was cut in the wrong place |
| Wrong number from a table | Poor parsing |
| Old rule quoted | No date, old version in the index |
| Right passage, wrong answer | Too much around it, or misread |
| Questions about everything ("Which topics occur?") | Search finds passages, not overviews. See [knowledge graphs](topic:knowledge-graphs) |

### RAG, long window or fine-tuning?
| | Good when |
|---|---|
| **[Long window](topic:long-context)** | A few documents that fit in completely |
| **RAG** | Many documents, changes, sources, permissions |
| **[Fine-tuning](topic:supervised-fine-tuning)** | The *manner* should change, not the knowledge |

### Ready-made or your own?
[Gemini Notebook](tool:notebooklm), formerly NotebookLM, and [AnythingLLM](tool:anythingllm) work at once. [Dify](tool:dify), [RAGFlow](tool:ragflow), [FastGPT](tool:fastgpt) and [MaxKB](tool:maxkb) are platforms, [Onyx](tool:onyx) and [Glean](tool:glean) search whole companies. [LlamaIndex](tool:llamaindex) and [Haystack](tool:haystack) are for building your own.

### Safety
Filter by permissions *before* the search, not afterwards. And treat documents as data: they can contain hidden orders to the model.
# maths
**As a sum over passages.** The model weighs passages $z$ by how well they fit the question $x$:

$$
P(y|x)\approx\sum_{z\,\in\,\text{top-}k}P(z|x)\,P(y|x,z)
$$

In practice all $k$ passages are usually placed in one prompt, and the model weighs them itself.

**The chain is only as strong as its links.** If search finds the right passage with $r=0.80$ and the model answers correctly from it with $g=0.95$:

$$
r\cdot g=0.76
$$

| Improvement | Result |
|---|---|
| Better model, $g$ to $0.99$ | 0.79 |
| Better search, $r$ to $0.95$ | 0.90 |

That's why it's nearly always worth looking at the search first.

**How many passages?** More of them raise the chance of a hit but also distract and cost. If each place in the list contains the right passage with falling probability, say $0.50,\,0.15,\,0.08,\,0.05,\,0.03$, then $k=1$ finds 50%, $k=3$ 73% and $k=5$ 81%. The next five bring perhaps 5 points more at twice the length. A [reranker](topic:reranking) moves probability to the front, so that fewer passages suffice.

**Cost per question** with 5 passages of 500 tokens: 2,500 tokens of input in place of, say, 2 million for the whole collection, 800 times less.
# wrong
> With RAG the model no longer makes things up.

It does so less often. It can still misread, mix passages, or answer although nothing suitable was found. Ask for sources and check that they support the claim.
