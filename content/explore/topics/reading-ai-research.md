# plain
A film trailer shows the best scenes. The abstract of a paper does the same.

That isn't cheating. It's advertising for good work. But you should know which questions to ask. "Our method is 20% better." Better than what? At which task? Measured how often?

You don't need to understand every formula to read a paper with profit. Most of it is in three places: in the main table, in the section where they take parts of their own method *away*, and in the paragraph on limitations, which is often at the very back and very honest.

You need a quarter of an hour. After that you know whether the paper deserves an evening.
# how
### Fifteen minutes
```steps
Abstract: What exactly is claimed? Write it down in one sentence.
Pictures: Look at all the figures and tables with their captions.
Main table: Compared with whom? Are the others current, and equally well tuned?
Taking away: Which part brings the gain (ablation)?
Limits: What do they admit themselves?
Verdict: Believe it, try it out, or put it aside?
```

### Warning signs
| Sign | What's behind it |
|---|---|
| Comparison with **old or weak** methods | The competitor wasn't allowed to run properly |
| **Only one** run | Might have been luck |
| Larger model, more data, *and* a new idea | What helped? |
| "Up to 10 times" | In the best case. What about the average? |
| Only **their own** test | Built to fit the method |
| Axis **doesn't begin at zero** | Small gaps look huge |
| Test could be **in the training data** | See [evaluation](topic:llm-evaluation) |
| No code, no details | Can't be checked |
| **Sources that don't exist** | Written by an AI and not read through. Look up two or three |

### Good signs
Several runs with a range. Ablations. A simple baseline that's beaten. Examples where the method *fails*. Code and weights. Somebody else has confirmed it.

### What kind of text is it?
| Text | Reviewed? |
|---|---|
| **Preprint** (arXiv) | No. Only checked roughly. In September 2026 over 40,000 arrived in one month, twice as many as two years before, and AI tools are one reason. Since October each person may submit [at most two a month](https://blog.arxiv.org/2026/10/01/updated-rate-limit-policy/) |
| **Conference, journal** | By 2 to 4 experts. Finds some errors, not all |
| **Technical report** by a company | No. Often important, with gaps |
| **Blog post** | No. Sometimes the clearest explanation |
| **Survey** | A good starting point in a new field |

### Reading a model card
Model cards were proposed in 2018 as a short package leaflet for models[^1810.03993], datasheets as the counterpart for data sets[^1803.09010].

| Question | Why |
|---|---|
| What's it intended for, and what *not*? | Limits of the warranty |
| Which data, up to when? | Knowledge, rights, bias |
| Results by **group** and language? | The average conceals, see [fairness](topic:bias-fairness) |
| Known faults? | If they're missing, nobody looked |
| Safety tests, by whom? | Their own or independent |
| Licence? | Are you allowed to use it? |
| **What's missing?** | Often the most important information |

### Where to begin?
Read a *survey* or a good explanation first, then the original. Annotated papers with code, such as [these](tool:annotated-papers), show every formula next to its line. [Semantic Scholar](tool:semantic-scholar) finds what cites a paper, [alphaXiv](tool:alphaxiv) has discussions beside it, and [Elicit](tool:elicit) and [Consensus](tool:consensus) search many at once. Keep a list: claim, evidence, my doubt. And have an AI explain it to you, but check figures against the original.
# maths
**Relative or absolute?** "20% better" can mean:

| From | To | Relative | Absolute |
|---|---|---|---|
| 10% | 12% | +20% | 2 points |
| 50% | 60% | +20% | 10 points |
| 99.0% | 99.2% | 20% **fewer errors** | 0.2 points |

All three are correct. Only the absolute figures let you judge.

**One run proves little.** Five runs each:

- New: 71.2, 73.8, 70.9, 74.1, 72.5. Mean 72.5, standard deviation 1.46
- Old: 70.8, 72.9, 71.5, 73.0, 70.3. Mean 71.7, standard deviation 1.22

Difference 0.8, uncertainty

$$
\sqrt{\frac{1.46^2}5+\frac{1.22^2}5}=0.85
$$

That's less than one standard error: no evidence at all. But someone who reports only the best run writes "74.1 against 70.3".

**Trying often enough always finds something.** If you test 20 variants that all do nothing, at a threshold of 5% at least one looks "significant" with

$$
1-0.95^{20}=64\%
$$

**Ablation.** The full method gives 80, without part A 79.5, without part B 74, without both 73. Part B carries almost the whole gain (6 points), A hardly anything (0.5). Perhaps B alone would have been the better paper.

**How surprising is the claim?** If one in ten bold new ideas is right, a study finds real effects with 80% and false ones with 5%, a positive result is true with

$$
\frac{0.1\cdot0.8}{0.1\cdot0.8+0.9\cdot0.05}=64\%
$$

After an independent confirmation it's 97%. This is why repetition is worth more than a second table.
# wrong
> "State of the art" means it's the best method.

It means: highest number, on this table, on that day. Whether it works on your task, with your data and at a bearable cost, is another question.
