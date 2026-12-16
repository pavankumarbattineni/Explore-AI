# plain
Tear a recipe across the middle. On one half are the ingredients, on the other what to do. Neither half helps anyone.

Documents have to be torn up, all the same. A search works with pieces, because a 200-page book as a *single* hit would be useless. The question is only where to tear.

Cut every 500 words, and you'll sometimes cut straight through a thought. Cut at the headings, and you get whole sections, but some are three lines long and others thirty pages.

The rule that nearly always helps is simple: a piece should make sense to someone who reads *only* this piece. If it says "It rose by 3%", that person asks: what did? So either the cut was in the wrong place, or a line of explanation is missing.
# how
### The methods
| Method | Cuts… | Remarks |
|---|---|---|
| **Fixed length** | every $n$ tokens, with some overlap | The yardstick. Quick to do |
| **Recursive** | at paragraphs, otherwise at sentences, otherwise at words | A good standard |
| **By structure** | at headings, list items, table borders | Best for well-made documents |
| **By syntax** | at functions and classes | For [program code](topic:code-generation) |
| **Semantic** | where the topic changes, measured with [embeddings](topic:embedding-models) | More work, not always better |
| **Single statements** | a model splits it into independent facts[^2312.06648] | Precise, expensive |
| **By a model** | where a language model thinks it sensible | Expensive |
| **By page** | one page, one piece | For slides and forms |

A comparison of eight methods from 2026 came to a sober result: the costly ones rarely brought a steady gain over simple cutting, and which one won changed with the collection and the embedding model[^2608.16586].

### Giving pieces their context back
| Technique | Idea |
|---|---|
| **Parent and child** | Search for small pieces, hand over the whole section |
| **Sentence window** | Search for one sentence, hand over its neighbours too |
| **Heading path** | Put "Handbook > Leave > Parental leave" in front |
| **Contextual** | A model writes one line of background for each piece |
| **Late chunking** | Let the model read the *entire* document first, and only then form a vector per piece. Each one then knows its surroundings[^2409.04701] |

### Choosing a size
| Small (100 to 250 tokens) | Large (800 to 1,500) |
|---|---|
| Precise hits | More context |
| Facts, questions and answers | Explanations, contracts |
| Loses the thread | One vector for several topics gets blurred |

A good start: along the structure, 300 to 800 tokens, 10% overlap. Then test with real questions. See [evaluating RAG](topic:rag-evaluation).

### Special cases
- **Tables:** never cut through them. If they're too long, repeat the header row in every piece.
- **Lists** stay with the sentence that introduces them.
- **Always include:** title, section, page, date, source, permissions.

### Tools
[Chonkie](tool:chonkie), the [LangChain splitters](tool:langchain-text-splitters), [semantic-text-splitter](tool:semantic-text-splitter) and [Unstructured](tool:unstructured), which cuts along the recognised layout.
# maths
**How many pieces?** For $T$ tokens, length $c$ and overlap $o$:

$$
n=\Big\lceil\frac{T-o}{c-o}\Big\rceil
$$

For $T=10{,}000$, $c=500$, $o=50$: $\lceil9950/450\rceil=23$. Without overlap it would be 20, so 15% more storage.

**What overlap is good for.** A statement of $s$ tokens lies at a random place. Without overlap it's cut through with probability about $\frac{s-1}{c}$. For $s=40$ and $c=500$ that's 8%. With $o\ge s-1$ there's always one piece that contains it whole.

**Why large pieces get blurred.** Suppose a piece contains $k$ topics with vectors $t_i$ of length 1 at right angles, and its vector is their average, normalised again. Then its similarity to a question about one of them is

$$
\cos\Big(t_1,\;\sum_it_i\Big)=\frac1{\sqrt k}
$$

With one topic $1$, with four topics only $0.5$. A short piece about something roughly similar then overtakes the long one that contains the answer.

**Finding a change of topic.** Compare neighbouring sentences, $d_i=1-\cos(e_i,e_{i+1})$, and cut where $d_i$ lies above the 95th percentile of all distances.
# wrong
> Semantic chunking is always the best.

Cutting at headings is often just as good, and costs nothing. Which method wins depends on your documents, and 50 test questions will tell you within an hour.
