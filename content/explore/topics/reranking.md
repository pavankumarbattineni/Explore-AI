# plain
A company receives 500 applications. Nobody reads them all thoroughly. Someone skims them, puts 50 on a pile, and only those are read carefully.

Good search works in two stages too. First, a fast method fishes a hundred candidates out of millions. It's coarse: it knows each text only as a point on a map. Then comes the **reranker**. It takes the question and *one* text, reads both together, word against word, and asks: does this really answer it?

That's far more accurate, and far too slow for millions of texts. For a hundred it takes the blink of an eye.

If you've already built a search and want to improve it with little effort, this is usually the first thing to try.
# how
### The kinds
| Kind | How it reads | Accuracy | Speed |
|---|---|---|---|
| **Bi-encoder** (the first stage) | Question and text separately | Medium | Millions |
| **Cross-encoder** | Both together[^1901.04085], like [monoBERT](model:monobert) | High | Around a hundred per question |
| **Late interaction** | Separately, but a vector per word, like [ColBERT](model:colbert)[^2004.12832] | High | Thousands |
| **Language model, single** | "Does this fit? yes or no", uses the probability[^2506.05176] | High | Tens |
| **Language model, as a list** | Put 20 texts in order | Very high | Slow |
| **Language model, in pairs** | Which of two is better? | Very high | Slowest |
| **Rules** | Newer, own department, popular | | Immediately |

### The funnel
```steps
Search: 100 to 200 candidates by words and by meaning.
Merge: Remove duplicates.
Rerank: Score each one together with the question.
Cut: Keep only those above a threshold, at most 3 to 10.
Arrange: The best at the front or the end of the prompt, not in the middle.
```

### Settings
- **How many candidates?** Start with 50 to 100. More helps only if the right one is often missing.
- **The threshold** matters as much as the order. It allows the answer "nothing suitable".
- **Variety (MMR):** don't choose five almost identical passages.
- **Length:** older rerankers read only about 512 tokens and silently cut off the rest. Current ones from [Cohere](https://docs.cohere.com/docs/rerank) and [Voyage](https://docs.voyageai.com/docs/reranker) take 32,000. Check it for yours.
- **Your own data:** a few thousand examples of question, right and nearly right text improve one noticeably.

### Tools
Open: [FlagEmbedding](tool:flagembedding) with the BGE rerankers, [Sentence Transformers](tool:sentence-transformers), [RAGatouille](tool:ragatouille) for ColBERT, and [rerankers](tool:rerankers) as a common interface. As a service: [Cohere](tool:cohere-rerank), [Voyage](tool:voyage) and [Jina](tool:jina-embeddings). Jina's weights can be downloaded too, but [not for commercial use](https://huggingface.co/jinaai/jina-reranker-v3). Some newer ones also follow an instruction such as "prefer the most recent contract".

### Limits
It costs tens to hundreds of milliseconds. And it can only sort what the search found. If the right passage isn't among the hundred, the best reader is no help.
# maths
**A cross-encoder** gives one number for the pair, which a sigmoid turns into a probability:

$$
s(q,d)=w^\top h_{\text{[CLS]}}(q\oplus d),\qquad P(\text{fits})=\sigma(s)
$$

Every word of the question can look at every word of the text in all layers. This is the source of the accuracy, and the reason nothing can be calculated in advance.

**Late interaction (MaxSim)** calculates the document vectors in advance and compares word by word:

$$
s(q,d)=\sum_{i\in q}\max_{j\in d}\;q_i^\top d_j
$$

Example with two question words and three text words:

| | $d_1$ | $d_2$ | $d_3$ |
|---|---|---|---|
| $q_1$ | 0.2 | **0.9** | 0.1 |
| $q_2$ | **0.7** | 0.3 | 0.4 |

$s=0.9+0.7=1.6$. Each question word finds its best counterpart.

**The bill for time.** One million texts: comparing vectors takes milliseconds. A cross-encoder with 2 ms per pair would need 2,000 seconds. For 100 candidates it's 0.2 s, and in a batch on the GPU often less than 50 ms.

**Variety (MMR).** Choose one after another, with $S$ as those already chosen:

$$
\arg\max_{d\notin S}\;\lambda\,s(q,d)-(1-\lambda)\max_{d'\in S}s(d,d')
$$

With $\lambda=0.7$, a copy ($s=0.90$, similarity to the chosen one $0.98$) gets $0.63-0.29=0.34$. Another passage with $s=0.80$ and similarity $0.40$ gets $0.56-0.12=0.44$ and wins.
# wrong
> With a good embedding model you don't need one.

The two do different jobs. A point on a map can't know which question will be asked later. Reading both together remains one of the most dependable improvements.
