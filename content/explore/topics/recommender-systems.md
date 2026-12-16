# plain
A good bookseller remembers what you bought and knows what other people like you enjoyed. Shops, video sites and news feeds do this for hundreds of millions of people at once.

The oldest trick uses no knowledge of the books at all. If people who liked A also liked B, and you liked A, show B. Nobody needs to know why.

Doing it at scale needs two steps. First, a quick and rough search narrows millions of items to a few hundred. Then a careful model puts those in order.

There is a catch. The system only sees what you did with the things it showed you. It learns from its own choices. If it never shows you jazz, it will never find out that you love it.
# how
```steps
Retrieve: From millions to a few hundred, in milliseconds.
Filter: Remove what is sold out, already seen or not allowed.
Rank: Score what is left with a rich model.
Arrange: Mix for variety, freshness and fairness.
Log: Record what was shown, not only what was clicked.
```

### Approaches
| Approach | Idea | Weak spot |
|---|---|---|
| **Popularity** | Show what everyone likes | The same for everybody. Always your baseline |
| **Content-based** | More like what you liked | No surprises |
| **Neighbourhood** | Similar people, or similar items | Slow when large, sparse data |
| **Matrix factorisation** | A short vector for each person and item[^10.1109/MC.2009.263] | New people and items |
| **Two towers** | Two networks turn person and item into vectors, then [nearest-neighbour search](topic:vector-databases) | Coarse |
| **Wide and deep** | Remembers rules and also generalises[^1606.07792] | Needs many features |
| **Large embedding models** | Huge tables of vectors for every category[^1906.00091] | Memory |
| **Sequence models** | Your history is a sentence, the next item is the next word | Needs long histories |
| **Generative** | Writes the identifier of the next item, piece by piece[^2305.05065] | Costly; new items need identifiers first |

### From ranking to writing
Since 2024 the largest platforms have been rebuilding their systems in the manner of language models. Each item gets a short code made from its content, a **semantic ID**, so that similar items have similar codes. A Transformer reads your history and writes the code of what comes next.
- **Meta** reported that such models keep improving as they grow, much as [language models do](topic:scaling-laws)[^2402.17152].
- **Kuaishou**'s OneRec puts retrieval and ranking into one model. In June 2025 it handled a quarter of the requests in the company's apps[^2506.13695].
- **YouTube** starts from a ready language model and teaches it the codes of its videos[^2510.07784].

All of this is the companies' own account, and the gains they report in live tests are often below one percent of time spent. At that scale it still pays. Most systems keep the steps above and use the new model for one of them.

### Signals
**Explicit** feedback is a rating: clear and rare. **Implicit** feedback is a click, a pause, a purchase: plentiful and ambiguous. Not clicking may mean "no" or "never saw it".

### The classic problems
- **Cold start.** Use descriptions, ask two or three questions, show popular items.
- **Position bias.** The first place gets clicks because it is first. Correct for it when training.
- **Feedback loops.** Reserve a little traffic for exploring, with [bandits](topic:reinforcement-learning).
- **Narrowing.** Measure variety and how much of the catalogue ever gets shown.

### Is it any good?
Offline, compare recall@k and NDCG on later data than you trained on. Then run a live **A/B test**, because the two often disagree. Think hard about the goal: a system that maximises clicks will find clickbait.

In the European Union, very large platforms must offer at least one version of each recommender that [doesn't rely on profiling you](https://www.springlex.eu/en/packages/dsa/dsa-regulation/article-38/).

[RecBole](tool:recbole) compares many published methods, and [Recommenders](tool:recommenders) has worked examples.
# maths
**Matrix factorisation.** Predict how person $u$ rates item $i$:

$$
\hat r_{ui}=\mu+b_u+b_i+p_u^\top q_i
$$

$\mu$ is the overall average, $b_u$ says this person rates high, $b_i$ that this item is liked, and the dot product measures how well the two fit. Minimise over the known ratings:

$$
\sum_{(u,i)}(r_{ui}-\hat r_{ui})^2+\lambda\big(\lVert p_u\rVert^2+\lVert q_i\rVert^2+b_u^2+b_i^2\big)
$$

**Size.** One million people, 100,000 items and vectors of length 64 need $1.1\times10^6\cdot64=70.4$ million numbers. The full table would have $10^{11}$ cells, nearly all empty.

**Training two towers.** In a batch of pairs, each person's own item should score higher than everyone else's:

$$
L=-\log\frac{e^{s(u,i)-\log Q(i)}}{\sum_{j\in\text{batch}}e^{s(u,j)-\log Q(j)}}
$$

Popular items turn up as wrong answers too often. Subtracting the log of their frequency $Q$ corrects that.

**Judging a list.** A hit at place $r$ counts $1/\log_2(r+1)$: first place 1, third place 0.5, seventh place 0.33. NDCG divides the total by that of the perfect order.
# wrong
> It knows what I like.

It knows what you click. People click on things they later regret, and enjoy things they were never shown. The difference between the two is the hardest open problem in the field.
