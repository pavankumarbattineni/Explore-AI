# plain
Imagine a map on which not cities but texts are marked. Complaints about late parcels lie close together, recipes are far away in another corner, and "Where is my order?" lands in the middle of the parcel complaints, though it doesn't contain the word "late".

An **embedding model** draws this map. It reads a text and gives its position as a list of numbers, usually several hundred to a few thousand. Similar meaning, near position.

Suddenly a computer can do things that were hard before. Find similar texts? Look at the neighbours. Sort into groups? Look for clusters. Spot something unusual? Look for loners.

It's the quiet foundation of nearly every AI search. But mind one thing: near on the map means "similar topic". It doesn't mean "is the answer to it".
# how
The difference from [word vectors](topic:embeddings): here a *whole text* gets one vector.

### How such a model is trained
```steps
Start: Take a pretrained language model, formerly BERT, today often a generative one.
Pairs: Collect things that belong together: question and answer, title and text.
Contrast: Pull pairs together and push everything else in the batch apart.
Make it hard: Add near misses that are similar but wrong.
Compress: Form one vector, from the average or the last word.
```

[Sentence-BERT](model:sentence-bert) made this practical in 2019[^1908.10084]. Later models were first trained on masses of naturally occurring pairs[^2212.03533]. Newer ones like [Qwen3 Embedding](model:qwen3-embedding) grow out of language models[^2506.05176].

### The variants
| Variant | Idea |
|---|---|
| **Matryoshka** | The first numbers are the most important, so vectors can be cut short[^2205.13147] |
| **With an instruction** | "Find the matching law for this question: …" |
| **Question and document separately** | Different prefixes, such as `query:` and `passage:` |
| **Multilingual** | Question in Hindi, document in English |
| **With images, sound and video** | Everything on the same map: a question in words finds a chart or a moment in a film. [Gemini](tool:gemini-api) Embedding 2 does this as a service[^2605.27295], [EmbeddingGemma 2](https://ai.google.dev/gemma/docs/embeddinggemma/model_card_2) with 740 million parameters on your own device |
| **Rounded numbers** | 1 byte or even 1 bit per number in place of 4 bytes. Much smaller, slightly less exact. Often followed by a second look at the best hits with full numbers |
| **Shared map, different sizes** | A large model for the documents, a small fast one for the questions. [Voyage](tool:voyage) offers a family like this |
| **Context before cutting** | Read the whole document first, then form a vector per piece, see [chunking](topic:chunking) |
| **Code** | Finds functions by description |
| **Sparse or per word** | See [retrieval](topic:retrieval) and [reranking](topic:reranking) |

### Choosing
1. Make a small test of 50 real questions with the right passages.
2. Try three or four models. The [MTEB](tool:mteb) leaderboard[^2210.07316] helps with the shortlist, not with the decision.
3. Compare hit rate, speed, vector length, languages, licence and permitted text length.

### Tools
[Sentence Transformers](tool:sentence-transformers) is the standard library, [FastEmbed](tool:fastembed) is light, and [Text Embeddings Inference](tool:text-embeddings-inference) serves models quickly. As a service there are [OpenAI](tool:openai-embeddings), [Voyage](tool:voyage) and [Jina](tool:jina-embeddings). [FlagEmbedding](tool:flagembedding) contains the BGE models.

### Typical mistakes
- Different models for documents and questions. The maps don't match.
- Forgetting the prefixes.
- Pieces that are too long. One vector for ten topics lies in between all of them.
- Expecting it to understand "not". "With nuts" and "without nuts" lie close together.
- Changing the model means calculating everything again.
# maths
**The training goal (InfoNCE).** For a question $q$, a matching text $d^+$ and others $d^-$, with similarity $s$ and temperature $\tau$:

$$
L=-\log\frac{e^{s(q,d^+)/\tau}}{e^{s(q,d^+)/\tau}+\sum_{d^-}e^{s(q,d^-)/\tau}}
$$

**What the temperature does.** Similarities $0.9$ (right), $0.7$ and $0.2$:

| $\tau$ | Share of the right one |
|---|---|
| 1 | 0.43 |
| 0.05 | 0.98 |

Cosine similarities lie only between $-1$ and $1$. Without a small $\tau$, the model could never get to a clear decision.

**Why near misses teach the most.** The gradient pushes away each wrong text with strength $p(d^-)/\tau$. At $\tau=0.05$, the one at $0.7$ has $p=0.018$, the one at $0.2$ has $p=8\cdot10^{-7}$. Texts that are far away anyway contribute nothing.

**Matryoshka** adds up the loss for several lengths:

$$
L_{\text{M}}=\sum_{m\in\{64,128,\dots,1024\}}L\big(q_{1:m},\,d_{1:m}\big)
$$

After cutting, normalise again. For 10 million texts with 4 bytes per number: 41 GB at 1,024 numbers, 10 GB at 256.

**Distance and cosine say the same** for vectors of length 1: $\lVert a-b\rVert^2=2-2\,a^\top b$.
# wrong
> High similarity means: this answers the question.

It means: it's about something similar. The text most similar to a question is often another question. That's why a [reranker](topic:reranking) is worthwhile.
