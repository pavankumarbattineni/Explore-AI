# plain
You are what you read. Ten thousand copies of the same advert teach you less than one good textbook.

A language model reads more in a few weeks than a thousand people could in their lives. Where does all that come from? Mostly from the public web, and the web is a mess: menus, spam, machine-written filler, the same news story four hundred times. Between it lie the treasures: explanations, discussions, manuals, literature.

So the most important work happens before any training starts. Teams throw away most of what was collected, remove copies, and decide how much of each kind the model should read. How much code? How much Hindi? How many textbooks?

These choices shape what the model will be good at, how it speaks and whom it overlooks. Companies talk gladly about the size of their models and very little about their data. In the EU they now have to say at least a little.
# how
```steps
Collect: Web crawls such as Common Crawl, plus books, code, papers, forums and licensed archives.
Extract: Keep the main text and drop menus, adverts and markup. Read scanned pages with text recognition.
Identify: Determine the language, and sort by type of document.
Filter: Remove spam, filler and harmful content by rules and by small quality models.
Deduplicate: Remove exact copies, near copies and repeated passages.
Protect: Remove personal data, and respect opt-outs and licences.
Decontaminate: Remove test questions that will be used for evaluation.
Mix: Decide the share of each source, and how it changes during training.
```

### The techniques
| Task | How it's done |
|---|---|
| **Quality, by rules** | Length, share of symbols, repeated lines, stop words |
| **Quality, by model** | A small classifier scores "is this educational?" or "does it look like a good reference text?" |
| **Near copies** | MinHash and LSH on overlapping word groups |
| **Copies in meaning** | Compare [embeddings](topic:embedding-models) |
| **Mixing** | Fixed shares, or shares learned from small test runs |
| **Order** | Harder or cleaner material towards the end |

[FineWeb](tool:hf-datasets) and DCLM published complete recipes[^2406.17557][^2406.11794]. They show that better filtering can be worth as much as several times the computing power. The Pile[^2101.00027] and Dolma[^2402.00159] are earlier open collections. The Common Pile holds 8 terabytes of text that is in the public domain or openly licensed. Two models with 7 billion parameters trained on it keep up with Llama 1 and 2 of that size, as its authors report[^2506.05209].

### Tools
[Common Crawl](tool:common-crawl) supplies raw web pages, [Trafilatura](tool:trafilatura) extracts the text, and [olmOCR](tool:olmocr) reads PDFs. [datatrove](tool:datatrove), [NeMo Curator](tool:nemo-curator) and [Data-Juicer](tool:data-juicer) run whole pipelines.

### What makers must disclose
In the EU, providers of general-purpose models have had to publish a [summary of their training content](https://digital-strategy.ec.europa.eu/en/faqs/template-general-purpose-ai-model-providers-summarise-their-training-content) on a fixed form since August 2025. Since August 2026 the EU's AI Office can impose fines. Models released before the rule have until August 2027. See [AI policy](topic:ai-policy).

### Where it gets difficult
- **Contamination.** If the exam questions were in the reading material, the exam proves nothing. See [benchmarks](topic:llm-evaluation).
- **Filters have taste.** They may throw out dialects, informal language and small communities.
- **Consent and copyright** are argued in court in several countries. See [copyright](topic:copyright-consent).
- **Supply is finite.** One estimate from 2024 expects that models will have used the whole stock of public human text at some point between 2026 and 2032[^2211.04325].
- **Poisoning.** Anyone can put a web page online, hoping that a model reads it. In experiments, 250 prepared documents were enough to plant a hidden trigger, however large the rest of the data was. The models tested had up to 13 billion parameters, and the planted trigger was a simple one[^2510.07192].
# maths
**How alike are two texts?** Cut both into overlapping groups of words, sets $A$ and $B$. The Jaccard similarity is

$$
J(A,B)=\frac{|A\cap B|}{|A\cup B|}
$$

**MinHash.** Comparing billions of texts in pairs is impossible. Apply a random hash to all elements and keep only the smallest value. Then

$$
P\big(\min h(A)=\min h(B)\big)=J(A,B)
$$

because every element of $A\cup B$ is equally likely to be the smallest, and the two minima agree exactly when that element lies in both sets. With 100 hashes you get a short fingerprint whose share of matches estimates $J$.

**LSH.** Split the fingerprint into $b$ bands of $r$ values each. Two texts become candidates if at least one band agrees completely:

$$
P(\text{candidate})=1-(1-J^r)^b
$$

With $b=20$, $r=5$: for $J=0.8$ this is $99.96\%$, for $J=0.4$ only $18.6\%$. Close copies are nearly always found, and different texts are seldom compared.
# wrong
> More data is always better.

Better data often beats more data. A model trained on a carefully filtered part regularly overtakes one trained on everything, at the same cost.
