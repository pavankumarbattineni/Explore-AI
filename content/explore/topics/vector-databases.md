# plain
In the phone book you find Miller because you know how the name is spelled. Now search for "someone who lives near me, is about my age and also likes cycling". A phone book can't do that.

A **vector database** can. It stores points on a map with a thousand directions and answers just one question, very quickly: what's closest to this spot?

With a thousand points you can simply check them all. With a hundred million that takes too long. So the database builds shortcuts, much like roads: first the motorway into the right region, then the country road, then the alley. Very occasionally it misses a house. In return it answers in milliseconds.

Do you need one? Less often than sellers say. For a few hundred thousand entries an extension to your existing database will do.
# how
### The indexes
| Index | Idea | Strength | Price |
|---|---|---|---|
| **Flat** | Compare with all | Exact | Slow from about a million |
| **HNSW** | Walk through a graph in several layers[^1603.09320] | Fast and accurate | Much memory |
| **IVF** | Form groups, search only the nearest[^1702.08734] | Small, quick to build | Must be trained |
| **DiskANN** | Graph on the fast disk | Billions at low cost | Somewhat slower |
| **LSH** | Hashes where similar things collide | Simple, data streams | Less accurate |

### Saving memory
| Technique | Per number | Idea |
|---|---|---|
| **Half precision** | 16 bits | Nearly no loss |
| **8-bit integers** | 8 bits | Usually good |
| **Product quantisation** | Under 1 bit | Split the vector, and note the nearest pattern for each part[^10.1109/TPAMI.2010.57] |
| **Binary** | 1 bit | Only the sign, then check the best exactly. RaBitQ turns the vectors at random first and can say how large the error is at most[^2405.12497] |
| **[Matryoshka](topic:embedding-models)** | | Shorter vectors |

Usual pattern: coarse and small for searching, exact for re-sorting the best hundred.

### What matters in everyday use
Filters while searching, hybrid search with keywords, changing and deleting, separating customers, backups, memory requirements, price. Test the *filters* in particular: if only 1% of entries may be found, a simple graph search loses its way.

### Which one?
| Situation | Option |
|---|---|
| Already using Postgres | [pgvector](tool:pgvector), also with [pgvectorscale](tool:pgvectorscale) |
| A library in your program | [FAISS](tool:faiss)[^2401.08281], [hnswlib](tool:hnswlib) |
| Embedded, without a server | [LanceDB](tool:lancedb), [Chroma](tool:chroma), [zvec](tool:zvec) |
| A server of your own | [Qdrant](tool:qdrant), [Milvus](tool:milvus), [Weaviate](tool:weaviate) |
| Fully managed | [Pinecone](tool:pinecone), [turbopuffer](tool:turbopuffer) |
| Full-text search already there | [Elasticsearch](tool:elasticsearch), [OpenSearch](tool:opensearch), [Vespa](tool:vespa) |
| Document database already there | [MongoDB](tool:mongodb-vector), [Redis](tool:redis) |

Keep the original texts and the name of the embedding model somewhere else as well. Then you can move at any time. This isn't only theory: Chroma's hosted service [stops on 22 December 2026](https://www.trychroma.com/pricing), while the open-source database goes on. Its makers are [joining Replit](https://www.trychroma.com/blog/chroma-joins-replit).
# maths
**How much memory?** $n$ vectors with $d$ numbers of $b$ bytes:

$$
n\,d\,b:\quad10^6\cdot1024\cdot4=4.1\text{ GB}
$$

HNSW adds about $2M\cdot4$ bytes of links per vector. For $M=16$ that's 128 bytes, only 0.13 GB here. With small vectors this share counts for more.

**Product quantisation.** Split 1,024 numbers into $m=64$ parts of 16. For each part, learn 256 typical patterns and note only their number, 1 byte:

$$
64\text{ bytes in place of }4{,}096\;\Rightarrow\;\text{a factor of }64
$$

One million vectors then need 64 MB. The distance to a question is the sum of 64 values from a table prepared in advance: $\lVert q-x\rVert^2\approx\sum_{j=1}^{m}T_j[\text{code}_j(x)]$.

**What IVF saves.** One million vectors in 1,000 groups, of which the 10 nearest are searched:

$$
1{,}000+10\cdot1{,}000=11{,}000
$$

comparisons in place of 1,000,000, about 91 times fewer.

**Recall** measures what was missed: the share of the true $k$ nearest among the $k$ found. If 47 of 50 true neighbours were found in 5 test searches for the top 10, it's $94\%$. More groups or a wider search raise it and cost time. It's a dial, not a promise.

**Strange high dimensions.** For random points in $d$ dimensions, the spread of the distances relative to their average falls like $1/\sqrt d$. Everything is about equally far away. Search works only because *real* vectors have structure.
# wrong
> RAG needs a vector database.

A hundred thousand pieces also fit into a simple table in main memory and are searched completely in a few milliseconds. And sometimes good full-text search is enough.
