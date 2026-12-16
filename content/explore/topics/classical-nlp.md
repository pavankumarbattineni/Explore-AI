# plain
Before the large models, language was handled one small step at a time. Split the text into words. Decide which are nouns. Find the names. Count what appears often here and rarely elsewhere. Then learn from the counts.

It sounds crude next to a chatbot. But it is quick, cheap and transparent. You can see exactly why a message was marked as spam: these five words.

A small program of this kind reads a million documents overnight on an ordinary computer. Asking a large model to do the same would take far longer and cost a great deal more.

So these methods didn't vanish. They sit in search engines, in filters and in the preparation of the very data that large models learn from.
# how
```steps
Split: Cut the text into sentences and words.
Normalise: Lower-case, and reduce words to a base form.
Tag: Mark nouns, verbs and the rest.
Parse: Find who did what to whom.
Extract: Pick out names, dates and amounts.
Learn: Classify, cluster or search with the result.
```

### The techniques
| Technique | What it does |
|---|---|
| **Stemming** | Cuts off endings: "running" becomes "run" |
| **Lemmatisation** | Looks up the base form: "ran" becomes "run" too |
| **Bag of words, n-grams** | Counts words, or short runs of words |
| **TF-IDF** | Weighs a word by how rare it is elsewhere[^10.1108/eb026526] |
| **BM25** | TF-IDF refined; still the standard for [keyword search](topic:retrieval) |
| **Part-of-speech tagging** | Labels each word's role |
| **Dependency parsing** | Draws the grammar as a tree |
| **Named entity recognition** | Finds people, places, companies, dates |
| **Coreference** | Works out who "she" is |
| **Topic models** such as LDA | Finds groups of words that occur together |
| **Conditional random fields** | Label a sequence while respecting neighbours |
| **[Word vectors](topic:word-embeddings)** | Put similar words close together |

A typical strong system around 2016 joined word vectors, an [LSTM](topic:lstm-gru) and a conditional random field to find names in text[^1603.01360]. Today a small [encoder](topic:encoder-models) usually does that job. Some, such as GLiNER, find any kind of name you describe, without training for it[^2311.08526].

### Small pipeline or large model?
| Choose the small pipeline when | Choose a large model when |
|---|---|
| There are millions of texts | There are thousands |
| The task is fixed | The task changes weekly |
| Every decision must be traceable | Wording is varied and subtle |
| Text may not leave the building | You have no labelled examples |

A good compromise: let a large model label a few thousand examples, check them, and train a small model on those. That is a form of [distillation](topic:distillation).

### Tools
[spaCy](tool:spacy) is fast and made for real use. [NLTK](tool:nltk) is good for learning. [Stanza](tool:stanza) covers many languages, [Flair](tool:flair) labels sequences and [Gensim](tool:gensim) does topics, though it now gets only bug fixes.
# maths
**TF-IDF.** For term $t$ in document $d$, with $N$ documents of which $\text{df}(t)$ contain the term:

$$
\text{tf-idf}(t,d)=\text{tf}(t,d)\cdot\log\frac{N}{\text{df}(t)}
$$

In 10,000 documents, "the" is in all of them: weight $\log1=0$. "Enzyme" is in 50: weight $\ln200=5.3$ per occurrence.

**BM25** adds two corrections, for repetition and for length:

$$
\sum_{t\in q}\text{IDF}(t)\cdot\frac{f(t,d)\,(k_1+1)}{f(t,d)+k_1\big(1-b+b\frac{|d|}{\text{avg}}\big)}
$$

With $k_1=1.5$ in a document of average length, one occurrence gives a factor of $1$, three give $1.67$ and a hundred give $2.46$. It never passes $2.5$. Repeating a word fifty times doesn't make a document fifty times as relevant.

**Labelling a sequence.** A conditional random field scores a whole row of labels $y$:

$$
P(y|x)=\frac1{Z(x)}\exp\Big(\sum_t\big[e(y_t,x,t)+a(y_{t-1},y_t)\big]\Big)
$$

$e$ says how well a label fits the word and $a$ how well two labels follow each other. That second part learns that "inside a name" can't come before "start of a name".
# wrong
> Language models made all of this pointless.

For high volumes, fixed tasks and strict budgets, a small pipeline can be thousands of times cheaper and is easier to check. And keyword search remains half of most good [retrieval systems](topic:rag).
