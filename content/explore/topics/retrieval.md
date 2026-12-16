# plain
You ask a librarian: "Do you have the one about the lonely lighthouse keeper?" You don't remember the title. A good librarian finds it anyway, because they know what books are *about*.

You ask another one: "Order number KX-4471." Here understanding is useless. Somebody has to look for exactly these characters.

Those are the two great kinds of search. One matches **words**, the other matches **meaning**. The first has been around for fifty years and is excellent with names, codes and rare terms. The second came with neural networks and also finds "car" when you type "automobile".

For a long time people argued over which is better. The answer is dull and useful: take both, and combine the lists.
# how
```lab
retrieval
```

### The families
| Family | How it works | Strong with |
|---|---|---|
| **Keywords (BM25)** | Rare words count more, repetitions less and less[^10.1561/1500000019] | Names, codes, technical terms |
| **Dense** | One [meaning vector](topic:embedding-models) per text, as in [DPR](model:dpr)[^2004.04906] | Paraphrases, other languages |
| **Learned sparse** | SPLADE: a network weights words and adds related ones[^2107.05720] | Both, and explainable |
| **Late interaction** | One vector per word, see [reranking](topic:reranking) | Precise details |
| **Hybrid** | Several at once, lists merged | Nearly always the best start |

That rare words say more was recognised in 1972[^10.1108/eb026526], and it still holds.

Keyword search is anything but outdated. A study from 2026 gave several methods the same questions and let the collection grow 450-fold. From about 10 million tokens on, plain BM25 was the most accurate, ahead of dense search and of search with graphs[^2607.26497]. And one vector per text has a limit in principle: with a fixed length it can't express every possible combination of matching documents, however well it was trained[^2508.21038].

### Merging lists
- **Reciprocal rank fusion (RRF):** only the rank counts. Simple and robust.
- **Weighted scores:** finer, but the scales must be made comparable.
- **[Reranker](topic:reranking):** a model decides on the combined list.

### Finding neighbours quickly
Comparing with every vector is exact and slow. Approximate methods are a thousand times faster and miss a few: HNSW walks through a graph[^1603.09320], IVF searches only in nearby groups, and compression makes billions possible[^1702.08734]. More on the page about [vector databases](topic:vector-databases).

### Improving the question
Correct spelling, resolve pronouns ("and what does *it* cost?"), add synonyms, split into sub-questions, or have an imagined answer written and search with that (HyDE). See [advanced RAG](topic:advanced-rag).

### Don't forget the filters
Date, department, language, permissions. Often a filter achieves more than a better model: those who ask for the 2026 price list don't want 2023's.

### Tools
[Elasticsearch](tool:elasticsearch), [OpenSearch](tool:opensearch), [Vespa](tool:vespa) and [Azure AI Search](tool:azure-ai-search) can do both kinds. [Meilisearch](tool:meilisearch) and [Typesense](tool:typesense) are quick to set up, and [ParadeDB](tool:paradedb) brings BM25 to Postgres. [FAISS](tool:faiss) and [hnswlib](tool:hnswlib) are libraries for vectors.
# maths
**BM25** for a question $q$ and document $d$ with length $|d|$:

$$
\sum_{t\in q}\underbrace{\ln\Big(1+\frac{N-n_t+0.5}{n_t+0.5}\Big)}_{\text{rarity}}\cdot\frac{f\,(k_1+1)}{f+k_1\big(1-b+b\,\frac{|d|}{\text{avg}}\big)}
$$

$f$ is how often the word occurs in $d$, $n_t$ how many of the $N$ documents contain it. Usually $k_1=1.2$ and $b=0.75$.

**Rarity.** With $N=10{,}000$: a word in 10 documents weighs $6.86$, one in half of them $0.69$.

**Saturation,** for a document of average length:

| Occurrences $f$ | 1 | 2 | 10 | ∞ |
|---|---|---|---|---|
| Factor | 1.00 | 1.38 | 1.96 | 2.20 |

The tenth mention adds hardly anything. Repeating a word a hundred times doesn't push a text to the top.

**Dense search** compares directions:

$$
s(q,d)=\frac{q^\top d}{\lVert q\rVert\,\lVert d\rVert}
$$

**Rank fusion:**

$$
\text{RRF}(d)=\sum_{r}\frac{1}{60+\text{rank}_r(d)}
$$

Ranks 1 and 3 give $\frac1{61}+\frac1{63}=0.0323$. First place in one list and absent from the other gives only $0.0164$. Those who are good in *both* win.
# wrong
> Vector search has replaced keyword search.

For part numbers, names and rare technical terms plain BM25 often wins. And vector search always returns *something*, even if nothing fits. Set a threshold.
