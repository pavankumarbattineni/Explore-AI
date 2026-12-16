# plain
A pupil never writes "I don't know" in an exam. An empty box gives zero points for certain. A confident guess sometimes gives one. After enough exams, they guess fluently.

That's how language models come to invent things. They've learned to write *likely* text, and in tests guessing was rewarded. So you get a book title that sounds right, an author who fits, a page number. Only the book doesn't exist.

The treacherous thing is the tone. A mistake and a fact sound exactly the same. With people you notice uncertainty. Here you don't.

It has become much rarer, above all when the model can look things up. But it hasn't gone. The rule remains: what matters gets checked.
# how
### Kinds
| Kind | Example |
|---|---|
| **Invented fact** | A court ruling that never existed. A [public list](https://www.damiencharlotin.com/hallucinations/) has over 2,400 court cases with such AI inventions, as of December 2026 |
| **Contradicts the source** | The contract says 30 days, the summary says 60 |
| **Invented source** | The link leads nowhere |
| **Wrong link** | Both facts are right, the connection isn't |
| **Claims to have acted** | "I've tested it", without a test |

### Why does it happen?
1. **The goal:** [likely text](topic:next-token-prediction), not true text.
2. **Rare facts** appear once in the training data. That's too seldom to learn them reliably.
3. **Rewards:** most tests give points for hits and none for "I don't know". A study from OpenAI and Georgia Tech sees this as the reason why the problem persists[^2509.04664].
4. **Wish to please:** whoever asks about a thing that doesn't exist often gets an answer anyway.
5. **Lost in long text:** what stands in the middle is easily overlooked[^2307.03172].
6. **Outdated knowledge** after the training cut-off.

### What helps?
| Technique | Idea | Effect |
|---|---|---|
| **[Supply sources](topic:rag)** | Answer from documents, not from memory | Large |
| **Demand quotations** | "Quote the passage for each claim" | Large, as it can be checked |
| **Allow not knowing** | "If it isn't there, say so" | Large, costs nothing |
| **Use [tools](topic:tool-calling)** | Calculator, database, search | Large with numbers and news |
| **Check afterwards** | A second pass compares each claim with the source | Medium to large |
| **Ask several times** | If the answers contradict each other, be careful | Good warning sign |
| **Training** | Reward honest uncertainty | Works in the model itself |
| **[Lower temperature](topic:decoding)** | Less randomness | Small. The most likely thing can also be wrong |

### How is it measured?
```steps
Split: Break the answer into single claims.
Look up: Find evidence for each, in the source or in a reference work.
Judge: Supported, contradicted, or not mentioned.
Count: Share of supported claims, and how often it honestly declined.
```

Count both. A model that always says "I don't know" never invents anything and is useless.

Newer tests deduct points for wrong answers and none for admitting a gap. One of them is AA-Omniscience, with 6,000 difficult knowledge questions[^2511.13029]. When it appeared in November 2025, only three of the models tested came out above zero. All the others gave at least as many wrong answers as right ones.

[Vectara](tool:vectara) publishes comparisons for summaries, [Patronus](tool:patronus) offers checks.

### For everyday use
Particularly careful with: names, figures, quotations, laws, doses, links, little-known people. Uncritical: ideas, drafts, rewording of *your* text. Ask "How sure are you, and how could I check it?"
# maths
**When is guessing worthwhile?** A right answer gives 1 point, a wrong one costs $c$, "I don't know" gives 0. Answering pays if

$$
p-(1-p)\,c>0\iff p>\frac{c}{1+c}
$$

| Penalty $c$ | Answer from |
|---|---|
| 0 (most tests) | 0%: always guess |
| 1 | 50% |
| 3 | 75% |
| 9 | 90% |

As long as wrong answers cost nothing in training and in tests, guessing is the *optimal* strategy.

**Calibration.** A model is honest if, of all the answers with "80% sure", 80% are right. The gap:

$$
\text{ECE}=\sum_b\frac{n_b}{n}\,\big|\text{accuracy}_b-\text{confidence}_b\big|
$$

Example: 100 answers with 90% confidence, 70 right, and 100 with 60%, 55 right. $\text{ECE}=0.5\cdot0.20+0.5\cdot0.05=0.125$.

**Length makes it more dangerous.** If each claim is right with 98%, a text with 30 claims is completely free of errors with only $0.98^{30}=55\%$.

**Asking several times.** Ask 5 times. If you get the same answer 5 times, that speaks for it. If you get four different birth years, none can be trusted. The entropy of the *meanings* measures that: $H=-\sum_mp_m\log_2p_m$, so 0 bits when all agree, and 1.92 bits with a distribution of 2, 1, 1, 1.
# wrong
> The model is lying to me.

To lie, you have to know the truth and want to hide it. Here a gap is being filled with something likely. The effect on you can be the same, though, so check it all the same.
