# plain
A pupil gives a wrong answer in an open-book exam. Why? Either they looked on the wrong page. Or they were on the right page and misread it. One needs practice in looking things up, the other in reading.

With an AI that answers from your documents, it's just the same. If you only say "the answer was bad", you don't know what to repair. So you measure separately: did the search find the right passage? And did the model do something sensible with it?

It sounds like extra work. In truth it saves weeks. Many teams change the prompt for days while the search never delivered the passage in the first place.

Fifty good questions with the right passages are enough to begin with. An afternoon's work, and the most valuable thing in the whole project.
# how
### Part 1: the search
| Measure | Question |
|---|---|
| **Recall@k** | Is the right passage among the first $k$? The most important |
| **Precision@k** | How many of the $k$ are any use? |
| **MRR** | How far up is the first right one? |
| **nDCG** | Are the better ones above the less good? |

### Part 2: the answer
| Measure | Question |
|---|---|
| **Faithfulness** | Is every statement supported by the passages? |
| **Relevance** | Does it answer *this* question? |
| **Correctness** | Does it match the model answer? |
| **Completeness** | Is anything missing? Write down the key facts beforehand and count how many appear. In a trial, counting by a model agreed well with counting by people[^2411.09607] |
| **Quotations** | Do the references really say that? |
| **Refusal** | Does it say "not stated" when nothing is there? |

### Robustness
A benchmark tested four abilities: ignoring noise, declining when nothing fits, combining several passages, and noticing false information[^2309.01431].

### Building a test set
```steps
Collect: Real questions from search logs, support or colleagues.
Assign: For each, the passage that answers it, and a model answer.
Add: Questions with no answer, with two sources, with outdated versions.
Split: One part for trying out, one that you hardly touch.
Grow: Turn every complaint into a new test case.
```

Have further questions written by a model, but check them. Generated ones copy words from the document and are therefore too easy.

### Who judges?
For the search, simple counting will do. For answers people usually use a [judge model](topic:llm-as-judge). Break the answer into single statements and check each against the passages. Compare the judge with people on 50 cases before you trust it. ARES trains small judges and corrects them with a few human labels[^2311.09476].

### Reading the result
| Search | Answer | Work on… |
|---|---|---|
| Good | Good | Nothing |
| Bad | Bad | [Parsing](topic:document-processing), [cutting](topic:chunking), [search](topic:retrieval) |
| Good | Bad | Prompt, model, fewer passages |
| Bad | Good | Careful! It's answering from memory |

### Tools
[Ragas](tool:ragas)[^2309.15217], [DeepEval](tool:deepeval) and [TruLens](tool:trulens) calculate these measures. RAGBench offers explained examples[^2407.11005]. To watch live operation, see [observability](topic:llm-observability).
# maths
**Recall@k** over $Q$ questions with one right passage each: if it's among the first five for 40 of 50, Recall@5 is $0.80$.

**MRR.** Three questions, with the first right hit at rank 1, at rank 3, and not at all:

$$
\text{MRR}=\frac1Q\sum_q\frac1{\text{rank}_q}=\frac13\Big(1+\frac13+0\Big)=0.44
$$

**nDCG** with grades $g_i$ for usefulness:

$$
\text{DCG}=\sum_{i}\frac{2^{g_i}-1}{\log_2(i+1)},\qquad\text{nDCG}=\frac{\text{DCG}}{\text{DCG of the best order}}
$$

The list with grades $(1,3,0)$ has $1+\frac{7}{1.585}=5.42$. Best would be $(3,1,0)$ with $7+\frac1{1.585}=7.63$. So nDCG is $0.71$.

**Faithfulness** is a share:

$$
\frac{\text{supported statements}}{\text{all statements}}
$$

4 of 5 supported gives $0.8$. An answer with *one* invented sentence scores 0.8, and may still be unusable. So also count how many answers are *entirely* supported.

**Is the difference real?** With 50 questions, 80% has a margin of about ±11 points. From 80 to 86% can be chance. Compare question by question, as described under [prompt engineering](topic:prompt-engineering).
# wrong
> One overall score is enough.

It hides which half is to blame. Good answers despite bad search even mean that the model is answering from memory, and that will go wrong with the next new document.
