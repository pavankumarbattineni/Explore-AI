# plain
Put words on a map. "Coffee" lands near "tea". "Monday" lands near "Tuesday". "Lawyer" is far away from both. Nobody draws this map. It comes from one observation: words that keep the same company mean similar things.

You can test it yourself. "She poured a cup of *tezgüno* and added milk." You have never seen the word, but you already know roughly what it is.

Around 2013 this became easy and fast. A tiny network read billions of words and tried to guess each word's neighbours. The by-product was a list of a few hundred numbers for each word: its place on the map. Directions on the map had meaning too. The step from "man" to "woman" is close to the step from "king" to "queen".

There was one flaw. Each word got exactly one place. The bank of a river and the bank with your money sat on the same spot.
# how
```lab
embedding-map
```

All of these methods rest on the **distributional hypothesis**: you know a word by the company it keeps.

| Method | How it learns |
|---|---|
| **Co-occurrence matrix + SVD** | Count neighbours in a giant table, then compress it |
| **[Word2Vec](model:word2vec), skip-gram** | From a word, predict its neighbours[^1301.3781] |
| **Word2Vec, CBOW** | From the neighbours, predict the word. Faster, weaker on rare words |
| **[GloVe](model:glove)** | Fit vectors so that dot products match the logarithm of the counts[^10.3115/v1/D14-1162] |
| **[fastText](model:fasttext)** | A word is the sum of its letter groups, so unseen words get a vector too[^1607.04606] |

### The tricks that made it fast
- **Negative sampling.** Don't score all 100,000 words. Score the true neighbour and a handful of random ones[^1310.4546].
- **Subsampling.** Skip most occurrences of "the" and "of". They say little.
- **Window size.** Two words to each side give vectors that capture grammar. Ten give topics.
- **Phrases.** Join "New York" into one unit first.

### Using them
Average the vectors of a text for a quick [classifier](topic:classical-nlp). Find synonyms by cosine similarity. Start a small network with them if you have little data. The same trick works for anything that comes in sequences: songs in playlists, products in baskets (item2vec), places in journeys, nodes in a graph (node2vec).

### What they absorb
The vectors repeat the text's habits, including its prejudices. A well-known study of vectors made from news articles completed "man is to computer programmer as woman is to" with "homemaker"[^1607.06520]. Subtracting the direction hides some of it and doesn't remove it. See [bias](topic:bias-fairness).

### Their successors
[Contextual embeddings](topic:contextual-embeddings) gave each *occurrence* its own vector. [Embedding models](topic:embedding-models) do it for whole sentences and documents. [Gensim](tool:gensim) still trains the classic kind in minutes.
# maths
**Skip-gram** wants the probability of neighbour $o$ given centre word $c$. Each word has two vectors, $v$ as centre and $u$ as neighbour:

$$
P(o|c)=\frac{e^{u_o^\top v_c}}{\sum_{w\in V}e^{u_w^\top v_c}}
$$

The sum runs over the whole vocabulary for every training step. **Negative sampling** turns it into a few yes-or-no questions: is this a real neighbour or noise?

$$
L=-\log\sigma(u_o^\top v_c)-\sum_{k=1}^{K}\log\sigma(-u_{w_k}^\top v_c)
$$

With $K=5$ that is six dot products in place of 100,000.

**What it really learns.** At the optimum,

$$
u_o^\top v_c=\log\frac{P(o,c)}{P(o)\,P(c)}-\log K
$$

The first term is the *pointwise mutual information*: how much more often two words meet than chance would have it. Levy and Goldberg [showed this in 2014](https://papers.nips.cc/paper/5477-neural-word-embedding-as-implicit-matrix-factorization). So the clever network and the old counting table are two roads to the same place.

**Why analogies work at all.** If "king" meets a word $w$ as often compared with "queen" as "man" does compared with "woman", then the differences of logarithms are equal:

$$
v_{\text{king}}-v_{\text{queen}}\approx v_{\text{man}}-v_{\text{woman}}
$$

Rearranged: $v_{\text{king}}-v_{\text{man}}+v_{\text{woman}}\approx v_{\text{queen}}$.
# wrong
> King minus man plus woman is queen, and such sums always work.

They work for some relations and fail for many. The usual demonstrations also leave the input words out of the results. Without that rule, the nearest word to the answer is often just "king".
